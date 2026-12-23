import React, { useState, useEffect } from 'react';
import { Bookmark, Trash2, TrendingUp, TrendingDown, RefreshCw, ShieldAlert } from 'lucide-react';
import { LiveQuote } from '../types';

interface WatchlistViewProps {
  watchlist: string[];
  toggleWatchlist: (symbol: string) => void;
  setActiveTab: (tab: string) => void;
}

export const WatchlistView: React.FC<WatchlistViewProps> = ({ watchlist, toggleWatchlist, setActiveTab }) => {
  const [quotes, setQuotes] = useState<Record<string, LiveQuote | null>>({});
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchWatchlistQuotes = async () => {
    if (watchlist.length === 0) {
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const newQuotes: Record<string, LiveQuote | null> = {};
      for (const ticker of watchlist) {
        // Determine market type
        const isCrypto = ['BTC', 'ETH', 'SOL', 'XRP', 'BNB', 'DOGE'].includes(ticker);
        const isIndia = ['RELIANCE', 'TCS', 'HDFCBANK', 'INFY', 'ICICIBANK', 'SBIN', 'TATAMOTORS'].includes(ticker);
        const market = isCrypto ? 'crypto' : isIndia ? 'india' : 'us';

        try {
          const res = await fetch(`/api/quote?symbol=${encodeURIComponent(ticker)}&market=${market}`);
          const json = await res.json();
          if (json.success && json.data) {
            newQuotes[ticker] = json.data;
          } else {
            newQuotes[ticker] = null;
          }
        } catch (e) {
          newQuotes[ticker] = null;
        }
      }
      setQuotes(newQuotes);
    } catch (err) {
      setError('Unable to fetch live watchlist quotes — Please Retry');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWatchlistQuotes();
  }, [watchlist]);

  return (
    <section className="py-12 bg-[#0B0E11] text-slate-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 pb-6 border-b border-slate-800 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-emerald-400 text-xs font-mono uppercase tracking-wider mb-2">
              <Bookmark className="w-4 h-4" />
              <span>Personalized Portfolio Watchlist (Stored Locally)</span>
            </div>
            <h1 className="text-3xl font-black text-white">
              Pinned Watchlist ({watchlist.length})
            </h1>
            <p className="text-slate-400 text-sm mt-1">
              Live grounded market tracking for your favorite stocks and cryptocurrencies.
            </p>
          </div>

          <button
            onClick={fetchWatchlistQuotes}
            disabled={loading}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-semibold flex items-center space-x-1.5 shadow-lg shadow-emerald-600/20 transition-all"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh Watchlist</span>
          </button>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-rose-500/10 border border-rose-500/30 rounded-2xl flex items-center justify-between text-rose-400 text-xs font-mono">
            <span>{error}</span>
            <button onClick={fetchWatchlistQuotes} className="px-3 py-1 bg-rose-500 text-white font-bold rounded-lg">Retry</button>
          </div>
        )}

        {watchlist.length === 0 ? (
          <div className="py-24 text-center space-y-4">
            <Bookmark className="w-12 h-12 text-slate-600 mx-auto" />
            <h3 className="text-xl font-bold text-slate-300">Your Watchlist is Empty</h3>
            <p className="text-sm text-slate-500 max-w-md mx-auto">
              Browse US Equities, Indian Markets, or Crypto and click the bookmark icon on any ticker to pin it here.
            </p>
            <button
              onClick={() => setActiveTab('markets')}
              className="px-6 py-2.5 bg-emerald-600 text-white rounded-xl text-xs font-bold shadow-lg shadow-emerald-600/30 transition-all"
            >
              Explore Live Markets
            </button>
          </div>
        ) : loading && Object.keys(quotes).length === 0 ? (
          <div className="py-24 text-center text-slate-400">
            <RefreshCw className="w-8 h-8 animate-spin mx-auto mb-3 text-emerald-400" />
            <p className="text-sm font-mono">Fetching live watchlist quotes...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {watchlist.map((ticker) => {
              const q = quotes[ticker];
              const isPositive = q && q.changePercent && !String(q.changePercent).startsWith('-');

              return (
                <div
                  key={ticker}
                  className="bg-[#14181E] border border-slate-800 hover:border-emerald-500/40 rounded-2xl p-5 transition-all group flex flex-col justify-between shadow-lg"
                >
                  <div>
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <span className="text-xs font-mono text-emerald-400 font-bold px-2 py-0.5 bg-emerald-500/10 rounded-md uppercase">
                          {ticker}
                        </span>
                        <h3 className="text-base font-bold text-white mt-1.5">{q?.name || ticker}</h3>
                      </div>

                      <button
                        onClick={() => toggleWatchlist(ticker)}
                        className="p-2 rounded-xl bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 transition-colors"
                        title="Remove from Watchlist"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    {q ? (
                      <div className="my-4 flex items-baseline justify-between">
                        <span className="text-2xl font-mono font-black text-white">
                          {typeof q.price === 'number' ? q.price.toLocaleString() : q.price}
                        </span>
                        <div className={`flex items-center space-x-1 font-mono text-sm font-bold ${isPositive ? 'text-emerald-400' : 'text-rose-500'}`}>
                          {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                          <span>{q.changePercent}%</span>
                        </div>
                      </div>
                    ) : (
                      <div className="my-6 text-center text-xs font-mono text-slate-500">
                        Unable to fetch live quote — Retry
                      </div>
                    )}
                  </div>

                  <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400 font-mono">
                    <span>Mkt Cap: <strong className="text-slate-200">{q?.marketCap || 'N/A'}</strong></span>
                    <span className="text-[10px] text-slate-500">{q?.lastUpdated || 'Live'}</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
};
