import React, { useEffect, useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import api from './api.js';
import LoginView from './views/LoginView.jsx';
import VoterView from './views/VoterView.jsx';
import AdminView from './views/AdminView.jsx';

export default function App() {
  const [connected, setConnected] = useState(false);

  useEffect(() => api.onconnected(setConnected), []);

  return (
    <>
      <header>Connected: {String(connected)}</header>
      <Routes>
        <Route path="/" element={<LoginView />} />
        <Route path="/voter" element={<VoterView />} />
        <Route path="/admin" element={<AdminView />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
