import React from 'react';
import { 
  TrendingUp, 
  Globe2, 
  Building2, 
  Radio, 
  Sparkles, 
  Workflow, 
  BrainCircuit, 
  Cpu, 
  RefreshCw,
  Zap,
  ArrowUpRight
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip as RechartsTooltip, 
  Cell 
} from 'recharts';
import { CXM_GROWTH_DATA } from '../data/mockData';

export const MarketOpportunity: React.FC = () => {
  const industries = [
    { name: 'Telecom', tag: 'Core Market', color: 'bg-blue-50 text-brand-blue border-blue-200' },
    { name: 'BFSI (Banking & FinTech)', tag: 'High Value', color: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
    { name: 'Retail & D2C', tag: 'High Volume', color: 'bg-purple-50 text-purple-700 border-purple-200' },
    { name: 'E-commerce', tag: 'Subscription', color: 'bg-amber-50 text-amber-700 border-amber-200' },
    { name: 'Healthcare', tag: 'Patient Care', color: 'bg-rose-50 text-rose-700 border-rose-200' },
    { name: 'IT & Cloud SaaS', tag: 'B2B Subscriptions', color: 'bg-cyan-50 text-cyan-700 border-cyan-200' },
  ];

  return (
    <section id="market" className="py-20 md:py-28 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-brand-blue text-xs font-bold tracking-wider uppercase mb-3">
            <Globe2 className="w-3.5 h-3.5" />
            Market Horizon & Product Roadmap
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Market Opportunity & Future Scope
          </h2>
          <p className="text-base text-slate-600 mt-3 leading-relaxed">
            Customer Experience Management (CXM) and churn intelligence are experiencing massive acceleration in India and emerging markets, opening immense opportunities across telecom and adjacent verticals.
          </p>
        </div>

        {/* CXM Market Card & Recharts Bar Chart */}
        <div className="bg-slate-50/80 rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-sm mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left 5 cols: Narrative & Badges */}
            <div className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-extrabold">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>18.2% Compound Annual Growth Rate</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
                India Customer Experience Management (CXM) Market
              </h3>

              <p className="text-sm text-slate-600 leading-relaxed">
                According to MarketsandMarkets research, the India CXM and retention intelligence market is projected to surge from <strong className="text-slate-900 font-bold">$387 Million in 2023</strong> to over <strong className="text-brand-blue font-bold">$894 Million by 2028</strong>.
              </p>

              <div className="pt-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2.5">
                  High-Churn Applicable Vertical Markets:
                </span>
                <div className="flex flex-wrap gap-2">
                  {industries.map((ind, i) => (
                    <span
                      key={i}
                      className={`px-3 py-1 rounded-xl text-xs font-bold border ${ind.color}`}
                    >
                      {ind.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right 7 cols: Interactive Growth Chart */}
            <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                    Market Size Projection (USD Millions)
                  </h4>
                  <p className="text-[11px] text-slate-400">2023 to 2028 Projection at 18.2% CAGR</p>
                </div>
                <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  +$507M Net Growth
                </span>
              </div>

              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={CXM_GROWTH_DATA} margin={{ top: 20, right: 10, left: -15, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                    <XAxis dataKey="year" tick={{ fontSize: 11, fill: '#64748B' }} />
                    <YAxis tick={{ fontSize: 11, fill: '#64748B' }} unit="M" />
                    <RechartsTooltip
                      formatter={(val: any) => [`$${val} Million USD`, 'Market Size']}
                      contentStyle={{ backgroundColor: '#0F172A', color: '#FFF', borderRadius: '12px', fontSize: '12px', border: 'none' }}
                    />
                    <Bar dataKey="marketSizeUSD" radius={[6, 6, 0, 0]}>
                      {CXM_GROWTH_DATA.map((entry, index) => (
                        <Cell
                          key={`cxm-bar-${index}`}
                          fill={index === CXM_GROWTH_DATA.length - 1 ? '#2563EB' : '#93C5FD'}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="flex justify-between items-center text-[11px] text-slate-500 pt-3 border-t border-slate-100">
                <span>Base 2023: $387M</span>
                <span className="font-semibold text-brand-blue">Target 2028: $894M (2.3x Expansion)</span>
              </div>
            </div>

          </div>
        </div>

        {/* 5 Future Scope Cards */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
              RetainIQ Future Development Scope
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Architectural expansions and technological roadmap planned for enterprise-grade deployment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-5">
            
            {/* Card 1 */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-blue-300 hover:shadow-card transition-all group flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-blue-100/70 text-brand-blue flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Zap className="w-5 h-5" />
                </div>
                <h4 className="text-sm font-bold text-slate-900 mb-2">
                  1. Real-Time Streaming Prediction
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Sub-second churn scoring directly from Apache Kafka event streams processing CDR, tower handoffs, and roaming packet logs.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-200 text-[10px] font-bold text-brand-blue uppercase tracking-wider">
                Event-Driven Architecture
              </div>
            </div>

            {/* Card 2 */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-blue-300 hover:shadow-card transition-all group flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-indigo-100/70 text-indigo-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <BrainCircuit className="w-5 h-5" />
                </div>
                <h4 className="text-sm font-bold text-slate-900 mb-2">
                  2. Deep Learning Voice AI
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Direct acoustic emotion detection utilizing spectrogram CNNs and Wav2Vec transformers directly on live IVR customer support audio.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-200 text-[10px] font-bold text-indigo-600 uppercase tracking-wider">
                Acoustic Emotion NLP
              </div>
            </div>

            {/* Card 3 */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-blue-300 hover:shadow-card transition-all group flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-emerald-100/70 text-emerald-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h4 className="text-sm font-bold text-slate-900 mb-2">
                  3. Hyper-Personalized Engine
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Generative AI-crafted individual retention offers tailoring talk-time, roaming discounts, and OTT subscriptions to maximize ROI.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-200 text-[10px] font-bold text-emerald-600 uppercase tracking-wider">
                Dynamic Pricing AI
              </div>
            </div>

            {/* Card 4 */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-blue-300 hover:shadow-card transition-all group flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-amber-100/70 text-amber-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Workflow className="w-5 h-5" />
                </div>
                <h4 className="text-sm font-bold text-slate-900 mb-2">
                  4. Enterprise CRM Connectors
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Prebuilt webhooks and two-way synchronization for Salesforce Service Cloud, Zendesk, Amdocs, and Ericsson telecom BSS/OSS suites.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-200 text-[10px] font-bold text-amber-600 uppercase tracking-wider">
                OSS / BSS Integration
              </div>
            </div>

            {/* Card 5 */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-blue-300 hover:shadow-card transition-all group flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-cyan-100/70 text-cyan-700 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <RefreshCw className="w-5 h-5" />
                </div>
                <h4 className="text-sm font-bold text-slate-900 mb-2">
                  5. Continuous MLOps Pipeline
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Automated monthly retraining on fresh subscriber cohorts with data drift detection, concept drift guards, and canary model deployment.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-200 text-[10px] font-bold text-cyan-700 uppercase tracking-wider">
                Autonomous MLOps
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
