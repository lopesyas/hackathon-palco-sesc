import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import LandingPage from './pages/LandingPage';
import ChatPage from './pages/ChatPage';
import MapPage from './pages/MapPage';
import DashboardPage from './pages/DashboardPage';
import PulsoPage from './pages/PulsoPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Landing has its own full-bleed layout */}
        <Route path="/" element={<LandingPage />} />

        {/* Chat has no header/footer — immersive */}
        <Route path="/cadastrar" element={<ChatPage />} />

        {/* Map with standard layout */}
        <Route
          path="/mapa"
          element={
            <>
              <Header variant="sesc" />
              <main style={{ minHeight: '100vh', paddingTop: '72px' }}>
                <MapPage />
              </main>
            </>
          }
        />

        {/* Pages with standard layout */}
        <Route
          path="/inicio"
          element={
            <>
              <Header variant="sesc" />
              <main style={{ minHeight: '100vh', paddingTop: '72px' }}>
                <DashboardPage />
              </main>
            </>
          }
        />
        <Route
          path="/pulso"
          element={
            <>
              <Header variant="sesc" />
              <main style={{ minHeight: '100vh', paddingTop: '72px' }}>
                <PulsoPage />
              </main>
            </>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
