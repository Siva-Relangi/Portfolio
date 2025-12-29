import { FaCode, FaGithub, FaLinkedin } from "react-icons/fa";

const Home = () => {
  const roles = ["Full-Stack Developer", "Competitive Programmer"];

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 via-white to-blue-50 px-4 sm:px-6 lg:px-8 pt-20 relative overflow-hidden"
    >
      {/* Decorative background elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
      <div className="absolute top-40 right-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>

      <div className="max-w-4xl text-center relative z-10 animate-fade-in">
        {/* Name */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 animate-slide-up">
          Hi, I'm <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Siva Relangi</span>
        </h1>

        {/* Roles */}
        <h2 className="text-xl sm:text-2xl lg:text-3xl text-blue-600 font-medium mb-8 animate-slide-up animation-delay-200">
          {roles.map((role, index) => (
            <span key={role}>
              {role}
              {index < roles.length - 1 && (
                <span className="mx-2 text-gray-400" aria-hidden="true">|</span>
              )}
            </span>
          ))}
        </h2>

        {/* Social Icons */}
        <div className="flex justify-center gap-6 mb-8 animate-slide-up animation-delay-400">
          <a
            href="https://github.com/Siva-Relangi"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 hover:text-black hover:scale-110 transition-all duration-300 focus:outline-none rounded-full p-3 bg-white shadow-md hover:shadow-lg"
            aria-label="Visit my GitHub profile"
          >
            <FaGithub size={28} aria-hidden="true" />
          </a>

          <a
            href="https://www.linkedin.com/in/veera-siva-rama-raju-relangi-2130ba259/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 hover:text-blue-600 hover:scale-110 transition-all duration-300 focus:outline-none rounded-full p-3 bg-white shadow-md hover:shadow-lg"
            aria-label="Visit my LinkedIn profile"
          >
            <FaLinkedin size={28} aria-hidden="true" />
          </a>

          <a
            href="https://leetcode.com/u/sivaramarajurelangi/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 hover:text-orange-500 hover:scale-110 transition-all duration-300 focus:outline-none rounded-full p-3 bg-white shadow-md hover:shadow-lg"
            aria-label="Visit my LeetCode profile"
          >
            <FaCode size={28} aria-hidden="true" />
          </a>
        </div>

        {/* Description */}
        <p className="text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed text-lg animate-slide-up animation-delay-600">
          I am passionate about building responsive web applications and solving
          algorithmic problems. I enjoy working across the full stack, writing
          clean code, and continuously improving my problem-solving skills.
        </p>

        {/* CTA Buttons */}
        <div className="flex justify-center gap-4 flex-wrap animate-slide-up animation-delay-800">
          <a
            href="#projects"
            className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-3 rounded-lg font-medium transition-all duration-300 focus:outline-none shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            aria-label="View my projects"
          >
            View Projects
          </a>

          <a
            href="https://drive.google.com/file/d/1B8-KLT7pvVgQC1k8FkDZyFgU_mRsnqag/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="border-2 border-gray-300 hover:border-blue-600 hover:text-blue-600 px-8 py-3 rounded-lg font-medium transition-all duration-300 focus:outline-none bg-white shadow-md hover:shadow-lg transform hover:-translate-y-1"
            aria-label="View my resume in new tab"
          >
            View Resume
          </a>
        </div>
      </div>
    </section>
  );
};

export default Home;
