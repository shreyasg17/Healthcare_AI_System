import React from "react";
import Sidebar from "../components/Sidebar";
import "../index.css";

import { FaHospitalUser } from "react-icons/fa6";
import { FaHeartbeat } from "react-icons/fa";
import { FaBed } from "react-icons/fa";
import { FaUserMd } from "react-icons/fa";
import { FaPills } from "react-icons/fa";

function Dashboard() {
    return (
        <div className="container">

            {/* Sidebar */}
            <div className="sidebar">
                <Sidebar />
            </div>

            {/* Main Content */}
            <div className="content">

                <h1>Healthcare Resource Dashboard</h1>

                <h3>
                    AI-Based Healthcare Resource Demand
                    Forecasting & Optimization System
                </h3>

                <hr />

                <h2>Current Status</h2>

                <div className="cards">

                    <div className="card patients">
                        <FaHospitalUser size={30} />

                        <h3>Total Patients</h3>

                        <p>742</p>
                    </div>

                    <div className="card demand">
                        <FaHeartbeat size={30} />

                        <h3>Demand Level</h3>

                        <p>HIGH</p>
                    </div>

                    <div className="card beds">
                        <FaBed size={30} />

                        <h3>Required Beds</h3>

                        <p>148</p>
                    </div>

                    <div className="card doctors">
                        <FaUserMd size={30} />

                        <h3>Required Doctors</h3>

                        <p>32</p>
                    </div>

                    <div className="card medicine">
                        <FaPills size={30} />

                        <h3>Required Medicine</h3>

                        <p>6500</p>
                    </div>

                </div>

                <hr />

                
            </div>
        </div>
    );
}

export default Dashboard;