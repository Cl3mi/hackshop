import React, { createContext, useState, useEffect } from 'react';
import { jwtDecode } from "jwt-decode";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const token = localStorage.getItem('token');
    console.log("Initial token from localStorage:", token);

    if (token) {
      try {
        // Log the token parts to see if it has the correct format
        console.log("Token parts:", token.split('.'));

        // Decode the JWT token to check for validity
        const decodedToken = jwtDecode(token);
        localStorage.setItem("decoded", token);
        // Check token expiration
        const currentTime = Date.now() / 1000;
        if (decodedToken.exp < currentTime) {
          console.log("Token expired");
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
    console.log("No token found");
    return null;  // No token found, return null
  });

  const login = (userData) => {
    // Instead of generating a token client-side, you should receive a proper JWT from your backend
    // This is just for testing - you should remove this in production
    const header = { alg: 'HS256', typ: 'JWT' };
    const payload = { ...userData, exp: Math.floor(Date.now() / 1000) + 3600 }; // 1 hour expiration
    console.log(payload);
    // Create a proper JWT format (header.payload.signature)
    const encodedHeader = btoa(JSON.stringify(header));
    const encodedPayload = btoa(JSON.stringify(payload));
    const token = `${encodedHeader}.${encodedPayload}.fakesignature`;

    console.log("Setting token:", token);
    console.log("Token parts:", token.split('.'));

    localStorage.setItem('token', token);
    setUser(payload);
  };

  const logout = () => {
    console.log("Logging out, removing token");
    localStorage.removeItem('token');
    setUser(null);
  };

  useEffect(() => {
    const handleStorageChange = () => {
      const token = localStorage.getItem('token');
      console.log("Storage event detected, token:", token);

      if (token) {
        try {
          // Decode the JWT token to check for validity
          const decodedToken = jwtDecode(token);
          const currentTime = Date.now() / 1000;
          if (decodedToken.exp < currentTime) {
            console.log("Token expired during storage event");
            localStorage.removeItem('token');
            setUser(null); // Token expired, clear the token
          } else {
            setUser(decodedToken);
          }
        } catch (error) {
          console.error('Invalid token during storage event:', error);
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
