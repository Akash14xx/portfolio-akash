
import React from "react";
import { motion } from "framer-motion";
import { FaReact, FaDatabase, FaMobileAlt, FaTools, FaCloud } from "react-icons/fa";
import { BiServer } from "react-icons/bi";

const Skills = () => {
  const skillsData = [
    {
      icon: <FaReact className="text-purple-500 w-8 h-8 sm:w-10 sm:h-10" />,
      title: "Frontend Development",
      description:
        "Building responsive and interactive user interfaces with modern frameworks.",
      technologies: ["React", "Vue.js", "Angular", "TypeScript"],
    },
    {
      icon: <BiServer className="text-purple-500 w-8 h-8 sm:w-10 sm:h-10" />,
      title: "Backend Development",
      description:
        "Creating robust server-side applications and RESTful APIs.",
      technologies: ["Node.js", "Express", "Django", "Laravel"],
    },
    {
      icon: <FaDatabase className="text-purple-500 w-8 h-8 sm:w-10 sm:h-10" />,
      title: "Database Management",
      description:
        "Designing and optimizing databases for performance and scalability.",
      technologies: ["MongoDB", "PostgreSQL", "MySQL", "Firebase"],
    },
    {
      icon: <FaMobileAlt className="text-purple-500 w-8 h-8 sm:w-10 sm:h-10" />,
      title: "Mobile Development",
      description:
        "Building cross-platform mobile applications with modern tools.",
      technologies: ["React Native", "Flutter", "Ionic"],
    },
    {
      icon: <FaCloud className="text-purple-500 w-8 h-8 sm:w-10 sm:h-10" />,
      title: "Cloud & DevOps",
      description:
        "Deploying and managing applications in cloud environments.",
      technologies: ["AWS", "Docker", "Kubernetes"],
    },
    {
      icon: <FaTools className="text-purple-500 w-8 h-8 sm:w-10 sm:h-10" />,
      title: "Tools & Technologies",
      description:
        "Essential tools and technologies I use in my workflow.",
      technologies: ["Git & GitHub", "Webpack", "Figma"],
    },
  ];

  return (
    <motion.section
      id="skills"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.2 }}
      className="py-16 sm:py-20 bg-[#0d0d0d] text-white"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
        {/* Section Heading */}
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">
          My <span className="text-purple-500">Skills</span>
        </h2>
        <p className="text-gray-400 mb-12 text-sm sm:text-base max-w-2xl mx-auto">
          Technologies I work with to bring ideas to life
        </p>

        {/* Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {skillsData.map((skill, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
              className="bg-[#1a1a1a] rounded-2xl p-5 sm:p-6 shadow-md hover:shadow-lg hover:shadow-purple-600/20 transition-all duration-300"
            >
              {/* Icon and Title */}
              <div className="flex items-center gap-3 mb-3 sm:mb-4">
                {skill.icon}
                <h3 className="text-lg sm:text-xl font-semibold">{skill.title}</h3>
              </div>

              {/* Description */}
              <p className="text-gray-400 text-xs sm:text-sm mb-4">
                {skill.description}
              </p>

              {/* Tech Badges */}
              <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
                {skill.technologies.map((tech, i) => (
                  <span
                    key={i}
                    className="bg-gray-800 text-gray-300 px-3 py-1 rounded-full text-xs sm:text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default Skills;
