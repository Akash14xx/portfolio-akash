// import React from 'react'
// import {motion} from 'framer-motion'
// import profileImg from '../assets/profile.jpg';
// import { FaLightbulb, FaPaintBrush, FaCode } from 'react-icons/fa'

// const About = () => {

//       const aboutInfo = [
//     {
//       icon: FaLightbulb,
//       title: 'Innovative',
//       description: 'I love creating unique solutions to complex problems with cutting-edge technologies.',
//     },
//     {
//       icon: FaPaintBrush,
//       title: 'Design Oriented',
//       description: 'Beautiful design and user experience are at the heart of everything I create.',
//     },
//     {
//       icon: FaCode,
//       title: 'Clean Code',
//       description: 'I write maintainable, efficient code following best practices and modern patterns.',
//     },
//   ];

//   return (
//     <motion.div
//         initial={{opacity:0, y:50}}
//     whileInView={{opacity:1, y:0}}
//     transition={{duration: 0.6, ease:'easeOut'}}
//     viewport={{once: true}}
//     id='about'
//     className='py-20 bg-black'
//     >
//         <div className='container mx-auto px-6'>
//             <h2 className='text-3xl font-bold text-center mb-4'>About
//                 <span className='text-purple-700'>Me</span>
//             </h2>
//             <p className='text-gray-400 text-center max-w-2xl mx-auto mb-16'>Get to know more about my background and passion</p>

//             {/* image and my journey */}
//             <div className='flex flex-col md:flex-row items-center gap-12'>

//                 <div className='md:w-1/2 rounded-2xl overflow-hidden'>
//                 <motion.img
//         initial={{opacity:0, y:50}}
//         whileInView={{opacity:1, y:0}}
//         transition={{duration: 0.9, ease:'easeOut'}}
//         viewport={{once: false, amount:0.2}}
//         className='w-full h-full object-cover'
//         src={profileImg} alt="profile" />
//         </div>

//         <motion.div
//          initial={{opacity:0, y:50}}
//         whileInView={{opacity:1, y:0}}
//         transition={{duration: 0.9, ease:'easeOut'}}
//         viewport={{once: false, amount:0.2}}
//         className='md:w-1/2 h-full flex items-center'
//         >
//             <div className='rounded-2xl p-8'>
//                 <h3 className='text-2xl font-semibold mb-6 text-purple-700 '>SUMMARY</h3>
//                 <p className='text-gray-300 mb-6'>I am an enthusiastic tech learner with experience in frontend development and graphic designing. Skilled in building responsive user interfaces using HTML, CSS, JavaScript, and React.js and user-friendly applications. I focus on developing new skills in modern technologies.</p>
//                 <p className='text-gray-300 mb-6'>Aspiring to work in dynamic environment where I can utilize my technical skills, problem-solving abilities to contribute to impactful projects. My goal is to keep learning and growing while contributing to real world projects that make a diffference.</p>
 
//                  <div className='grid grid-cols-3 md:grid-cols-2 gap-4'>
//                     {
//                         aboutInfo.map((data, index)=>(
//                             <div key={index} className='bg-black rounded-2xl p-3 transition-transform duration-300 hover:-translate-y-2 cursor-pointer border border-gray-700'>
//                                 <div className='text-purple-600 text-2xl mb-4'>
//                                     <data.icon />
//                                 </div>
//                                 <h3 className='text-2xl font-semibold mb-3 text-white'>{data.title}</h3>
//                                 <p className='text-gray-400'>{data.description}</p>
//                             </div>
//                         ))
//                     }
//                 </div>  

//             </div>

//         </motion.div>
//             </div>

            
//         </div>
//     </motion.div>
//   )
// }

// export default About



import React from 'react';
import { motion } from 'framer-motion';
import profileImg from '../assets/profile.jpg';
import { FaLightbulb, FaPaintBrush, FaCode } from 'react-icons/fa';

const About = () => {
  const aboutInfo = [
    {
      icon: FaLightbulb,
      title: 'Innovative',
      description: 'I love creating unique solutions to complex problems with cutting-edge technologies.',
    },
    {
      icon: FaPaintBrush,
      title: 'Design Oriented',
      description: 'Beautiful design and user experience are at the heart of everything I create.',
    },
    {
      icon: FaCode,
      title: 'Clean Code',
      description: 'I write maintainable, efficient code following best practices and modern patterns.',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      viewport={{ once: true }}
      id="about"
      className="py-20 bg-black"
    >
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-4">
          About <span className="text-purple-700">Me</span>
        </h2>
        <p className="text-gray-400 text-center max-w-2xl mx-auto mb-16">
          Get to know more about my background and passion
        </p>

        {/* Image and Summary + Cards */}
        <div className="flex flex-col lg:flex-row items-start gap-12">
          {/* Profile Image */}
          <div className="lg:w-1/2 w-full rounded-2xl overflow-hidden max-h-[600px]">
            <motion.img
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
              viewport={{ once: false, amount: 0.2 }}
              className="w-full h-full object-cover"
              src={profileImg}
              alt="profile"
            />
          </div>

          {/* Summary + Cards */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            viewport={{ once: false, amount: 0.2 }}
            className="lg:w-1/2 w-full"
          >
            <div className="rounded-2xl p-4">
              <h3 className="text-2xl font-semibold mb-6 text-purple-700">SUMMARY</h3>
              <p className="text-gray-300 mb-6">
                I am an enthusiastic tech learner with experience in frontend development and graphic designing.
                Skilled in building responsive user interfaces using HTML, CSS, JavaScript, and React.js and user-friendly applications.
                I focus on developing new skills in modern technologies.
              </p>
              <p className="text-gray-300 mb-6">
                Aspiring to work in a dynamic environment where I can utilize my technical skills, problem-solving abilities to
                contribute to impactful projects. My goal is to keep learning and growing while contributing to real world
                projects that make a difference.
              </p>

              {/* Responsive Card Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {aboutInfo.map((data, index) => (
                  <div
                    key={index}
                    className="bg-black rounded-2xl p-4 transition-transform duration-300 hover:-translate-y-2 cursor-pointer border border-gray-700 h-full"
                  >
                    <div className="text-purple-600 text-2xl mb-4">
                      <data.icon />
                    </div>
                    <h3 className="text-2xl font-semibold mb-3 text-white">{data.title}</h3>
                    <p className="text-gray-400">{data.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default About;
