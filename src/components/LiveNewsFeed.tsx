import React, { useState, useEffect } from 'react';
import { BookOpen, Clock, RefreshCw, Radio, ExternalLink, Globe, ShieldAlert } from 'lucide-react';
import { Article } from '../types';

export const LiveNewsFeed: React.FC = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [lastUpdated, setLastUpdated] = useState<string>('');

  const categories = ['All', 'Indian Markets', 'US Stocks', 'Crypto', 'Macro & Geopolitics'];

  const fetchNews = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/news?category=${encodeURIComponent(selectedCategory)}`);
      const json = await res.json();
      if (json.success && Array.isArray(json.data)) {
        setArticles(json.data);
        setLastUpdated(json.lastUpdated || new Date().toLocaleTimeString());
      } else {
        setError('Unable to fetch live news feed — Please Retry');
      }
    } catch (err) {
      setError('Unable to fetch live news feed — Please Retry');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNews();
  }, [selectedCategory]);

  return (
    <section className="py-12 bg-[#0B0E11] text-slate-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 pb-6 border-b border-slate-800 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-emerald-400 text-xs font-mono uppercase tracking-wider mb-2">
              <Radio className="w-4 h-4 animate-pulse" />
              <span>Live World Business News Wire • Hourly Grounded Refresh</span>
            </div>
            <h1 className="text-3xl font-black text-white">
              Live Business & Market News Feed
            </h1>
            <p className="text-slate-400 text-sm mt-1">
              Fresh headlines sourced from CNBC, Bloomberg, Reuters, Economic Times, Moneycontrol, and Livemint.
            </p>
          </div>

          <div className="flex items-center space-x-3">
            <span className="text-xs font-mono text-slate-400">Last Synced: {lastUpdated || 'Just now'}</span>
            <button
              onClick={fetchNews}
              disabled={loading}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-semibold flex items-center space-x-1.5 shadow-lg shadow-emerald-600/20 transition-all"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Refresh Wire</span>
            </button>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                selectedCategory === cat
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
                  : 'bg-[#14181E] border border-slate-800 text-slate-300 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Error Banner */}
        {error && (
          <div className="mb-6 p-4 bg-rose-500/10 border border-rose-500/30 rounded-2xl flex items-center justify-between text-rose-400 text-xs font-mono">
            <div className="flex items-center space-x-2">
              <ShieldAlert className="w-5 h-5 shrink-0" />
              <span>{error}</span>
            </div>
            <button onClick={fetchNews} className="px-3 py-1 bg-rose-500 text-white font-bold rounded-lg hover:bg-rose-600">
              Retry
            </button>
          </div>
        )}

        {/* News Feed Grid */}
        {loading && articles.length === 0 ? (
          <div className="py-24 text-center text-slate-400">
            <RefreshCw className="w-8 h-8 animate-spin mx-auto mb-3 text-emerald-400" />
            <p className="text-sm font-mono">Fetching live grounded world news wire...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {articles.map((item, idx) => (
              <div
                key={item.id || idx}
                className="bg-[#14181E] border border-slate-800 hover:border-emerald-500/40 rounded-2xl p-6 transition-all group flex flex-col justify-between shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 font-mono text-xs font-semibold rounded-lg">
                      {item.source || 'Bloomberg / Reuters'}
                    </span>
                    <span className="text-xs font-mono text-slate-400 flex items-center space-x-1">
                      <Clock className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{item.time || 'Just now'}</span>
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors leading-snug mb-3">
                    {item.title}
                  </h3>
                  <p className="text-slate-300 text-xs leading-relaxed mb-4">
                    {item.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs">
                  <span className="text-slate-400 font-mono">{item.category || selectedCategory}</span>
                  <a
                    href={item.url && item.url !== '#' ? item.url : 'https://www.reuters.com/markets'}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center space-x-1 text-emerald-400 hover:underline font-semibold"
                  >
                    <span>Original Source</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
};
