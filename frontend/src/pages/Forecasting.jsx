import React from "react";
import Sidebar from "../components/Sidebar";
import ForecastChart from "../components/ForecastChart";

function Forecasting() {

    return (
        <div className="container">

            <div className="sidebar">
                <Sidebar />
            </div>

            <div className="content">

                <div className="forecast-page-header">

                    <h1>
                        Demand Forecasting
                    </h1>

                </div>

                <div className="chart-card">

                    <h2>
                        7-Day Patient Forecast
                    </h2>

                    <ForecastChart />

                </div>

            </div>

        </div>
    );
}

export default Forecasting;