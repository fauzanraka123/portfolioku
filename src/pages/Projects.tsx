import { useGithubRepos } from '../hooks/useGithubRepos';

export default function Projects() {
  const { repos, loading, error } = useGithubRepos('fauzanraka123');

  return (
    <div className="space-y-8 py-10">
      <section className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8 text-slate-800 dark:text-white">Semua Project GitHub</h2>
        
        {loading && (
          <div className="flex justify-center items-center py-20">
            <p className="text-slate-500 animate-pulse">Memuat repository dari GitHub...</p>
          </div>
        )}
        
        {error && (
          <div className="bg-red-50 dark:bg-red-900/20 text-red-500 p-4 rounded-lg text-center">
            {error}
          </div>
        )}
        
        {!loading && !error && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {repos.length === 0 && (
              <p className="text-slate-500 col-span-full text-center">Belum ada public repository.</p>
            )}
            {repos.map((repo) => (
              <a 
                href={repo.html_url} 
                target="_blank" 
                rel="noreferrer" 
                key={repo.id} 
                className="group block bg-white/70 dark:bg-slate-800/50 backdrop-blur-md border border-slate-200/50 dark:border-slate-700/50 p-6 rounded-2xl shadow-sm hover:shadow-xl hover:border-blue-500/50 transition-all duration-500 hover:-translate-y-2"
              >
                <h3 className="text-xl font-bold mb-2 text-slate-800 dark:text-slate-100">{repo.name}</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm mb-6 line-clamp-2 min-h-[40px]">
                  {repo.description || 'Tidak ada deskripsi.'}
                </p>
                <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
                  <div className="flex items-center gap-3">
                    {repo.language && (
                      <span className="flex items-center gap-1">
                        <span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span>
                        {repo.language}
                      </span>
                    )}
                  </div>
                  <span className="flex items-center gap-1">
                    <svg className="w-4 h-4 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    {repo.stargazers_count}
                  </span>
                </div>
              </a>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
