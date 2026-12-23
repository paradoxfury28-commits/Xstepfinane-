import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { TickerTape } from './components/TickerTape';
import { LiveMarketView } from './components/LiveMarketView';
import { LiveNewsFeed } from './components/LiveNewsFeed';
import { AnalystConsensusView } from './components/AnalystConsensusView';
import { WatchlistView } from './components/WatchlistView';
import { AboutSection } from './components/AboutSection';
import { Footer } from './components/Footer';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('markets');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [watchlist, setWatchlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('x_step_finance_watchlist');
      return saved ? JSON.parse(saved) : ['AAPL', 'NVDA', 'RELIANCE', 'BTC'];
    } catch (e) {
      return ['AAPL', 'NVDA', 'RELIANCE', 'BTC'];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('x_step_finance_watchlist', JSON.stringify(watchlist));
    } catch (e) {}
  }, [watchlist]);

  const toggleWatchlist = (symbol: string) => {
    setWatchlist(prev =>
      prev.includes(symbol) ? prev.filter(s => s !== symbol) : [...prev, symbol]
    );
  };

  return (
    <div className="min-h-screen bg-[#0B0E11] text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-white">
      
      {/* 24/7 Live Ticker Tape */}
      <TickerTape />

      {/* Sticky Navigation Bar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        watchlistCount={watchlist.length}
      />

      {/* Main Content Router */}
      <main className="flex-grow">
        {activeTab === 'markets' && (
          <LiveMarketView
            defaultMarket="us"
            watchlist={watchlist}
            toggleWatchlist={toggleWatchlist}
            searchQuery={searchQuery}
          />
        )}

        {activeTab === 'us-equities' && (
          <LiveMarketView
            defaultMarket="us"
            watchlist={watchlist}
            toggleWatchlist={toggleWatchlist}
            searchQuery={searchQuery}
          />
        )}

        {activeTab === 'indian-markets' && (
          <LiveMarketView
            defaultMarket="india"
            watchlist={watchlist}
            toggleWatchlist={toggleWatchlist}
            searchQuery={searchQuery}
          />
        )}

        {activeTab === 'crypto' && (
          <LiveMarketView
            defaultMarket="crypto"
            watchlist={watchlist}
            toggleWatchlist={toggleWatchlist}
            searchQuery={searchQuery}
          />
        )}

        {activeTab === 'news' && (
          <LiveNewsFeed />
        )}

        {activeTab === 'consensus' && (
          <AnalystConsensusView />
        )}

        {activeTab === 'watchlist' && (
          <WatchlistView
            watchlist={watchlist}
            toggleWatchlist={toggleWatchlist}
            setActiveTab={setActiveTab}
          />
        )}

        {activeTab === 'about' && (
          <AboutSection setActiveTab={setActiveTab} />
        )}
      </main>

      {/* Footer & Required Compliance Disclaimer */}
      <Footer setActiveTab={setActiveTab} />

    </div>
  );
}
