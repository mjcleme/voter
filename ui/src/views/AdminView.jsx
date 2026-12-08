import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import userService from '../model/user.js';
import LogoutButton from '../components/LogoutButton.jsx';
import candidateService from '../model/candidate.js';

export default function AdminView() {
  const [authorized, setAuthorized] = useState(false);
  const [error, setError] = useState('');
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const [uploadSuccess, setUploadSuccess] = useState('');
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

  useEffect(() => {
    if (!authorized) return;
    
    let active = true;
    setLoading(true);
    candidateService.candidates().then((data) => {
      if (active) {
        setCandidates(data);
        setLoading(false);
      }
    }).catch((err) => {
      if (active) {
        setError(err.message);
        setLoading(false);
      }
    });

    const unsubscribe = candidateService.onupdate((updatedCandidate) => {
      if (active) {
        setCandidates((prev) =>
          prev.map((c) => (c.id === updatedCandidate.id ? updatedCandidate : c))
        );
      }
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, [authorized]);

  const handleFileUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setUploadError('');
    setUploadSuccess('');

    try {
      const fileContent = await file.text();
      const data = JSON.parse(fileContent);

      if (!data.candidate || !Array.isArray(data.candidate)) {
        throw new Error('Invalid file format. Expected {"candidate": [...]}');
      }

      const response = await fetch('/api/candidate', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error('Failed to upload candidates');
      }

      const result = await response.json();
      setUploadSuccess(`Successfully uploaded ${result.length} candidate(s)`);

      const updatedCandidates = await candidateService.candidates();
      setCandidates(updatedCandidates);
    } catch (err) {
      setUploadError(err.message);
    }

    event.target.value = '';
  };

  const handleDownloadVotes = () => {
    const voteData = {
      timestamp: new Date().toISOString(),
      totalCandidates: candidates.length,
      candidates: candidates.map((c) => ({
        id: c.id,
        name: c.name,
        ranking: c.ranking || null,
        votes: c.votes,
      })),
    };

    const jsonString = JSON.stringify(voteData, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `votes_${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  if (error) return <p role="alert">{error} <Link to="/">Return to login</Link></p>;

  if (!authorized) {
    return <p><Link to="/">Return to login</Link></p>;
  }

  return (
    <div className="admin">
      <LogoutButton />
      <h1>Admin Dashboard</h1>

      <section className="upload-section">
        <h2>Upload Candidates</h2>
        <div className="upload-controls">
          <input
            type="file"
            accept=".json"
            onChange={handleFileUpload}
            id="candidate-file"
          />
          <label htmlFor="candidate-file">Choose JSON file</label>
        </div>
        {uploadError && <p className="error">{uploadError}</p>}
        {uploadSuccess && <p className="success">{uploadSuccess}</p>}
      </section>

      <section className="votes-section">
        <div className="votes-header">
          <h2>Candidate Vote Totals</h2>
          {candidates.length > 0 && (
            <button onClick={handleDownloadVotes} className="download-btn">
              Download Results
            </button>
          )}
        </div>
        {loading ? (
          <p>Loading candidates...</p>
        ) : candidates.length === 0 ? (
          <p>No candidates loaded. Upload a JSON file to get started.</p>
        ) : (
          <table className="votes-table">
            <thead>
              <tr>
                <th>Rank</th>
                <th>Name</th>
                <th>Votes</th>
              </tr>
            </thead>
            <tbody>
              {candidates.map((candidate) => (
                <tr key={candidate.id}>
                  <td>{candidate.ranking || '-'}</td>
                  <td>{candidate.name}</td>
                  <td>{candidate.votes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}
