import React from "react";
import Sidebar from "../components/Sidebar";

function About() {

    return (

        <div className="container">

            <div className="sidebar">

                <Sidebar />

            </div>

            <div className="content">

                <h1>
                    About Project
                </h1>

                <div className="about-card">

                    <h2>
                        Healthcare AI System
                    </h2>

                    <br />

                    <p>

                        This project is an
                        AI-Based Healthcare
                        Resource Demand
                        Forecasting &
                        Optimization System.

                    </p>

                    <p>

                        The system predicts
                        healthcare demand and
                        optimizes resources
                        such as beds, doctors,
                        and medicines using
                        Machine Learning.

                    </p>

                    <p>

                        Future patient demand
                        is forecasted using
                        Time Series Forecasting
                        techniques.

                    </p>

                    <p>

                        Technologies Used:

                    </p>

                    <ul>

                        <li>React JS</li>

                        <li>FastAPI</li>

                        <li>Python</li>

                        <li>Machine Learning</li>

                        <li>Prophet</li>

                        <li>Chart.js</li>

                        <li>Pandas</li>

                    </ul>

                    <br />

                    <p>

                        Developed By:
                        Shreyas G , venkaetsh G , Prapul G p , Mahesh G

                    </p>

                    <p>

                        Information Science &
                        Engineering

                    </p>

                </div>

            </div>

        </div>
    );
}

export default About;