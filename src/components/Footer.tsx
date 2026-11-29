import React from 'react';
import { 
  Activity, 
  ArrowUp, 
  BookOpen, 
  User, 
  Award, 
  ExternalLink, 
  Heart,
  Github,
  Mail,
  ShieldCheck
} from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          
          {/* Brand & Mission (5 cols) */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-blue to-blue-700 flex items-center justify-center text-white shadow-md">
                <Activity className="w-5 h-5 text-white animate-pulse" />
              </div>
              <div>
                <span className="text-xl font-extrabold text-white tracking-tight">
                  Retain<span className="text-brand-blue">IQ</span>
                </span>
                <span className="ml-2 inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold bg-blue-900/60 text-blue-300 border border-blue-700 uppercase">
                  Telecom AI
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Next-generation telecom customer retention platform integrating real-time CDR telemetry, cellular mobility patterns, roaming bill-shock guards, and voice NLP sentiment analysis.
            </p>

            <div className="pt-2 flex items-center gap-4 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Deterministic Scoring Engine</span>
              </span>
              <span>•</span>
              <span>B.Tech Project 2026</span>
            </div>
          </div>

          {/* Academic Presentation Credits (4 cols) */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white flex items-center gap-2">
              <Award className="w-4 h-4 text-brand-blue" />
              Project Authors & Mentorship
            </h4>
            
            <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700/80 space-y-2.5 text-xs">
              <div className="flex justify-between items-center">
                <span className="text-slate-400">Presented By:</span>
                <span className="font-bold text-white">Abhinav Gupta &amp; Tanya Trivedi</span>
              </div>
              <div className="flex justify-between items-center border-t border-slate-700/60 pt-2">
                <span className="text-slate-400">Project Guide:</span>
                <span className="font-bold text-blue-300">Mr. Praveen Sachan</span>
              </div>
              <div className="flex justify-between items-center border-t border-slate-700/60 pt-2">
                <span className="text-slate-400">Domain:</span>
                <span className="font-semibold text-slate-300">Telecom AI &amp; Predictive CXM</span>
              </div>
            </div>
          </div>

          {/* References & Academic Sources (3 cols) */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-brand-blue" />
              References &amp; Datasets
            </h4>

            <ul className="space-y-2 text-xs text-slate-400">
              <li className="flex items-center gap-1.5 hover:text-white transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-blue" />
                <span>IBM Sample Telco Churn Data</span>
              </li>
              <li className="flex items-center gap-1.5 hover:text-white transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-blue" />
                <span>Kaggle Telecom Benchmarks</span>
              </li>
              <li className="flex items-center gap-1.5 hover:text-white transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-blue" />
                <span>Scikit-learn ML Documentation</span>
              </li>
              <li className="flex items-center gap-1.5 hover:text-white transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-blue" />
                <span>MarketsandMarkets (India CXM)</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Scroll to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <span>© {new Date().getFullYear()} RetainIQ. All rights reserved.</span>
            <span>•</span>
            <span>Academic Research &amp; Capstone Demonstration</span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors text-xs font-semibold"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
