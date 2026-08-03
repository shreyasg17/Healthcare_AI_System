import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Upload from "./pages/Upload";
import Forecasting from "./pages/Forecasting";
import Analytics from "./pages/Analytics";
import Reports from "./pages/Reports";
import About from "./pages/About";

import { ThemeProvider } from "./ThemeContext";

function App() {

    return (
        <ThemeProvider>

            <BrowserRouter>

                <Routes>

                    <Route
                        path="/"
                        element={<Dashboard />}
                    />

                    <Route
                        path="/upload"
                        element={<Upload />}
                    />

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

        </ThemeProvider>
    );
}

export default App;