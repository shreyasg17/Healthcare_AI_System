from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse

from reportlab.pdfgen import canvas

import pandas as pd
import csv

app = FastAPI()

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
    "days": [],
    "values": []
}

analytics_data = {
    "insights": []
}

alerts_data = {
    "alerts": []
}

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

# --------------------------------------------------
# UPLOAD DATASET
# --------------------------------------------------

@app.post("/upload")
async def upload(
    file: UploadFile = File(...)
):

    global dashboard_data
    global forecast_data
    global analytics_data
    global alerts_data

    df = pd.read_csv(file.file)

    print("\nColumns Found:")
    print(df.columns)

    patient_column = None

    possible_columns = [

        "Patients",

        "Patient_Count",

        "Number_of_Patients",

        "Total_Patients"
    ]

    for col in possible_columns:

        if col in df.columns:

            patient_column = col

            break

    if patient_column is None:

        return {

            "error":
            "Patient Column Not Found",

            "columns":
            list(df.columns)
        }

    # ---------------------------------

    patients = int(
        df[patient_column].sum()
    )

    beds = int(
        patients * 0.2
    )

    doctors = int(
        patients * 0.05
    )

    medicine = int(
        patients * 9
    )

    # ---------------------------------

    if patients < 500:

        demand = "LOW"

        insights = [

            "Current resources are sufficient.",

            "No additional staff required.",

            "Maintain medicine stock."
        ]

        report_alerts = [

            "No critical alerts."
        ]

    elif patients < 1000:

        demand = "MEDIUM"

        insights = [

            "Monitor patient inflow.",

            "Review doctor schedules.",

            "Check bed availability."
        ]

        report_alerts = [

            "Moderate demand expected."
        ]

    else:

        demand = "HIGH"

        insights = [

            "Increase ICU capacity.",

            "Allocate additional doctors.",

            "Restock medicines."
        ]

        report_alerts = [

            "High Demand Predicted.",

            "Additional Beds Required.",

            "Medicine Stock Alert."
        ]

    # ---------------------------------

    dashboard_data = {

        "patients":
        patients,

        "demand":
        demand,

        "beds":
        beds,

        "doctors":
        doctors,

        "medicine":
        medicine
    }

    # ---------------------------------

    forecast_data = {

        "tomorrow":
        patients + 20,

        "week":
        patients + 50,

        "month":
        patients + 100,

        "days": [

            "Mon",
            "Tue",
            "Wed",
            "Thu",
            "Fri",
            "Sat",
            "Sun"
        ],

        "values": [

            patients,

            patients + 20,

            patients + 40,

            patients + 50,

            patients + 60,

            patients + 80,

            patients + 100
        ]
    }

    # ---------------------------------

    analytics_data = {

        "insights":
        insights
    }

    # ---------------------------------

    alerts_data = {

        "alerts":
        report_alerts
    }

    # ---------------------------------

    return {

        "message":
        "Dataset Uploaded Successfully",

        "patient_column":
        patient_column,

        "patients":
        patients,

        "demand":
        demand
    }

# --------------------------------------------------
# DOWNLOAD CSV
# --------------------------------------------------

@app.get("/download-csv")
def download_csv():

    filename = "report.csv"

    with open(
        filename,
        "w",
        newline=""
    ) as file:

        writer = csv.writer(file)

        writer.writerow(

            [

                "Patients",

                "Demand",

                "Beds",

                "Doctors",

                "Medicine"
            ]
        )

        writer.writerow(

            [

                dashboard_data["patients"],

                dashboard_data["demand"],

                dashboard_data["beds"],

                dashboard_data["doctors"],

                dashboard_data["medicine"]
            ]
        )

    return FileResponse(

        filename,

        media_type=
        "text/csv",

        filename=
        filename
    )

# --------------------------------------------------
# DOWNLOAD PDF
# --------------------------------------------------

@app.get("/download-pdf")
def download_pdf():

    filename = "report.pdf"

    c = canvas.Canvas(
        filename
    )

    c.drawString(
        100,
        800,
        "Healthcare AI Report"
    )

    c.drawString(
        100,
        760,
        f"Patients : {dashboard_data['patients']}"
    )

    c.drawString(
        100,
        740,
        f"Demand : {dashboard_data['demand']}"
    )

    c.drawString(
        100,
        720,
        f"Beds : {dashboard_data['beds']}"
    )

    c.drawString(
        100,
        700,
        f"Doctors : {dashboard_data['doctors']}"
    )

    c.drawString(
        100,
        680,
        f"Medicine : {dashboard_data['medicine']}"
    )

    c.save()

    return FileResponse(

        filename,

        media_type=
        "application/pdf",

        filename=
        filename
    )