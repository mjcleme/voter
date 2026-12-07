import React, { useState } from 'react';
import userService from '../model/user.js';

export default function CandidateCard({ candidate }) {
  const [votedFor, setVotedFor] = useState(() => userService.votedFor(candidate.id));
  const [voteMessage, setVoteMessage] = useState('');

  function changeVote() {
    try {
      const accepted = userService.vote(candidate.id, !votedFor);
      const selected = userService.votedFor(candidate.id);
      setVotedFor(selected);
      setVoteMessage(accepted ? '' : 'You can vote for up to 3 entries. Remove a vote first.');
      if (accepted && selected) {
        new Audio('/ding.mp3').play().catch((error) => console.error('Unable to play vote sound:', error));
      }
    } catch (error) {
      setVoteMessage(error.message);
    }
  }

  return (
    <div className={`candidate-card${votedFor ? ' voted-for' : ''}`}>
      <span className={`ranking${candidate.ranking <= 3 ? ' top-rank' : ''}`}>
        {candidate.ranking}
      </span>
      {candidate.name} ({candidate.votes})
      <a className="site-link" href={candidate.url} target="_blank" rel="noopener noreferrer"
        aria-label={`Visit ${candidate.name}`}>
        <img src="/link.png" alt="" />
      </a>
      <button className="vote-button" type="button" aria-pressed={votedFor} onClick={changeVote}>
        {votedFor ? 'Remove vote' : 'Vote for this entry'}
      </button>
      {voteMessage && <p className="vote-message" role="status">{voteMessage}</p>}
    </div>
  );
}
