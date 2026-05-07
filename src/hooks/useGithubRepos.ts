import { useState, useEffect } from 'react';

export interface Repo {
  id: number;
  name: string;
  description: string;
  html_url: string;
  stargazers_count: number;
  language: string;
  homepage: string | null;
  forks_count: number;
}

export function useGithubRepos(username: string, limit?: number) {
  const [repos, setRepos] = useState<Repo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchRepos() {
      try {
        setLoading(true);
        // Mengambil repo yang diurutkan berdasarkan update terakhir
        const res = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=100`);
        if (!res.ok) throw new Error('Gagal memuat repository GitHub');
        const data = await res.json();
        
        // Hanya menampilkan repo yang bukan fork (project asli)
        const filtered = data.filter((repo: any) => !repo.fork);
        setRepos(limit ? filtered.slice(0, limit) : filtered);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchRepos();
  }, [username, limit]);

  return { repos, loading, error };
}
