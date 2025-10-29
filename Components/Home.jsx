import React from 'react'
import { motion } from 'framer-motion'
import { Sparkles, Sparkle } from "lucide-react";

const Home = () => {
  return (
    <section
      id="Home"
      className="w-full h-screen flex flex-col items-center justify-center text-center 
      bg-slate-950 overflow-hidden bg-[radial-gradient(650px_at_50%_10px,#3e3e3e,transparent)]"
    >
      <Sparkles className="text-[#FFD700] w-6 h-6 drop-shadow-lg animate-pulse" />
      <motion.h1
        id="baya"
        className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl text-gray-100 font-bold 
        tracking-widest text-center break-words 
        bg-gradient-to-r from-[#F8FAFC] via-[#FACC15] to-[#00FFFF]
        bg-clip-text text-transparent motion-safe:hover:animate-bounce"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        BAYA CALEB
      </motion.h1>

      

      <motion.h2
        className="text-base sm:text-xl md:text-2xl text-gray-100 font-bold mt-6 tracking-widest w-full"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.3 }}
      >
        ENTREPRENEUR, MARKETING STRATEGIST & FRONT END DEVELOPER
      </motion.h2>

      <motion.p
        className="mt-20 text-[#EEBF04] text-xl font-semibold opacity-20 hover:opacity-70"
        transition={{ duration: 1.5, delay: 0.6 }}
      >
        I turn ideas into brands, and brands into experiences <br /> — all before my coffee gets cold.
      </motion.p> 

      <Sparkle className="w-6 h-6 text-[#FFD700] drop-shadow-lg animate-pulse mt-20 mr-50" />

      <Sparkles className="text-[#FFD700] w-6 h-6 drop-shadow-lg animate-pulse mt-20 ml-40" />


      
    </section>
  )
}

export default Home
