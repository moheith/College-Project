import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import MapView from './pages/MapView';
import FeedView from './pages/FeedView';
import ProfileView from './pages/ProfileView';
import UploadView from './pages/UploadView';
import AuraDetailsView from './pages/AuraDetailsView';
import LandingView from './pages/LandingView';
import Navbar from './components/Navbar';
import ScrollToTop from './components/ScrollToTop';

function AppLayout() {
  const location = useLocation();
  const isLandingPage = location.pathname === '/';

  return (
    <div className="flex flex-col min-h-screen bg-brand-dark" style={{ minHeight: '100vh', width: '100vw' }}>
      <div className="flex-1 overflow-y-auto w-full h-full relative z-10">
        <Routes>
          <Route path="/" element={<LandingView />} />
          <Route path="/map" element={<MapView />} />
          <Route path="/community" element={<FeedView />} />
          <Route path="/profile" element={<ProfileView />} />

          {/* Modal/Full Screen routes */}
          <Route path="/upload" element={<UploadView />} />
          <Route path="/aura/:id" element={<AuraDetailsView />} />
        </Routes>
      </div>

      {/* Global Background ambient glow for all pages except landing */}
      {!isLandingPage && (
         <div className="fixed inset-0 pointer-events-none z-0">
            <div className="absolute top-[-20%] left-[-10%] w-[50vh] h-[50vh] bg-brand-purple/10 rounded-full blur-[120px]" />
            <div className="absolute bottom-[-20%] right-[-10%] w-[50vh] h-[50vh] bg-brand-teal/10 rounded-full blur-[120px]" />
         </div>
      )}

      {/* Only show Navbar on main tabs (excluding landing) */}
      <Routes>
        <Route path="/map" element={<Navbar />} />
        <Route path="/community" element={<Navbar />} />
        <Route path="/profile" element={<Navbar />} />
      </Routes>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AppLayout />
    </BrowserRouter>
  );
}
