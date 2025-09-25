// Import React Router components for navigation
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Import context providers for global state management
import { AuthProvider } from './contexts/AuthContext';
import { StudentProvider } from './contexts/StudentContext';

// Import layout and page components
import Layout from './components/Layout';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import AddStudentPage from './pages/AddStudentPage';
import StudentDetailsPage from './pages/StudentDetailsPage';
import AboutPage from './pages/AboutPage';
import ProtectedRoute from './components/ProtectedRoute';

/**
 * Main App Component
 * 
 * This is the root component of our Student Dashboard application.
 * It sets up the routing structure and wraps the entire app with context providers
 * for authentication and student data management.
 * 
 * Structure:
 * - AuthProvider: Manages user authentication state globally
 * - StudentProvider: Manages student data and CRUD operations globally
 * - Router: Enables client-side routing
 * - Routes: Defines all application routes
 */
function App() {
  return (
    // AuthProvider wraps the entire app to provide authentication context
    <AuthProvider>
      {/* StudentProvider manages student data across all components */}
      <StudentProvider>
        {/* Router enables navigation between different pages */}
        <Router>
          <Routes>
            {/* Public route - Login page (no authentication required) */}
            <Route path="/login" element={<LoginPage />} />
            
            {/* Layout route - wraps all protected pages with navigation */}
            <Route path="/" element={<Layout />}>
              {/* Dashboard - Home page showing all students */}
              <Route index element={
                <ProtectedRoute>
                  <DashboardPage />
                </ProtectedRoute>
              } />
              
              {/* Add Student page - Form to create new student */}
              <Route path="add" element={
                <ProtectedRoute>
                  <AddStudentPage />
                </ProtectedRoute>
              } />
              
              {/* Student Details page - View/Edit specific student by ID */}
              <Route path="student/:id" element={
                <ProtectedRoute>
                  <StudentDetailsPage />
                </ProtectedRoute>
              } />
              
              {/* About page - Information about the application */}
              <Route path="about" element={
                <ProtectedRoute>
                  <AboutPage />
                </ProtectedRoute>
              } />
            </Route>
            
            {/* Catch-all route - Redirect any unknown URLs to home */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Router>
      </StudentProvider>
    </AuthProvider>
  );
}

export default App;