import React, { useEffect, useState } from "react";

import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler
);

const API_URL = "http://127.0.0.1:8000";

function ForecastChart() {

    const [forecastData, setForecastData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        const loadForecast = async () => {

            try {

                setLoading(true);

                const response = await fetch(
                    `${API_URL}/forecast`
                );

                if (!response.ok) {
                    throw new Error(
                        `HTTP ${response.status}`
                    );
                }

                const data = await response.json();

                setForecastData(data);
                setError("");

            } catch (err) {

                console.error(
                    "Forecast Error:",
                    err
                );

                setError(
                    "Unable to load forecast data."
                );

            } finally {

                setLoading(false);

            }
        };

        loadForecast();

    }, []);


    if (loading) {

        return (
            <div className="forecast-message">
                Loading forecast...
            </div>
        );
    }


    if (error) {

        return (
            <div className="forecast-message forecast-error">
                {error}
            </div>
        );
    }


    const forecast =
        forecastData?.forecast || [];


    if (forecast.length === 0) {

        return (
            <div className="forecast-message">
                No forecast available.
                Please upload a dataset first.
            </div>
        );
    }


    // Show next 7 future days
    const sevenDayForecast =
        forecast.slice(0, 7);


    // -----------------------------
    // DATE RANGE HELPERS
    // -----------------------------

    const formatFullDate = (dateString) => {

        const date = new Date(
            `${dateString}T00:00:00`
        );

        return date.toLocaleDateString(
            "en-US",
            {
                month: "short",
                day: "2-digit",
                year: "numeric"
            }
        );
    };


    const tomorrowDate =
        sevenDayForecast[0]?.date;


    const weekStart =
        sevenDayForecast[0]?.date;


    const weekEnd =
        sevenDayForecast[
            sevenDayForecast.length - 1
        ]?.date;


    const monthStart =
        forecast[0]?.date;


    const monthEnd =
        forecast[
            forecast.length - 1
        ]?.date;


    // -----------------------------
    // CHART DATA
    // -----------------------------

    const chartData = {

        labels: sevenDayForecast.map(
            (item) =>
                `${item.label} (${item.day})`
        ),

        datasets: [
            {
                label: "Forecasted Patients",

                data: sevenDayForecast.map(
                    (item) => item.patients
                ),

                borderColor: "#2563eb",

                backgroundColor:
                    "rgba(37, 99, 235, 0.12)",

                pointBackgroundColor:
                    "#2563eb",

                pointBorderColor:
                    "#ffffff",

                pointBorderWidth: 2,

                pointHoverBackgroundColor:
                    "#1d4ed8",

                pointHoverBorderColor:
                    "#ffffff",

                pointHoverBorderWidth: 3,

                borderWidth: 3,

                pointRadius: 5,

                pointHoverRadius: 8,

                tension: 0.35,

                fill: true
            }
        ]
    };


    // -----------------------------
    // CHART OPTIONS
    // -----------------------------

    const options = {

        responsive: true,

        maintainAspectRatio: false,

        interaction: {
            mode: "index",
            intersect: false
        },

        plugins: {

            legend: {

                display: true,

                position: "top",

                labels: {
                    boxWidth: 30,
                    padding: 20,
                    font: {
                        size: 14
                    }
                }
            },


            tooltip: {

                displayColors: false,

                backgroundColor:
                    "rgba(15, 23, 42, 0.95)",

                titleColor: "#ffffff",

                bodyColor: "#ffffff",

                padding: 14,

                cornerRadius: 10,

                titleFont: {
                    size: 15,
                    weight: "bold"
                },

                bodyFont: {
                    size: 14
                },

                callbacks: {

                    title: function (
                        tooltipItems
                    ) {

                        if (
                            !tooltipItems.length
                        ) {
                            return "";
                        }

                        const index =
                            tooltipItems[0]
                                .dataIndex;

                        const item =
                            sevenDayForecast[
                                index
                            ];

                        return (
                            `${item.day}, ` +
                            `${item.label}`
                        );
                    },


                    label: function (
                        context
                    ) {

                        const item =
                            sevenDayForecast[
                                context.dataIndex
                            ];

                        return [

                            `Forecasted Patients: ${item.patients}`,

                            `Required Beds: ${item.beds}`,

                            `Required Doctors: ${item.doctors}`,

                            `Required Medicine: ${item.medicine}`,

                            `Demand Level: ${item.demand}`

                        ];
                    }
                }
            }
        },


        scales: {

            x: {

                grid: {
                    display: false
                },

                ticks: {

                    color: "#475569",

                    font: {
                        size: 13
                    }
                },

                title: {

                    display: true,

                    text: "Forecast Date",

                    color: "#334155",

                    font: {
                        size: 14,
                        weight: "bold"
                    }
                }
            },


            y: {

                beginAtZero: true,

                grid: {

                    color:
                        "rgba(148, 163, 184, 0.20)"

                },

                ticks: {

                    precision: 0,

                    color: "#475569",

                    font: {
                        size: 13
                    }
                },

                title: {

                    display: true,

                    text: "Patients",

                    color: "#334155",

                    font: {
                        size: 14,
                        weight: "bold"
                    }
                }
            }
        }
    };


    return (

        <div className="forecast-chart-wrapper">

            {/* GRAPH */}

            <div className="forecast-chart-area">

                <Line
                    data={chartData}
                    options={options}
                />

            </div>


            {/* SINGLE SET OF FORECAST CARDS */}

            <div className="forecast-summary-grid">


                {/* TOMORROW */}

                <div className="forecast-summary-card tomorrow-summary">

                    <div className="forecast-card-icon blue-icon">
                        📅
                    </div>

                    <h3>
                        Tomorrow
                    </h3>

                    <div className="forecast-summary-value blue-value">

                        {forecastData.tomorrow
                            ?.toLocaleString()}

                    </div>

                    <div className="forecast-patient-label">
                        Patients
                    </div>

                    <div className="forecast-date-badge blue-badge">

                        {tomorrowDate
                            ? formatFullDate(
                                tomorrowDate
                              )
                            : "-"}

                    </div>

                </div>


                {/* NEXT 7 DAYS */}

                <div className="forecast-summary-card week-summary">

                    <div className="forecast-card-icon green-icon">
                        📅
                    </div>

                    <h3>
                        Next 7 Days
                    </h3>

                    <div className="forecast-summary-value green-value">

                        {forecastData.week
                            ?.toLocaleString()}

                    </div>

                    <div className="forecast-patient-label">
                        Patients
                    </div>

                    <div className="forecast-date-badge green-badge">

                        {weekStart && weekEnd
                            ? `${formatFullDate(
                                weekStart
                              )} - ${formatFullDate(
                                weekEnd
                              )}`
                            : "-"}

                    </div>

                </div>


                {/* NEXT 30 DAYS */}

                <div className="forecast-summary-card month-summary">

                    <div className="forecast-card-icon purple-icon">
                        📅
                    </div>

                    <h3>
                        Next 30 Days
                    </h3>

                    <div className="forecast-summary-value purple-value">

                        {forecastData.month
                            ?.toLocaleString()}

                    </div>

                    <div className="forecast-patient-label">
                        Patients
                    </div>

                    <div className="forecast-date-badge purple-badge">

                        {monthStart && monthEnd
                            ? `${formatFullDate(
                                monthStart
                              )} - ${formatFullDate(
                                monthEnd
                              )}`
                            : "-"}

                    </div>

                </div>

            </div>

        </div>
    );
}

export default ForecastChart;