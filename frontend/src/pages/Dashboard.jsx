import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";

import {
    FaUsers,
    FaHeartbeat,
    FaBed,
    FaUserMd,
    FaPills,
    FaAmbulance,
    FaCalendarAlt
} from "react-icons/fa";

import "../index.css";


function Dashboard() {

    const [data, setData] = useState({
        date: null,

        patients: null,
        demand: null,
        emergency_cases: null,

        beds: null,
        available_beds: null,

        doctors: null,
        available_doctors: null,

        medicine: null,
        available_medicine: null
    });


    // ==================================================
    // FETCH DASHBOARD DATA
    // ==================================================

    const fetchDashboard = async () => {

        try {

            const response = await fetch(
                "http://127.0.0.1:8000/dashboard",
                {
                    cache: "no-store"
                }
            );


            if (!response.ok) {

                throw new Error(
                    "Failed to fetch dashboard data"
                );
            }


            const result = await response.json();

            console.log(
                "Dashboard Data:",
                result
            );

            setData(result);

        } catch (error) {

            console.error(
                "Dashboard Error:",
                error
            );
        }
    };


    // ==================================================
    // LOAD DASHBOARD
    // ==================================================

    useEffect(() => {

        fetchDashboard();


        const interval = setInterval(

            fetchDashboard,

            3000
        );


        return () =>
            clearInterval(interval);

    }, []);


    // ==================================================
    // FORMAT NUMBER
    // ==================================================

    const formatNumber = (value) => {

        if (
            value === null ||
            value === undefined ||
            value === ""
        ) {

            return "-";
        }


        const number =
            Number(value);


        if (Number.isNaN(number)) {

            return value;
        }


        return number.toLocaleString();
    };


    // ==================================================
    // FORMAT DATE
    // ==================================================

    const formatDate = (date) => {

        if (!date) {

            return "No Data";
        }


        const parsedDate =
            new Date(
                `${date}T00:00:00`
            );


        if (
            Number.isNaN(
                parsedDate.getTime()
            )
        ) {

            return date;
        }


        return parsedDate.toLocaleDateString(

            "en-US",

            {
                month: "short",
                day: "2-digit",
                year: "numeric"
            }
        );
    };


    // ==================================================
    // RESOURCE CALCULATION
    // ==================================================

    const calculateResource = (
        available,
        required
    ) => {

        const availableValue =
            Number(available || 0);

        const requiredValue =
            Number(required || 0);


        const difference =
            availableValue -
            requiredValue;


        let percentage = 0;


        if (requiredValue > 0) {

            percentage =
                (
                    availableValue /
                    requiredValue
                ) * 100;
        }


        percentage =
            Math.min(
                percentage,
                100
            );


        return {

            difference,

            percentage
        };
    };


    const bedsStatus =
        calculateResource(
            data.available_beds,
            data.beds
        );


    const doctorsStatus =
        calculateResource(
            data.available_doctors,
            data.doctors
        );


    const medicineStatus =
        calculateResource(
            data.available_medicine,
            data.medicine
        );


    // ==================================================
    // RESOURCE ROW
    // ==================================================

    const ResourceRow = ({

        icon,
        title,
        available,
        required,
        status,
        colorClass

    }) => {


        const isShortage =
            status.difference < 0;


        return (

            <div className="resource-row">


                {/* ICON */}

                <div
                    className={
                        `resource-icon ${colorClass}`
                    }
                >

                    {icon}

                </div>


                {/* RESOURCE INFORMATION */}

                <div className="resource-main">


                    <h3>
                        {title}
                    </h3>


                    {/* PROGRESS BAR */}

                    <div className="resource-progress">

                        <div

                            className={
                                `resource-progress-fill ${colorClass}`
                            }

                            style={{
                                width:
                                    `${status.percentage}%`
                            }}

                        />

                    </div>


                    {/* VALUES */}

                    <div className="resource-numbers">


                        <span className="available-text">

                            Available:{" "}

                            <strong>

                                {formatNumber(
                                    available
                                )}

                            </strong>

                        </span>


                        <span className="required-text">

                            Required:{" "}

                            <strong>

                                {formatNumber(
                                    required
                                )}

                            </strong>

                        </span>


                    </div>

                </div>


                {/* SHORTAGE / SURPLUS */}

                <div

                    className={

                        isShortage

                            ? "resource-result shortage"

                            : "resource-result surplus"
                    }

                >

                    <span>

                        {isShortage
                            ? "Shortage"
                            : "Surplus"}

                    </span>


                    <strong>

                        {formatNumber(

                            Math.abs(
                                status.difference
                            )

                        )}

                    </strong>


                </div>

            </div>
        );
    };


    // ==================================================
    // UI
    // ==================================================

    return (

        <div className="container">


            {/* ==================================================
                SIDEBAR
            ================================================== */}

            <div className="sidebar">

                <Sidebar />

            </div>


            {/* ==================================================
                DASHBOARD CONTENT
            ================================================== */}

            <main className="content dashboard-page">


                {/* ==================================================
                    HEADER
                ================================================== */}

                <div className="dashboard-header">


                    <div className="dashboard-title">


                        <h1>

                            Healthcare Resource Dashboard

                        </h1>


                        <p>

                            AI-Based Healthcare Resource Demand
                            Forecasting & Optimization System

                        </p>


                    </div>


                    {/* DATE */}

                    <div className="dashboard-date">

                        <FaCalendarAlt />

                        <span>

                            {formatDate(
                                data.date
                            )}

                        </span>

                    </div>


                </div>


                {/* ==================================================
                    CURRENT STATUS CARDS
                ================================================== */}

                <div className="dashboard-status-grid">


                    {/* TOTAL PATIENTS */}

                    <div className="status-card patients-card">


                        <div className="status-icon blue-icon">

                            <FaUsers />

                        </div>


                        <div className="status-content">


                            <h3>

                                Total Patients

                            </h3>


                            <strong>

                                {formatNumber(
                                    data.patients
                                )}

                            </strong>


                            <p>

                                Current Patients

                            </p>


                        </div>


                    </div>


                    {/* DEMAND LEVEL */}

                    <div className="status-card demand-card">


                        <div className="status-icon red-icon">

                            <FaHeartbeat />

                        </div>


                        <div className="status-content">


                            <h3>

                                Demand Level

                            </h3>


                            <strong>

                                {data.demand || "-"}

                            </strong>


                            <p>

                                Current Demand

                            </p>


                        </div>


                    </div>


                    {/* REQUIRED BEDS */}

                    <div className="status-card beds-card">


                        <div className="status-icon green-icon">

                            <FaBed />

                        </div>


                        <div className="status-content">


                            <h3>

                                Required Beds

                            </h3>


                            <strong>

                                {formatNumber(
                                    data.beds
                                )}

                            </strong>


                            <p>

                                Beds Required

                            </p>


                        </div>


                    </div>


                    {/* REQUIRED DOCTORS */}

                    <div className="status-card doctors-card">


                        <div className="status-icon purple-icon">

                            <FaUserMd />

                        </div>


                        <div className="status-content">


                            <h3>

                                Required Doctors

                            </h3>


                            <strong>

                                {formatNumber(
                                    data.doctors
                                )}

                            </strong>


                            <p>

                                Doctors Required

                            </p>


                        </div>


                    </div>


                    {/* REQUIRED MEDICINE */}

                    <div className="status-card medicine-card">


                        <div className="status-icon orange-icon">

                            <FaPills />

                        </div>


                        <div className="status-content">


                            <h3>

                                Required Medicine

                            </h3>


                            <strong>

                                {formatNumber(
                                    data.medicine
                                )}

                            </strong>


                            <p>

                                Medicine Units Required

                            </p>


                        </div>


                    </div>


                    {/* EMERGENCY CASES */}

                    <div className="status-card emergency-card">


                        <div className="status-icon cyan-icon">

                            <FaAmbulance />

                        </div>


                        <div className="status-content">


                            <h3>

                                Emergency Cases

                            </h3>


                            <strong>

                                {formatNumber(
                                    data.emergency_cases
                                )}

                            </strong>


                            <p>

                                Current Emergency Cases

                            </p>


                        </div>


                    </div>


                </div>


                {/* ==================================================
                    RESOURCE STATUS
                ================================================== */}

                <section className="resource-status-card">


                    <h2>

                        Resource Status

                    </h2>


                    {/* BEDS */}

                    <ResourceRow

                        icon={
                            <FaBed />
                        }

                        title="Beds"

                        available={
                            data.available_beds
                        }

                        required={
                            data.beds
                        }

                        status={
                            bedsStatus
                        }

                        colorClass="green-resource"

                    />


                    {/* DOCTORS */}

                    <ResourceRow

                        icon={
                            <FaUserMd />
                        }

                        title="Doctors"

                        available={
                            data.available_doctors
                        }

                        required={
                            data.doctors
                        }

                        status={
                            doctorsStatus
                        }

                        colorClass="purple-resource"

                    />


                    {/* MEDICINE */}

                    <ResourceRow

                        icon={
                            <FaPills />
                        }

                        title="Medicine"

                        available={
                            data.available_medicine
                        }

                        required={
                            data.medicine
                        }

                        status={
                            medicineStatus
                        }

                        colorClass="orange-resource"

                    />


                </section>


            </main>


        </div>
    );
}


export default Dashboard;