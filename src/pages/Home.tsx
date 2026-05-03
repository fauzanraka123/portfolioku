import SplitText from '../components/ui/SplitText';
import { Link } from 'react-router-dom';

export default function Home() {
  const skills = ['React', 'TypeScript', 'Tailwind CSS', 'Laravel', 'MySQL', 'Git'];
  const projects = [
    { title: 'E-Commerce App', desc: 'Platform jual beli dengan fitur keranjang dan checkout.' },
    { title: 'Dashboard Admin', desc: 'Sistem manajemen data dengan analitik interaktif.' },
    { title: 'Portfolio Website', desc: 'Website portofolio modern menggunakan React & Tailwind.' }
  ];

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="text-center py-20 flex flex-col items-center">
        <SplitText
          text="Fauzan Raka"
          className="text-5xl md:text-7xl font-extrabold mb-4 tracking-tight text-slate-900 dark:text-white"
          delay={50}
          duration={0.8}
          ease="back.out(1.5)"
          splitType="chars"
        />
        <p className="text-xl md:text-2xl text-slate-500 dark:text-slate-400 font-medium mb-8">
          Web Developer
        </p>
        <Link 
          to="/projects" 
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-semibold transition-transform hover:scale-105"
        >
          Lihat Karya Saya
        </Link>
      </section>

      {/* Skills Section */}
      <section className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold mb-6 text-center text-slate-800 dark:text-slate-200">Tech Stack & Skills</h2>
        <div className="flex flex-wrap justify-center gap-4">
          {skills.map((skill) => (
            <div key={skill} className="px-6 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-sm hover:shadow-md transition">
              <span className="font-semibold text-slate-700 dark:text-slate-300">{skill}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Highlight Projects */}
      <section className="max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold mb-6 text-center text-slate-800 dark:text-slate-200">Highlight Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((proj, idx) => (
            <div key={idx} className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-6 rounded-xl shadow-sm hover:shadow-md transition-all hover:-translate-y-1">
              <div className="w-full h-40 bg-slate-100 dark:bg-slate-900 rounded-lg mb-4 flex items-center justify-center">
                <span className="text-slate-400">Preview</span>
              </div>
              <h3 className="text-xl font-bold mb-2 text-slate-800 dark:text-slate-100">{proj.title}</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm">{proj.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
