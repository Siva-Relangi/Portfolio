import { FaCode, FaExternalLinkAlt, FaGithub } from "react-icons/fa";

const Projects = () => {
  const projects = [
    {
      title: "SRKR Coding Club Website",
      description:
        "Official website for SRKR Coding Club showcasing events, coding activities, announcements, and resources for students.",
      tech: ["React", "Node.js", "Express", "MongoDB"],
      live: "https://srkrcodingclub.in/",
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      title: "CodeQuest",
      description:
        "A competitive programming platform featuring daily coding challenges for Students, admin-managed problem posting, and user progress tracking.",
      tech: ["React", "TypeScript", "Node.js", "Express", "MongoDB"],
      live: "https://codequest.srkrcodingclub.in/",
      gradient: "from-purple-500 to-pink-500",
    },
    {
      title: "QuickStay",
      description:
        "A hotel booking web application that allows users to browse hotels, view details, and make reservations with a clean and responsive UI.",
      tech: ["React", "Node.js", "Express", "MongoDB"],
      live: "https://quickstay-tawny.vercel.app/",
      gradient: "from-green-500 to-emerald-500",
    },
    {
      title: "URL Shortener",
      description:
        "A full-stack URL shortener application that generates short links and tracks the number of visits for each URL.",
      tech: ["React", "Node.js", "Express", "MongoDB"],
      live: "https://url-shortener-ten-inky.vercel.app/",
      gradient: "from-orange-500 to-red-500",
    },
    {
      title: "REST Countries API Project",
      description:
        "A frontend application that consumes the REST Countries API to display country details such as population, region, and capital.",
      tech: ["HTML", "CSS", "JavaScript", "REST API"],
      live: "https://world-countries-details-api.netlify.app/",
      gradient: "from-indigo-500 to-blue-500",
    },
    {
      title: "Freelancenex",
      description:
        "A freelancing platform concept designed to connect clients and freelancers, focusing on project listings and user management.",
      tech: ["React", "Node.js", "Express", "MongoDB"],
      github: "https://github.com/Siva-Relangi/Freelancenex",
      gradient: "from-violet-500 to-purple-500",
    },
  ];

  return (
    <section id="projects" className="py-20 sm:py-24 lg:py-28 bg-gradient-to-b from-gray-50 to-white px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-10"></div>
      <div className="absolute bottom-20 left-0 w-96 h-96 bg-purple-100 rounded-full mix-blend-multiply filter blur-xl opacity-10"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Title */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            A collection of projects showcasing my skills and experience in full-stack development
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid gap-6 sm:gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <article
              key={project.title}
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 flex flex-col border border-gray-100 hover:border-blue-200 overflow-hidden group transform hover:-translate-y-2"
            >
              {/* Gradient Header */}
              <div className={`h-2 bg-gradient-to-r ${project.gradient}`}></div>
              
              <div className="p-6 flex flex-col flex-grow">
                {/* Icon and Title */}
                <div className="flex items-start gap-3 mb-4">
                  <div className={`p-2 rounded-lg bg-gradient-to-br ${project.gradient} text-white flex-shrink-0`}>
                    <FaCode size={20} />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                    {project.title}
                  </h3>
                </div>

                {/* Description */}
                <p className="text-gray-600 mb-4 leading-relaxed flex-grow">
                  {project.description}
                </p>

                {/* Tech Stack Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 text-xs font-medium bg-gray-100 text-gray-700 rounded-full border border-gray-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-4 flex-wrap pt-4 border-t border-gray-100">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium transition-colors duration-200 focus:outline-none rounded px-3 py-2 hover:bg-blue-50"
                      aria-label={`View live demo of ${project.title}`}
                    >
                      <FaExternalLinkAlt size={14} />
                      <span>Live Demo</span>
                    </a>
                  )}

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-gray-700 hover:text-black font-medium transition-colors duration-200 focus:outline-none rounded px-3 py-2 hover:bg-gray-50"
                      aria-label={`View ${project.title} on GitHub`}
                    >
                      <FaGithub size={16} />
                      <span>GitHub</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
