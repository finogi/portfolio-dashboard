"use client";

import { useEffect, useState } from "react";
import { fetchStocks } from "@/services/api";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line
} from "recharts";

type Stock = {
  stockName: string;
  sector: string;
  purchasePrice: number;
  quantity: number;
  exchange: string;
  symbol: string;
  cmp: number;
  investment: number;
  presentValue: number;
  gainLoss: number;
  peRatio?: number | string;
  latestEarnings?: number | string;
};

function groupBySector(stocks: Stock[]) {
  const map: Record<
    string,
    { investment: number; presentValue: number; gainLoss: number }
  > = {};

  stocks.forEach((s) => {
    if (!map[s.sector]) {
      map[s.sector] = { investment: 0, presentValue: 0, gainLoss: 0 };
    }
    map[s.sector].investment += s.investment;
    map[s.sector].presentValue += s.presentValue;
    map[s.sector].gainLoss += s.gainLoss;
  });

  return map;
}

const COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#06b6d4'];

export default function Home() {
  const [stocks, setStocks] = useState<Stock[]>([]);
  const [loading, setLoading] = useState(true);
  const [portfolioHistory, setPortfolioHistory] = useState<
    { time: string; value: number }[]
  >([]);
  const [animate, setAnimate] = useState(false);

  const sectorData = groupBySector(stocks);

  const totalInvestment = stocks.reduce((sum, s) => sum + s.investment, 0);
  const totalPresentValue = stocks.reduce((sum, s) => sum + s.presentValue, 0);
  const totalGainLoss = totalPresentValue - totalInvestment;
  const totalGainLossPercent = totalInvestment > 0 
    ? ((totalGainLoss / totalInvestment) * 100).toFixed(2)
    : "0.00";

  const sectorChartData = Object.entries(sectorData).map(
    ([sector, values]) => ({
      name: sector,
      value: values.presentValue
    })
  );

  useEffect(() => {
    const fetchData = () => {
      fetchStocks()
        .then((data) => {
          setStocks(data);

          const totalValue = data.reduce(
            (sum: number, s: Stock) => sum + s.presentValue,
            0
          );

          setPortfolioHistory((prev) => [
            ...prev.slice(-20),
            {
              time: new Date().toLocaleTimeString(),
              value: Number(totalValue.toFixed(2))
            }
          ]);

          setLoading(false);
          setAnimate(true);
        })
        .catch(() => setLoading(false));
    };

    fetchData();
    const interval = setInterval(fetchData, 15000);
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-500 mb-4"></div>
          <div className="text-xl text-gray-300 font-medium">Loading portfolio data...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-gray-100">
    
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 p-6 max-w-[1800px] mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Portfolio Dashboard
            </h1>
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              Live Updates
            </div>
          </div>
         
        </div>

        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          
          <div className={`bg-gradient-to-br from-blue-900/40 to-blue-950/40 backdrop-blur-sm rounded-2xl p-6 border border-blue-500/20 shadow-2xl transform transition-all duration-700 ${animate ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-400 text-sm font-medium">Total Value</span>
              <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            <div className="text-3xl font-bold text-white mb-1">
              ₹{totalPresentValue.toLocaleString('en-IN', { maximumFractionDigits: 2 })}
            </div>
            <div className="text-sm text-gray-400">
              Invested: ₹{totalInvestment.toLocaleString('en-IN', { maximumFractionDigits: 2 })}
            </div>
          </div>

        
          <div className={`bg-gradient-to-br ${totalGainLoss >= 0 ? 'from-green-900/40 to-green-950/40 border-green-500/20' : 'from-red-900/40 to-red-950/40 border-red-500/20'} backdrop-blur-sm rounded-2xl p-6 border shadow-2xl transform transition-all duration-700 delay-100 ${animate ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-400 text-sm font-medium">Total Gain / Loss</span>
              <div className={`w-10 h-10 ${totalGainLoss >= 0 ? 'bg-green-500/20' : 'bg-red-500/20'} rounded-lg flex items-center justify-center`}>
                <svg className={`w-5 h-5 ${totalGainLoss >= 0 ? 'text-green-400' : 'text-red-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {totalGainLoss >= 0 ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
                  )}
                </svg>
              </div>
            </div>
            <div className={`text-3xl font-bold mb-1 ${totalGainLoss >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              {totalGainLoss >= 0 ? '+' : ''}₹{totalGainLoss.toLocaleString('en-IN', { maximumFractionDigits: 2 })}
            </div>
            <div className={`text-sm ${totalGainLoss >= 0 ? 'text-green-400' : 'text-red-400'} font-medium`}>
              {totalGainLoss >= 0 ? '+' : ''}{totalGainLossPercent}%
            </div>
          </div>

          {/* Portfolio Stats Card */}
          <div className={`bg-gradient-to-br from-purple-900/40 to-purple-950/40 backdrop-blur-sm rounded-2xl p-6 border border-purple-500/20 shadow-2xl transform transition-all duration-700 delay-200 ${animate ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-400 text-sm font-medium">Portfolio Stats</span>
              <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
            </div>
            <div className="text-3xl font-bold text-white mb-1">
              {stocks.length}
            </div>
            <div className="text-sm text-gray-400">
              Stocks across {Object.keys(sectorData).length} sectors
            </div>
          </div>
        </div>

        {/* Sector Summary Cards */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <span className="w-1 h-6 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full"></span>
            Sector Performance
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Object.entries(sectorData).map(([sector, v], idx) => (
              <div
                key={sector}
                className={`group bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-xl p-5 border border-slate-700/50 hover:border-slate-600 transition-all duration-300 hover:scale-105 hover:shadow-2xl transform ${animate ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
                style={{ transitionDelay: `${idx * 50}ms` }}
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-semibold text-white">{sector}</h3>
                  <div 
                    className="w-3 h-3 rounded-full animate-pulse"
                    style={{ backgroundColor: COLORS[idx % COLORS.length] }}
                  ></div>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Investment</span>
                    <span className="text-white font-medium">₹{v.investment.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Current Value</span>
                    <span className="text-white font-medium">₹{v.presentValue.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</span>
                  </div>
                  <div className="flex justify-between items-center pt-2 border-t border-slate-700/50">
                    <span className="text-gray-400">Gain / Loss</span>
                    <span className={`font-bold ${v.gainLoss >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                      {v.gainLoss >= 0 ? '+' : ''}₹{v.gainLoss.toLocaleString('en-IN', { maximumFractionDigits: 2 })}
                    </span>
                  </div>
                </div>
                
                <div className="mt-4 h-1.5 bg-slate-700/50 rounded-full overflow-hidden">
                  <div 
                    className="h-full rounded-full transition-all duration-1000 ease-out"
                    style={{ 
                      width: `${totalInvestment > 0 ? (v.presentValue / totalPresentValue) * 100 : 0}%`,
                      backgroundColor: COLORS[idx % COLORS.length]
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Area Chart */}
          <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm p-6 rounded-2xl border border-slate-700/50 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold flex items-center gap-2">
                <span className="w-1 h-5 bg-gradient-to-b from-green-500 to-emerald-500 rounded-full"></span>
                Live Portfolio Trend
              </h2>
              <div className="flex items-center gap-2 text-xs text-gray-400">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                Real-time
              </div>
            </div>

            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={portfolioHistory}>
                <defs>
                  <linearGradient id="valueFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis 
                  dataKey="time" 
                  stroke="#64748b"
                  style={{ fontSize: '12px' }}
                  tickLine={false}
                />
                <YAxis 
                  stroke="#64748b"
                  style={{ fontSize: '12px' }}
                  tickLine={false}
                  tickFormatter={(value) => `₹${(value / 1000).toFixed(0)}k`}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(15, 23, 42, 0.95)', 
                    border: '1px solid #334155',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
                  }}
                  labelStyle={{ color: '#94a3b8' }}
                  itemStyle={{ color: '#10b981' }}
                />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="#10b981"
                  strokeWidth={3}
                  fill="url(#valueFill)"
                  dot={false}
                  animationDuration={1000}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Donut Chart */}
          <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm p-6 rounded-2xl border border-slate-700/50 shadow-2xl flex flex-col items-center">
            <div className="w-full flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold flex items-center gap-2">
                <span className="w-1 h-5 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full"></span>
                Sector Allocation
              </h2>
            </div>

            <PieChart width={300} height={300}>
              <Pie
                data={sectorChartData}
                dataKey="value"
                nameKey="name"
                innerRadius={80}
                outerRadius={120}
                paddingAngle={3}
                animationDuration={1000}
              >
                {sectorChartData.map((_, i) => (
                  <Cell
                    key={i}
                    fill={COLORS[i % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1e293b', 
                  border: '1px solid #475569',
                  borderRadius: '8px',
                  padding: '8px 12px'
                }}
                labelStyle={{ color: '#e2e8f0', fontWeight: 600 }}
                itemStyle={{ color: '#94a3b8' }}
              />
            </PieChart>

          
            <div className="grid grid-cols-2 gap-3 mt-4 w-full">
              {sectorChartData.map((sector, i) => (
                <div key={i} className="flex items-center gap-2 text-sm">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: COLORS[i % COLORS.length] }}
                  ></div>
                  <span className="text-gray-300 truncate">{sector.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 shadow-2xl overflow-hidden">
          <div className="p-6 border-b border-slate-700/50">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <span className="w-1 h-5 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full"></span>
              Holdings
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-slate-900/50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">Stock</th>
                  <th className="px-6 py-4 text-right text-xs font-semibold text-gray-400 uppercase tracking-wider">Buy Price</th>
                  <th className="px-6 py-4 text-right text-xs font-semibold text-gray-400 uppercase tracking-wider">Qty</th>
                  <th className="px-6 py-4 text-right text-xs font-semibold text-gray-400 uppercase tracking-wider">CMP</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">Exchange</th>
                  <th className="px-6 py-4 text-right text-xs font-semibold text-gray-400 uppercase tracking-wider">Investment</th>
                  <th className="px-6 py-4 text-right text-xs font-semibold text-gray-400 uppercase tracking-wider">Present Value</th>
                  <th className="px-6 py-4 text-right text-xs font-semibold text-gray-400 uppercase tracking-wider">Portfolio %</th>
                  <th className="px-6 py-4 text-right text-xs font-semibold text-gray-400 uppercase tracking-wider">Gain / Loss</th>
                  <th className="px-6 py-4 text-right text-xs font-semibold text-gray-400 uppercase tracking-wider">P/E Ratio</th>
                  <th className="px-6 py-4 text-right text-xs font-semibold text-gray-400 uppercase tracking-wider">Latest Earnings</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-700/30">
                {stocks.map((s, i) => (
                  <tr
                    key={i}
                    className="hover:bg-slate-700/30 transition-colors duration-150"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold text-sm"
                          style={{ backgroundColor: COLORS[i % COLORS.length] + '40' }}
                        >
                          {s.stockName.substring(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <div className="font-semibold text-white">{s.stockName}</div>
                          <div className="text-xs text-gray-400">{s.sector}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right text-gray-300">₹{s.purchasePrice.toLocaleString('en-IN')}</td>
                    <td className="px-6 py-4 text-right text-gray-300">{s.quantity}</td>
                    <td className="px-6 py-4 text-right">
                      <span className="font-semibold text-white">₹{s.cmp.toLocaleString('en-IN')}</span>
                    </td>
                    <td className="px-6 py-4 text-left">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-500/20 text-blue-300">
                        {s.exchange}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right text-gray-300">₹{s.investment.toLocaleString('en-IN')}</td>
                    <td className="px-6 py-4 text-right font-medium text-white">₹{s.presentValue.toLocaleString('en-IN')}</td>
                    <td className="px-6 py-4 text-right text-gray-300">
                      {totalPresentValue > 0
                        ? ((s.presentValue / totalPresentValue) * 100).toFixed(2) + "%"
                        : "-"}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className={`inline-flex items-center gap-1 font-bold ${
                        s.gainLoss >= 0 ? "text-green-400" : "text-red-400"
                      }`}>
                        {s.gainLoss >= 0 ? (
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M5.293 7.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 5.414V17a1 1 0 11-2 0V5.414L6.707 7.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
                          </svg>
                        ) : (
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M14.707 12.293a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 14.586V3a1 1 0 012 0v11.586l2.293-2.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        )}
                        ₹{Math.abs(s.gainLoss).toLocaleString('en-IN')}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right text-gray-300">{s.peRatio ?? "-"}</td>
                    <td className="px-6 py-4 text-right text-gray-300">{s.latestEarnings ?? "-"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}