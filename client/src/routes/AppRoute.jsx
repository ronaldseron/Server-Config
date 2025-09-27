import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from '../pages/HomePage';
import ResumePage from '../pages/ResumePage';
import DashboardLayout from '../layouts/DashboardLayout';
import PublicLayout from '../layouts/PublicLayout';

const AppRoutes = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<PublicLayout/>} />
                <Route path="/resume" element={<ResumePage/>} />
                <Route path="/dashboard" element={<DashboardLayout/>} />
            </Routes>
        </BrowserRouter>
    )
}

export default AppRoutes;