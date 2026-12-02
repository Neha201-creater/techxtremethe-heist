import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import LoadingScreen from './components/LoadingScreen';
import ParticleCanvas from './components/ParticleCanvas';
import Home from './pages/Home';
import Schedule from './pages/Schedule';
import Sponsors from './pages/Sponsors';
import ProblemStatement from './pages/ProblemStatement';
import FAQ from './pages/FAQ';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Register from './pages/Register';

function App() {
  const location = useLocation();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2200);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <LoadingScreen />;

  return (
    <>
      <ParticleCanvas />
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/"                  element={<Home />} />
          <Route path="/schedule"          element={<Schedule />} />
          <Route path="/sponsors"          element={<Sponsors />} />
          <Route path="/problem-statement" element={<ProblemStatement />} />
          <Route path="/faq"               element={<FAQ />} />
          <Route path="/contact"           element={<Contact />} />
          <Route path="/login"             element={<Login />} />
          <Route path="/register"          element={<Register />} />
        </Routes>
      </AnimatePresence>
    </>
  );
}

export default App;
