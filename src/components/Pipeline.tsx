import React from 'react';
import { 
  Cpu, 
  Database, 
  GitBranch, 
  CheckCircle, 
  ShieldCheck, 
  Send, 
  Layers, 
  FileSpreadsheet, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { DATASET_FEATURES } from '../data/mockData';

export const Pipeline: React.FC = () => {
  return (
    <section id="pipeline" className="py-20 md:py-28 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-brand-blue text-xs font-bold tracking-wider uppercase mb-3">
            <Cpu className="w-3.5 h-3.5" />
            Machine Learning Engineering
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            How It Works & ML Architecture
          </h2>
          <p className="text-base text-slate-600 mt-3 leading-relaxed">
            From raw CDR telemetry and speech audio to supervised classification and automated retention offer dispatch—an end-to-end production AI pipeline.
          </p>
        </div>

        {/* 5-Step Visual Pipeline */}
        <div className="mb-20">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative">
            
            {/* Step 1 */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-blue-300 transition-all flex flex-col justify-between group hover:shadow-card">
              <div>
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-brand-blue font-black flex items-center justify-center text-sm mb-4 group-hover:scale-105 transition-transform">
                  01
                </div>
                <h3 className="text-sm font-bold text-slate-900 mb-2">
                  Telecom & Customer Data
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Ingests tenure, billing invoices, BTS mobility handoffs, roaming logs, and customer support call audio streams.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-200/80 text-[11px] font-semibold text-brand-blue flex items-center gap-1">
                <span>Multi-Source Ingestion</span>
              </div>
            </div>

            {/* Step 2 */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-blue-300 transition-all flex flex-col justify-between group hover:shadow-card">
              <div>
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-brand-blue font-black flex items-center justify-center text-sm mb-4 group-hover:scale-105 transition-transform">
                  02
                </div>
                <h3 className="text-sm font-bold text-slate-900 mb-2">
                  Data Preprocessing
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Handles missing value imputation, one-hot categorical encoding, RobustScaler normalization, and NLP sentiment polarity extraction.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-200/80 text-[11px] font-semibold text-brand-blue flex items-center gap-1">
                <span>Feature Engineering</span>
              </div>
            </div>

            {/* Step 3 */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-blue-300 transition-all flex flex-col justify-between group hover:shadow-card">
              <div>
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-brand-blue font-black flex items-center justify-center text-sm mb-4 group-hover:scale-105 transition-transform">
                  03
                </div>
                <h3 className="text-sm font-bold text-slate-900 mb-2">
                  Train / Test Split & ML
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Stratified 80/20 partition trained on historical subscriber records utilizing ensemble Gradient Boosted Decision Trees & Random Forest.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-200/80 text-[11px] font-semibold text-brand-blue flex items-center gap-1">
                <span>Ensemble Modeling</span>
              </div>
            </div>

            {/* Step 4 */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-blue-300 transition-all flex flex-col justify-between group hover:shadow-card">
              <div>
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-brand-blue font-black flex items-center justify-center text-sm mb-4 group-hover:scale-105 transition-transform">
                  04
                </div>
                <h3 className="text-sm font-bold text-slate-900 mb-2">
                  Prediction & Scoring
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Outputs probability score (5% to 98%), confidence interval, and SHAP-derived top contributing telemetry feature weights.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-200/80 text-[11px] font-semibold text-brand-blue flex items-center gap-1">
                <span>Deterministic Scoring</span>
              </div>
            </div>

            {/* Step 5 */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-blue-300 transition-all flex flex-col justify-between group hover:shadow-card">
              <div>
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 font-black flex items-center justify-center text-sm mb-4 group-hover:scale-105 transition-transform">
                  05
                </div>
                <h3 className="text-sm font-bold text-slate-900 mb-2">
                  Risk-Based Action
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Automatic webhook trigger to CRM: personalized discount codes, roaming fee waivers, and priority technician callback tickets.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-200/80 text-[11px] font-semibold text-emerald-600 flex items-center gap-1">
                <span>Autonomous Retention</span>
              </div>
            </div>

          </div>
        </div>

        {/* Model Evaluation Metrics Strip */}
        <div className="mb-20 bg-gradient-to-br from-brand-dark via-slate-900 to-brand-dark rounded-3xl p-8 sm:p-10 text-white shadow-xl">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-mono font-bold text-blue-300 uppercase tracking-widest">
              Evaluation Metrics On Unseen Test Holdout
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold mt-1">
              Rigorous Supervised Classification Performance
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-2">
              Trained and cross-validated on telecom benchmark churn records with 5-fold Stratified K-Fold.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            
            <div className="p-5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 text-center">
              <div className="text-3xl sm:text-4xl font-black text-white tracking-tight">94.2%</div>
              <div className="text-xs font-bold text-blue-200 uppercase tracking-wider mt-1">Accuracy</div>
              <p className="text-[11px] text-slate-300 mt-1">Overall correct retention & churn classifications</p>
            </div>

            <div className="p-5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 text-center">
              <div className="text-3xl sm:text-4xl font-black text-emerald-400 tracking-tight">91.8%</div>
              <div className="text-xs font-bold text-blue-200 uppercase tracking-wider mt-1">Precision</div>
              <p className="text-[11px] text-slate-300 mt-1">Minimizes false alarms on loyal subscribers</p>
            </div>

            <div className="p-5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 text-center">
              <div className="text-3xl sm:text-4xl font-black text-amber-300 tracking-tight">89.5%</div>
              <div className="text-xs font-bold text-blue-200 uppercase tracking-wider mt-1">Recall</div>
              <p className="text-[11px] text-slate-300 mt-1">Successfully catches nearly 9 of 10 porting users</p>
            </div>

            <div className="p-5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 text-center">
              <div className="text-3xl sm:text-4xl font-black text-cyan-300 tracking-tight">90.6%</div>
              <div className="text-xs font-bold text-blue-200 uppercase tracking-wider mt-1">F1-Score</div>
              <p className="text-[11px] text-slate-300 mt-1">Balanced harmonic mean for class-imbalanced telco data</p>
            </div>

          </div>
        </div>

        {/* Dataset & Features Reference Table */}
        <div className="bg-slate-50 rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-200 gap-3">
            <div>
              <div className="flex items-center gap-2">
                <FileSpreadsheet className="w-5 h-5 text-brand-blue" />
                <h3 className="text-lg font-extrabold text-slate-900">
                  Telecom Feature Dictionary & Schema Reference
                </h3>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Comprehensive dictionary of inputs ingested by RetainIQ's predictive inference layer.
              </p>
            </div>
            <span className="text-xs font-mono font-bold bg-white px-3 py-1.5 rounded-xl border border-slate-200 text-slate-700 shadow-xs">
              12 Engineered Features
            </span>
          </div>

          <div className="overflow-x-auto mt-4">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                  <th className="py-3 px-4">Feature Name</th>
                  <th className="py-3 px-3">Data Type</th>
                  <th className="py-3 px-3">Domain / Value Range</th>
                  <th className="py-3 px-3">Model Weight</th>
                  <th className="py-3 px-4">Operational Definition</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/80">
                {DATASET_FEATURES.map((item, i) => (
                  <tr key={i} className="hover:bg-white transition-colors">
                    <td className="py-3 px-4 font-bold text-slate-900">{item.feature}</td>
                    <td className="py-3 px-3 font-mono text-slate-600">{item.type}</td>
                    <td className="py-3 px-3 text-slate-600 font-mono text-[11px]">{item.range}</td>
                    <td className="py-3 px-3">
                      <span
                        className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold ${
                          item.impact === 'Critical'
                            ? 'bg-red-50 text-risk-high border border-red-200'
                            : item.impact === 'Very High'
                            ? 'bg-amber-50 text-amber-700 border border-amber-200'
                            : item.impact === 'High'
                            ? 'bg-blue-50 text-brand-blue border border-blue-200'
                            : item.impact === 'Medium'
                            ? 'bg-slate-100 text-slate-700'
                            : 'bg-emerald-50 text-emerald-700 font-bold'
                        }`}
                      >
                        {item.impact}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-slate-600 text-[11px] leading-relaxed">{item.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </section>
  );
};
