import { Link, Outlet } from "react-router";

 
function AppLayout ()
{
    return (
        <div className="min-h-screen flex flex-col">
            {/* Header / Navbar */ }
            <header className="bg-gray-800 text-white p-4">
                <nav className="flex gap-4">
                    <Link to="/" className="hover:underline">Home</Link>
                    <Link to="/about" className="hover:underline">About</Link>
                    <Link to="/guitar" className="hover:underline">Guitar</Link>
                </nav>
            </header>

            {/* Main Content */ }
            <main className="flex-1 p-6">
                <Outlet />
            </main>

            {/* Footer */ }
            <footer className="bg-gray-100 text-center p-4">
                <p className="text-sm text-gray-500">© 2025 My App</p>
            </footer>
        </div>
    );
}

export default AppLayout;
