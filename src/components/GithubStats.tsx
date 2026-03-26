import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Github, Star, GitFork, BookOpen, Users } from 'lucide-react';

interface GithubData {
  public_repos: number;
  followers: number;
  following: number;
  total_stars: number;
  top_languages: { name: string; count: number }[];
}

export default function GithubStats() {
  const [data, setData] = useState<GithubData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchGithubData = async () => {
      try {
        const userResponse = await fetch('https://api.github.com/users/kofiDubatey');
        if (!userResponse.ok) throw new Error('Failed to fetch user');
        const userData = await userResponse.json();

        const reposResponse = await fetch('https://api.github.com/users/kofiDubatey/repos?per_page=100&sort=updated');
        if (!reposResponse.ok) throw new Error('Failed to fetch repos');
        const reposData = await reposResponse.json();

        const totalStars = reposData.reduce((acc: number, repo: any) => acc + repo.stargazers_count, 0);
        
        const languages: { [key: string]: number } = {};
        reposData.forEach((repo: any) => {
          if (repo.language) {
            languages[repo.language] = (languages[repo.language] || 0) + 1;
          }
        });

        const topLanguages = Object.entries(languages)
          .map(([name, count]) => ({ name, count }))
          .sort((a, b) => b.count - a.count)
          .slice(0, 5);

        setData({
          public_repos: userData.public_repos,
          followers: userData.followers,
          following: userData.following,
          total_stars: totalStars,
          top_languages: topLanguages,
        });
      } catch (err) {
        console.error('Error fetching GitHub stats:', err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchGithubData();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-accent"></div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="text-center py-12 text-slate-500">
        <p>Could not load GitHub statistics at this time.</p>
        <a 
          href="https://github.com/kofiDubatey" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-accent hover:underline mt-2 inline-block"
        >
          View GitHub Profile
        </a>
      </div>
    );
  }

  const stats = [
    { label: 'Repositories', value: data.public_repos, icon: BookOpen },
    { label: 'Total Stars', value: data.total_stars, icon: Star },
    { label: 'Followers', value: data.followers, icon: Users },
    { label: 'Following', value: data.following, icon: GitFork },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mt-24"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div className="flex items-center gap-3">
          <Github className="w-8 h-8 text-accent" />
          <div>
            <h4 className="text-2xl font-bold">GitHub Activity</h4>
            <p className="text-sm text-slate-500">Real-time statistics from @kofiDubatey</p>
          </div>
        </div>
        <a 
          href="https://github.com/kofiDubatey" 
          target="_blank" 
          rel="noopener noreferrer"
          className="btn-secondary text-sm py-2 px-4 inline-flex items-center gap-2"
        >
          View Profile <Github className="w-4 h-4" />
        </a>
      </div>
      
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 grid grid-cols-2 gap-4">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-8 text-center group hover:border-accent/50 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center text-accent mx-auto mb-4 group-hover:bg-accent group-hover:text-white transition-all">
                <stat.icon className="w-6 h-6" />
              </div>
              <div className="text-3xl font-bold mb-1">{stat.value}</div>
              <div className="text-xs uppercase tracking-widest text-slate-500">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glass-card p-8"
        >
          <h5 className="text-lg font-bold mb-6 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-accent" />
            Top Languages
          </h5>
          <div className="space-y-6">
            {data.top_languages.map((lang, index) => (
              <div key={index}>
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-medium text-slate-300">{lang.name}</span>
                  <span className="text-slate-500">{lang.count} Repos</span>
                </div>
                <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${(lang.count / data.public_repos) * 100}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.5 + (index * 0.1) }}
                    className="h-full bg-accent"
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
