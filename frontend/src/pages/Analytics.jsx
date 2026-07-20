import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";

function Analytics() {

    const [insights, setInsights] = useState([]);

    useEffect(() => {

        fetch("http://127.0.0.1:8000/analytics")
            .then((res) => res.json())
            .then((data) => {

                setInsights(
                    data.insights || []
                );

            })
            .catch((err) => {

                console.log(err);

                setInsights([]);
            });

    }, []);

    return (
        <div className="container">

            <div className="sidebar">
                <Sidebar />
            </div>

            <div className="content">

                <h1>AI Insights</h1>

                <div className="analytics-card">

                    {
                        insights.length === 0 ?

                            (
                                <p>
                                    No insights available.
                                    Please upload a dataset.
                                </p>
                            )

                            :

                            (
                                insights.map(
                                    (item, index) => (

                                        <p key={index}>
                                            • {item}
                                        </p>

                                    )
                                )
                            )
                    }

                </div>

            </div>

        </div>
    );
}

export default Analytics;