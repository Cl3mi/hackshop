import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from './AuthContext.jsx';
import './style.scss';
import { backendUrl } from '../../../backendurl.jsx'

const Login = () => {
  const { user, login, logout } = useAuth(); // Include logout here
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  const loginRef = useRef(null);

  const handleToggle = () => {
    setIsOpen(!isOpen);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (loginRef.current && !loginRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`${backendUrl}/api/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (response.ok) {
        console.log('Login successful:', data);
        login({ username: data.user.username, group: data.user.groups });
      } else {
        alert(`Error: ${data.error}`);
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  // Don't show login form if user is already logged in
  if (user) {
    return (
      <div className="login_logged-in">
        <p>Welcome, <b>{user.username}</b>!</p>
        <button className="login_logout" onClick={logout}>Log Out</button>
      </div>
    );
  }

  return (
    <div className="login-container">
      <svg
        className="user-icon"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        onClick={handleToggle}
      >
        <circle cx="12" cy="8" r="4" stroke="black" strokeWidth="2" />
        <path d="M4 20C4 16.6863 6.68629 14 10 14H14C17.3137 14 20 16.6863 20 20" stroke="black" strokeWidth="2" />
      </svg>

      {isOpen && (
        <div className="login-form" ref={loginRef}>
          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label htmlFor="username">Username:</label>
              <input
                type="text"
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="password">Password:</label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <button type="submit">Login</button>
          </form>
        </div>
      )}
    </div>
  );
};

export default Login;
