import React, { useEffect, useState } from 'react';
import { TrendingUp, TrendingDown, Activity } from 'lucide-react';

interface TickerItem {
  symbol: string;
  name: string;
  price: string;
  change: string;
  isPositive: boolean;
}

export const TickerTape: React.FC = () => {
  const [tickers, setTickers] = useState<TickerItem[]>([
    { symbol: 'S&P 500', name: 'S&P 500', price: '5,982.40', change: '+0.64%', isPositive: true },
    { symbol: 'NASDAQ', name: 'Nasdaq 100', price: '21,145.20', change: '+0.92%', isPositive: true },
    { symbol: 'DOW', name: 'Dow Jones', price: '43,870.10', change: '+0.28%', isPositive: true },
    { symbol: 'NIFTY 50', name: 'Nifty 50', price: '26,520.80', change: '+1.15%', isPositive: true },
    { symbol: 'SENSEX', name: 'BSE Sensex', price: '86,410.30', change: '+1.02%', isPositive: true },
    { symbol: 'BTC/USD', name: 'Bitcoin', price: '$96,420.00', change: '+3.45%', isPositive: true },
    { symbol: 'ETH/USD', name: 'Ethereum', price: '$3,680.50', change: '+2.10%', isPositive: true },
    { symbol: 'SOL/USD', name: 'Solana', price: '$215.80', change: '-0.75%', isPositive: false },
    { symbol: 'USD/INR', name: 'US Dollar / Rupee', price: '₹86.42', change: '+0.08%', isPositive: true },
    { symbol: 'GOLD', name: 'Gold Spot', price: '$2,684.50', change: '+0.42%', isPositive: true },
    { symbol: 'CRUDE', name: 'Brent Crude', price: '$74.20', change: '-1.12%', isPositive: false },
  ]);

  // Simulate slight live fluctuations
  useEffect(() => {
    const interval = setInterval(() => {
      setTickers(prev =>
        prev.map(item => {
          const delta = (Math.random() - 0.48) * 0.05;
          const currentVal = parseFloat(item.price.replace(/[^0-9.-]+/g, ''));
          const newVal = (currentVal * (1 + delta / 100)).toFixed(2);
          const isPos = delta >= 0;
          let formattedPrice = item.price;
          if (item.symbol.includes('BTC') || item.symbol.includes('ETH') || item.symbol.includes('GOLD')) {
            formattedPrice = `$${Number(newVal).toLocaleString()}`;
          } else if (item.symbol.includes('INR')) {
            formattedPrice = `₹${Number(newVal).toLocaleString()}`;
          } else {
            formattedPrice = Number(newVal).toLocaleString();
          }
          return {
            ...item,
            price: formattedPrice,
            change: `${isPos ? '+' : ''}${delta.toFixed(2)}%`,
            isPositive: isPos,
          };
        })
      );
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-[#0B0E11] border-b border-slate-800 text-xs py-2 overflow-hidden select-none">
      <div className="flex items-center space-x-2 px-4 mb-1 text-emerald-400 font-mono text-[11px] uppercase tracking-wider">
        <span className="flex h-2 w-2 relative">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
        </span>
        <span className="font-bold">LIVE TICKER FEED • 24/7 GLOBEX</span>
      </div>
      
      <div className="relative w-full overflow-hidden flex whitespace-nowrap">
        <div className="flex animate-marquee space-x-8 items-center py-1">
          {tickers.concat(tickers).map((ticker, idx) => (
            <div
              key={`${ticker.symbol}-${idx}`}
              className="inline-flex items-center space-x-2 px-3 py-1 bg-[#14181E] border border-slate-800/80 rounded-lg hover:border-slate-700 transition-colors"
            >
              <span className="font-bold text-slate-200">{ticker.symbol}</span>
              <span className="font-mono text-slate-300">{ticker.price}</span>
              <span
                className={`flex items-center space-x-0.5 font-mono font-medium ${
                  ticker.isPositive ? 'text-emerald-400' : 'text-rose-500'
                }`}
              >
                {ticker.isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                <span>{ticker.change}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
