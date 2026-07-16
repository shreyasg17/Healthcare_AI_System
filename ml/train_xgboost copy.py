import pandas as pd
import joblib

from sklearn.model_selection import train_test_split
from sklearn.metrics import r2_score, mean_squared_error
from xgboost import XGBRegressor

# Load Dataset
df = pd.read_csv(
    r"C:\Users\shrey\OneDrive\Desktop\Documents\Healthcare_AI_System\dataset\healthcare_dataset_5000.csv"
)

# Convert Disease_Outbreak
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

targets = [
    "Required_Beds",
    "Required_Doctors",
    "Required_Medicine"
]

for target in targets:

    y = df[target]

    X_train, X_test, y_train, y_test = train_test_split(
        X,
        y,
        test_size=0.2,
        random_state=42
    )

    model = XGBRegressor(
        n_estimators=100,
        random_state=42
    )

    model.fit(X_train, y_train)

    y_pred = model.predict(X_test)

    print("\n------------------------")
    print(f"Target: {target}")
    print("R2 Score:", r2_score(y_test, y_pred))
    print(
        "RMSE:",
        mean_squared_error(
            y_test,
            y_pred
        ) ** 0.5
    )

    joblib.dump(
        model,
        f"{target}.pkl"
    )

print("\nAll Models Saved Successfully!")