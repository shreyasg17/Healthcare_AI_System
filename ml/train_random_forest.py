import pandas as pd
import joblib

from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, classification_report

# Load Dataset
df = pd.read_csv(
    r"C:\Users\shrey\OneDrive\Desktop\Documents\Healthcare_AI_System\dataset\healthcare_dataset_5000.csv"
)

# Convert columns
df["Demand_Level"] = df["Demand_Level"].map(
    {
        "LOW": 0,
        "MEDIUM": 1,
        "HIGH": 2
    }
)

df["Disease_Outbreak"] = df["Disease_Outbreak"].map(
    {
        "No": 0,
        "Yes": 1
    }
)

# Drop Date
df.drop("Date", axis=1, inplace=True)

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

# Target
y = df["Demand_Level"]

# Split
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42
)

# Train
model = RandomForestClassifier(
    n_estimators=100,
    random_state=42
)

model.fit(X_train, y_train)

# Predict
y_pred = model.predict(X_test)

# Accuracy
accuracy = accuracy_score(y_test, y_pred)

print("\nAccuracy:")
print(accuracy)

print("\nClassification Report:")
print(classification_report(y_test, y_pred))

# Save model
joblib.dump(model, "random_forest.pkl")

print("\nModel Saved Successfully!")