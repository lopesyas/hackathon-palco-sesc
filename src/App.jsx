import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import LandingPage from './pages/LandingPage';
import ChatPage from './pages/ChatPage';
import MapPage from './pages/MapPage';
import ValidationPage from './pages/ValidationPage';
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

        {/* Map is fullscreen — minimal chrome */}
        <Route path="/mapa" element={<MapPage />} />

        {/* Pages with standard layout */}
        <Route
          path="/validar/:id"
          element={
            <>
              <Header />
              <main style={{ minHeight: '100vh', paddingTop: '72px' }}>
                <ValidationPage />
              </main>
              <Footer />
            </>
          }
        />
        <Route
          path="/dashboard"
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
