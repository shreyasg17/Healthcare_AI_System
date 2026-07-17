import React from "react";
import Sidebar from "../components/Sidebar";
import AIInsights from "../components/AIInsights";
import "../index.css";

function Analytics() {
    return (
        <div className="container">
            <div className="sidebar">
                <Sidebar />
            </div>

            <div className="content">
                <h1>Analytics</h1>

                <div className="card">
                    <AIInsights />
                </div>

                <div className="cards">
                    <div className="card">
                        <h3>Bed Utilization</h3>
                        <p>75%</p>
                    </div>

                    <div className="card">
                        <h3>ICU Utilization</h3>
                        <p>82%</p>
                    </div>

                    <div className="card">
                        <h3>Doctor Utilization</h3>
                        <p>68%</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Analytics;