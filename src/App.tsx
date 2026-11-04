import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';

import APIStatusPage from './pages/APIStatusPage';
import ExplorePage from './pages/ExplorePage';
import HomePage from './pages/HomePage';
import ProfilePage from './pages/ProfilePage';
import ReelsPage from './pages/ReelsPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/profile/:username" element={<ProfilePage />} />
        <Route path="/explore" element={<ExplorePage />} />
        <Route path="/reels" element={<ReelsPage />} />
        <Route path="/api-status" element={<APIStatusPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
