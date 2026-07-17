import { Link } from "react-router-dom";

function Sidebar() {
    return (
        <div>
            <h2>Healthcare AI</h2>

            <hr />

            <ul>
                <li><Link to="/">🏠 Dashboard</Link></li>
                <li><Link to="/forecasting">📈 Forecasting</Link></li>
                <li><Link to="/analytics">📊 Analytics</Link></li>
                <li><Link to="/reports">📄 Reports</Link></li>
                <li><Link to="/about">ℹ About</Link></li>
            </ul>
        </div>
    );
}

export default Sidebar;