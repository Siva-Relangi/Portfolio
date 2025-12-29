import { useState } from "react";
import logo from "../assets/logo.png";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const navItems = ["Home", "About", "Projects", "Skills", "Contact"];

  const handleNavClick = () => {
    setOpen(false);
  };

  return (
    <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md shadow-sm z-50 border-b border-gray-100" role="navigation" aria-label="Main navigation">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center">
            <a href="#home" className="flex items-center group" aria-label="Go to home">
              <img
                src={logo}
                alt="SR Logo"
                className="h-20 w-20 object-contain transition-transform duration-300 group-hover:scale-110"
              />
            </a>
          </div>

          {/* Desktop Nav */}
          <ul className="hidden md:flex space-x-8 font-medium text-gray-700">
            {navItems.map((item) => (
              <li key={item}>
                <a
                  href={`#${item.toLowerCase()}`}
                  className="relative hover:text-blue-600 transition-colors duration-300 focus:outline-none rounded px-2 py-1 group"
                  aria-label={`Navigate to ${item} section`}
                >
                  {item}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 transition-all duration-300 group-hover:w-full"></span>
                </a>
              </li>
            ))}
          </ul>

          {/* Resume Button (Desktop) */}
          <a
            href="https://drive.google.com/file/d/1B8-KLT7pvVgQC1k8FkDZyFgU_mRsnqag/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-block bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-5 py-2 rounded-lg transition-all duration-300 font-medium focus:outline-none shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
            aria-label="View resume in new tab"
          >
            View Resume
          </a>

          {/* Hamburger Button (Mobile) */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-gray-700 focus:outline-none rounded p-2"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? (
              <span className="text-2xl" aria-hidden="true">✕</span>
            ) : (
              <span className="text-2xl" aria-hidden="true">☰</span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div id="mobile-menu" className="md:hidden bg-white/95 backdrop-blur-md shadow-lg border-t border-gray-100 animate-slide-down">
          <ul className="flex flex-col items-center space-y-4 py-6 font-medium text-gray-700">
            {navItems.map((item) => (
              <li key={item}>
                <a
                  href={`#${item.toLowerCase()}`}
                  onClick={handleNavClick}
                  className="hover:text-blue-600 transition-colors duration-300 focus:outline-none rounded px-4 py-2 hover:bg-blue-50 w-full text-center"
                  aria-label={`Navigate to ${item} section`}
                >
                  {item}
                </a>
              </li>
            ))}

            <li className="w-full px-4">
              <a
                href="https://drive.google.com/file/d/1B8-KLT7pvVgQC1k8FkDZyFgU_mRsnqag/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-6 py-2 rounded-lg transition-all duration-300 focus:outline-none text-center shadow-md hover:shadow-lg"
                aria-label="View resume in new tab"
              >
                View Resume
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
