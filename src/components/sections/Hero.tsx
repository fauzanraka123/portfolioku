import { motion } from 'framer-motion';
import SplitText from '../ui/SplitText.jsx';
import { FiArrowRight, FiMail } from 'react-icons/fi';
import { Link } from 'react-scroll';
import LogoLoop from '../ui/LogoLoop';
import { 
  SiReact, SiTypescript, SiTailwindcss, SiLaravel, 
  SiMysql, SiGit, SiNextdotjs, SiJavascript, 
  SiVite, SiFramer 
} from 'react-icons/si';

const techLogos = [
  { node: <SiReact title="React" color="#61DAFB" />, title: "React" },
  { node: <SiTypescript title="TypeScript" color="#3178C6" />, title: "TypeScript" },
  { node: <SiTailwindcss title="Tailwind CSS" color="#06B6D4" />, title: "Tailwind CSS" },
  { node: <SiLaravel title="Laravel" color="#FF2D20" />, title: "Laravel" },
  { node: <SiMysql title="MySQL" color="#4479A1" />, title: "MySQL" },
  { node: <SiGit title="Git" color="#F05032" />, title: "Git" },
  { node: <SiNextdotjs title="Next.js" />, title: "Next.js" },
  { node: <SiJavascript title="JavaScript" color="#F7DF1E" />, title: "JavaScript" },
  { node: <SiVite title="Vite" color="#646CFF" />, title: "Vite" },
  { node: <SiFramer title="Framer Motion" color="#0055FF" />, title: "Framer Motion" },
];

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-[95vh] flex flex-col items-center justify-center text-center px-4 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10"
      >
        
        <SplitText
          text="Fauzan Raka"
          className="text-6xl md:text-9xl font-black mb-6 tracking-tighter text-slate-900 dark:text-white drop-shadow-2xl"
          delay={50}
          duration={0.8}
          ease="back.out(1.5)"
          splitType="chars"
        />

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="text-xl md:text-3xl text-slate-600 dark:text-slate-400 font-light mb-12 max-w-2xl mx-auto leading-relaxed"
        >
          Crafting <span className="text-blue-500 font-semibold italic">cinematic and simple</span> digital experiences with modern web technologies.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-20"
        >
          <Link 
            to="projects" 
            smooth={true}
            offset={-80}
            duration={500}
            className="group relative px-8 py-4 bg-blue-600 text-white rounded-full font-bold overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_30px_rgba(37,99,235,0.6)] cursor-pointer"
          >
            <div className="relative z-10 flex items-center gap-2">
              View Projects <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity" />
          </Link>
          
          <Link 
            to="contact" 
            smooth={true}
            offset={-80}
            duration={500}
            className="group px-8 py-4 bg-white/5 dark:bg-slate-900/50 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800 rounded-full font-bold backdrop-blur-md transition-all hover:bg-slate-100 dark:hover:bg-slate-800 hover:scale-105 active:scale-95 cursor-pointer"
          >
            <div className="flex items-center gap-2">
              Contact Me <FiMail />
            </div>
          </Link>
        </motion.div>

        {/* Tech Stack Loop in Hero */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="w-full max-w-5xl mx-auto"
        >
          <LogoLoop
            logos={techLogos}
            speed={25}
            direction="left"
            logoHeight={40}
            gap={60}
            fadeOut={false}
            scaleOnHover={true}
          />
        </motion.div>
      </motion.div>

      {/* Cinematic Glow Effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-[120px] pointer-events-none -z-10 animate-pulse" />
    </section>
  );
};

export default Hero;
