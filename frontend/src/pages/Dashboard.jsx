import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import UploadDataset from "../components/UploadDataset";

import { FaHospitalUser } from "react-icons/fa6";
import { FaHeartbeat } from "react-icons/fa";
import { FaBed } from "react-icons/fa";
import { FaUserMd } from "react-icons/fa";
import { FaPills } from "react-icons/fa";

import "../index.css";

function Dashboard() {

    const [data, setData] = useState({
        patients: 0,
        demand: "",
        beds: 0,
        doctors: 0,
        medicine: 0
    });

    const fetchDashboard = () => {

        fetch("http://127.0.0.1:8000/dashboard")
            .then((res) => res.json())
            .then((result) => setData(result))
            .catch((err) => console.log(err));
    };

    useEffect(() => {

        fetchDashboard();

        const interval = setInterval(
            fetchDashboard,
            3000
        );

        return () => clearInterval(interval);

    }, []);

    return (
        <div className="container">

            {/* Sidebar */}

            <div className="sidebar">
                <Sidebar />
            </div>

            {/* Content */}

            <div className="content">

                <h1>
                    Healthcare Resource Dashboard
                </h1>

                <h3>
                    AI-Based Healthcare Resource Demand
                    Forecasting & Optimization System
                </h3>

                <hr />

                <h2>Current Status</h2>

                <div className="cards">

                    {/* Patients */}

                    <div className="card patients">

                        <FaHospitalUser size={30} />

                        <h3>Total Patients</h3>

                        <p>{data.patients}</p>

                    </div>

                    {/* Demand */}

                    <div className="card demand">

                        <FaHeartbeat size={30} />

                        <h3>Demand Level</h3>

                        <p>{data.demand}</p>

                    </div>

                    {/* Beds */}

                    <div className="card beds">

                        <FaBed size={30} />

                        <h3>Required Beds</h3>

                        <p>{data.beds}</p>

                    </div>

                    {/* Doctors */}

                    <div className="card doctors">

                        <FaUserMd size={30} />

                        <h3>Required Doctors</h3>

                        <p>{data.doctors}</p>

                    </div>

                    {/* Medicine */}

                    <div className="card medicine">

                        <FaPills size={30} />

                        <h3>Required Medicine</h3>

                        <p>{data.medicine}</p>

                    </div>

                </div>

                <hr />

                {/* Upload Dataset */}

                <UploadDataset />

                <hr />

                

                

               

                   

            </div>
        </div>
    );
}

export default Dashboard;