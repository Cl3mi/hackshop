import React, { useState, useEffect } from 'react';
import { useAuth } from '../Header/User/AuthContext';
import Celebrate from '../Buttons/Celebrate';

export function Admin() {
  const { user } = useAuth();
  const [userGroup, setUserGroup] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUserGroup = async () => {
      setLoading(true); // Start loading whenever `user` changes

      if (!user || !user.username) {
        setError({
          message: 'Please Log in to use all features.',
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
          body: JSON.stringify({ username: user.username }),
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
          className: 'error-message', // Use the same CSS class
        });
      } finally {
        setLoading(false);
      }
    };

    fetchUserGroup();
  }, [user]);

  console.log('User:', user);
  console.log('UserGroup:', userGroup);
  console.log('Loading:', loading);
  console.log('Error:', error);

  if (loading) return <p>Loading...</p>;

  if (error) {
    return (
      <p className={error.className}>
        {error.message}
      </p>
    );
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
