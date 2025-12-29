import bootstrap from "../assets/skills/bootstrap.jpg";
import c from "../assets/skills/c.png";
import cpp from "../assets/skills/cpp.png";
import css from "../assets/skills/css.png";
import express from "../assets/skills/express.png";
import git from "../assets/skills/git.png";
import html from "../assets/skills/html.png";
import java from "../assets/skills/java.jpg";
import javascript from "../assets/skills/javascript.png";
import mongodb from "../assets/skills/mongodb.png";
import mui from "../assets/skills/mui.png";
import mysql from "../assets/skills/mysql.png";
import node from "../assets/skills/node.png";
import python from "../assets/skills/python.jpg";
import react from "../assets/skills/react.png";
import tailwind from "../assets/skills/tailwind.png";
import typescript from "../assets/skills/typescript.png";

const Skills = () => {
  const skills = [
    { name: "C", logo: c },
    { name: "C++", logo: cpp },
    { name: "Java", logo: java },
    { name: "Python", logo: python },
    { name: "HTML", logo: html },
    { name: "CSS", logo: css },
    { name: "Bootstrap", logo: bootstrap },
    { name: "JavaScript", logo: javascript },
    { name: "TypeScript", logo: typescript },
    { name: "React", logo: react },
    { name: "Node.js", logo: node },
    { name: "Express", logo: express },
    { name: "Tailwind CSS", logo: tailwind },
    { name: "Material-UI", logo: mui },
    { name: "MySQL", logo: mysql },
    { name: "MongoDB", logo: mongodb },
    { name: "Git", logo: git },
  ];

  return (
    <section id="skills" className="py-20 sm:py-24 lg:py-28 bg-gradient-to-b from-white to-gray-50 px-4 sm:px-6 lg:px-8 overflow-hidden relative">
      {/* Decorative background elements */}
      <div className="absolute top-10 right-10 w-64 h-64 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-10"></div>
      <div className="absolute bottom-10 left-10 w-64 h-64 bg-purple-100 rounded-full mix-blend-multiply filter blur-xl opacity-10"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Title */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Skills
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
        </div>

        <div className="relative w-full overflow-hidden">
          {/* Gradient overlays for fade effect */}
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white via-white/80 to-transparent z-10 pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white via-white/80 to-transparent z-10 pointer-events-none"></div>
          
          <div className="flex w-max gap-8 sm:gap-12 animate-scroll" aria-label="Technology skills">
            {[...skills, ...skills].map((skill, index) => (
              <div
                key={`${skill.name}-${index}`}
                className="flex items-center justify-center group"
              >
                <div className="p-4 rounded-xl bg-white shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 hover:border-blue-200 group-hover:scale-110">
                  <img
                    src={skill.logo}
                    alt={`${skill.name} logo`}
                    className="h-12 sm:h-14 w-auto object-contain  group-hover:grayscale-0 transition-all duration-300"
                    loading="lazy"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
