import { motion } from 'framer-motion';
import { useGithubRepos } from '../../hooks/useGithubRepos';
import { FiGithub, FiExternalLink, FiStar, FiGitBranch } from 'react-icons/fi';

const Projects = () => {
  const { repos, loading, error } = useGithubRepos('fauzanraka123', 6);

  return (
    <section id="projects" className="py-24 px-4 bg-slate-50/50 dark:bg-transparent">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-4 tracking-tight dark:text-white"
          >
            Featured Works
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto"
          >
            A collection of my latest projects fetched directly from GitHub. 
            Focusing on quality code and impactful solutions.
          </motion.p>
        </div>

        {loading && (
          <div className="flex justify-center items-center h-64">
            <div className="w-12 h-12 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin" />
          </div>
        )}

        {error && (
          <div className="text-center p-8 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-500">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {repos.map((repo, idx) => (
            <motion.div
              key={repo.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group relative h-full bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden hover:border-blue-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/10"
            >
              <div className="p-8 flex flex-col h-full">
                <div className="flex justify-between items-start mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center text-blue-500 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg shadow-blue-500/10">
                    <FiGithub size={28} />
                  </div>
                  <div className="flex gap-4">
                    <a href={repo.html_url} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-blue-500 transition-colors">
                      <FiGithub size={20} />
                    </a>
                    {repo.homepage && (
                      <a href={repo.homepage} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-blue-500 transition-colors">
                        <FiExternalLink size={20} />
                      </a>
                    )}
                  </div>
                </div>

                <h3 className="text-2xl font-bold mb-3 text-slate-800 dark:text-white group-hover:text-blue-500 transition-colors">
                  {repo.name}
                </h3>
                
                <p className="text-slate-500 dark:text-slate-400 text-sm mb-8 line-clamp-3 flex-grow">
                  {repo.description || 'Modern web application built with best practices and clean code structure.'}
                </p>

                <div className="flex items-center gap-6 mt-auto pt-6 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                    <FiStar className="text-yellow-500" /> {repo.stargazers_count}
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                    <FiGitBranch className="text-blue-500" /> {repo.forks_count}
                  </div>
                  {repo.language && (
                    <div className="ml-auto text-xs font-bold uppercase tracking-widest text-blue-500">
                      {repo.language}
                    </div>
                  )}
                </div>
              </div>
              
              {/* Cinematic Overlay on Hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
           <a 
            href="https://github.com/fauzanraka123" 
            target="_blank" 
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-slate-500 hover:text-blue-500 font-bold transition-colors"
           >
             Explore More Projects on GitHub <FiArrowRight />
           </a>
        </div>
      </div>
    </section>
  );
};

const FiArrowRight = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
  </svg>
);

export default Projects;
