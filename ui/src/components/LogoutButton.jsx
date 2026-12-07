import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import userService from '../model/user.js';

export default function LogoutButton() {
  const [loggingOut, setLoggingOut] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  async function logout() {
    setError('');
    setLoggingOut(true);
    try {
      await userService.logout();
      navigate('/', { replace: true });
    } catch (err) {
      setError(err.message);
      setLoggingOut(false);
    }
  }

  return (
    <div className="logout">
      <button type="button" onClick={logout} disabled={loggingOut}>
        {loggingOut ? 'Logging out...' : 'Log out'}
      </button>
      {error && <p className="error" role="alert">{error}</p>}
    </div>
  );
}
