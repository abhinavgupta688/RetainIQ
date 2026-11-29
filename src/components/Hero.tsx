import React from 'react';
import { 
  ShieldCheck, 
  ArrowRight, 
  Radio, 
  Sparkles, 
  AlertOctagon, 
  TrendingDown, 
  CheckCircle2, 
  Activity,
  Layers,
  Zap,
  Globe2
} from 'lucide-react';

interface HeroProps {
  onTryPredictor: () => void;
  onExploreDashboard: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onTryPredictor, onExploreDashboard }) => {
  return (
    <section id="overview" className="relative pt-32 pb-20 md:pt-36 md:pb-28 overflow-hidden bg-gradient-to-b from-white via-slate-50/50 to-white">
      {/* Decorative Background Elements */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-gradient-to-tr from-blue-200/40 to-indigo-100/30 blur-3xl rounded-full pointer-events-none -z-10" />
      <div className="absolute top-20 right-10 w-72 h-72 bg-blue-100/40 rounded-full blur-2xl pointer-events-none -z-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline & Messaging */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 shadow-sm mb-6">
              <span className="w-2 h-2 rounded-full bg-brand-blue animate-ping" />
              <span className="text-xs font-bold text-brand-dark tracking-wide uppercase">
                AI-Powered Telecom Retention Intelligence
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.12] mb-6">
              Predict Telecom Churn <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue via-brand-accent to-brand-dark">
                Before Customers Leave.
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-8 max-w-2xl font-normal">
              <strong className="text-slate-800 font-semibold">RetainIQ</strong> analyzes customer behavior alongside real-time telecom signals—<span className="text-slate-800 font-medium">mobility patterns, location shifts, data roaming spikes, call recording sentiment,</span> and <span className="text-slate-800 font-medium">network quality</span>—to flag high-risk subscribers and trigger proactive retention.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mb-10">
              <button
                onClick={onTryPredictor}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-brand-blue to-brand-accent hover:from-blue-700 hover:to-brand-dark shadow-lg shadow-brand-blue/25 hover:shadow-xl hover:shadow-brand-blue/30 active:scale-95 transition-all duration-200 group"
              >
                <span>Try Live Churn Predictor</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>

              <button
                onClick={onExploreDashboard}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 hover:border-slate-400 shadow-sm active:scale-95 transition-all duration-200"
              >
                <Activity className="w-4 h-4 text-brand-blue" />
                <span>Explore Analytics Dashboard</span>
              </button>
            </div>

            {/* Micro proof points */}
            <div className="flex items-center gap-6 text-xs text-slate-500 font-medium pt-2 border-t border-slate-200/80 w-full">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>Deterministic ML Engine</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>Zero Latency Scoring</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>Automated Retention CRM</span>
              </div>
            </div>
          </div>

          {/* Right Column: Live Subscriber Risk Preview Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md w-full">
              {/* Glow background behind card */}
              <div className="absolute -inset-1.5 bg-gradient-to-r from-brand-blue/30 to-indigo-500/20 rounded-3xl blur-xl opacity-75" />
              
              <div className="relative bg-white rounded-2xl border border-slate-200/90 shadow-2xl p-6 md:p-7">
                {/* Card Header */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-brand-blue">
                      <Radio className="w-5 h-5 animate-pulse" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-slate-900">Subscriber TEL-8842</span>
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-700">
                          Postpaid
                        </span>
                      </div>
                      <p className="text-xs text-slate-500">Delhi-NCR • Roaming Mumbai Sector</p>
                    </div>
                  </div>
                  
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-extrabold bg-red-50 text-risk-high border border-red-200">
                    <span className="w-1.5 h-1.5 rounded-full bg-risk-high animate-ping" />
                    CRITICAL
                  </span>
                </div>

                {/* Animated Radial Gauge & Score Display */}
                <div className="py-6 flex flex-col items-center justify-center text-center">
                  <div className="relative w-44 h-44 flex items-center justify-center">
                    {/* SVG Circular Progress */}
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                      {/* Background Circle */}
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        className="text-slate-100"
                        strokeWidth="9"
                        stroke="currentColor"
                        fill="transparent"
                      />
                      {/* Progress Circle (84% of 251.2 circumference = 211 stroke-dashoffset) */}
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        className="text-risk-high transition-all duration-1000 ease-out"
                        strokeWidth="9"
                        strokeDasharray="251.2"
                        strokeDashoffset="40.2" /* 84% filled */
                        strokeLinecap="round"
                        stroke="currentColor"
                        fill="transparent"
                      />
                    </svg>

                    {/* Inner Content */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-4xl font-extrabold text-slate-900 tracking-tight">84%</span>
                      <span className="text-xs font-bold text-risk-high uppercase tracking-wider mt-0.5">
                        High Churn Risk
                      </span>
                      <span className="text-[10px] text-slate-400 mt-0.5 font-medium">Confidence: 96.4%</span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 mt-2 font-medium">
                    Subscriber exhibiting strong port-out indicators within 48-72 hours.
                  </p>
                </div>

                {/* 4 Live Trigger Tags */}
                <div className="space-y-2 pt-2 border-t border-slate-100">
                  <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                    Active Telemetry Triggers (4 Detected)
                  </div>
                  
                  <div className="grid grid-cols-2 gap-2">
                    <div className="flex items-center gap-2 p-2 rounded-lg bg-red-50/70 border border-red-200/60 text-xs font-semibold text-red-900">
                      <AlertOctagon className="w-3.5 h-3.5 text-risk-high flex-shrink-0" />
                      <span className="truncate">Roaming Bill Shock</span>
                    </div>

                    <div className="flex items-center gap-2 p-2 rounded-lg bg-amber-50/70 border border-amber-200/60 text-xs font-semibold text-amber-900">
                      <Zap className="w-3.5 h-3.5 text-amber-600 flex-shrink-0" />
                      <span className="truncate">Frequent Location Shifts</span>
                    </div>

                    <div className="flex items-center gap-2 p-2 rounded-lg bg-red-50/70 border border-red-200/60 text-xs font-semibold text-red-900">
                      <Activity className="w-3.5 h-3.5 text-risk-high flex-shrink-0" />
                      <span className="truncate">Frustrated Call Sentiment</span>
                    </div>

                    <div className="flex items-center gap-2 p-2 rounded-lg bg-amber-50/70 border border-amber-200/60 text-xs font-semibold text-amber-900">
                      <TrendingDown className="w-3.5 h-3.5 text-amber-600 flex-shrink-0" />
                      <span className="truncate">High Call Drop Rate</span>
                    </div>
                  </div>
                </div>

                {/* Proactive Action Banner */}
                <div className="mt-4 p-3 rounded-xl bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200/80 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-brand-blue animate-spin" />
                    <div>
                      <p className="text-[11px] font-bold text-brand-dark">Automated Retention Triggered</p>
                      <p className="text-[10px] text-slate-600">30% Roaming Waiver + Priority Tower VIP Care</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    Dispatched
                  </span>
                </div>

              </div>
            </div>
          </div>

        </div>

        {/* Trust & Metric Strip below Hero */}
        <div className="mt-16 md:mt-20 pt-8 border-t border-slate-200">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            
            <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-white border border-slate-200 shadow-sm hover:border-blue-200 transition-colors">
              <div className="w-11 h-11 rounded-xl bg-blue-50 text-brand-blue flex items-center justify-center font-bold flex-shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">94.2%</div>
                <div className="text-xs font-medium text-slate-500">Model Accuracy</div>
              </div>
            </div>

            <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-white border border-slate-200 shadow-sm hover:border-blue-200 transition-colors">
              <div className="w-11 h-11 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold flex-shrink-0">
                <Layers className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">12+</div>
                <div className="text-xs font-medium text-slate-500">Telecom Signals</div>
              </div>
            </div>

            <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-white border border-slate-200 shadow-sm hover:border-blue-200 transition-colors">
              <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold flex-shrink-0">
                <Globe2 className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">18.2%</div>
                <div className="text-xs font-medium text-slate-500">Market CAGR</div>
              </div>
            </div>

            <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-white border border-slate-200 shadow-sm hover:border-blue-200 transition-colors">
              <div className="w-11 h-11 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold flex-shrink-0">
                <Zap className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">Proactive</div>
                <div className="text-xs font-medium text-slate-500">Early Retention</div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
