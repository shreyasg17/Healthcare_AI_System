import { useEffect, useState } from "react";
import axios from "axios";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import ForecastChart from "../components/ForecastChart";
import AIInsights from "../components/AIInsights";
import Alerts from "../components/Alerts";

import { FaHospitalUser } from "react-icons/fa6";
import { FaBed, FaUserMd, FaPills, FaHeartbeat } from "react-icons/fa";

import "./Dashboard.css";

function Dashboard() {

    const [prediction, setPrediction] = useState({
        Demand_Level: "",
        Required_Beds: 0,
        Required_Doctors: 0,
        Required_Medicine: 0
    });

    useEffect(() => {

        axios.post(
            "http://127.0.0.1:8000/predict",
            {
                Total_Patients: 742
            }
        )
        .then((response) => {
            setPrediction(response.data);
        })
        .catch((error) => {
            console.log(error);
        });

    }, []);

    return (
        <div className="container">

            <div className="sidebar">
                <Sidebar />
            </div>

            <div className="content">

                <Navbar />

                <h1>Healthcare Resource Dashboard</h1>

                <h3>
                    AI-Based Healthcare Resource Demand
                    Forecasting & Optimization System
                </h3>

                <hr />

                <div id="status">
    <h2>Current Status</h2>

                <div className="cards">

                    <div className="card patients">
                        <FaHospitalUser size={28} />
                        <h3>Total Patients</h3>
                        <p>742</p>
                    </div>

                    <div className="card demand">
                        <FaHeartbeat size={28} />
                        <h3>Demand Level</h3>
                        <p>{prediction.Demand_Level}</p>
                    </div>

                    <div className="card beds">
                        <FaBed size={28} />
                        <h3>Required Beds</h3>
                        <p>{prediction.Required_Beds}</p>
                    </div>

                    <div className="card doctors">
                        <FaUserMd size={28} />
                        <h3>Required Doctors</h3>
                        <p>{prediction.Required_Doctors}</p>
                    </div>

                    <div className="card medicine">
                        <FaPills size={28} />
                        <h3>Required Medicine</h3>
                        <p>{prediction.Required_Medicine}</p>
                    </div>

                </div>
                </div>

                <hr />

                <div id="forecast">
    <h2>Demand Forecasting</h2>

                <div className="chart-card">
                    <ForecastChart />
                </div>

                <div className="forecast-cards">

                    <div className="card">
                        <h3>Tomorrow</h3>
                        <p>532 Patients</p>
                    </div>

                    <div className="card">
                        <h3>Next Week</h3>
                        <p>545 Patients</p>
                    </div>

                    <div className="card">
                        <h3>Next Month</h3>
                        <p>560 Patients</p>
                    </div>

                </div>

                <hr />

                <div className="bottom-section">

                    <div className="bottom-card" id="insights">
                       <AIInsights />
                    </div>

                    <div className="bottom-card" id="alerts">
                       <Alerts />
                    </div>
                </div>
                </div>
                <hr />

                <footer id="footer">
                    <p>Developed by Shreyas G</p>
                    <p>Information Science & Engineering</p>
                </footer>

            </div>
        </div>
    );
}

export default Dashboard;