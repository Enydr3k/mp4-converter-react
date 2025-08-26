import './index.css'
import { BrowserRouter as Router } from "react-router-dom";
import Header from "./components/Header.jsx";
import AppRoutes from "./routes/AppRouts.jsx";


export default function App() {
    return (
        <Router>
            <div className="min-h-screen bg-gray-900 text-white">
                <Header />
                <AppRoutes />
            </div>
        </Router>
    )
}
