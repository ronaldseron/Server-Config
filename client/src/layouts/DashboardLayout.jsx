import { Outlet, Link } from "react-router-dom";
import { useState, useEffect } from "react";

const DashboardLayout = () => {
    const [serverStatus, setServerStatus] = useState("Connecting...");

    useEffect(() => {
        fetch('/api/test-db')
          .then(response => response.json())
          .then(data => {
            setServerStatus(data.success ? 'Connected' : 'Failed to connect');
          })
          .catch(err => {
            setServerStatus('Error: ' + err.message);
          });
      }, []);
      
    return (
        <div className="dashboard-layout">
            <header className="bg-gray-800 text-white py-4">
                <div className="container mx-auto px-4 flex justify-between items-center">
                    <h1 className="text-2xl font-bold">Resume Builder</h1>
                    <nav>
                    <ul className="flex space-x-4">
                        <li><Link to="/" className="hover:text-blue-300">Home</Link></li>
                        <li><Link to="/dashboard" className="hover:text-blue-300">Dashboard</Link></li>
                    </ul>
                    </nav>
                </div>
            </header>
            <div className="container mx-auto p-4">
                <div className="bg-gray-100 p-2 rounded text-sm mb-4">
                    <p>Server Status: {serverStatus}</p>
                </div>
                <main>
                    <Outlet />
                </main>
            </div>
        </div>
    )
}

export default DashboardLayout;