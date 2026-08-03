import { NavLink } from "react-router-dom";
import { useTheme } from "../ThemeContext";

function Sidebar() {

    const {
        theme,
        toggleTheme
    } = useTheme();

    return (
        <div className="sidebar-inner">

            <h2>
                Healthcare AI
            </h2>

            <hr />

            <ul>

                <li>
                    <NavLink
                        to="/"
                        className={({ isActive }) =>
                            isActive
                                ? "sidebar-link active"
                                : "sidebar-link"
                        }
                    >
                        🏠 Dashboard
                    </NavLink>
                </li>

                <li>
                    <NavLink
                        to="/upload"
                        className={({ isActive }) =>
                            isActive
                                ? "sidebar-link active"
                                : "sidebar-link"
                        }
                    >
                        📤 Upload Dataset
                    </NavLink>
                </li>

                <li>
                    <NavLink
                        to="/forecasting"
                        className={({ isActive }) =>
                            isActive
                                ? "sidebar-link active"
                                : "sidebar-link"
                        }
                    >
                        📈 Forecasting
                    </NavLink>
                </li>

                <li>
                    <NavLink
                        to="/analytics"
                        className={({ isActive }) =>
                            isActive
                                ? "sidebar-link active"
                                : "sidebar-link"
                        }
                    >
                        📊 Analytics
                    </NavLink>
                </li>

                <li>
                    <NavLink
                        to="/reports"
                        className={({ isActive }) =>
                            isActive
                                ? "sidebar-link active"
                                : "sidebar-link"
                        }
                    >
                        📄 Reports
                    </NavLink>
                </li>

                <li>
                    <NavLink
                        to="/about"
                        className={({ isActive }) =>
                            isActive
                                ? "sidebar-link active"
                                : "sidebar-link"
                        }
                    >
                        ℹ About
                    </NavLink>
                </li>

            </ul>


            <div className="theme-section">

                <button
                    className="theme-toggle"
                    onClick={toggleTheme}
                >

                    {theme === "light"
                        ? "🌙 Dark Mode"
                        : "☀️ Light Mode"}

                </button>

            </div>

        </div>
    );
}

export default Sidebar;