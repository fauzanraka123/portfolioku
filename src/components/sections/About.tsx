import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-24 px-4 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl font-bold mb-8 tracking-tight bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-400 bg-clip-text text-transparent">
            About Me
          </h2>
          <div className="space-y-6 text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
            <p>
              I am a passionate Web Developer focused on creating beautiful and functional digital solutions. 
              My journey in web development started with a curiosity about how things work on the internet, 
              which evolved into a professional career building high-performance applications.
            </p>
            <p>
              I specialize in <span className="text-blue-500 font-medium">Full-stack Development</span>, 
              balancing elegant frontend aesthetics with robust backend architecture. 
              My goal is always to deliver seamless user experiences that leave a lasting impression.
            </p>
          </div>
          
          <div className="mt-10 p-6 bg-white/5 dark:bg-slate-900/50 backdrop-blur-md rounded-3xl border border-slate-200/50 dark:border-slate-800/50 shadow-xl">
             <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-500 font-bold">
                    FR
                </div>
                <div>
                    <h4 className="font-bold dark:text-white">Fauzan Raka</h4>
                    <p className="text-sm text-slate-500">Based in Indonesia</p>
                </div>
             </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="absolute inset-0 bg-blue-500/10 blur-[80px] -z-10 rounded-full" />
          <div className="bg-white/70 dark:bg-slate-800/40 backdrop-blur-xl border border-slate-200/50 dark:border-slate-700/50 p-10 rounded-[2rem] shadow-2xl">
            <h3 className="text-2xl font-bold mb-6 dark:text-slate-200">Our Vision</h3>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-8">
              We believe that every pixel counts. Our mission is to bridge the gap between complex logic and beautiful design, creating digital products that are not just used, but loved.
            </p>
            <div className="grid grid-cols-2 gap-6">
                {[
                  { label: 'Performance', val: '99%' },
                  { label: 'Security', val: 'Enterprise' },
                  { label: 'Uptime', val: '99.9%' },
                  { label: 'Support', val: '24/7' }
                ].map((stat) => (
                    <div key={stat.label} className="p-4 bg-slate-100/50 dark:bg-slate-900/50 rounded-2xl border border-slate-200/50 dark:border-slate-800/50">
                        <div className="text-blue-500 font-bold text-xl">{stat.val}</div>
                        <div className="text-xs text-slate-500 uppercase tracking-widest mt-1">{stat.label}</div>
                    </div>
                ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
