export interface Article {
  id: string;
  title: string;
  category: 'Indian Markets' | 'US Stocks' | 'Crypto' | 'Macro & Geopolitics';
  summary: string;
  content?: string;
  author: string;
  source: string;
  sourceOutlet: string;
  date: string;
  time?: string;
  readTime: string;
  imageUrl: string;
  url?: string;
}

export interface ExpertOpinion {
  id?: string;
  symbol: string;
  name: string;
  assetSymbol?: string;
  assetName?: string;
  market: 'US Equities' | 'Indian Markets' | 'Crypto';
  action: 'BUY' | 'HOLD' | 'SELL';
  targetPrice: string;
  currentPrice: string;
  consensusScore: number;
  buyCount?: number;
  holdCount?: number;
  sellCount?: number;
  analystSummary: string;
  lastUpdated: string;
}

export interface LiveQuote {
  symbol: string;
  name: string;
  price: string | number;
  change: string;
  changePercent: string;
  marketCap: string;
  volume: string;
  lastUpdated: string;
  source: string;
}
