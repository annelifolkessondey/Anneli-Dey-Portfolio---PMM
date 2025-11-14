import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import PortfolioPage from './pages/PortfolioPage';
import AboutPage from './pages/AboutPage';

// Color Palette inspired by user-provided images
// Background: #F7F4F2
// Text: #3B3632
// Muted Text: #7B5B4D
// Accent: #A97C67
// Accent Dark: #8B5E34

const App: React.FC = () => {
  return (
    <HashRouter>
      <div className="bg-[#F7F4F2] text-[#3B3632] min-h-screen flex flex-col antialiased">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/portfolio" element={<PortfolioPage />} />
            <Route path="/about" element={<AboutPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  );
};

export default App;