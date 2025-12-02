// import React from 'react'
// import { motion } from 'framer-motion'

// const Projects = () => {
//   return (
//     <motion.div
//     initial={{ opacity: 0, y: 40 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.8, ease: "easeOut" }}
//       viewport={{ once: true, amount: 0.2 }}
//       id='projects'
//       className='py-20 bg-black'
//     >
//         <div className='container mx-auto px-6'>
//             <h2 className='text-3xl font-bold text-center mb-4'>My 
//                 <span className='text-purple-600'>Projects</span>
//             </h2>
//             <p className='text-gray-400 text-center max-w-2xl mx-auto mb-16'>A section of my recent work</p>

//             <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto'>
//                 {/* project cards */}
//                 {
//                     Projects.map((project, index) =>(
//                         <ProjectCard />
//                     ))
//                 }
//             </div>
//         </div>

//     </motion.div>
//   )
// }

// export default Projects




import React from 'react';
import { motion } from 'framer-motion';

// Dummy images (replace with actual project thumbnails or placeholders)
import portfolioImg from '../assets/portfolio.jpg';
import inventoryImg from '../assets/inventory.jpg';
import healthcareImg from '../assets/healthcare.jpg';
import todoImg from '../assets/todo.jpg';

const projects = [
  {
    title: 'Portfolio Website',
    description: 'A personal portfolio site showcasing projects, skills, and contact details.',
    tech: ['React', 'Tailwind CSS', 'Framer Motion'],
    image: portfolioImg,
  },
  {
    title: 'Inventory Management System',
    description: 'A system for managing stock, sales, and reports for businesses.',
    tech: ['React', 'Node.js', 'MongoDB'],
    image: inventoryImg,
  },
  {
    title: 'Healthcare Website',
    description: 'A responsive health platform for booking, managing, and accessing medical services.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    image: healthcareImg,
  },
  {
    title: 'ToDo Task Manager',
    description: 'A productivity app to manage daily tasks with deadlines and priorities.',
    tech: ['React', 'Firebase', 'Tailwind CSS'],
    image: todoImg,
  },
  {
    title: 'Inventory Management System',
    description: 'A system for managing stock, sales, and reports for businesses.',
    tech: ['React', 'Node.js', 'MongoDB'],
    image: inventoryImg,
  },
  {
    title: 'Inventory Management System',
    description: 'A system for managing stock, sales, and reports for businesses.',
    tech: ['React', 'Node.js', 'MongoDB'],
    image: inventoryImg,
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-black text-white">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-4">
          My <span className="text-purple-600">Projects</span>
        </h2>
        <p className="text-gray-400 text-center max-w-2xl mx-auto mb-16">
          A collection of my favorite projects that demonstrate my development skills.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="bg-[#1f1f1f] rounded-2xl overflow-hidden shadow-lg transition-transform transform hover:-translate-y-2"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <img src={project.image} alt={project.title} className="w-full h-48 object-cover" />
              <div className="p-5">
                <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                <p className="text-gray-400 mb-4 text-sm">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((techItem, techIndex) => (
                    <span
                      key={techIndex}
                      className="text-sm bg-gray-700 text-white px-3 py-1 rounded-full"
                    >
                      {techItem}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
