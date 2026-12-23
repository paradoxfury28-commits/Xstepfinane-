import React, { useState, useEffect } from 'react';
import { Radio, Globe, Clock, ArrowRight, ExternalLink, Sparkles } from 'lucide-react';

interface BreakingNewsItem {
  id: string;
  source: string;
  title: string;
  time: string;
  category: string;
  url: string;
}

export const BreakingNewsFeed: React.FC = () => {
  const [newsFeed, setNewsFeed] = useState<BreakingNewsItem[]>([
    {
      id: 'bn-1',
      source: 'Bloomberg Terminal',
      title: 'Federal Reserve Signals Steady Rate Path as US Core Inflation Stabilizes at 2.1%',
      time: '6 mins ago',
      category: 'Macro',
      url: '#'
    },
    {
      id: 'bn-2',
      source: 'Reuters Markets',
      title: 'Nifty 50 Hits Record Highs Above 26,500 Led by Heavyweight Banking and Tech Inflows',
      time: '18 mins ago',
      category: 'Indian Markets',
      url: '#'
    },
    {
      id: 'bn-3',
      source: 'CoinDesk 24/7',
      title: 'Bitcoin Crosses $96,000 as Institutional ETF Net Inflows Surge Past $1.8B Weekly',
      time: '32 mins ago',
      category: 'Crypto',
      url: '#'
    },
    {
      id: 'bn-4',
      source: 'Financial Times',
      title: 'Semiconductor Giants Expand Foundry Capacities Amid Unprecedented AI Infrastructure Demand',
      time: '45 mins ago',
      category: 'US Stocks',
      url: '#'
    },
    {
      id: 'bn-5',
      source: 'CNBC Global',
      title: 'Brent Crude Stabilizes Near $74/barrel as OPEC+ Maintains Production Quotas for Q1 2027',
      time: '1 hour ago',
      category: 'Commodities',
      url: '#'
    }
  ]);

  // Rotate breaking news dynamically 24/7 to simulate real-world live feeds
  useEffect(() => {
    const interval = setInterval(() => {
      setNewsFeed(prev => {
        const item = prev[0];
        const rest = prev.slice(1);
        const updatedTimeItem = {
          ...item,
          time: 'Just now'
        };
        return [...rest, updatedTimeItem];
      });
    }, 15000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-[#14181E] border border-slate-800 rounded-2xl p-5 mb-8">
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-800">
        <div className="flex items-center space-x-2">
          <div className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
          </div>
          <span className="font-bold text-white text-sm tracking-wide">24/7 WORLD FINANCIAL NEWS & BREAKING WIRE</span>
        </div>
        <div className="flex items-center space-x-1.5 text-xs text-emerald-400 font-mono">
          <Radio className="w-3.5 h-3.5 animate-pulse" />
          <span>Live Feed Active</span>
        </div>
      </div>

      <div className="space-y-3">
        {newsFeed.slice(0, 3).map((item, idx) => (
          <div
            key={`${item.id}-${idx}`}
            className="flex flex-col sm:flex-row sm:items-center justify-between p-3 bg-[#0B0E11] border border-slate-800/80 rounded-xl hover:border-emerald-500/30 transition-all gap-2 group"
          >
            <div className="flex items-start space-x-3">
              <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-400 text-[10px] font-mono font-bold rounded mt-0.5">
                {item.source}
              </span>
              <p className="text-sm font-semibold text-slate-200 group-hover:text-emerald-400 transition-colors">
                {item.title}
              </p>
            </div>
            <div className="flex items-center space-x-3 text-xs text-slate-400 font-mono shrink-0 pl-14 sm:pl-0">
              <span className="flex items-center space-x-1">
                <Clock className="w-3 h-3 text-emerald-400" />
                <span>{item.time}</span>
              </span>
              <span className="px-2 py-0.5 bg-slate-800 text-slate-300 rounded text-[10px]">
                {item.category}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
