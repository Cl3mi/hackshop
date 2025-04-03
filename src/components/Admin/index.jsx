import React, { useState, useEffect } from 'react';
import { useAuth } from '../Header/User/AuthContext';
import Celebrate from '../Buttons/Celebrate';
import * as jwtDecode from 'jwt-decode';
export function Admin() {
  const { user } = useAuth();
  const [userGroup, setUserGroup] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [username, setUsername] = useState(null);

  // Extract username from user or localStorage
  useEffect(() => {
    if (user && user.username) {
      setUsername(user.username);
    } else {
      // Fallback: Decode token from localStorage
      const token = localStorage.getItem('token');
      if (token) {
        try {
          const decodedToken = jwtDecode(token);
          if (decodedToken.username) {
            setUsername(decodedToken.username);
          }
        } catch (err) {
          console.error('Failed to decode token:', err);
        }
      }
    }
  }, [user]);

  useEffect(() => {
    const fetchUserGroup = async () => {
      setLoading(true);

      if (!username) {
        setError({
          message: 'Please log in to use all features.',
          className: 'login__error-message',
        });
        setLoading(false);
        return;
      }

      try {
        const response = await fetch('http://localhost:3000/api/user-group', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ username }),
        });

        if (!response.ok) {
          throw new Error('Failed to fetch user group');
        }

        const data = await response.json();
        setUserGroup(data.group);
        setError(null);
      } catch (err) {
        setError({
          message: err.message,
          className: 'error-message',
        });
      } finally {
        setLoading(false);
      }
    };

    if (username) {
      fetchUserGroup();
    }
  }, [username]);

  console.log('User:', user);
  console.log('Username:', username);
  console.log('UserGroup:', userGroup);
  console.log('Loading:', loading);
  console.log('Error:', error);

  if (loading) return <p>Loading...</p>;

  if (error) {
    return <p className={error.className}>{error.message}</p>;
  }

  return (
    <div>
      {userGroup === 'admin_group' ? (
        <Celebrate message="You have admin privileges." />
      ) : (
        <p>You do not have admin privileges.</p>
      )}
    </div>
  );
}
