import { motion } from 'framer-motion';

const experiences = [
  {
    title: "Lead Developer",
    company: "Freelance",
    period: "2023 - Present",
    desc: "Building high-performance web applications using Laravel, React, and modern CSS frameworks. Focused on client satisfaction and clean code.",
  },
  {
    title: "Web Developer Intern",
    company: "Tech Solutions",
    period: "2022 - 2023",
    desc: "Assisted in developing enterprise-level dashboard systems and optimizing database queries for large-scale data sets.",
  },
  {
    title: "Computer Science Student",
    company: "University Muhammadiyah of Cirebon",
    period: "2022- 2026",
    desc: "Focused on Software Engineering, UI/UX Designer, and Web Development. Graduated with honors.",
  },
];

const Experience = () => {
  return (
    <section id="experience" className="py-24 px-4 overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold mb-16 text-center dark:text-white tracking-tight">My Experience</h2>
        
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500/0 via-blue-500/50 to-blue-500/0 transform md:-translate-x-1/2" />

          <div className="space-y-16">
            {experiences.map((exp, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className={`relative flex flex-col md:flex-row items-center ${
                  idx % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-1/2 w-4 h-4 bg-blue-500 rounded-full shadow-[0_0_15px_rgba(59,130,246,0.8)] transform -translate-x-1/2 z-10 hidden md:block" />

                <div className="w-full md:w-1/2 pl-8 md:pl-0 md:px-12">
                  <div className={`p-8 bg-white/5 dark:bg-slate-900/50 backdrop-blur-xl border border-slate-200/50 dark:border-slate-800/50 rounded-3xl shadow-xl hover:border-blue-500/30 transition-colors group ${
                    idx % 2 === 0 ? 'text-left md:text-right' : 'text-left'
                  }`}>
                    <span className="text-blue-500 font-bold text-sm mb-2 block tracking-widest">{exp.period}</span>
                    <h3 className="text-2xl font-bold mb-1 dark:text-white">{exp.title}</h3>
                    <p className="text-slate-500 dark:text-slate-400 font-medium mb-4">{exp.company}</p>
                    <p className="text-slate-600 dark:text-slate-500 text-sm leading-relaxed">{exp.desc}</p>
                  </div>
                </div>
                
                <div className="hidden md:block w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
