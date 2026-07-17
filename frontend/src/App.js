import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Forecasting from "./pages/Forecasting";
import Analytics from "./pages/Analytics";
import Reports from "./pages/Reports";
import About from "./pages/About";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Dashboard />} />

                <Route
                    path="/forecasting"
                    element={<Forecasting />}
                />

                <Route
                    path="/analytics"
                    element={<Analytics />}
                />

                <Route
                    path="/reports"
                    element={<Reports />}
                />

                <Route
                    path="/about"
                    element={<About />}
                />
            </Routes>
        </BrowserRouter>
    );
}

export default App;