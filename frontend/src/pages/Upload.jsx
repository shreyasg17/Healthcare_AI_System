import React from "react";
import Sidebar from "../components/Sidebar";
import UploadDataset from "../components/UploadDataset";

function Upload() {

    return (
        <div className="container">

            <div className="sidebar">
                <Sidebar />
            </div>

            <div className="content upload-page">

                <div className="upload-page-header">

                    <h1>Upload Dataset</h1>

                    <p>
                        Upload hospital data to generate resource
                        predictions, patient forecasts and AI insights.
                    </p>

                </div>

                <div className="upload-page-card">

                    <div className="upload-page-icon">
                        📤
                    </div>

                    <h2>
                        Hospital Dataset
                    </h2>

                    <p className="upload-description">
                        Select a CSV dataset containing hospital
                        operational data.
                    </p>

                    <UploadDataset />

                </div>

                <div className="dataset-info-card">

                    <h2>
                        Required Dataset Columns
                    </h2>

                    <div className="dataset-columns">

                        <span>Date</span>
                        <span>Total_Patients</span>
                        <span>New_Admissions</span>
                        <span>Emergency_Cases</span>
                        <span>Available_Beds</span>
                        <span>ICU_Available</span>
                        <span>Available_Doctors</span>
                        <span>Available_Nurses</span>
                        <span>Medicine_Stock</span>
                        <span>Available_Ventilators</span>
                        <span>Disease_Outbreak</span>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Upload;