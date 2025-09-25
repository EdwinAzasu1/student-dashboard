import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Navbar = () => {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!isAuthenticated) return null;

  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="text-xl font-bold hover:text-blue-200 transition-colors">
            Student Dashboard
          </Link>
          <div className="flex space-x-6">
            <Link 
              to="/" 
              className="hover:text-blue-200 transition-colors px-3 py-2 rounded-md hover:bg-blue-700"
            >
              Home
            </Link>
            <Link 
              to="/add" 
              className="hover:text-blue-200 transition-colors px-3 py-2 rounded-md hover:bg-blue-700"
            >
              Add Student
            </Link>
            <Link 
              to="/about" 
              className="hover:text-blue-200 transition-colors px-3 py-2 rounded-md hover:bg-blue-700"
            >
              About
            </Link>
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-md transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;