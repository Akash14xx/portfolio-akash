import React from 'react'
import { motion } from 'framer-motion'

const workExperience = [
  {
    title: 'Front End Developer • Internship',
    company: 'SKILLCRAFT TECHNOLOGY, Virtual',
    description: 'Developed responsive user interfaces using HTML5, CSS3, JavaScript and React.js. Implemented reusable components and optimized performance using React Hooks.',
    date: 'Jun 2025 - Jul 2025',
  },
  {
    title: 'Graphic Designer • Internship',
    company: 'RADIENT SECURITY, Virtual',
    description: 'Managed visual content, created engaging designs, and supported marketing efforts as a graphic designer.',
    date: 'Sep 2024 - Nov 2024',
  },
  {
    title: 'Web Developer',
    company: 'PINNACLE LABS, Virtual',
    description: 'Developed and maintained web applications for clients, focusing on responsive design and performance optimization.',
    date: 'Jul 2025 - Aug 2025',
  },
];

const Work = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: 'easeOut' }}
      viewport={{ once: false, amount: 0.2 }}
      id="experience"
      className="py-20 bg-black"
    >
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-4 text-white">
          Work <span className="text-purple-600">Experience</span>
        </h2>
        <p className="text-gray-400 text-center max-w-2xl mx-auto mb-16">
          My professional journey so far
        </p>

        {/* Timeline */}
        <div className="relative border-l border-purple-700 ml-6 pl-6 space-y-10">
          {workExperience.map((job, index) => (
            <div key={index} className="relative group">
              {/* Dot */}
              <div className="absolute -left-8 top-5 w-4 h-4 bg-purple-600 rounded-full border-2 border-black"></div>

              {/* Card */}
              <div className="bg-[#1f1f1f] rounded-2xl p-5 shadow-lg">
                <div className="flex justify-between items-start flex-wrap gap-2">
                  <h3 className="text-xl font-semibold text-white">{job.title}</h3>
                  <span className="bg-purple-700 text-white text-sm px-3 py-1 rounded-full h-fit">
                    {job.date}
                  </span>
                </div>
                <p className="text-gray-400 text-sm mt-1">{job.company}</p>
                <p className="text-gray-300 mt-3 text-sm leading-relaxed">{job.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default Work;
