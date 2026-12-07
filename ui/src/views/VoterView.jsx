import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import userService from '../model/user.js';
import candidateService from '../model/candidate.js';
import CandidateCard from '../components/CandidateCard.jsx';
import BouncyBall from '../components/BouncyBall.jsx';
import LogoutButton from '../components/LogoutButton.jsx';

export default function VoterView() {
  const [candidates, setCandidates] = useState([]);
  const [error, setError] = useState('');
  const [email, setEmail] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;
    const unsubscribe = candidateService.onupdate((candidate) => {
      if (active) {
        setCandidates((current) => current.map((item) =>
          item.id === candidate.id ? { ...candidate } : item
        ));
      }
    });

    async function load() {
      try {
        const user = await userService.user();
        if (!active) return;
        if (!userService.loggedIn) {
          navigate('/', { replace: true });
          return;
        }
        setEmail(user.email);
        const entries = await candidateService.candidates();
        if (active) setCandidates(entries.map((entry) => ({ ...entry })));
      } catch (err) {
        if (active) setError(err.message);
      }
    }
    load();
    return () => {
      active = false;
      unsubscribe();
    };
  }, [navigate]);

  return (
    <div className="home">
      <div className="candidates">
        <div>
          {email && (
            <div className="session-controls">
              <span>Signed in as {email}</span>
              <LogoutButton />
            </div>
          )}
          <p className="voting-help">Choose up to 3 entries. You can change your votes at any time.</p>
          {error && <p className="error" role="alert">{error} <Link to="/">Return to login</Link></p>}
          <ul>
            {candidates.map((candidate) => (
              <li key={candidate.id}><CandidateCard candidate={candidate} /></li>
            ))}
          </ul>
        </div>
      </div>
      <BouncyBall />
    </div>
  );
}
