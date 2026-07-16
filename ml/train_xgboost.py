import pandas as pd
import joblib

from sklearn.model_selection import train_test_split
from sklearn.metrics import r2_score
from xgboost import XGBRegressor

df = pd.read_csv(
    r"C:\Users\shrey\OneDrive\Desktop\Documents\Healthcare_AI_System\dataset\healthcare_dataset_5000.csv"
)

df["Disease_Outbreak"] = df["Disease_Outbreak"].map(
    {
        "No": 0,
        "Yes": 1
    }
)

df.drop("Date", axis=1, inplace=True)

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

    predictions = model.predict(X_test)

    print("\nTarget:", target)
    print("R² Score:", r2_score(y_test, predictions))

    joblib.dump(
        model,
        f"{target}.pkl"
    )

print("\nAll XGBoost Models Saved Successfully!")