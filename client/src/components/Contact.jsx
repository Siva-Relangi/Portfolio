import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";

const Contact = () => {
  return (
    <section id="contact" className="py-20 sm:py-24 lg:py-28 bg-gradient-to-b from-gray-50 to-white px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-20 left-0 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-10"></div>
      <div className="absolute bottom-20 right-0 w-96 h-96 bg-purple-100 rounded-full mix-blend-multiply filter blur-xl opacity-10"></div>

      <div className="max-w-5xl mx-auto text-center relative z-10">
        {/* Section Title */}
        <div className="mb-6">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Contact
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
        </div>

        {/* Subtitle */}
        <p className="text-gray-600 mb-10 sm:mb-12 max-w-xl mx-auto text-base sm:text-lg leading-relaxed">
          I'm always open to discussing new opportunities, collaborations, or
          projects. Feel free to reach out to me through any of the platforms
          below.
        </p>

        {/* Contact Links */}
        <div className="flex justify-center gap-4 sm:gap-6 flex-wrap">
          {/* Email */}
          <a
            href="mailto:sivaramarajurelangi@gmail.com"
            className="flex items-center gap-3 bg-white hover:bg-blue-50 text-gray-700 hover:text-blue-600 transition-all duration-300 focus:outline-none rounded-lg px-6 py-3 shadow-md hover:shadow-lg border border-gray-100 hover:border-blue-200 transform hover:-translate-y-1"
            aria-label="Send me an email"
          >
            <FaEnvelope size={22} aria-hidden="true" />
            <span className="font-medium">Email</span>
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/Siva-Relangi"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-white hover:bg-gray-50 text-gray-700 hover:text-black transition-all duration-300 focus:outline-none rounded-lg px-6 py-3 shadow-md hover:shadow-lg border border-gray-100 hover:border-gray-300 transform hover:-translate-y-1"
            aria-label="Visit my GitHub profile"
          >
            <FaGithub size={22} aria-hidden="true" />
            <span className="font-medium">GitHub</span>
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/veera-siva-rama-raju-relangi-2130ba259/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-white hover:bg-blue-50 text-gray-700 hover:text-blue-600 transition-all duration-300 focus:outline-none rounded-lg px-6 py-3 shadow-md hover:shadow-lg border border-gray-100 hover:border-blue-200 transform hover:-translate-y-1"
            aria-label="Visit my LinkedIn profile"
          >
            <FaLinkedin size={22} aria-hidden="true" />
            <span className="font-medium">LinkedIn</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
