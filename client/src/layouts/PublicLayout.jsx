import { Outlet, Link } from "react-router-dom";

const PublicLayout = () => {
  return (
    <div className="public-layout">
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
        <main className="container mx-auto p-4">
            <Outlet />
        </main>
        <footer className="bg-gray-100 py-4 mt-8">
            <div className="container mx-auto px-4 text-center text-gray-600">
            &copy; {new Date().getFullYear()} Resume Builder
            </div>
        </footer>
    </div>
  )
}

export default PublicLayout;