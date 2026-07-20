import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";

function Reports() {

    const [alerts, setAlerts] = useState([]);

    useEffect(() => {

        fetch("http://127.0.0.1:8000/alerts")
            .then((res) => res.json())
            .then((data) => {

                setAlerts(
                    data.alerts || []
                );

            })
            .catch((err) => {

                console.log(err);

                setAlerts([]);
            });

    }, []);

    return (

        <div className="container">

            <div className="sidebar">
                <Sidebar />
            </div>

            <div className="content">

                <h1>Reports & Alerts</h1>

                <div className="report-card">

                    {
                        alerts.length === 0 ?

                            (
                                <p>
                                    No alerts available.
                                    Please upload a dataset.
                                </p>
                            )

                            :

                            (
                                alerts.map(
                                    (
                                        alert,
                                        index
                                    ) => (

                                        <p key={index}>
                                            ⚠ {alert}
                                        </p>

                                    )
                                )
                            )
                    }

                </div>

                <div
                    style={{
                        marginTop: "20px"
                    }}
                >

                    <button
                        onClick={() =>
                            window.open(
                                "http://127.0.0.1:8000/download-pdf"
                            )
                        }
                    >
                        Download PDF
                    </button>

                    <button
                        onClick={() =>
                            window.open(
                                "http://127.0.0.1:8000/download-csv"
                            )
                        }
                    >
                        Download CSV
                    </button>

                </div>

            </div>

        </div>
    );
}

export default Reports;