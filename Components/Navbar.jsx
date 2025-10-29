import React, { useState } from 'react';

const Navbar = () => {

  
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  console.log(isMenuOpen);

  return (
    <nav className='bg-[#020618] p-4 sticky mirror top-0 z-50 shadow-md shadow-black/30'>

      <div className='flex items-center justify-between w-full'>

        {/* Logo */}
        <div className='cursor-pointer text-2xl font-bold drop-shadow-[0_0_5px_#FFEA00] motion-safe:animate-pulse'>
          calbaya . _
        </div>

        {/* Mobile menu toggle */}
  <div className="md:hidden">
    <button className="text-gray-100" onClick={toggleMenu}>
      {isMenuOpen ? (
        <svg
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          className="w-6 h-6"
        >
          <path d="M6 18L18 6M6 6l12 12" />
        </svg>
      ) : (
        <svg
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          className="w-6 h-6"
        >
          <path d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      )}
    </button>
  </div>

  {/* Desktop nav */}
  <ul id="nav" className="hidden md:flex space-x-4">
    <li><a href="#" className="text-white font-semibold hover:text-[#EEBF04] hover:drop-shadow-[0_0_10px_#FFD700] transition-all duration-300">// Home</a></li>
    <li><a href="#Expertise" className="text-white font-semibold hover:text-[#EEBF04] hover:drop-shadow-[0_0_10px_#FFD700] transition-all duration-300">// Expertise</a></li>
    <li><a href="#Skills" className="text-white font-semibold hover:text-[#EEBF04] hover:drop-shadow-[0_0_10px_#FFD700] transition-all duration-300">// Skills</a></li>
    <li><a href="#Contact" className="text-white font-semibold hover:text-[#EEBF04] hover:drop-shadow-[0_0_10px_#FFD700] transition-all duration-300">// Contact</a></li>
  </ul>
</div>

{/* Mobile menu when open */}
{isMenuOpen && (
  <ul id="nav" className="flex flex-col md:hidden mt-4 space-y-2 rounded-lg w-1/3 shadow-lg absolute p-2 mirror border-r border-b border-gray-700">
    <li><a href="#" className="block text-[#EEBF04] font-semibold hover:drop-shadow-[0_0_10px_#FFD700] transition-all duration-300">~ Home</a></li>
    <li><a href="#Expertise" className="block text-[#EEBF04] font-semibold hover:drop-shadow-[0_0_10px_#FFD700] transition-all duration-300">~ Expertise</a></li>
    <li><a href="#Skills" className="block text-[#EEBF04] font-semibold hover:drop-shadow-[0_0_10px_#FFD700] transition-all duration-300">~ Skills</a></li>
    <li><a href="#Contact" className="block text-[#EEBF04] font-semibold hover:drop-shadow-[0_0_10px_#FFD700] transition-all duration-300">~ Contact</a></li>
    {/* <p className='text-[#EEBF04] opacity-30'>{'\u00A9'} 2025. Made with passion by Caleb Baya. <br />All Rights Reserved.</p> */}
  </ul>
)}

    </nav>
  );
};

export default Navbar;
