import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import BackgroundBlurs from './components/BackgroundBlurs';
import Home from './pages/Home';
import Masterclasses from './pages/Masterclasses';
import Register from './pages/Register';

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/masterclasses" element={<Masterclasses />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#030712] text-slate-100 overflow-x-hidden selection:bg-blue-500/30 font-sans">
        <BackgroundBlurs />
        <Navbar />
        <main className="max-w-7xl mx-auto px-6 py-28 relative z-10">
          <AnimatedRoutes />
        </main>
      </div>
    </Router>
  );
}