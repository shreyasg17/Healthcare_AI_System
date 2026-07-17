import React from "react";
import Sidebar from "../components/Sidebar";
import Alerts from "../components/Alerts";
import "../index.css";

function Reports() {
    return (
        <div className="container">
            <div className="sidebar">
                <Sidebar />
            </div>

            <div className="content">
                <h1>Reports</h1>

                <div className="card">
                    <Alerts />
                </div>

                <button>Download PDF</button>
                <button>Download CSV</button>
            </div>
        </div>
    );
}

export default Reports;