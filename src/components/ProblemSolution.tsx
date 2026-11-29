import React from 'react';
import { 
  AlertCircle, 
  TrendingDown, 
  Clock, 
  ArrowRight, 
  CheckCircle2, 
  XCircle, 
  Radio, 
  Cpu, 
  BellRing, 
  Gift 
} from 'lucide-react';

export const ProblemSolution: React.FC = () => {
  return (
    <section id="solution" className="py-20 md:py-28 bg-white border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold tracking-wider uppercase mb-3">
            Industry Challenge & Strategic Advantage
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Why Legacy Telecom Retention Systems Fail
          </h2>
          <p className="text-base text-slate-600 mt-4 leading-relaxed">
            Telecom providers lose billions each year because traditional customer relationship systems react only after the customer requests a Mobile Number Portability (MNP) port-out code.
          </p>
        </div>

        {/* 3 Problem Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          
          {/* Problem Card 1 */}
          <div className="p-7 rounded-2xl bg-slate-50 border border-slate-200 hover:border-red-200 transition-all duration-300 hover:shadow-card group">
            <div className="w-12 h-12 rounded-xl bg-red-100/70 text-risk-high flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
              <Clock className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2.5">
              1. Delayed Churn Identification
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Traditional rule-based systems detect dissatisfaction weeks too late. By the time a subscriber flags cancellation, their brand decision is irreversible and competitor SIM cards are already ordered.
            </p>
          </div>

          {/* Problem Card 2 */}
          <div className="p-7 rounded-2xl bg-slate-50 border border-slate-200 hover:border-red-200 transition-all duration-300 hover:shadow-card group">
            <div className="w-12 h-12 rounded-xl bg-red-100/70 text-risk-high flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
              <TrendingDown className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2.5">
              2. Crippling Revenue & CAC Loss
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Acquiring a new telecom customer costs 5x to 7x more than retaining an existing subscriber. Unchecked churn drains Monthly Recurring Revenue (MRR) and drastically inflates Customer Acquisition Costs.
            </p>
          </div>

          {/* Problem Card 3 */}
          <div className="p-7 rounded-2xl bg-slate-50 border border-slate-200 hover:border-red-200 transition-all duration-300 hover:shadow-card group">
            <div className="w-12 h-12 rounded-xl bg-red-100/70 text-risk-high flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
              <AlertCircle className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2.5">
              3. Lack of Proactive Intervention
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Without continuous behavioral and network telemetry scores, retention call centers apply generic discounts blindly instead of timely, personalized solutions when network friction first occurs.
            </p>
          </div>

        </div>

        {/* Side-by-Side Visual Flow Comparison */}
        <div className="rounded-3xl bg-slate-50/80 border border-slate-200 p-6 sm:p-10 shadow-sm">
          <div className="text-center mb-8">
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
              Architecture Comparison: Reactive vs. Proactive Retention
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              How RetainIQ shifts the paradigm from passive recovery to automated preemptive intervention.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            
            {/* Traditional Reactive Approach (Grey/Red tint) */}
            <div className="flex flex-col justify-between p-6 sm:p-7 rounded-2xl bg-white border border-red-200/80 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-risk-high" />
              
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-risk-high uppercase tracking-wider">
                    <XCircle className="w-4 h-4" /> Traditional Reactive Approach
                  </span>
                  <span className="text-[11px] font-semibold text-slate-400">Status Quo</span>
                </div>
                <p className="text-xs text-slate-600 mb-6">
                  Legacy telecom workflow relies on manual monthly reporting and delayed cancellation tickets.
                </p>

                {/* Flow steps */}
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 text-xs font-medium">
                    <div className="w-6 h-6 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center font-bold text-[11px]">1</div>
                    <span>Customer Data Stored in Silos (Tenure, Bill)</span>
                  </div>

                  <div className="flex justify-center text-slate-400">
                    <ArrowRight className="w-4 h-4 rotate-90" />
                  </div>

                  <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 text-xs font-medium">
                    <div className="w-6 h-6 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center font-bold text-[11px]">2</div>
                    <span>Manual Analysis / Monthly Batch Reports</span>
                  </div>

                  <div className="flex justify-center text-slate-400">
                    <ArrowRight className="w-4 h-4 rotate-90" />
                  </div>

                  <div className="flex items-center gap-3 p-3 rounded-xl bg-red-50 border border-red-200 text-red-900 text-xs font-bold">
                    <div className="w-6 h-6 rounded-full bg-red-200 text-risk-high flex items-center justify-center font-bold text-[11px]">3</div>
                    <span>Churn Happens (Customer Ports Out / Cancels)</span>
                  </div>

                  <div className="flex justify-center text-slate-400">
                    <ArrowRight className="w-4 h-4 rotate-90" />
                  </div>

                  <div className="flex items-center gap-3 p-3 rounded-xl bg-red-50/60 border border-red-100 text-red-800 text-xs font-semibold">
                    <div className="w-6 h-6 rounded-full bg-red-100 text-risk-high flex items-center justify-center font-bold text-[11px]">4</div>
                    <span>Revenue Loss & Late Reaction (Too Late to Save)</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span>Average Save Rate: <strong className="text-red-600 font-bold">12 - 18%</strong></span>
                <span className="font-semibold text-red-600">High CAC Impact</span>
              </div>
            </div>

            {/* RetainIQ Proactive Approach (Blue/Green tint) */}
            <div className="flex flex-col justify-between p-6 sm:p-7 rounded-2xl bg-white border border-brand-blue/60 shadow-md shadow-brand-blue/5 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-brand-blue" />
              
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-blue uppercase tracking-wider">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" /> RetainIQ Proactive Approach
                  </span>
                  <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    Next-Gen AI
                  </span>
                </div>
                <p className="text-xs text-slate-600 mb-6">
                  Real-time behavioral telemetry + NLP call sentiment feeds continuous ML churn prediction.
                </p>

                {/* Flow steps */}
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-blue-50/70 border border-blue-200/80 text-blue-950 text-xs font-medium">
                    <div className="w-6 h-6 rounded-full bg-blue-200 text-brand-dark flex items-center justify-center font-bold text-[11px]">1</div>
                    <div className="flex items-center gap-2">
                      <Radio className="w-3.5 h-3.5 text-brand-blue" />
                      <span>Customer + Telecom Signals (Mobility, Roaming, Calls)</span>
                    </div>
                  </div>

                  <div className="flex justify-center text-brand-blue">
                    <ArrowRight className="w-4 h-4 rotate-90" />
                  </div>

                  <div className="flex items-center gap-3 p-3 rounded-xl bg-blue-50/70 border border-blue-200/80 text-blue-950 text-xs font-medium">
                    <div className="w-6 h-6 rounded-full bg-blue-200 text-brand-dark flex items-center justify-center font-bold text-[11px]">2</div>
                    <div className="flex items-center gap-2">
                      <Cpu className="w-3.5 h-3.5 text-brand-blue" />
                      <span>Automated ML Pipeline (Real-Time Feature Scoring)</span>
                    </div>
                  </div>

                  <div className="flex justify-center text-brand-blue">
                    <ArrowRight className="w-4 h-4 rotate-90" />
                  </div>

                  <div className="flex items-center gap-3 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950 text-xs font-bold">
                    <div className="w-6 h-6 rounded-full bg-emerald-200 text-emerald-800 flex items-center justify-center font-bold text-[11px]">3</div>
                    <div className="flex items-center gap-2">
                      <BellRing className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Early Churn Risk Flagged (7–14 Days in Advance)</span>
                    </div>
                  </div>

                  <div className="flex justify-center text-emerald-600">
                    <ArrowRight className="w-4 h-4 rotate-90" />
                  </div>

                  <div className="flex items-center gap-3 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950 text-xs font-bold">
                    <div className="w-6 h-6 rounded-full bg-emerald-200 text-emerald-800 flex items-center justify-center font-bold text-[11px]">4</div>
                    <div className="flex items-center gap-2">
                      <Gift className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Personalized Proactive Retention Offer Triggered</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
                <span>Average Save Rate: <strong className="text-emerald-600 font-bold">76.4%</strong></span>
                <span className="font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  +4.2x Retention ROI
                </span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
