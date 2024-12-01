import React, { createContext, useState, useEffect } from 'react';
import * as jwtDecode from 'jwt-decode';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        // Decode the JWT token to check for validity
        const decodedToken = jwt_decode(token);
        
        // Check token expiration (if using JWT)
        const currentTime = Date.now() / 1000;
        if (decodedToken.exp < currentTime) {
          localStorage.removeItem('token');
          return null;  // Token expired, clear the token
        }
        
        return decodedToken; // Return decoded user data if valid
      } catch (error) {
        console.error('Invalid token:', error);
        localStorage.removeItem('token');
        return null;  // If token is invalid, clear it
      }
    }
    return null;  // No token found, return null
  });

  const login = (userData) => {
    // Generate JWT token (make sure to generate it on the backend)
    const token = btoa(JSON.stringify(userData)); // This is weak token encoding for testing purposes
    localStorage.setItem('token', token);
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  useEffect(() => {
    const handleStorageChange = () => {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          // Decode the JWT token to check for validity
          const decodedToken = jwt_decode(token);
          const currentTime = Date.now() / 1000;
          if (decodedToken.exp < currentTime) {
            localStorage.removeItem('token');
            setUser(null); // Token expired, clear the token
          } else {
            setUser(decodedToken);
          }
        } catch (error) {
          console.error('Invalid token:', error);
          localStorage.removeItem('token');
          setUser(null); // Invalid token, clear it
        }
      } else {
        setUser(null); // No token, clear user
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return React.useContext(AuthContext);
}
