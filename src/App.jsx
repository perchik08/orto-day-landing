import { Routes, Route } from 'react-router-dom';
import { CityProvider } from './context/CityContext';
import ScrollProgress from './components/layout/ScrollProgress';
import { useLenis } from './hooks/useLenis';
import Home from './pages/Home';
import ThankYou from './pages/ThankYou';

function AppShell() {
  useLenis();

  return (
    <>
      <ScrollProgress />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/thank-you" element={<ThankYou />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <CityProvider>
      <AppShell />
    </CityProvider>
  );
}
