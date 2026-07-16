import pandas as pd
from prophet import Prophet

df = pd.read_csv(
    r"C:\Users\shrey\OneDrive\Desktop\Documents\Healthcare_AI_System\dataset\healthcare_dataset_5000.csv"
)

df["Date"] = pd.to_datetime(
    df["Date"],
    format="mixed",
    errors="coerce"
)

df = df.dropna(subset=["Date"])

forecast_df = df[["Date", "Total_Patients"]]

forecast_df.columns = ["ds", "y"]

model = Prophet()

model.fit(forecast_df)

future = model.make_future_dataframe(
    periods=30
)

forecast = model.predict(future)

forecast = forecast[["ds", "yhat"]]

forecast.columns = [
    "Date",
    "Forecasted_Patients"
]

forecast["Forecasted_Patients"] = (
    forecast["Forecasted_Patients"]
    .round()
    .astype(int)
)

print("\nDemand Forecasting Results:\n")

print(
    forecast.tail(30).to_string(index=False)
)