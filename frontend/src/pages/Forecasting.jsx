import React from "react";
import Sidebar from "../components/Sidebar";
import ForecastChart from "../components/ForecastChart";
import "../index.css";

function Forecasting() {
    return (
        <div className="container">
            <div className="sidebar">
                <Sidebar />
            </div>

            <div className="content">
                <h1>Demand Forecasting</h1>

                <div className="chart-card">
                    <ForecastChart />
                </div>

                <div className="cards">
                    <div className="card">
                        <h3>Tomorrow</h3>
                        <p>532</p>
                    </div>

                    <div className="card">
                        <h3>Next Week</h3>
                        <p>545</p>
                    </div>

                    <div className="card">
                        <h3>Next Month</h3>
                        <p>560</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Forecasting;