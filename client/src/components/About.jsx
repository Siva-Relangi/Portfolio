import { FaCode, FaGraduationCap, FaRocket, FaUsers } from "react-icons/fa";

const About = () => {
  const highlights = [
    {
      icon: <FaGraduationCap className="text-white" size={28} />,
      title: "Final Year Student",
      description: "Computer Science Engineering",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      icon: <FaCode className="text-white" size={28} />,
      title: "Full-Stack Developer",
      description: "Building practical solutions",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      icon: <FaUsers className="text-white" size={28} />,
      title: "Team Leader",
      description: "SRKR Coding Club Core Member",
      gradient: "from-indigo-500 to-blue-500"
    },
    {
      icon: <FaRocket className="text-white" size={28} />,
      title: "Open to Opportunities",
      description: "Internships & Full-time roles",
      gradient: "from-orange-500 to-red-500"
    }
  ];

  return (
    <section
      id="about"
      className="py-20 sm:py-24 lg:py-28 bg-gradient-to-b from-white to-gray-50 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
    >
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
      <div className="absolute top-0 right-0 w-72 h-72 bg-purple-100 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-pink-100 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Title */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
        </div>

        {/* Highlights Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 mb-12 sm:mb-16">
          {highlights.map((highlight, index) => (
            <div
              key={index}
              className="bg-white p-5 sm:p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-transparent text-center transform hover:-translate-y-2 group relative overflow-hidden"
            >
              {/* Gradient background on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${highlight.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
              
              <div className="relative z-10">
                {/* Icon with gradient background */}
                <div className={`flex justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${highlight.gradient} shadow-lg group-hover:shadow-xl transition-all duration-300`}>
                    {highlight.icon}
                  </div>
                </div>
                
                <h3 className="font-bold text-gray-900 text-sm sm:text-base mb-2 group-hover:text-blue-600 transition-colors">
                  {highlight.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {highlight.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Content Cards */}
        <div className="space-y-6">
          <div className="bg-white p-6 sm:p-8 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 hover:border-blue-200 group">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300">
                <FaGraduationCap className="text-white" size={20} />
              </div>
              <div className="flex-1">
                <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
                  I am a final-year Computer Science Engineering student with a strong
                  interest in building practical software solutions and continuously
                  improving my technical skills.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 sm:p-8 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 hover:border-purple-200 group">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300">
                <FaCode className="text-white" size={20} />
              </div>
              <div className="flex-1">
                <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
                  My primary interests include full-stack web development and
                  problem-solving through competitive programming. I enjoy working on
                  projects that involve real users, scalable design, and meaningful
                  impact.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 sm:p-8 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 hover:border-indigo-200 group">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-gradient-to-br from-indigo-500 to-blue-500 flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300">
                <FaUsers className="text-white" size={20} />
              </div>
              <div className="flex-1">
                <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
                  I am a core body member of the SRKR Coding Club, where I actively
                  contribute to organizing technical initiatives and managing
                  sponsorships and collaborations. Through this role, I have gained
                  experience in communication, coordination, and working with teams
                  beyond just development.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 sm:p-8 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 hover:border-orange-200 group">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300">
                <FaRocket className="text-white" size={20} />
              </div>
              <div className="flex-1">
                <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
                  I am currently looking for internship and full-time opportunities
                  where I can combine my technical skills and collaborative experience
                  to grow as a software engineer.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
