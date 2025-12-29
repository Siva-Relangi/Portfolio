import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  const roles = ["Full-Stack Developer", "Competitive Programmer"];
  const navItems = ["Home", "About", "Projects", "Skills", "Contact"];

  return (
    <footer className="bg-gradient-to-br from-gray-400 via-gray-400 to-gray-500 py-12 sm:py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full mix-blend-overlay filter blur-2xl"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full mix-blend-overlay filter blur-2xl"></div>
      
      <div className="max-w-5xl mx-auto text-center relative z-10">
        {/* Name */}
        <h3 className="text-xl sm:text-2xl font-bold text-white mb-6 drop-shadow-lg">
          Veera Siva Ramaraju Relangi
        </h3>

        {/* Social Icons */}
        <div className="flex justify-center gap-6 mb-6">
          <a
            href="mailto:sivaramarajurelangi@gmail.com"
            className="text-white hover:text-cyan-100 hover:scale-110 transition-all duration-300 focus:outline-none rounded-full p-3 bg-white/20 hover:bg-white/30 backdrop-blur-sm shadow-lg hover:shadow-xl"
            aria-label="Send me an email"
          >
            <FaEnvelope size={22} aria-hidden="true" />
          </a>

          <a
            href="https://github.com/Siva-Relangi"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-cyan-100 hover:scale-110 transition-all duration-300 focus:outline-none rounded-full p-3 bg-white/20 hover:bg-white/30 backdrop-blur-sm shadow-lg hover:shadow-xl"
            aria-label="Visit my GitHub profile"
          >
            <FaGithub size={22} aria-hidden="true" />
          </a>

          <a
            href="https://www.linkedin.com/in/veera-siva-rama-raju-relangi-2130ba259/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-cyan-100 hover:scale-110 transition-all duration-300 focus:outline-none rounded-full p-3 bg-white/20 hover:bg-white/30 backdrop-blur-sm shadow-lg hover:shadow-xl"
            aria-label="Visit my LinkedIn profile"
          >
            <FaLinkedin size={22} aria-hidden="true" />
          </a>
        </div>

        {/* Roles */}
        <p className="text-white/90 mb-6 font-medium">
          {roles.map((role, index) => (
            <span key={role}>
              {role}
              {index < roles.length - 1 && (
                <span className="mx-2 text-white/70" aria-hidden="true">|</span>
              )}
            </span>
          ))}
        </p>

        {/* Navigation Links */}
        <nav aria-label="Footer navigation">
          <ul className="flex justify-center flex-wrap gap-4 sm:gap-6 text-white/90 font-medium mb-6">
            {navItems.map((item) => (
              <li key={item}>
                <a
                  href={`#${item.toLowerCase()}`}
                  className="hover:text-white transition-colors duration-200 focus:outline-none rounded px-2 py-1 hover:bg-white/20"
                  aria-label={`Navigate to ${item} section`}
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Copyright */}
        <p className="text-sm text-white/80">
          © 2025 Veera Siva Ramaraju Relangi. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
