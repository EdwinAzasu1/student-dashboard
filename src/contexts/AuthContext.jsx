// Import React hooks for context management and state
import { createContext, useContext, useState, useEffect } from 'react';

/**
 * Authentication Context
 * 
 * This context manages the authentication state throughout the application.
 * It provides login/logout functionality and persists authentication status
 * in localStorage so users stay logged in across browser sessions.
 */

// Create the authentication context
const AuthContext = createContext();

/**
 * Custom hook to use authentication context
 * 
 * This hook provides a convenient way to access authentication state and methods
 * from any component in the application. It includes error handling to ensure
 * the hook is only used within an AuthProvider.
 * 
 * @returns {Object} Authentication context value containing:
 *   - isAuthenticated: boolean indicating if user is logged in
 *   - login: function to authenticate user
 *   - logout: function to log out user
 */
export const useAuth = () => {
  const context = useContext(AuthContext);
  
  // Ensure hook is used within AuthProvider
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  
  return context;
};

/**
 * Authentication Provider Component
 * 
 * This component wraps the entire application and provides authentication
 * context to all child components. It manages login state, handles user
 * authentication, and persists login status in localStorage.
 * 
 * @param {Object} props - Component props
 * @param {ReactNode} props.children - Child components to wrap
 */
export const AuthProvider = ({ children }) => {
  /**
   * Authentication state
   * 
   * Initialize from localStorage to persist login across browser sessions.
   * The function passed to useState runs only once during initialization.
   */
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    // Check if user was previously authenticated
    return localStorage.getItem('isAuthenticated') === 'true';
  });

  /**
   * Login function
   * 
   * Validates user credentials against hardcoded values as specified
   * in the requirements. In a real application, this would make an
   * API call to a backend authentication service.
   * 
   * @param {string} username - User's username
   * @param {string} password - User's password
   * @returns {boolean} - True if login successful, false otherwise
   */
  const login = (username, password) => {
    // Check credentials against requirements: admin / quincy123#
    if (username === 'admin' && password === 'quincy123#') {
      // Set authenticated state
      setIsAuthenticated(true);
      
      // Persist authentication in localStorage
      localStorage.setItem('isAuthenticated', 'true');
      
      return true; // Login successful
    }
    
    return false; // Login failed
  };

  /**
   * Logout function
   * 
   * Clears authentication state and removes persistence from localStorage.
   * This effectively logs the user out and redirects them to login page.
   */
  const logout = () => {
    // Clear authentication state
    setIsAuthenticated(false);
    
    // Remove persistence from localStorage
    localStorage.removeItem('isAuthenticated');
  };

  /**
   * Context value object
   * 
   * This object contains all the authentication-related data and functions
   * that will be available to components consuming this context.
   */
  const value = {
    isAuthenticated,  // Current authentication status
    login,           // Function to log in
    logout          // Function to log out
  };

  // Provide the context value to all child components
  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};