from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {
        "message": "AI Healthcare System Running Successfully"
    }

@app.post("/predict")
def predict(data: dict):

    total_patients = data["Total_Patients"]

    if total_patients < 300:
        demand = "LOW"
    elif total_patients < 700:
        demand = "MEDIUM"
    else:
        demand = "HIGH"

    return {
        "Demand_Level": demand,
        "Required_Beds": round(total_patients * 0.2),
        "Required_Doctors": round(total_patients * 0.04),
        "Required_Medicine": round(total_patients * 10)
    }