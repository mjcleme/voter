import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import userService from '../model/user.js';
import LogoutButton from '../components/LogoutButton.jsx';

export default function AdminView() {
  const [authorized, setAuthorized] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;
    userService.user().then(() => {
      if (!active) return;
      if (userService.isAdmin) setAuthorized(true);
      else navigate('/', { replace: true });
    }).catch((err) => {
      if (active) setError(err.message);
    });
    return () => { active = false; };
  }, [navigate]);

  if (error) return <p role="alert">{error} <Link to="/">Return to login</Link></p>;
  return authorized ? <div className="admin"><LogoutButton /><h1>Secret Admin page</h1></div> : null;
}
