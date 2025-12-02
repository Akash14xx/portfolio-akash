
import React from 'react'
import { useState } from 'react'
import { FaBars, FaXmark } from 'react-icons/fa6'

const Navbar = () => {

     const [showMenu, setShowMenu] = useState(false);
  return (
    <nav className="fixed w-full z-50 bg-[#1a1a1a] backdrop-blur-sm py-4 px-8 shadow-lg">

    <div className="container mx-auto flex justify-between items-center">
        <div >
            <a href="#" className='text-3xl font-bold text-white'>
            Akash
            <span className='text-purple-600'>Raj</span>
            <div className="w-4 h-4 bg-purple-700 rounded-full"></div>
        </a>
    </div>
    <div className="hidden md:flex space-x-10">
    <a href="#home" className='relative text-white transition duration-300 hover:text-purple-600 group'>
        <span>Home</span>
        <span className='absolute left-0 -bottom-1 w-0 h-0.5 bg-purple-600 transition-all duration-300 group-hover:w-full'></span>
    </a>

    <a href="#about" className='relative text-white transition duration-300 hover:text-purple-600 group'>
        <span>About</span>
        <span className='absolute left-0 -bottom-1 w-0 h-0.5 bg-purple-600 transition-all duration-300 group-hover:w-full'></span>
    </a>

    <a href="#skills" className='relative text-white transition duration-300 hover:text-purple-600 group'>
        <span>Skills</span>
        <span className='absolute left-0 -bottom-1 w-0 h-0.5 bg-purple-600 transition-all duration-300 group-hover:w-full'></span>
    </a>

    <a href="#projects" className='relative text-white transition duration-300 hover:text-purple-600 group'>
        <span>Projects</span>
        <span className='absolute left-0 -bottom-1 w-0 h-0.5 bg-purple-600 transition-all duration-300 group-hover:w-full'></span>
    </a>

    <a href="#experience" className='relative text-white transition duration-300 hover:text-purple-600 group'>
        <span>Experience</span>
        <span className='absolute left-0 -bottom-1 w-0 h-0.5 bg-purple-600 transition-all duration-300 group-hover:w-full'></span>
    </a>

    <a href="#contact" className='relative text-white transition duration-300 hover:text-purple-600 group'>
        <span>Contact</span>
        <span className='absolute left-0 -bottom-1 w-0 h-0.5 bg-purple-600 transition-all duration-300 group-hover:w-full'></span>
    </a>

    </div>


    <div className='md:hidden'>
        {
        showMenu ?
        <FaXmark onClick ={()=>setShowMenu(!showMenu)} 
        className='text-2xl cursor-pointer'/>:
        <FaBars onClick ={()=>setShowMenu(!showMenu)} 
        className='text-2xl cursor-pointer'/>
        }
        
    </div>
    
    </div>

        {
            showMenu && (
                <div className='md:hidden mt-4 h-screen rounded-lg p-4 flex flex-col space-y-4 text-center justify-center'>
                     <a onClick ={()=>setShowMenu(!showMenu)} href="#home" className='relative text-white transition duration-300 hover:text-purple-600 group'>
        <span>Home</span>
        
    </a>

    <a onClick ={()=>setShowMenu(!showMenu)} href="#about" className='relative text-white transition duration-300 hover:text-purple-600 group'>
        <span>About</span>
        
    </a>

    <a onClick ={()=>setShowMenu(!showMenu)} href="#skills" className='relative text-white transition duration-300 hover:text-purple-600 group'>
        <span>Skills</span>
        
    </a>

    <a onClick ={()=>setShowMenu(!showMenu)} href="#projects" className='relative text-white transition duration-300 hover:text-purple-600 group'>
        <span>Projects</span>
       
    </a>

    <a onClick ={()=>setShowMenu(!showMenu)} href="#experience" className='relative text-white transition duration-300 hover:text-purple-600 group'>
        <span>Experience</span>
       
    </a>

    <a onClick ={()=>setShowMenu(!showMenu)} href="#contact" className='relative text-white transition duration-300 hover:text-purple-600 group'>
        <span>Contact</span>
        
    </a>
                </div>
            )
        }
</nav>
  )
}

export default Navbar




// import React, { useState } from 'react';
// import { FaBars, FaXmark } from 'react-icons/fa6'; // ✅ better to import from fa6

// const Navbar = () => {
//   const [showMenu, setShowMenu] = useState(false);

//   return (
//     <nav className="fixed w-full z-50 bg-[#1a1a1a] backdrop-blur-sm py-4 px-8 shadow-lg">
//       <div className="container mx-auto flex justify-between items-center">
//         {/* Logo */}
//         <div>
//           <a href="#" className="text-3xl font-bold text-white flex items-center gap-2">
//             Akash <span className="text-purple-600">Raj</span>
//             {/* <div className="w-3 h-3 bg-purple-700 rounded-full"></div> */}
//           </a>
//         </div>

//         {/* Desktop Menu */}
//         <div className="hidden md:flex space-x-10">
//           {["home", "about", "skills", "projects", "experience", "contact"].map(
//             (link) => (
//               <a
//                 key={link}
//                 href={`#${link}`}
//                 className="relative text-white transition duration-300 hover:text-purple-600 group"
//               >
//                 <span className="capitalize">{link}</span>
//                 <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple-600 transition-all duration-300 group-hover:w-full"></span>
//               </a>
//             )
//           )}
//         </div>

//         {/* Mobile Hamburger */}
//         <div className="md:hidden">
//           {showMenu ? (
//             <FaXmark
//               onClick={() => setShowMenu(!showMenu)}
//               className="text-2xl cursor-pointer text-white"
//             />
//           ) : (
//             <FaBars
//               onClick={() => setShowMenu(!showMenu)}
//               className="text-2xl cursor-pointer text-white"
//             />
//           )}
//         </div>
//       </div>

//       {/* Mobile Dropdown Menu */}
//       {showMenu && (
//         <div className="md:hidden absolute top-16 left-0 w-full bg-[#1a1a1a] flex flex-col items-center space-y-6 py-6 shadow-lg">
//           {["home", "about", "skills", "projects", "experience", "contact"].map(
//             (link) => (
//               <a
//                 key={link}
//                 href={`#${link}`}
//                 className="text-white hover:text-purple-600 text-lg"
//                 onClick={() => setShowMenu(false)} // ✅ closes menu on click
//               >
//                 {link.charAt(0).toUpperCase() + link.slice(1)}
//               </a>
//             )
//           )}
//         </div>
//       )}
//     </nav>
//   );
// };

// export default Navbar;
