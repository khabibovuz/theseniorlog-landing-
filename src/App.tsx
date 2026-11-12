import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { LandingPage } from './pages/LandingPage';

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/ru" replace />} />
        <Route path="/ru/*" element={<LandingPage lang="ru" />} />
        <Route path="/uz/*" element={<LandingPage lang="uz" />} />
        <Route path="/en/*" element={<LandingPage lang="en" />} />
        <Route path="*" element={<Navigate to="/ru" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
