import React, { useState, useEffect } from 'react';
import { Award, RefreshCw, ShieldAlert, CheckCircle, TrendingUp, TrendingDown, Clock } from 'lucide-react';
import { ExpertOpinion } from '../types';

export const AnalystConsensusView: React.FC = () => {
  const [symbols, setSymbols] = useState<string[]>(['RELIANCE', 'TCS', 'HDFCBANK', 'INFY', 'NVDA', 'AAPL', 'BTC']);
  const [consensusMap, setConsensusMap] = useState<Record<string, any>>({});
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedSymbolInput, setSelectedSymbolInput] = useState<string>('');

  const fetchConsensus = async (tickerList: string[]) => {
    setLoading(true);
    setError(null);
    try {
      const results: Record<string, any> = {};
      for (const sym of tickerList) {
        try {
          const res = await fetch(`/api/consensus?symbol=${encodeURIComponent(sym)}`);
          const json = await res.json();
          if (json.success && json.data) {
            results[sym] = json.data;
          } else {
            results[sym] = null;
          }
        } catch (e) {
          results[sym] = null;
        }
      }
      setConsensusMap(prev => ({ ...prev, ...results }));
    } catch (err) {
      setError('Unable to fetch Moneycontrol analyst consensus data — Please Retry');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchConsensus(symbols);
  }, []);

  const handleAddSymbol = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSymbolInput.trim()) return;
    const clean = selectedSymbolInput.trim().toUpperCase();
    if (!symbols.includes(clean)) {
      const updated = [...symbols, clean];
      setSymbols(updated);
      fetchConsensus([clean]);
    }
    setSelectedSymbolInput('');
  };

  return (
    <section className="py-12 bg-[#0B0E11] text-slate-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 pb-6 border-b border-slate-800 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-emerald-400 text-xs font-mono uppercase tracking-wider mb-2">
              <Award className="w-4 h-4" />
              <span>Moneycontrol Broker Consensus & Expert Buy/Sell Advices</span>
            </div>
            <h1 className="text-3xl font-black text-white">
              Moneycontrol Buy / Hold / Sell Expert Advices
            </h1>
            <p className="text-slate-400 text-sm mt-1">
              Brokerage recommendations, expert consensus ratings, and 12-month target prices sourced directly from Moneycontrol & institutional research desks.
            </p>
          </div>

          <form onSubmit={handleAddSymbol} className="flex items-center space-x-2">
            <input
              type="text"
              placeholder="Query Ticker (e.g. SBIN)..."
              value={selectedSymbolInput}
              onChange={(e) => setSelectedSymbolInput(e.target.value)}
              className="px-4 py-2 bg-[#14181E] border border-slate-700 rounded-xl text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500 w-56"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold transition-colors"
            >
              Get Advice
            </button>
          </form>
        </div>

        {/* Mandatory Educational Disclaimer */}
        <div className="mb-8 p-4 bg-amber-500/10 border border-amber-500/30 rounded-2xl text-amber-300 text-xs font-mono leading-relaxed">
          <strong>Regulatory Disclaimer:</strong> "Aggregated Moneycontrol & third-party broker consensus for informational/educational use only. Not personalized investment advice. SEBI/SEC registration disclaimer applies."
        </div>

        {error && (
          <div className="mb-6 p-4 bg-rose-500/10 border border-rose-500/30 rounded-2xl flex items-center justify-between text-rose-400 text-xs font-mono">
            <span>{error}</span>
            <button onClick={() => fetchConsensus(symbols)} className="px-3 py-1 bg-rose-500 text-white font-bold rounded-lg">Retry</button>
          </div>
        )}

        {/* Grid of Consensus Cards */}
        {loading && Object.keys(consensusMap).length === 0 ? (
          <div className="py-24 text-center text-slate-400">
            <RefreshCw className="w-8 h-8 animate-spin mx-auto mb-3 text-emerald-400" />
            <p className="text-sm font-mono">Fetching live broker ratings & Moneycontrol expert advice...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {symbols.map((sym) => {
              const op = consensusMap[sym];
              const isBuy = op?.action === 'BUY';
              const isHold = op?.action === 'HOLD';

              return (
                <div
                  key={sym}
                  className="bg-[#14181E] border border-slate-800 hover:border-emerald-500/40 rounded-2xl p-6 transition-all shadow-lg flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="px-3 py-1 bg-slate-900 border border-slate-800 text-emerald-400 text-xs font-mono font-bold rounded-lg">
                        {sym}
                      </span>
                      {op ? (
                        <span
                          className={`px-3 py-1 text-xs font-mono font-black rounded-lg tracking-wider ${
                            isBuy
                              ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                              : isHold
                              ? 'bg-amber-500/15 text-amber-400 border border-amber-500/30'
                              : 'bg-rose-500/15 text-rose-400 border border-rose-500/30'
                          }`}
                        >
                          {op.action} ADVICE
                        </span>
                      ) : (
                        <span className="text-xs font-mono text-slate-500">Loading...</span>
                      )}
                    </div>

                    <div className="mb-4">
                      <h3 className="text-xl font-bold text-white">
                        {op?.name || sym}
                      </h3>
                      <p className="text-xs text-slate-400 font-mono mt-0.5">Current Price: {op?.currentPrice || 'Live'}</p>
                    </div>

                    {op ? (
                      <>
                        <div className="bg-[#0B0E11] border border-slate-800 rounded-xl p-3.5 mb-4 font-mono text-xs flex items-center justify-between">
                          <div>
                            <span className="text-slate-500 block text-[10px]">TARGET PRICE</span>
                            <span className="text-emerald-400 font-bold text-sm">{op.targetPrice}</span>
                          </div>
                          <div className="text-right">
                            <span className="text-slate-500 block text-[10px]">CONSENSUS SCORE</span>
                            <span className="text-white font-bold text-sm">{op.consensusScore}% BUY</span>
                          </div>
                        </div>

                        <div className="text-[11px] font-mono text-emerald-400 mb-3 bg-emerald-500/10 p-2.5 rounded-lg border border-emerald-500/20">
                          <strong>Source:</strong> {op.brokerSource || 'Moneycontrol Broker Consensus'}
                        </div>

                        <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-4 bg-slate-900/60 p-2.5 rounded-lg border border-slate-800/80">
                          <span>Buy: <strong className="text-emerald-400">{op.buyCount ?? '-'}</strong></span>
                          <span>Hold: <strong className="text-amber-400">{op.holdCount ?? '-'}</strong></span>
                          <span>Sell: <strong className="text-rose-400">{op.sellCount ?? '-'}</strong></span>
                        </div>

                        <p className="text-slate-300 text-xs leading-relaxed mb-4">
                          {op.analystSummary}
                        </p>
                      </>
                    ) : (
                      <div className="py-12 text-center text-xs font-mono text-slate-500">
                        Fetching Moneycontrol expert advice...
                      </div>
                    )}
                  </div>

                  <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-[11px] font-mono text-slate-500">
                    <span>Moneycontrol Expert Desk</span>
                    <span>{op?.lastUpdated || 'Updated 24h ago'}</span>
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
