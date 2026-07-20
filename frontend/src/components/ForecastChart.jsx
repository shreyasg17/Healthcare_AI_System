import React, { useEffect, useState } from "react";

import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
);

function ForecastChart() {

    const [forecast, setForecast] = useState({
        days: [],
        values: []
    });

    useEffect(() => {

        fetch("http://127.0.0.1:8000/forecast")
            .then((res) => res.json())
            .then((data) => {

                setForecast({
                    days: data.days || [],
                    values: data.values || []
                });

            })
            .catch((err) => console.log(err));

    }, []);

    const chartData = {

        labels: forecast.days,

        datasets: [
            {
                label: "Forecasted Patients",

                data: forecast.values,

                borderColor: "#2563eb",

                backgroundColor:
                    "rgba(37,99,235,0.2)",

                tension: 0.4,

                borderWidth: 3,

                fill: true
            }
        ]
    };

    const options = {

        responsive: true,

        maintainAspectRatio: false,

        plugins: {

            legend: {
                position: "top"
            }
        }
    };

    return (
        <div
            style={{
                width: "100%",
                maxWidth: "850px",
                height: "300px",
                margin: "0 auto"
            }}
        >
            {
                forecast.days.length === 0 ?

                    (
                        <p>
                            No forecast available.
                            Please upload dataset.
                        </p>
                    )

                    :

                    (
                        <Line
                            data={chartData}
                            options={options}
                        />
                    )
            }
        </div>
    );
}

export default ForecastChart;