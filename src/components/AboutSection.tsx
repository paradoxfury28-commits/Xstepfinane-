import React from 'react';
import { ShieldCheck, Award, Zap, Globe, User, ArrowRight } from 'lucide-react';

interface AboutSectionProps {
  setActiveTab: (tab: string) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ setActiveTab }) => {
  return (
    <section className="py-16 bg-[#0B0E11] text-slate-100 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Hero About */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-emerald-400 text-xs font-mono uppercase tracking-widest mb-4">
            <ShieldCheck className="w-4 h-4" />
            <span>Institutional Grade Financial Intelligence</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-white mb-6">
            About X Step Finance
          </h1>
          <p className="text-slate-300 text-lg leading-relaxed">
            Founded on December 22, 2026 by 19-year-old financial analyst & developer Abhishek Singh, X Step Finance bridges the gap between institutional-grade market telemetry and intuitive retail accessibility.
          </p>
        </div>

        {/* Founder Card */}
        <div className="bg-[#14181E] border border-slate-800 rounded-3xl p-8 sm:p-10 mb-16 relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            <div className="flex flex-col items-center md:items-start text-center md:text-left">
              <div className="w-28 h-28 rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-700 p-1 mb-4 shadow-xl shadow-emerald-950/50">
                <div className="w-full h-full bg-[#0B0E11] rounded-2xl flex items-center justify-center text-3xl font-black text-emerald-400">
                  AS
                </div>
              </div>
              <h3 className="text-2xl font-bold text-white">Abhishek Singh</h3>
              <p className="text-emerald-400 text-xs font-mono mt-1">Founder & Chief Market Analyst</p>
              <span className="text-xs text-slate-400 mt-0.5">Founded Dec 22, 2026 (Age 19)</span>
            </div>

            <div className="md:col-span-2 space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
              <p>
                "Markets reward discipline, deep research, and emotional resilience. At X Step Finance, our mission is to empower the next generation of investors with real-time analytics, transparent insights, and rigorous macroeconomic research without the noise of traditional financial media."
              </p>
              <div className="pt-4 border-t border-slate-800 grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs font-mono">
                <div>
                  <div className="text-emerald-400 font-bold text-base">24/7</div>
                  <div className="text-slate-400">Global Liquidity Feed</div>
                </div>
                <div>
                  <div className="text-emerald-400 font-bold text-base">US & India</div>
                  <div className="text-slate-400">Equities & Indices</div>
                </div>
                <div>
                  <div className="text-emerald-400 font-bold text-base">Zero Fee</div>
                  <div className="text-slate-400">Open Research Hub</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mission Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="bg-[#14181E] border border-slate-800 rounded-2xl p-6">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 mb-4">
              <Zap className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-white text-lg mb-2">Real-Time Telemetry</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Integrated with CoinGecko and TradingView feeds to provide zero-latency quotes across equities, crypto, and commodities.
            </p>
          </div>

          <div className="bg-[#14181E] border border-slate-800 rounded-2xl p-6">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 mb-4">
              <Globe className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-white text-lg mb-2">Global & Domestic</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Comprehensive coverage spanning S&P 500, NASDAQ, Nifty 50, BSE Sensex, and major digital asset networks.
            </p>
          </div>

          <div className="bg-[#14181E] border border-slate-800 rounded-2xl p-6">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 mb-4">
              <Award className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-white text-lg mb-2">Open Research</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Empowering investors with actionable breakdowns, personal finance strategies, and institutional insight.
            </p>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <button
            onClick={() => setActiveTab('markets')}
            className="inline-flex items-center space-x-2 px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl font-bold shadow-xl shadow-emerald-600/25 transition-all hover:scale-105"
          >
            <span>Explore Live Markets Now</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
