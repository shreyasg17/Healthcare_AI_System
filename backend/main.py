from fastapi import FastAPI
from pydantic import BaseModel
import joblib

app = FastAPI(
    title="AI-Based Healthcare Resource Demand Forecasting & Optimization System",
    description="AI-powered healthcare resource forecasting and optimization platform.",
    version="1.0"
)

demand_model = joblib.load("models/random_forest.pkl")


@app.on_event("startup")
async def startup_event():

    print("\n" + "=" * 70)
    print("AI Healthcare System Started Successfully!")
    print("=" * 70)

    print("\nHome Page:")
    print("http://127.0.0.1:8000/")

    print("\nSwagger UI:")
    print("http://127.0.0.1:8000/docs")

    print("\nReDoc:")
    print("http://127.0.0.1:8000/redoc")

    print("\nPrediction APIs:")
    print("http://127.0.0.1:8000/predict-demand")
    print("http://127.0.0.1:8000/predict-beds")
    print("http://127.0.0.1:8000/predict-doctors")
    print("http://127.0.0.1:8000/predict-medicine")

    print("\n" + "=" * 70 + "\n")


class HealthcareInput(BaseModel):

    Total_Patients: int
    New_Admissions: int
    Emergency_Cases: int
    Available_Beds: int
    ICU_Available: int
    Available_Doctors: int
    Available_Nurses: int
    Medicine_Stock: int
    Available_Ventilators: int
    Disease_Outbreak: int


@app.get("/")
def home():

    return {
        "message": "AI Healthcare System Running Successfully"
    }


@app.post("/predict-demand")
def predict_demand(data: HealthcareInput):

    input_data = [[
        data.Total_Patients,
        data.New_Admissions,
        data.Emergency_Cases,
        data.Available_Beds,
        data.ICU_Available,
        data.Available_Doctors,
        data.Available_Nurses,
        data.Medicine_Stock,
        data.Available_Ventilators,
        data.Disease_Outbreak
    ]]

    prediction = demand_model.predict(input_data)

    mapping = {
        0: "LOW",
        1: "MEDIUM",
        2: "HIGH"
    }

    demand = mapping[int(prediction[0])]

    if demand == "HIGH":

        insights = [
            "Increase ICU capacity.",
            "Allocate additional doctors.",
            "Restock medicines immediately.",
            "Prepare emergency response team."
        ]

    elif demand == "MEDIUM":

        insights = [
            "Monitor patient inflow closely.",
            "Maintain current staffing levels.",
            "Keep sufficient medicine stock."
        ]

    else:

        insights = [
            "Healthcare resources are sufficient.",
            "Continue routine monitoring."
        ]

    return {

        "Demand_Level": demand,
        "AI_Insights": insights
    }


@app.post("/predict-beds")
def predict_beds():

    return {
        "message": "XGBoost model integration pending."
    }


@app.post("/predict-doctors")
def predict_doctors():

    return {
        "message": "XGBoost model integration pending."
    }


@app.post("/predict-medicine")
def predict_medicine():

    return {
        "message": "XGBoost model integration pending."
    }