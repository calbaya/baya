import React, { useState, useEffect } from 'react'
import { Brain } from "lucide-react";
import { FaReact } from "react-icons/fa";
import ProgressBar from "./ProgressBar";
import { SiTailwindcss, SiHtml5, SiMongodb, SiMysql, SiExpress, SiNodedotjs } from "react-icons/si";
import { FaRegLightbulb, FaCompass, FaSearchDollar, FaProjectDiagram, FaShieldAlt } from "react-icons/fa";
 import { motion } from "framer-motion";
 import { LuClipboardList, LuReceipt } from "react-icons/lu";
 import { HiOutlineMapPin } from "react-icons/hi2";




    const Skills = () => {
        const profSkills = [0, 3];
  const skills = [
    { skill: "", percentage: 70, color: "bg-sky-500" },
    { icon: <SiTailwindcss className="text-sky-400 text-4xl mt-2 motion-safe:hover:animate-bounce" />, label: "Tailwind CSS", percentage: 85, color: "bg-teal-400" },
    { icon: <SiHtml5 className="text-orange-500 text-4xl mt-2 motion-safe:hover:animate-bounce" />, label: "HTML5", percentage: 90, color: "bg-orange-500" },
    { icon: <SiMongodb className="text-green-600 text-4xl mt-2 motion-safe:hover:animate-bounce" />, label: "MongoDB", percentage: 50, color: "bg-green-500" },
    { icon: <SiMysql className="text-blue-700 text-4xl mt-2 motion-safe:hover:animate-bounce" />, label: "MySQL", percentage: 60, color: "bg-blue-600" },
    { icon: <SiExpress className="text-gray-600 text-4xl mt-2 motion-safe:hover:animate-bounce" />, label: "Express", percentage: 40, color: "bg-gray-500" },
    { icon: <SiNodedotjs className="text-green-700 text-4xl mt-2 motion-safe:hover:animate-bounce" />, label: "Node.js", percentage: 40, color: "bg-green-600"},
  ];

  const [showMore, setShowMore] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Detect mobile screen
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize(); // run once on mount
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  



// Limit skills displayed on mobile
const professionalSkills = [
  { icon: <FaRegLightbulb className="text-[#FFEA00] text-3xl" />, label: "Business Planning & Development" },
  { icon: <FaCompass className="text-[#FFEA00] text-3xl" />, label: "Strategic Management" },
  { icon: <FaSearchDollar className="text-[#FFEA00] text-3xl" />, label: "Market Research & Consumer Insights" },
  { icon: <LuReceipt className="text-[#FFEA00] text-3xl" />, label: "Cost Accounting & Budgetary Controls" },
  { icon: <FaProjectDiagram className="text-[#FFEA00] text-3xl" />, label: "Business Model Innovation" },
  { icon: <LuClipboardList className="text-[#FFEA00] text-3xl" />, label: "Project Management" },
  { icon: <FaShieldAlt className="text-[#FFEA00] text-3xl" />, label: "Risk & Compliance Management" },
  { icon: <HiOutlineMapPin className="text-[#FFEA00] text-3xl" />, label: "Product Positioning" },
];

// On mobile, show only 4 by default
const displayedSkills =
  isMobile && !showMore ? professionalSkills.slice(0, 4) : professionalSkills;




  return (
    <section id="Skills" className='text-gray-100 bg-[#020618] w-full h-full p-6'>

        <h1 className='text-5xl md:text-7xl sm:text-5xl font-bold text-left p-6 font-arial'>
            <Brain className="w-12 h-12 text-[#FFEA00]" />My 
        <br /> <span className='ml-16'>Skills</span>
        </h1>


        

{/* my skills */}
<motion.div
  className="skill-set flex flex-col md:flex-row justify-between items-start mt-10 gap-6"
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 1, ease: "easeOut" }}
  viewport={{ once: true }}
>

  {/* Development Skills */}
  <motion.div
    className="dev-skills flex flex-col items-start p-6 md:w-[35%] w-full bg-[#0a0a1a] rounded-2xl transition-all duration-700 ease-in-out"
    initial={{ opacity: 0, x: -50 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.9, ease: "easeOut" }}
    viewport={{ once: true }}
  >
    <h2 className="text-4xl text-[#FFEA00] font-semibold mb-4">Development Skills</h2>

    <div className="flex items-center mt-6">
        <motion.div
        whileHover={{ rotate: 15, scale: 1.1 }}
        transition={{ type: "spring", stiffness: 200 }}
        >
      <FaReact className="text-[#61DAFB] text-5xl transition-transform duration-300 ease-out hover:rotate-[15deg] hover:scale-105" />
        </motion.div>
      <span className="text-lg text-white ml-4">
        React <span className="text-[#FFEA00] ml-2 text-2xl">+</span>
      </span>

      <motion.svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 256 257"
        width="40"
        height="40"
        className="ml-6"
        whileHover={{ rotate: 15, scale: 1.1 }}
        transition={{ type: "spring", stiffness: 200 }}
      >
        <defs>
          <linearGradient id="vite-grad-1" x1="100.5" x2="100.5" y1="0" y2="200" gradientUnits="userSpaceOnUse">
            <stop stopColor="#41D1FF" />
            <stop offset="1" stopColor="#BD34FE" />
          </linearGradient>
          <linearGradient id="vite-grad-2" x1="165" x2="125" y1="0" y2="150" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFEA83" />
            <stop offset=".083" stopColor="#FFDD35" />
            <stop offset="1" stopColor="#FFA800" />
          </linearGradient>
        </defs>
        <path
          fill="url(#vite-grad-1)"
          d="M255.153 37.938L134.897 252.976c-2.483 4.453-8.924 4.445-11.396-.015L.875 37.938c-2.746-4.912 1.253-10.931 6.791-9.998l120.44 20.482a6.535 6.535 0 002.186 0l117.984-20.46c5.541-.96 9.55 5.09 6.799 10.002z"
        />
        <path
          fill="url(#vite-grad-2)"
          d="M186.524.063L93.09 18.845a3.268 3.268 0 00-2.629 3.562l4.898 60.093a3.268 3.268 0 005.877 1.675l12.12-15.87a3.268 3.268 0 015.639.861l18.375 51.205a3.268 3.268 0 006.145.111L196.45 3.674a3.268 3.268 0 00-3.926-3.611z"
        />
      </motion.svg>
      <span className="text-lg text-white ml-4">Vite</span>
    </div>

    {skills.map((item, index) => (
      <ProgressBar
        key={index}
        skill={item.skill}
        icon={item.icon}
        label={item.label}
        percentage={item.percentage}
        color={item.color}
      />
    ))}
  </motion.div>

  {/* Professional Skills */}
  <motion.section
    className="prof-skills md:w-[60%] w-full p-6 bg-[#0a0a1a] rounded-2xl shadow-md transition-all duration-700 ease-in-out"
    initial={{ opacity: 0, x: 50 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.9, ease: "easeOut" }}
    viewport={{ once: true }}
  >
    <h2 className="text-4xl text-[#FFEA00] font-semibold mb-6 text-center">
      Professional Skills
    </h2>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

      {displayedSkills.map((skill, index) => (
    <motion.div
      key={index}
      className="flex items-center p-4 bg-[#0B0B1C] rounded-2xl shadow-md sm:h-25 md:h-33"
      whileHover={{ scale: 1.05 }}
      transition={{ type: "spring", stiffness: 150 }}
    >
      {skill.icon}
      <span className="text-xl text-white ml-3">{skill.label}</span>
    </motion.div>
  ))}


  {/* Show More / Less button (visible on mobile only) */}
<div className="mt-6 flex justify-center md:hidden">
  <button
    onClick={() => setShowMore(!showMore)}
    className="px-6 py-2 bg-[#020618] text-gray-300 font-semibold rounded-full drop-shadow-[_0_0_10px_#00FFFF] transition-all duration-300
    hover:cursor-pointer"
  >
    {showMore ? "Show Less" : "Show More"}
  </button>
</div>


      {/* <motion.div
        className="flex items-center p-4 bg-[#0B0B1C] rounded-2xl shadow-md h-33"
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", stiffness: 150 }}
      >
        <FaRegLightbulb className="text-[#FFEA00] text-3xl" />
        <span className="text-xl text-white ml-3">
          Business Planning & Development
        </span>
      </motion.div>

      <motion.div
        className="flex items-center p-4 bg-[#0B0B1C] rounded-2xl shadow-md"
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", stiffness: 150 }}
      >
        <FaCompass className="text-[#FFEA00] text-3xl" />
        <span className="text-xl text-white ml-3">
          Strategic Management
        </span>
      </motion.div>

      <motion.div
        className="flex items-center p-4 bg-[#0B0B1C] rounded-2xl shadow-md h-33"
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", stiffness: 150 }}
      >
        <FaSearchDollar className="text-[#FFEA00] text-3xl" />
        <span className="text-xl text-white ml-3">
          Market Research & Consumer Insights
        </span>
      </motion.div>

      <motion.div
        className="flex items-center p-4 bg-[#0B0B1C] rounded-2xl shadow-md"
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", stiffness: 150 }}
      >
        <LuReceipt className="text-[#FFEA00] text-3xl" />
        <span className="text-xl text-white ml-3">
          Cost Accounting & Budgetary Controls
        </span>
      </motion.div>

      <motion.div
        className="flex items-center p-4 bg-[#0B0B1C] rounded-2xl shadow-md h-33"
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", stiffness: 150 }}
      >
        <FaProjectDiagram className="text-[#FFEA00] text-3xl" />
        <span className="text-xl text-white ml-3">
          Business Model Innovation
        </span>
      </motion.div>

      <motion.div
        className="flex items-center p-4 bg-[#0B0B1C] rounded-2xl shadow-md"
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", stiffness: 150 }}
      >
        <LuClipboardList className="text-[#FFEA00] text-3xl" />
        <span className="text-xl text-white ml-3">
          Project Management
        </span>
      </motion.div>

      <motion.div
        className="flex items-center p-4 bg-[#0B0B1C] rounded-2xl shadow-md h-33"
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", stiffness: 150 }}
      >
        <FaShieldAlt className="text-[#FFEA00] text-3xl" />
        <span className="text-xl text-white ml-3">
          Risk & Compliance Management
        </span>
      </motion.div>

      <motion.div
        className="flex items-center p-4 bg-[#0B0B1C] rounded-2xl shadow-md"
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", stiffness: 150 }}
      >
        <HiOutlineMapPin className="text-[#FFEA00] text-3xl" />
        <span className="text-xl text-white ml-3">
          Product Positioning
        </span>
      </motion.div>
 */}

    </div>
  </motion.section>
</motion.div>

        


       

        


    </section>
  )
}

export default Skills