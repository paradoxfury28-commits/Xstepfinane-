import React from 'react';
import { Shield } from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab }) => {
  return (
    <footer className="bg-[#0B0E11] border-t border-slate-800 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('markets')}>
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center shadow-lg">
                <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
                  <polyline points="17 6 23 6 23 12"></polyline>
                </svg>
              </div>
              <span className="text-base font-black tracking-wider text-white">
                X STEP FINANCE
              </span>
            </div>
            <p className="text-slate-400 max-w-sm leading-relaxed">
              Real-time grounded market tracking, business intelligence, and third-party analyst consensus across global equities, Indian markets, and cryptocurrencies.
            </p>
            <div className="text-emerald-400 font-mono text-[11px]">
              Founded December 22, 2026 by Abhishek Singh (19)
            </div>
          </div>

          <div>
            <h4 className="font-bold text-white uppercase tracking-wider mb-3">Quick Navigation</h4>
            <ul className="space-y-2">
              <li><button onClick={() => setActiveTab('markets')} className="hover:text-emerald-400 transition-colors">Live Markets</button></li>
              <li><button onClick={() => setActiveTab('us-equities')} className="hover:text-emerald-400 transition-colors">US Equities</button></li>
              <li><button onClick={() => setActiveTab('indian-markets')} className="hover:text-emerald-400 transition-colors">Indian Markets (NSE/BSE)</button></li>
              <li><button onClick={() => setActiveTab('crypto')} className="hover:text-emerald-400 transition-colors">Crypto 24/7</button></li>
              <li><button onClick={() => setActiveTab('news')} className="hover:text-emerald-400 transition-colors">Live News Feed</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white uppercase tracking-wider mb-3">Regulatory Compliance</h4>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              Built by X Step Finance · Educational & Analytical Intelligence · Not SEBI/SEC registered investment advice.
            </p>
          </div>

        </div>

        <div className="pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500">
          <div>
            © 2026 X Step Finance. All rights reserved. Founded December 22, 2026 by Abhishek Singh (19).
          </div>
          <div className="text-slate-400 font-mono">
            Grounded via Google Search & CoinGecko Live APIs
          </div>
        </div>
      </div>
    </footer>
  );
};
