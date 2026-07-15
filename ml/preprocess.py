
from pathlib import Path
import pandas as pd
from sklearn.model_selection import train_test_split

BASE_DIR = Path(__file__).resolve().parent.parent
DATASET_PATH = BASE_DIR / "dataset" / "healthcare_dataset_5000.csv"

df = pd.read_csv(DATASET_PATH)


print("Dataset Shape:")
print(df.shape)

print("\nFirst 5 Rows:")
print(df.head())

# Check Missing Values
print("\nMissing Values:")
print(df.isnull().sum())

# Convert Demand_Level to numeric values
demand_mapping = {
    "LOW": 0,
    "MEDIUM": 1,
    "HIGH": 2
}

df["Demand_Level"] = df["Demand_Level"].map(demand_mapping)

# Convert Disease_Outbreak to numeric
outbreak_mapping = {
    "No": 0,
    "Yes": 1
}

df["Disease_Outbreak"] = df["Disease_Outbreak"].map(outbreak_mapping)

# Drop Date column
df = df.drop("Date", axis=1)

print("\nColumns after preprocessing:")
print(df.columns)

# Features
X = df[
    [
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
]

# Classification Target
y_classification = df["Demand_Level"]

# Regression Targets
y_beds = df["Required_Beds"]
y_doctors = df["Required_Doctors"]
y_medicine = df["Required_Medicine"]

# Train-Test Split for Classification
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y_classification,
    test_size=0.2,
    random_state=42
)

print("\nTraining Data Shape:")
print(X_train.shape)

print("\nTesting Data Shape:")
print(X_test.shape)

print("\nPreprocessing Completed Successfully!")