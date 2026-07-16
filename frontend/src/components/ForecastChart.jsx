import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Tooltip,
    Legend
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Tooltip,
    Legend
);

function ForecastChart() {

    const data = {
        labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        datasets: [
            {
                label: "Forecasted Patients",
                data: [520, 532, 540, 545, 550, 560, 565],
                borderColor: "#2563eb",
                tension: 0.4
            }
        ]
    };

    return (
        <div style={{ height: "300px" }}>
            <Line
                data={data}
                options={{
                    responsive: true,
                    maintainAspectRatio: false
                }}
            />
        </div>
    );
}

export default ForecastChart;