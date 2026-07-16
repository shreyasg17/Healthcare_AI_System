import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import "./Dashboard.css";

function Dashboard() {
    return (
        <div className="container">

            <div className="sidebar">
                <Sidebar />
            </div>

            <div className="content">

                <Navbar />

                <h1>
                    AI-Based Healthcare Resource Demand
                </h1>

                <h2>
                    Forecasting & Optimization System
                </h2>

                <hr />

                <h2>Current Status</h2>

                <div className="cards">

                    <div className="card">
                        <h3>Total Patients</h3>
                        <p>742</p>
                    </div>

                    <div className="card">
                        <h3>Demand Level</h3>
                        <p>HIGH</p>
                    </div>

                    <div className="card">
                        <h3>Required Beds</h3>
                        <p>148</p>
                    </div>

                    <div className="card">
                        <h3>Required Doctors</h3>
                        <p>32</p>
                    </div>

                    <div className="card">
                        <h3>Required Medicine</h3>
                        <p>6500</p>
                    </div>

                </div>

                <hr />

                <h2>Demand Forecasting</h2>

                <div className="cards">

                    <div className="card">
                        <h3>Tomorrow</h3>
                        <p>532 Patients</p>
                    </div>

                    <div className="card">
                        <h3>Next Week</h3>
                        <p>545 Patients</p>
                    </div>

                    <div className="card">
                        <h3>Next Month</h3>
                        <p>560 Patients</p>
                    </div>

                </div>

                <hr />

                <h2>AI Insights</h2>

                <div className="card">

                    <ul>
                        <li>Increase ICU capacity.</li>
                        <li>Allocate additional doctors.</li>
                        <li>Restock medicines immediately.</li>
                        <li>Prepare emergency response team.</li>
                    </ul>

                </div>

                <hr />

                <h2>Alerts</h2>

                <div className="card">

                    <p>⚠ High Demand Predicted</p>
                    <p>⚠ ICU Capacity Running Low</p>
                    <p>⚠ Medicine Stock Alert</p>

                </div>

            </div>

        </div>
    );
}

export default Dashboard;