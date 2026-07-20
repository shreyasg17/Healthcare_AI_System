import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import ForecastChart from "../components/ForecastChart";

function Forecasting() {
    const [forecast, setForecast] = useState({
        tomorrow: null,
        week: null,
        month: null
    });

    useEffect(() => {
        fetch("http://127.0.0.1:8000/forecast")
            .then((res) => res.json())
            .then((data) => {
                setForecast(data);
            })
            .catch((err) => console.log(err));
    }, []);

    return (
        <div className="container">
            <div className="sidebar">
                <Sidebar />
            </div>

            <div className="content">
                <h1>Demand Forecasting</h1>

                {/* Chart */}

                <div className="chart-card">
                    <h2>Weekly Forecast</h2>

                    <ForecastChart />
                </div>

                {/* Forecast Cards */}

                <div className="forecast-cards">

                    <div className="forecast-card">
                        <h3>Tomorrow</h3>

                        <p>
                            {forecast.tomorrow || "-"}
                        </p>
                    </div>

                    <div className="forecast-card">
                        <h3>Next Week</h3>

                        <p>
                            {forecast.week || "-"}
                        </p>
                    </div>

                    <div className="forecast-card">
                        <h3>Next Month</h3>

                        <p>
                            {forecast.month || "-"}
                        </p>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default Forecasting;