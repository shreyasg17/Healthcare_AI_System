import React from "react";
import Sidebar from "../components/Sidebar";
import "../index.css";

function About() {
    return (
        <div className="container">
            <div className="sidebar">
                <Sidebar />
            </div>

            <div className="content">
                <h1>About Project</h1>

                <div className="card">
                    <h2>
                        AI-Based Healthcare Resource Demand
                        Forecasting & Optimization System
                    </h2>

                    <p>Developed By: Shreyas G</p>
                    <p>Department: Information Science & Engineering</p>

                    <br />

                    <h3>Technologies Used</h3>

                    <ul>
                        <li>React</li>
                        <li>FastAPI</li>
                        <li>Random Forest</li>
                        <li>XGBoost</li>
                        <li>Prophet</li>
                    </ul>

                    <br />

                    
                </div>
            </div>
        </div>
    );
}

export default About;