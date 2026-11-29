import React, { useState, useMemo } from 'react';
import { 
  Users, 
  AlertTriangle, 
  DollarSign, 
  TrendingUp, 
  Search, 
  Filter, 
  Send, 
  CheckCircle2, 
  ArrowUpRight,
  PieChart as PieIcon,
  BarChart2,
  LineChart as LineIcon,
  ShieldAlert,
  Sparkles,
  PhoneCall
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  Tooltip as RechartsTooltip, 
  Legend, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  AreaChart, 
  Area 
} from 'recharts';
import { INITIAL_SUBSCRIBERS, CHURN_DISTRIBUTION, TOP_CHURN_DRIVERS, CHURN_TREND_DATA } from '../data/mockData';
import { Subscriber } from '../types';

interface DashboardProps {
  subscribers: Subscriber[];
  setSubscribers: React.Dispatch<React.SetStateAction<Subscriber[]>>;
  onShowToast: (title: string, description: string, type?: 'success' | 'info' | 'warning') => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ subscribers, setSubscribers, onShowToast }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRiskFilter, setSelectedRiskFilter] = useState<'All' | 'High Risk' | 'Medium Risk' | 'Low Risk'>('All');

  // Filter subscribers based on search query and risk level filter
  const filteredSubscribers = useMemo(() => {
    return subscribers.filter((sub) => {
      const matchesSearch =
        sub.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        sub.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        sub.mobilityPattern.toLowerCase().includes(searchQuery.toLowerCase());

      if (!matchesSearch) return false;

      if (selectedRiskFilter === 'High Risk') return sub.churnProbability >= 65;
      if (selectedRiskFilter === 'Medium Risk') return sub.churnProbability >= 35 && sub.churnProbability < 65;
      if (selectedRiskFilter === 'Low Risk') return sub.churnProbability < 35;
      return true;
    });
  }, [subscribers, searchQuery, selectedRiskFilter]);

  const handleSendOffer = (subId: string) => {
    setSubscribers((prev) =>
      prev.map((sub) => {
        if (sub.id === subId) {
          return { ...sub, status: 'sent' };
        }
        return sub;
      })
    );

    const sub = subscribers.find((s) => s.id === subId);
    if (sub) {
      onShowToast(
        `Offer Dispatched to ${sub.name}`,
        `Personalized retention intervention "${sub.recommendedAction}" sent via SMS and Telecom CRM.`,
        'success'
      );
    }
  };

  return (
    <section id="dashboard" className="py-20 md:py-28 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-brand-blue text-xs font-bold tracking-wider uppercase mb-3">
            <BarChart2 className="w-3.5 h-3.5" />
            Executive Telemetry Suite
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Executive Analytics & Subscriber Watchlist
          </h2>
          <p className="text-base text-slate-600 mt-3 leading-relaxed">
            Aggregate portfolio health indicators, risk distributions, and individual subscriber early-warning queues with one-click proactive retention deployment.
          </p>
        </div>

        {/* 4 KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          
          {/* KPI 1 */}
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-card transition-all duration-200">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                Total Monitored
              </span>
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-brand-blue flex items-center justify-center font-bold">
                <Users className="w-5 h-5" />
              </div>
            </div>
            <div className="mt-4">
              <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">24,850</div>
              <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-1">
                <span className="font-semibold text-emerald-600">Active SIMs</span>
                <span>• Pan-India Network</span>
              </div>
            </div>
          </div>

          {/* KPI 2 */}
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-card transition-all duration-200">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                High-Risk Subscribers
              </span>
              <div className="w-10 h-10 rounded-xl bg-red-50 text-risk-high flex items-center justify-center font-bold">
                <AlertTriangle className="w-5 h-5" />
              </div>
            </div>
            <div className="mt-4">
              <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">3,412</div>
              <div className="flex flex-wrap items-center gap-1.5 text-xs mt-1">
                <span className="font-bold text-risk-high bg-red-50 px-1.5 py-0.5 rounded border border-red-200 whitespace-nowrap">
                  13.7% of Base
                </span>
                <span className="text-slate-500 whitespace-nowrap">• Needs Action</span>
              </div>
            </div>
          </div>

          {/* KPI 3 */}
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-card transition-all duration-200">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                Monthly Revenue At Risk
              </span>
              <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
                <DollarSign className="w-5 h-5" />
              </div>
            </div>
            <div className="mt-4">
              <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">₹48.6 Lakhs</div>
              <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-1">
                <span className="font-semibold text-amber-600">MRR Protected</span>
                <span>• In high-risk tier</span>
              </div>
            </div>
          </div>

          {/* KPI 4 */}
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-card transition-all duration-200">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                Retention Save Rate
              </span>
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                <TrendingUp className="w-5 h-5" />
              </div>
            </div>
            <div className="mt-4">
              <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">76.4%</div>
              <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-1">
                <span className="font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                  +4.2x vs Manual
                </span>
                <span>• 30-Day Win-Back</span>
              </div>
            </div>
          </div>

        </div>

        {/* 3 Interactive Charts (Recharts) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          
          {/* Chart 1: Donut Churn Risk Distribution (4 cols) */}
          <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <PieIcon className="w-4 h-4 text-brand-blue" />
                  Portfolio Risk Distribution
                </h3>
                <span className="text-[11px] font-semibold text-slate-400">24,850 Subs</span>
              </div>
              <p className="text-xs text-slate-500 mb-2">
                Real-time classification based on multi-signal subscriber telemetry.
              </p>
            </div>

            <div className="h-60 w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={CHURN_DISTRIBUTION}
                    innerRadius={55}
                    outerRadius={80}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {CHURN_DISTRIBUTION.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <RechartsTooltip
                    formatter={(value: any, name: any) => [`${value}%`, name]}
                    contentStyle={{ backgroundColor: '#0F172A', color: '#FFF', borderRadius: '12px', fontSize: '12px', border: 'none' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-2 pt-2 border-t border-slate-100">
              {CHURN_DISTRIBUTION.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-slate-700 font-medium">{item.name}</span>
                  </div>
                  <span className="font-bold text-slate-900">{item.count}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Chart 2: Top Churn Drivers Horizontal Bar Chart (4 cols) */}
          <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <BarChart2 className="w-4 h-4 text-brand-blue" />
                  Top Telecom Churn Drivers
                </h3>
                <span className="text-[11px] font-semibold text-slate-400">Feature Importance</span>
              </div>
              <p className="text-xs text-slate-500 mb-2">
                Relative influence of telemetry signals on subscriber departure decisions.
              </p>
            </div>

            <div className="h-60 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={TOP_CHURN_DRIVERS}
                  layout="vertical"
                  margin={{ top: 5, right: 20, left: 20, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#F1F5F9" />
                  <XAxis type="number" dataKey="percentage" domain={[0, 30]} tick={{ fontSize: 10, fill: '#64748B' }} unit="%" />
                  <YAxis type="category" dataKey="driver" hide={true} />
                  <RechartsTooltip
                    formatter={(value: any) => [`${value}%`, 'Importance']}
                    contentStyle={{ backgroundColor: '#0F172A', color: '#FFF', borderRadius: '12px', fontSize: '12px', border: 'none' }}
                  />
                  <Bar dataKey="percentage" radius={[0, 6, 6, 0]}>
                    {TOP_CHURN_DRIVERS.map((entry, index) => (
                      <Cell key={`bar-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-1.5 pt-2 border-t border-slate-100">
              {TOP_CHURN_DRIVERS.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center text-[11px]">
                  <span className="text-slate-600 truncate max-w-[200px]">{item.driver}</span>
                  <span className="font-bold text-slate-900">{item.percentage}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Chart 3: 6-Month Churn vs. Retained Trend (4 cols) */}
          <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <LineIcon className="w-4 h-4 text-emerald-600" />
                  6-Month Churn Reduction
                </h3>
                <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  -54.4% Churn
                </span>
              </div>
              <p className="text-xs text-slate-500 mb-2">
                Monthly churn rate dropped from 6.8% to 3.1% after RetainIQ automated pipeline rollout.
              </p>
            </div>

            <div className="h-60 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={CHURN_TREND_DATA}
                  margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="colorWithRetainIQ" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10B981" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#10B981" stopOpacity={0.0} />
                    </linearGradient>
                    <linearGradient id="colorBefore" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#EF4444" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#EF4444" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                  <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#64748B' }} />
                  <YAxis domain={[0, 8]} ticks={[0, 2, 4, 6, 8]} tick={{ fontSize: 10, fill: '#64748B' }} unit="%" />
                  <RechartsTooltip
                    contentStyle={{ backgroundColor: '#0F172A', color: '#FFF', borderRadius: '12px', fontSize: '12px', border: 'none' }}
                  />
                  <Area
                    type="monotone"
                    dataKey="beforeRetainIQ"
                    stroke="#EF4444"
                    strokeWidth={2}
                    strokeDasharray="4 4"
                    fillOpacity={1}
                    fill="url(#colorBefore)"
                    name="Legacy Churn %"
                  />
                  <Area
                    type="monotone"
                    dataKey="withRetainIQ"
                    stroke="#10B981"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#colorWithRetainIQ)"
                    name="With RetainIQ %"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-100">
              <div className="flex items-center gap-1.5 text-slate-500">
                <span className="w-2.5 h-0.5 bg-red-400" />
                <span>Legacy (6.8%)</span>
              </div>
              <div className="flex items-center gap-1.5 text-emerald-600 font-bold">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                <span>RetainIQ (3.1%)</span>
              </div>
            </div>
          </div>

        </div>

        {/* Operator Retention ROI & CLV Matrix (Novel Telecom Economics Feature) */}
        <div className="mb-12 bg-gradient-to-r from-blue-900 via-slate-900 to-indigo-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl border border-blue-800/40">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/30">
                <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                Telecom Operator Economic ROI Engine
              </span>
              <h3 className="text-xl sm:text-2xl font-black tracking-tight">
                Customer Lifetime Value (CLV) vs. Cost of Retention
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                RetainIQ protects telecom margins by evaluating subscriber lifetime value before offering retention perks—ensuring operators never spend more to save an account than the customer's remaining projected profitability.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 w-full lg:w-auto">
              <div className="p-3.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 text-center">
                <span className="text-[10px] font-bold text-blue-200 uppercase tracking-wider block">Avg Subscriber CLV</span>
                <span className="text-xl sm:text-2xl font-black text-white">₹14,400</span>
                <span className="text-[10px] text-slate-400 block mt-0.5">24-Mo Horizon</span>
              </div>

              <div className="p-3.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 text-center">
                <span className="text-[10px] font-bold text-amber-200 uppercase tracking-wider block">Avg Retention Cost</span>
                <span className="text-xl sm:text-2xl font-black text-amber-300">₹450</span>
                <span className="text-[10px] text-slate-400 block mt-0.5">Offer + Call SLA</span>
              </div>

              <div className="p-3.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 text-center col-span-2 sm:col-span-1">
                <span className="text-[10px] font-bold text-emerald-200 uppercase tracking-wider block">Net Retention ROI</span>
                <span className="text-xl sm:text-2xl font-black text-emerald-400">31.0x</span>
                <span className="text-[10px] text-slate-400 block mt-0.5">₹13,950 Net Gain</span>
              </div>
            </div>
          </div>
        </div>

        {/* At-Risk Subscribers Table (Interactive) */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          
          {/* Table Header & Controls */}
          <div className="p-6 border-b border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-brand-blue" />
                <h3 className="text-lg font-extrabold text-slate-900">
                  Real-Time Subscriber Churn Watchlist
                </h3>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Pre-filtered priority subscribers exhibiting multiple telecom churn telemetry flags.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              {/* Search input */}
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search name, ID, or route..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 pr-4 py-2 rounded-xl text-xs bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue w-full sm:w-60"
                />
              </div>

              {/* Risk Filter Buttons */}
              <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
                {(['All', 'High Risk', 'Medium Risk', 'Low Risk'] as const).map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setSelectedRiskFilter(filter)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      selectedRiskFilter === filter
                        ? 'bg-white text-brand-dark shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Table Element */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/80 text-[11px] font-extrabold uppercase tracking-wider text-slate-500 border-b border-slate-200">
                  <th className="py-4 px-6">Customer ID & Name</th>
                  <th className="py-4 px-4">Mobility & Location Shifts</th>
                  <th className="py-4 px-4">Data Roaming</th>
                  <th className="py-4 px-4">Call Sentiment</th>
                  <th className="py-4 px-4">Churn Probability</th>
                  <th className="py-4 px-6 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {filteredSubscribers.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-slate-400">
                      No subscribers found matching the current search query or filter.
                    </td>
                  </tr>
                ) : (
                  filteredSubscribers.map((sub) => {
                    const isHigh = sub.churnProbability >= 65;
                    const isMedium = sub.churnProbability >= 35 && sub.churnProbability < 65;

                    return (
                      <tr key={sub.id} className="hover:bg-slate-50/80 transition-colors group">
                        
                        {/* ID & Name */}
                        <td className="py-4 px-6">
                          <div className="font-bold text-slate-900">{sub.name}</div>
                          <div className="text-[11px] text-slate-400 font-mono mt-0.5">
                            {sub.id} • {sub.contractType}
                          </div>
                        </td>

                        {/* Mobility & Shifts */}
                        <td className="py-4 px-4">
                          <div className="font-medium text-slate-800">{sub.mobilityPattern}</div>
                          <div className="text-[11px] text-slate-500 mt-0.5">
                            {sub.locationShifts} tower shifts / mo
                          </div>
                        </td>

                        {/* Data Roaming */}
                        <td className="py-4 px-4">
                          <div className="font-semibold text-slate-900">{sub.dataRoamingGB} GB</div>
                          <div className="text-[11px] text-slate-400">₹{sub.monthlySpend}/mo spend</div>
                        </td>

                        {/* Call Sentiment */}
                        <td className="py-4 px-4">
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                              sub.callSentiment === 'Angry'
                                ? 'bg-red-50 text-risk-high border border-red-200'
                                : sub.callSentiment === 'Frustrated'
                                ? 'bg-amber-50 text-amber-700 border border-amber-200'
                                : sub.callSentiment === 'Neutral'
                                ? 'bg-slate-100 text-slate-700'
                                : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            }`}
                          >
                            {sub.callSentiment}
                          </span>
                        </td>

                        {/* Churn Probability */}
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-2">
                            <span
                              className={`text-sm font-extrabold ${
                                isHigh ? 'text-risk-high' : isMedium ? 'text-risk-medium' : 'text-risk-low'
                              }`}
                            >
                              {sub.churnProbability}%
                            </span>
                            <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                              <div
                                className={`h-full rounded-full ${
                                  isHigh ? 'bg-risk-high' : isMedium ? 'bg-amber-400' : 'bg-emerald-500'
                                }`}
                                style={{ width: `${sub.churnProbability}%` }}
                              />
                            </div>
                          </div>
                        </td>

                        {/* Action */}
                        <td className="py-4 px-6 text-right">
                          {sub.status === 'sent' ? (
                            <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              Offer Sent ✓
                            </span>
                          ) : (
                            <button
                              onClick={() => handleSendOffer(sub.id)}
                              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold text-white bg-brand-blue hover:bg-brand-dark shadow-xs hover:shadow-sm active:scale-95 transition-all"
                            >
                              <Send className="w-3 h-3" />
                              <span>Send Offer</span>
                            </button>
                          )}
                        </td>

                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          {/* Table Footer */}
          <div className="p-4 bg-slate-50/70 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
            <span>Showing {filteredSubscribers.length} of {subscribers.length} priority monitored subscribers</span>
            <span className="font-semibold text-brand-blue">Auto-refreshed via live Kafka event stream</span>
          </div>

        </div>

      </div>
    </section>
  );
};
