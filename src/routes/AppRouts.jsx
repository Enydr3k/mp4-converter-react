import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import GradeCalculator from "../pages/GradeCalculator";
import TimeCalculator from "../pages/TimeCalculator";

const AppRoutes = () => {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/grade-calculator" element={<GradeCalculator />} />
            <Route path="/time-calculator" element={<TimeCalculator />} />
        </Routes>
    );
};

export default AppRoutes;
