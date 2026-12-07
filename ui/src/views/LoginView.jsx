import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import userService from '../model/user.js';
import BouncyBall from '../components/BouncyBall.jsx';

export default function LoginView() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;
    userService.user().then((user) => {
      if (active) setEmail(user.email);
    }).catch((err) => {
      if (active) setError(err.message);
    });
    return () => { active = false; };
  }, []);

  async function login(event) {
    event.preventDefault();
    setError('');
    setLoggingIn(true);
    try {
      await userService.login(email);
      navigate('/voter');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoggingIn(false);
    }
  }

  return (
    <div className="login">
      <form onSubmit={login}>
        <fieldset>
          <legend>Email</legend>
          <input aria-label="Email" value={email} onChange={(event) => setEmail(event.target.value)}
            placeholder="you@email.com" />
          <button type="submit" disabled={!email || loggingIn}>
            {loggingIn ? 'Logging in...' : 'Login'}
          </button>
          {error && <div className="error" role="alert">{error}</div>}
        </fieldset>
      </form>
      <BouncyBall />
    </div>
  );
}
