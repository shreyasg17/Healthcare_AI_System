from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse

from reportlab.pdfgen import canvas

from prophet import Prophet

import pandas as pd
import numpy as np
import joblib
import csv
import os
from groq import Groq
from dotenv import load_dotenv
import os
# ----------------------------
# Load Environment Variables
# ----------------------------

load_dotenv()

client = Groq(
    api_key=os.getenv("GROQ_API_KEY")
)
app = FastAPI()

# --------------------------------------------------
# LOAD ML MODELS
# --------------------------------------------------

MODEL_DIR = "models"

beds_model = joblib.load(
    os.path.join(
        MODEL_DIR,
        "Required_Beds.pkl"
    )
)

doctors_model = joblib.load(
    os.path.join(
        MODEL_DIR,
        "Required_Doctors.pkl"
    )
)

medicine_model = joblib.load(
    os.path.join(
        MODEL_DIR,
        "Required_Medicine.pkl"
    )
)

demand_model = joblib.load(
    os.path.join(
        MODEL_DIR,
        "random_forest.pkl"
    )
)

# --------------------------------------------------
# CORS
# --------------------------------------------------

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --------------------------------------------------
# GLOBAL DATA
# --------------------------------------------------

dashboard_data = {

    "patients": None,

    "demand": None,

    "beds": None,

    "doctors": None,

    "medicine": None

}

forecast_data = {
    "tomorrow": None,
    "week": None,
    "month": None,
    "forecast": [],
    "days": [],
    "values": []
}

analytics_data = {

    "insights": []

}

alerts_data = {

    "alerts": []

}

predicted_dataframe = pd.DataFrame()

# --------------------------------------------------
# HOME
# --------------------------------------------------

@app.get("/")
def home():

    return {

        "message":
        "Healthcare AI Backend Running"

    }

# --------------------------------------------------
# DASHBOARD
# --------------------------------------------------

@app.get("/dashboard")
def dashboard():

    return dashboard_data

# --------------------------------------------------
# FORECAST
# --------------------------------------------------

@app.get("/forecast")
def forecast():

    return forecast_data

# --------------------------------------------------
# ANALYTICS
# --------------------------------------------------

@app.get("/analytics")
def analytics():

    return analytics_data

# --------------------------------------------------
# ALERTS
# --------------------------------------------------

@app.get("/alerts")
def alerts():

    return alerts_data
def generate_ai_insights(
    patients,
    demand,
    beds,
    doctors,
    medicine
):
    prompt = f"""
You are an AI assistant for a hospital resource management system.

Hospital Prediction Results:
- Total Patients: {patients}
- Demand Level: {demand}
- Required Beds: {beds}
- Required Doctors: {doctors}
- Required Medicine Units: {medicine}

Instructions:
1. Provide exactly 5 recommendations.
2. Keep each recommendation under 20 words.
3. Do NOT repeat or mention the prediction numbers.
4. Do NOT suggest unrealistic actions such as hiring thousands of doctors or increasing capacity by percentages.
5. Focus on practical hospital management, staffing, inventory, patient flow, emergency preparedness, and resource optimization.
6. Return only bullet points.
"""

    try:
        response = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[{"role":"user","content":prompt}],
            temperature=0.4,
            max_tokens=250,
        )

        text = response.choices[0].message.content.strip()

        insights = []
        for line in text.split("\n"):
            line = line.replace("*","").replace("•","").replace("-","").strip()
            if line and len(line) > 10:
                insights.append(line)

        return insights[:5]

    except Exception as e:
        return [f"Groq Error: {e}"]

# --------------------------------------------------
# UPLOAD DATASET
# --------------------------------------------------

@app.post("/upload")
async def upload(file: UploadFile = File(...)):

    global dashboard_data
    global forecast_data
    global analytics_data
    global alerts_data
    global predicted_dataframe

    df = pd.read_csv(file.file)

    required_columns = [
        "Date",
        "Total_Patients",
        "New_Admissions",
        "Emergency_Cases",
        "Available_Beds",
        "ICU_Available",
        "Available_Doctors",
        "Available_Nurses",
        "Medicine_Stock",
        "Available_Ventilators",
        "Disease_Outbreak"
    ]

    missing = [c for c in required_columns if c not in df.columns]

    if missing:
        return {"error": "Missing Columns", "missing": missing}

    # --------------------------------------------------
    # CLEAN AND SORT DATA
    # --------------------------------------------------

    df["Date"] = pd.to_datetime(
        df["Date"],
        errors="coerce",
        dayfirst=True
    )

    df = df.dropna(subset=["Date"]).copy()

    numeric_columns = [
        "Total_Patients",
        "New_Admissions",
        "Emergency_Cases",
        "Available_Beds",
        "ICU_Available",
        "Available_Doctors",
        "Available_Nurses",
        "Medicine_Stock",
        "Available_Ventilators"
    ]

    for column in numeric_columns:
        df[column] = pd.to_numeric(df[column], errors="coerce")

    df = df.dropna(subset=numeric_columns).copy()

    if df.empty:
        return {"error": "No valid rows available after preprocessing."}

    # Accept both Yes/No and existing 0/1 values.
    if pd.api.types.is_numeric_dtype(df["Disease_Outbreak"]):
        df["Disease_Outbreak"] = (
            pd.to_numeric(df["Disease_Outbreak"], errors="coerce")
            .fillna(0)
            .clip(0, 1)
            .round()
            .astype(int)
        )
    else:
        df["Disease_Outbreak"] = (
            df["Disease_Outbreak"]
            .astype(str)
            .str.strip()
            .str.lower()
            .map({
                "yes": 1,
                "no": 0,
                "true": 1,
                "false": 0,
                "1": 1,
                "0": 0
            })
            .fillna(0)
            .astype(int)
        )

    df = df.sort_values("Date").reset_index(drop=True)

    feature_columns = [
        "Total_Patients",
        "New_Admissions",
        "Emergency_Cases",
        "Available_Beds",
        "ICU_Available",
        "Available_Doctors",
        "Available_Nurses",
        "Medicine_Stock",
        "Available_Ventilators",
        "Disease_Outbreak"
    ]

    features = df[feature_columns].copy()

    # --------------------------------------------------
    # ML PREDICTIONS FOR UPLOADED ROWS
    # --------------------------------------------------

    df["Required_Beds"] = np.maximum(
        0,
        np.round(beds_model.predict(features)).astype(int)
    )

    df["Required_Doctors"] = np.maximum(
        0,
        np.round(doctors_model.predict(features)).astype(int)
    )

    df["Required_Medicine"] = np.maximum(
        0,
        np.round(medicine_model.predict(features)).astype(int)
    )

    demand_prediction = demand_model.predict(features)

    demand_mapping = {
        0: "LOW",
        1: "MEDIUM",
        2: "HIGH"
    }

    df["Demand_Level"] = [
        demand_mapping.get(int(value), "LOW")
        for value in demand_prediction
    ]

    # Keep all rows for CSV download.
    predicted_dataframe = df.copy()
    predicted_dataframe["Date"] = (
        predicted_dataframe["Date"].dt.strftime("%Y-%m-%d")
    )

    # --------------------------------------------------
    # DASHBOARD = LATEST DATE ONLY
    # --------------------------------------------------
    # This fixes the old behavior that summed all 5,000 rows.

    latest = df.iloc[-1]

    patients = max(0, int(round(latest["Total_Patients"])))
    beds = max(0, int(round(latest["Required_Beds"])))
    doctors = max(0, int(round(latest["Required_Doctors"])))
    medicine = max(0, int(round(latest["Required_Medicine"])))
    demand = str(latest["Demand_Level"])

    dashboard_data = {
        # Current date
        "date": latest["Date"].strftime("%Y-%m-%d"),

        # Current hospital status
        "patients": patients,
        "demand": demand,
        "emergency_cases": max(0, int(round(latest["Emergency_Cases"]))),

        # Required resources predicted by ML
        "beds": beds,
        "doctors": doctors,
        "medicine": medicine,

        # Currently available hospital resources
        "available_beds": max(0, int(round(latest["Available_Beds"]))),
        "available_doctors": max(0, int(round(latest["Available_Doctors"]))),
        "available_medicine": max(0, int(round(latest["Medicine_Stock"])))
    }

    # --------------------------------------------------
    # PROPHET: FORECAST NEXT 30 FUTURE DAYS
    # --------------------------------------------------
    # We forecast each operational input feature.
    # Then the trained ML models predict beds/doctors/medicine for each day.

    future_feature_data = {}
    future_dates = None

    for column in numeric_columns:

        daily = (
            df[["Date", column]]
            .groupby("Date", as_index=False)[column]
            .mean()
            .sort_values("Date")
        )

        prophet_input = daily.rename(
            columns={"Date": "ds", column: "y"}
        )

        prophet_model = Prophet(
            daily_seasonality=False,
            weekly_seasonality=True,
            yearly_seasonality="auto"
        )

        prophet_model.fit(prophet_input)

        future = prophet_model.make_future_dataframe(
            periods=30,
            freq="D",
            include_history=False
        )

        predicted = prophet_model.predict(future)[["ds", "yhat"]]

        predicted["yhat"] = (
            predicted["yhat"]
            .clip(lower=0)
            .round()
            .astype(int)
        )

        if future_dates is None:
            future_dates = predicted["ds"].reset_index(drop=True)

        future_feature_data[column] = (
            predicted["yhat"].reset_index(drop=True)
        )

    future_features = pd.DataFrame(future_feature_data)

    # Disease_Outbreak is binary, so use the latest known state.
    future_features["Disease_Outbreak"] = int(
        df.iloc[-1]["Disease_Outbreak"]
    )

    future_features = future_features[feature_columns]

    future_beds = np.maximum(
        0,
        np.round(beds_model.predict(future_features)).astype(int)
    )

    future_doctors = np.maximum(
        0,
        np.round(doctors_model.predict(future_features)).astype(int)
    )

    future_medicine = np.maximum(
        0,
        np.round(medicine_model.predict(future_features)).astype(int)
    )

    future_demand = demand_model.predict(future_features)

    forecast_rows = []

    for i in range(30):

        forecast_date = pd.Timestamp(future_dates.iloc[i])

        forecast_rows.append({
            "date": forecast_date.strftime("%Y-%m-%d"),
            "label": forecast_date.strftime("%b %d"),
            "day": forecast_date.strftime("%a"),
            "patients": int(future_features.iloc[i]["Total_Patients"]),
            "beds": int(future_beds[i]),
            "doctors": int(future_doctors[i]),
            "medicine": int(future_medicine[i]),
            "demand": demand_mapping.get(
                int(future_demand[i]),
                "LOW"
            )
        })

    # Tomorrow is EXACTLY the first point shown in the graph.
    tomorrow = forecast_rows[0]["patients"]

    # Weekly forecast = total patients forecast over next 7 days.
    week = sum(row["patients"] for row in forecast_rows[:7])

    # Monthly forecast = total patients forecast over next 30 days.
    month = sum(row["patients"] for row in forecast_rows)

    forecast_data = {
        "tomorrow": tomorrow,
        "week": week,
        "month": month,
        "forecast": forecast_rows,

        # Kept so older frontend code does not immediately break.
        "days": [row["label"] for row in forecast_rows[:7]],
        "values": [row["patients"] for row in forecast_rows[:7]]
    }

    # --------------------------------------------------
    # GROQ AI INSIGHTS
    # --------------------------------------------------

    insights = generate_ai_insights(
        patients,
        demand,
        beds,
        doctors,
        medicine
    )

    if demand == "LOW":
        report_alerts = [
            "No critical alerts.",
            "Hospital resources are operating normally."
        ]

    elif demand == "MEDIUM":
        report_alerts = [
            "Moderate demand expected.",
            "Monitor bed occupancy.",
            "Prepare backup medical staff."
        ]

    else:
        report_alerts = [
            "High demand predicted.",
            "Monitor ICU and bed capacity closely.",
            "Prepare additional clinical staff.",
            "Review emergency medicine inventory."
        ]

    analytics_data = {"insights": insights}
    alerts_data = {"alerts": report_alerts}

    print("\nDataset Uploaded Successfully")
    print("Latest dashboard date:", dashboard_data["date"])
    print("Tomorrow:", forecast_data["tomorrow"])
    print("Next 7 days:", forecast_data["week"])
    print("Next 30 days:", forecast_data["month"])

    return {
        "message": "Dataset Uploaded Successfully",
        "dashboard": dashboard_data,
        "forecast": forecast_data
    }


# --------------------------------------------------
# DOWNLOAD PREDICTED CSV
# --------------------------------------------------

@app.get("/download-csv")
def download_csv():

    global predicted_dataframe

    filename = "Healthcare_AI_Report.csv"

    if predicted_dataframe.empty:

        return {
            "error": "Please upload a dataset first."
        }

    predicted_dataframe.to_csv(
        filename,
        index=False
    )

    return FileResponse(
        filename,
        media_type="text/csv",
        filename=filename
    )


# --------------------------------------------------
# DOWNLOAD PDF REPORT
# --------------------------------------------------

@app.get("/download-pdf")
def download_pdf():

    filename = "Healthcare_AI_Report.pdf"

    c = canvas.Canvas(filename)

    y = 800

    c.setFont("Helvetica-Bold", 18)
    c.drawString(
        170,
        y,
        "Healthcare AI Report"
    )

    y -= 40

    c.setFont("Helvetica", 12)

    c.drawString(
        50,
        y,
        f"Total Patients : {dashboard_data['patients']}"
    )

    y -= 20

    c.drawString(
        50,
        y,
        f"Demand Level : {dashboard_data['demand']}"
    )

    y -= 20

    c.drawString(
        50,
        y,
        f"Required Beds : {dashboard_data['beds']}"
    )

    y -= 20

    c.drawString(
        50,
        y,
        f"Required Doctors : {dashboard_data['doctors']}"
    )

    y -= 20

    c.drawString(
        50,
        y,
        f"Required Medicine : {dashboard_data['medicine']}"
    )

    y -= 40

    c.setFont("Helvetica-Bold", 14)

    c.drawString(
        50,
        y,
        "AI Insights"
    )

    y -= 25

    c.setFont("Helvetica", 12)

    for insight in analytics_data["insights"]:

        c.drawString(
            70,
            y,
            f"• {insight}"
        )

        y -= 18

    y -= 15

    c.setFont("Helvetica-Bold", 14)

    c.drawString(
        50,
        y,
        "Alerts"
    )

    y -= 25

    c.setFont("Helvetica", 12)

    for alert in alerts_data["alerts"]:

        c.drawString(
            70,
            y,
            f"• {alert}"
        )

        y -= 18

    y -= 15

    c.setFont("Helvetica-Bold", 14)

    c.drawString(
        50,
        y,
        "Forecast"
    )

    y -= 25

    c.setFont("Helvetica", 12)

    c.drawString(
        70,
        y,
        f"Tomorrow : {forecast_data['tomorrow']}"
    )

    y -= 18

    c.drawString(
        70,
        y,
        f"Next 7 Days Patients : {forecast_data['week']}"
    )

    y -= 18

    c.drawString(
        70,
        y,
        f"Next 30 Days Patients : {forecast_data['month']}"
    )

    c.save()

    return FileResponse(
        filename,
        media_type="application/pdf",
        filename=filename
    )