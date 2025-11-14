import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';

const NavLinks: React.FC<{ className?: string }> = ({ className }) => {
    const activeLinkClass = 'text-[#8B5E34] font-semibold';
    const inactiveLinkClass = 'text-[#3B3632] hover:text-[#8B5E34] transition-colors duration-300';

    return (
        <>
            <NavLink to="/" className={({ isActive }) => `${isActive ? activeLinkClass : inactiveLinkClass} ${className}`}>Home</NavLink>
            <NavLink to="/portfolio" className={({ isActive }) => `${isActive ? activeLinkClass : inactiveLinkClass} ${className}`}>Portfolio</NavLink>
            <NavLink to="/about" className={({ isActive }) => `${isActive ? activeLinkClass : inactiveLinkClass} ${className}`}>About</NavLink>
        </>
    );
};


const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#F7F4F2]/80 backdrop-blur-sm">
      <div className="container mx-auto px-6 py-4 flex justify-end items-center">
        <nav className="hidden md:flex items-center space-x-8">
          <NavLinks />
        </nav>
        <div className="md:hidden">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle menu">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}></path>
            </svg>
          </button>
        </div>
      </div>
      {isMenuOpen && (
        <div className="md:hidden bg-white">
          <nav className="flex flex-col items-center space-y-4 py-4">
             <NavLinks className="text-lg"/>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;