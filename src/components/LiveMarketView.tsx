import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, RefreshCw, Bookmark, Search, ShieldAlert, CheckCircle, Clock, ExternalLink } from 'lucide-react';
import { LiveQuote } from '../types';

interface LiveMarketViewProps {
  defaultMarket?: 'us' | 'india' | 'crypto';
  watchlist: string[];
  toggleWatchlist: (symbol: string) => void;
  searchQuery?: string;
}

export const LiveMarketView: React.FC<LiveMarketViewProps> = ({
  defaultMarket = 'us',
  watchlist,
  toggleWatchlist,
  searchQuery = ''
}) => {
  const [marketTab, setMarketTab] = useState<'us' | 'india' | 'crypto'>(defaultMarket);
  const [quotes, setQuotes] = useState<Record<string, LiveQuote | null>>({});
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [customTickerInput, setCustomTickerInput] = useState<string>('');
  const [additionalTickers, setAdditionalTickers] = useState<string[]>([]);
  const [countdown, setCountdown] = useState<number>(300); // 5 minute cache timer

  const defaultTickers = {
    us: ['AAPL', 'NVDA', 'MSFT', 'TSLA', 'AMZN', 'GOOGL'],
    india: ['RELIANCE', 'TCS', 'HDFCBANK', 'INFY', 'ICICIBANK', 'SBIN'],
    crypto: ['BTC', 'ETH', 'SOL', 'XRP', 'BNB', 'DOGE']
  };

  const currentList = [...defaultTickers[marketTab], ...additionalTickers.filter(t => !defaultTickers[marketTab].includes(t))];

  const fetchQuotes = async () => {
    setLoading(true);
    setError(null);
    try {
      const newQuotes: Record<string, LiveQuote | null> = {};
      for (const ticker of currentList) {
        try {
          const res = await fetch(`/api/quote?symbol=${encodeURIComponent(ticker)}&market=${marketTab}`);
          const json = await res.json();
          if (json.success && json.data) {
            newQuotes[ticker] = json.data;
          } else {
            newQuotes[ticker] = null;
          }
        } catch (err) {
          newQuotes[ticker] = null;
        }
      }
      setQuotes(prev => ({ ...prev, ...newQuotes }));
      setCountdown(300); // Reset 5m cache timer
    } catch (err: any) {
      setError('Unable to fetch live quotes — Please check connection & Retry');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuotes();
    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          fetchQuotes();
          return 300;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [marketTab]);

  const handleAddCustomTicker = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customTickerInput.trim()) return;
    const clean = customTickerInput.trim().toUpperCase();
    if (!currentList.includes(clean)) {
      setAdditionalTickers(prev => [...prev, clean]);
    }
    setCustomTickerInput('');
  };

  // Filtered by global search query if provided
  const displayedTickers = searchQuery.trim()
    ? currentList.filter(t => t.includes(searchQuery.toUpperCase()))
    : currentList;

  return (
    <section className="py-8 bg-[#0B0E11] text-slate-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header & Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 pb-6 border-b border-slate-800 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-emerald-400 text-xs font-mono uppercase tracking-wider mb-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>Live Grounded Data Feed (No Mock Fallbacks)</span>
            </div>
            <h1 className="text-3xl font-black text-white">
              {marketTab === 'us' && 'US Equities (S&P / NASDAQ Live)'}
              {marketTab === 'india' && 'Indian Markets (NSE / BSE Live)'}
              {marketTab === 'crypto' && 'Cryptocurrency Markets (24/7 Live)'}
            </h1>
            <p className="text-slate-400 text-sm mt-1">
              Real-time quotes grounded via Google Search & CoinGecko API. Cached for 5 minutes.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="bg-[#14181E] border border-slate-800 px-3.5 py-2 rounded-xl flex items-center space-x-2 text-xs font-mono text-slate-300">
              <Clock className="w-3.5 h-3.5 text-emerald-400" />
              <span>Next Cache Refresh: {Math.floor(countdown / 60)}m {countdown % 60}s</span>
            </div>
            <button
              onClick={fetchQuotes}
              disabled={loading}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-semibold flex items-center space-x-1.5 shadow-lg shadow-emerald-600/20 transition-all"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Refresh Now</span>
            </button>
          </div>
        </div>

        {/* Market Sub-Tabs & Add Ticker Form */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
          <div className="flex items-center space-x-2 bg-[#14181E] p-1.5 rounded-xl border border-slate-800">
            <button
              onClick={() => setMarketTab('us')}
              className={`px-5 py-2 rounded-lg text-xs font-bold transition-all ${
                marketTab === 'us' ? 'bg-emerald-600 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              🇺🇸 US Equities
            </button>
            <button
              onClick={() => setMarketTab('india')}
              className={`px-5 py-2 rounded-lg text-xs font-bold transition-all ${
                marketTab === 'india' ? 'bg-emerald-600 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              🇮🇳 Indian (NSE/BSE)
            </button>
            <button
              onClick={() => setMarketTab('crypto')}
              className={`px-5 py-2 rounded-lg text-xs font-bold transition-all ${
                marketTab === 'crypto' ? 'bg-emerald-600 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              ⚡ Crypto (24/7)
            </button>
          </div>

          <form onSubmit={handleAddCustomTicker} className="flex items-center space-x-2">
            <input
              type="text"
              placeholder={`Add custom ${marketTab === 'india' ? 'NSE Ticker (e.g. TATAMOTORS)' : marketTab === 'us' ? 'US Ticker (e.g. AMD)' : 'Coin (e.g. XRP)'}...`}
              value={customTickerInput}
              onChange={(e) => setCustomTickerInput(e.target.value)}
              className="px-4 py-2 bg-[#14181E] border border-slate-700 rounded-xl text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500 w-64"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-bold transition-colors"
            >
              Track Ticker
            </button>
          </form>
        </div>

        {/* Error Banner if any */}
        {error && (
          <div className="mb-6 p-4 bg-rose-500/10 border border-rose-500/30 rounded-2xl flex items-center justify-between text-rose-400 text-xs font-mono">
            <div className="flex items-center space-x-2">
              <ShieldAlert className="w-5 h-5 shrink-0" />
              <span>{error}</span>
            </div>
            <button
              onClick={fetchQuotes}
              className="px-3 py-1.5 bg-rose-500 text-white font-bold rounded-lg hover:bg-rose-600 transition-colors"
            >
              Retry
            </button>
          </div>
        )}

        {/* Quote Cards Grid */}
        {loading && Object.keys(quotes).length === 0 ? (
          <div className="py-24 text-center text-slate-400">
            <RefreshCw className="w-8 h-8 animate-spin mx-auto mb-3 text-emerald-400" />
            <p className="text-sm font-mono">Fetching live grounded market telemetry...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {displayedTickers.map((ticker) => {
              const q = quotes[ticker];
              const isWatchlisted = watchlist.includes(ticker);
              const isPositive = q && q.changePercent && !String(q.changePercent).startsWith('-');

              return (
                <div
                  key={ticker}
                  className="bg-[#14181E] border border-slate-800 hover:border-emerald-500/40 rounded-2xl p-5 transition-all group flex flex-col justify-between shadow-lg"
                >
                  <div>
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="text-xs font-mono text-emerald-400 font-bold px-2 py-0.5 bg-emerald-500/10 rounded-md uppercase">
                            {ticker}
                          </span>
                          <span className="text-[10px] font-mono text-slate-500">{q?.source || 'Grounded Feed'}</span>
                        </div>
                        <h3 className="text-base font-bold text-white mt-1.5 truncate max-w-[200px]">
                          {q?.name || ticker}
                        </h3>
                      </div>

                      <button
                        onClick={() => toggleWatchlist(ticker)}
                        className={`p-2 rounded-xl transition-colors ${
                          isWatchlisted
                            ? 'bg-emerald-500 text-[#0B0E11]'
                            : 'bg-slate-800/80 text-slate-400 hover:text-white'
                        }`}
                        title={isWatchlisted ? 'Remove from Watchlist' : 'Add to Watchlist'}
                      >
                        <Bookmark className="w-4 h-4" />
                      </button>
                    </div>

                    {q ? (
                      <div className="my-4 flex items-baseline justify-between">
                        <div>
                          <span className="text-2xl font-mono font-black text-white">
                            {typeof q.price === 'number' ? q.price.toLocaleString() : q.price}
                          </span>
                        </div>
                        <div className={`flex items-center space-x-1 font-mono text-sm font-bold ${isPositive ? 'text-emerald-400' : 'text-rose-500'}`}>
                          {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                          <span>{q.changePercent}%</span>
                        </div>
                      </div>
                    ) : (
                      <div className="my-6 text-center text-xs font-mono text-slate-500">
                        {loading ? 'Updating live quote...' : 'Unable to fetch live quote — Retry'}
                      </div>
                    )}
                  </div>

                  <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400 font-mono">
                    <span>Mkt Cap: <strong className="text-slate-200">{q?.marketCap || 'N/A'}</strong></span>
                    <span className="text-[10px] text-slate-500 truncate max-w-[140px]">{q?.lastUpdated || 'Live'}</span>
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
