import React from 'react'
import { Rocket, TrendingUp, Code2 } from "lucide-react";



const Expertise = () => {
  return (
    <section id="Expertise" className='w-full h-full flex flex-col items-center justify-center bg-[#020618]'>

        <h1 className='text-gray-100 font-bold text-5xl sm:text-5xl md:text-7xl'>My Expertise</h1>

        <div className='w-full min-h-screen grid grid-cols-1 sm:grid-cols-3 gap-8 place-items-center mt-10 px-6 py-10'>

            {/* Entrepreneurship */}
            <div className='flex flex-col items-center group border border-gray-700 rounded-2xl p-6 
                hover:scale-105 transition-transform duration-500 hover:border-[#FFEA00] bg-[#020618]/40 shadow-md backdrop-blur h-auto'>
                <Rocket className='w-12 h-12 text-[#00FFFF] mb-4 group-hover:scale-110 transition-transform duration-500' />
                <h2 className='text-2xl sm:text-3xl text-gray-100 font-semibold text-center'>Entrepreneurship</h2>
                <p className='text-gray-300 mt-3 text-center leading-relaxed text-left block'>
                I don’t just chase opportunities; I engineer them from chaos.
                Turning wild ideas into ventures that actually work is my thing—
                and yes, calculated risk is my favorite kind of thrill.
                </p>
            </div>

            {/* Marketing Strategy */}
            <div className='flex flex-col items-center group border border-gray-700 rounded-2xl p-6 
                hover:scale-105 transition-transform duration-500 hover:border-[#FFEA00] bg-[#020618]/40 shadow-md backdrop-blur h-auto'>
                <TrendingUp className='w-12 h-12 text-[#00FFFF] mb-4 group-hover:scale-110 transition-transform duration-500' />
                <h2 className='text-2xl sm:text-3xl text-gray-100 font-semibold text-center'>Marketing Strategy</h2>
                <p className='text-gray-300 mt-3 text-center leading-relaxed text-left block'>
                    Adept at crafting data-driven campaigns that connect brands to audiences through insight,
                    storytelling, and precision, turning attention into action and strategy into success.
                </p>
            </div>

            {/* Front-End Development */}
            <div className='flex flex-col items-center group border border-gray-700 rounded-2xl p-6 
                hover:scale-105 transition-transform duration-500 hover:border-[#FFEA00] bg-[#020618]/40 shadow-md backdrop-blur h-auto'>
                <Code2 className='w-12 h-12 text-[#00FFFF] mb-4 group-hover:scale-110 transition-transform duration-500' />
                <h2 className='text-2xl sm:text-3xl text-gray-100 font-semibold text-center'>Front-End Development</h2>
                <p className='text-gray-300 mt-3 text-center leading-relaxed text-left block'>
                Skilled in crafting responsive and interactive interfaces using
                HTML, CSS, JavaScript, React, Tailwind, ShadCN, and Three.js,
                making browsers behave and designs come alive.
                </p>
            </div>
            
           <div className="relative w-full h-full bg-[#020618] overflow-hidden">
                        {/* Faint code background one*/}
                <div className="absolute inset-0 opacity-10 text-green-400 font-mono text-sm leading-relaxed whitespace-pre w-full h-full">
                   {`
const developer = "Caleb";
const skills = ["React", "Tailwind", "JavaScript", "Marketing", "Entrepreneurship"];
function createMagic() {
  return skills.map(skill => skill + "");
}
const ideas = ["SomaFast", "Portfolio", "InnovationHub", "CreativeCampaign"];
const energyLevel = 99;
let focus = true;
function buildFuture(idea) {
  if (!focus) throw new Error("NullPointerException: focus not found");
  return \`\${developer} is building \${idea}\`;
}
  class Developer:
    def __init__(self, name, stack, energy=100):
        self.name = name
        self.stack = stack
        self.energy = energy

    def code(self, project):
        if self.energy <= 0:
            print("Coffee required before coding!")
            return
        print(f" {self.name} is building {project} using {', '.join(self.stack)}...")
        self.energy -= 20

    def recharge(self):
        print("Recharging with caffeine and good vibes...")
        self.energy = 100

caleb = Developer("Caleb Baya", ["React", "Tailwind", "JavaScript", "Three.js"])
caleb.code("SomaFast")
caleb.recharge()
caleb.code("Portfolio Website")
`}
                </div>
        </div>


            <div className="relative w-full h-full bg-[#020618] overflow-hidden">
                        {/* Faint code background two */}
                <div className="absolute inset-0 opacity-10 text-green-400 font-mono text-sm leading-relaxed whitespace-pre w-full h-full mt-60">
                    {`
for (const idea of ideas) {
console.log(buildFuture(idea));
}
const mindset = {
 curiosity: "∞",
  growth: true,
  caffeine: "high",
  rest: "optional",
};
function brainstorm() {
  return mindset.growth ? "Ideas flowing..." : "Take a break ";
}
  
                  `}
                  
                </div>
            </div>

            <div className="relative w-full h-screen bg-[#020618] overflow-hidden">
                        {/* Faint code background three */}
                <div className="absolute inset-0 opacity-10 text-green-400 font-mono text-sm leading-relaxed whitespace-pre w-full h-full">
                    {`
function brainstorm() {
  return mindset.growth ? "Ideas flowing..." : "Take a break ";
}
setInterval(() => {
  console.log(brainstorm());
}, 5000);
const campaign = {
  target: "audience",
  method: "data-driven",
  result: () => "engagement + conversions"
};
function launchCampaign() {
  return \`Launching \${campaign.method} strategy for \${campaign.target} \`;
}
const magic = createMagic();
console.log(launchCampaign());
console.log(magic);

CREATE DATABASE startup_db;
USE startup_db;
CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100),
  email VARCHAR(255) UNIQUE,
  joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO users (name, email) VALUES
('Caleb Baya', 'caleb@somafast.com'),
('Mercy Kadzo', 'mkadzo@gmail.com');
SELECT * FROM users WHERE joined_at > '2025-01-01';
                  `}
                </div>
            </div>



    </div>



    </section>
  )
}

export default Expertise