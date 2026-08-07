import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MapView from './pages/MapView';
import FeedView from './pages/FeedView';
import ProfileView from './pages/ProfileView';
import UploadView from './pages/UploadView';
import AuraDetailsView from './pages/AuraDetailsView';
import Navbar from './components/Navbar';
import ScrollToTop from './components/ScrollToTop';

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen bg-brand-dark" style={{ minHeight: '100vh', width: '100vw' }}>
        <div className="flex-1 overflow-y-auto w-full h-full">
          <Routes>
            <Route path="/" element={<MapView />} />
            <Route path="/community" element={<FeedView />} />
            <Route path="/profile" element={<ProfileView />} />

            {/* Modal/Full Screen routes */}
            <Route path="/upload" element={<UploadView />} />
            <Route path="/aura/:id" element={<AuraDetailsView />} />
          </Routes>
        </div>

        {/* Only show Navbar on main tabs */}
        <Routes>
          <Route path="/" element={<Navbar />} />
          <Route path="/community" element={<Navbar />} />
          <Route path="/profile" element={<Navbar />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}