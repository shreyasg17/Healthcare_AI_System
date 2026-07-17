import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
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

    const data = {
        labels: [
            "Mon",
            "Tue",
            "Wed",
            "Thu",
            "Fri",
            "Sat",
            "Sun",
        ],
        datasets: [
            {
                label: "Forecasted Patients",
                data: [520, 532, 540, 545, 550, 560, 565],
                borderColor: "#2563eb",
                backgroundColor: "rgba(37, 99, 235, 0.2)",
                tension: 0.4,
            },
        ],
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            title: {
                display: true,
                text: "Weekly Patient Demand Forecast",
            },
            legend: {
                position: "top",
            },
        },
    };

    return (
        <div style={{ height: "350px" }}>
            <Line data={data} options={options} />
        </div>
    );
}

export default ForecastChart;