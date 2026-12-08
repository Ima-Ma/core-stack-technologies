import React from 'react';
import { 
  FaReact, FaNodeJs, FaPython, FaHtml5, FaCss3Alt, FaJs, FaDocker, FaAws, FaGitAlt 
} from 'react-icons/fa';
import { 
  SiTypescript, SiMongodb, SiTailwindcss, SiPostgresql, SiFirebase, SiFigma, SiNextdotjs 
} from 'react-icons/si';

const TechMarquee = () => {
  const techStack = [
    { icon: <FaReact className="text-[#61DAFB]" />, name: "React" },
    { icon: <SiNextdotjs className="text-black" />, name: "Next.js" },
    { icon: <FaNodeJs className="text-[#339933]" />, name: "Node.js" },
    { icon: <SiTypescript className="text-[#3178C6]" />, name: "TypeScript" },
    { icon: <FaJs className="text-[#F7DF1E]" />, name: "JavaScript" },
    { icon: <FaPython className="text-[#3776AB]" />, name: "Python" },
    { icon: <SiMongodb className="text-[#47A248]" />, name: "MongoDB" },
    { icon: <SiPostgresql className="text-[#4169E1]" />, name: "PostgreSQL" },
    { icon: <SiTailwindcss className="text-[#06B6D4]" />, name: "Tailwind" },
    { icon: <FaDocker className="text-[#2496ED]" />, name: "Docker" },
    { icon: <FaAws className="text-[#FF9900]" />, name: "AWS" },
    { icon: <SiFirebase className="text-[#FFCA28]" />, name: "Firebase" },
    { icon: <SiFigma className="text-[#F24E1E]" />, name: "Figma" },
    { icon: <FaGitAlt className="text-[#F05032]" />, name: "Git" },
  ];

  const doubleStack = [...techStack, ...techStack];

  return (
    <section className="py-1 relative overflow-hidden">
      {/* Lifted Container */}
      <div className="relative py-8 bg-white border-y border-slate-100 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.05)]">
        
        {/* Edge Fading Gradients (White) */}
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-white to-transparent z-10" />

        <div className="flex overflow-hidden group">
          <div className="flex animate-marquee whitespace-nowrap pause-group-hover">
            {doubleStack.map((tech, index) => (
              <div 
                key={index} 
                className="flex items-center gap-4 mx-10 md:mx-16 group/item transition-all duration-500"
              >
                {/* Icon Container with lifted hover effect */}
                <div className="text-4xl md:text-5xl filter  hover:-0 transition-all duration-500 transform group-hover/item:scale-110 group-hover/item:-translate-y-2">
                  {tech.icon}
                </div>
                
                {/* Text styling */}
                <span className="text-slate-900 group-hover/item:text-slate-900 text-sm md:text-lg font-bold uppercase tracking-[0.25em] transition-colors duration-500">
                  {tech.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: inline-flex;
          animation: marquee 40s linear infinite;
        }
        .pause-group-hover:hover .animate-marquee {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
};

export default TechMarquee;