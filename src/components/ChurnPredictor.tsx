import React, { useState, useMemo } from 'react';
import { 
  Sliders, 
  Smartphone, 
  CreditCard, 
  Radio, 
  Activity, 
  Zap, 
  ShieldAlert, 
  ShieldCheck, 
  AlertTriangle, 
  Flame, 
  Headphones, 
  ArrowRight, 
  Check, 
  RotateCcw,
  Sparkles,
  BarChart3
} from 'lucide-react';
import { PredictorInputs } from '../types';

interface ChurnPredictorProps {
  onShowToast: (title: string, description: string, type?: 'success' | 'info' | 'warning') => void;
}

const PRESET_HIGH_RISK: PredictorInputs = {
  tenure: 3,
  monthlyCharges: 1899,
  contractType: 'Month-to-Month',
  paymentMethod: 'Electronic Check / Manual UPI',
  mobilityProfile: 'High Intercity Traveler',
  locationChanges: 22,
  dataRoaming: 18,
  roamingBillShock: true,
  supportCalls: 4,
  callSentiment: 'Angry',
  callDropRate: 14,
  dataSpeedComplaints: true,
};

const PRESET_FRUSTRATED_NETWORK: PredictorInputs = {
  tenure: 12,
  monthlyCharges: 999,
  contractType: 'Month-to-Month',
  paymentMethod: 'Electronic Check / Manual UPI',
  mobilityProfile: 'Moderate Commuter',
  locationChanges: 10,
  dataRoaming: 6,
  roamingBillShock: false,
  supportCalls: 5,
  callSentiment: 'Frustrated',
  callDropRate: 12,
  dataSpeedComplaints: true,
};

const PRESET_LOYAL_LOW_RISK: PredictorInputs = {
  tenure: 36,
  monthlyCharges: 699,
  contractType: '2-Year',
  paymentMethod: 'Auto-Pay Bank',
  mobilityProfile: 'Static / Home City',
  locationChanges: 2,
  dataRoaming: 1,
  roamingBillShock: false,
  supportCalls: 1,
  callSentiment: 'Positive',
  callDropRate: 1,
  dataSpeedComplaints: false,
};

export const ChurnPredictor: React.FC<ChurnPredictorProps> = ({ onShowToast }) => {
  const [inputs, setInputs] = useState<PredictorInputs>(PRESET_HIGH_RISK);
  const [activeTab, setActiveTab] = useState<'billing' | 'mobility' | 'network'>('billing');
  const [isExecuting, setIsExecuting] = useState(false);

  // Deterministic Scoring Calculation
  const calculation = useMemo(() => {
    let score = 15; // Base score
    const factors: { name: string; impact: number; category: string; description: string }[] = [];

    // Contract Type
    if (inputs.contractType === 'Month-to-Month') {
      score += 18;
      factors.push({ name: 'Month-to-Month Contract', impact: 18, category: 'Contract', description: 'Zero lock-in allows instant port-out' });
    } else if (inputs.contractType === '1-Year') {
      score += 6;
      factors.push({ name: '1-Year Contract Term', impact: 6, category: 'Contract', description: 'Moderate lock-in commitment' });
    } else {
      score -= 10;
      factors.push({ name: '2-Year Long Term Contract', impact: -10, category: 'Contract', description: 'High stability with penalty barrier' });
    }

    // Tenure
    if (inputs.tenure < 6) {
      score += 12;
      factors.push({ name: 'Early Tenure (< 6 mos)', impact: 12, category: 'Tenure', description: 'High onboarding attrition window' });
    } else if (inputs.tenure >= 6 && inputs.tenure <= 18) {
      score += 5;
      factors.push({ name: 'Mid Tenure (6–18 mos)', impact: 5, category: 'Tenure', description: 'Evaluation phase after promotion ends' });
    } else if (inputs.tenure > 24) {
      score -= 8;
      factors.push({ name: 'High Loyalty (> 24 mos)', impact: -8, category: 'Tenure', description: 'Established brand familiarity' });
    }

    // Monthly Charges
    if (inputs.monthlyCharges > 1200) {
      score += 6;
      factors.push({ name: 'High Monthly Billing (> ₹1,200)', impact: 6, category: 'Pricing', description: 'Tariff sensitivity and value pressure' });
    }

    // Payment Method
    if (inputs.paymentMethod === 'Electronic Check / Manual UPI') {
      score += 5;
      factors.push({ name: 'Manual Payment Friction', impact: 5, category: 'Payment', description: 'Manual recharge friction point' });
    }

    // Mobility Profile
    if (inputs.mobilityProfile === 'High Intercity Traveler') {
      score += 10;
      factors.push({ name: 'High Intercity Mobility', impact: 10, category: 'Mobility', description: 'Circle-to-circle roaming vulnerability' });
    } else if (inputs.mobilityProfile === 'Moderate Commuter') {
      score += 4;
      factors.push({ name: 'Daily Commuter Pattern', impact: 4, category: 'Mobility', description: 'Frequent tower transitions' });
    }

    // Location Changes
    if (inputs.locationChanges > 15) {
      score += 10;
      factors.push({ name: 'Frequent Location Shifts (> 15/mo)', impact: 10, category: 'Mobility', description: 'Unstable cell tower associations' });
    } else if (inputs.locationChanges >= 8) {
      score += 5;
      factors.push({ name: 'Moderate Shifts (8–15/mo)', impact: 5, category: 'Mobility', description: 'Periodic geographic transit' });
    }

    // Data Roaming Usage
    if (inputs.dataRoaming > 10) {
      score += 10;
      factors.push({ name: 'High Data Roaming (> 10 GB)', impact: 10, category: 'Roaming', description: 'Heavy out-of-circle data consumption' });
    } else if (inputs.dataRoaming >= 4) {
      score += 5;
      factors.push({ name: 'Moderate Roaming (4–10 GB)', impact: 5, category: 'Roaming', description: 'Regular intercity data usage' });
    }

    // Roaming Bill Shock
    if (inputs.roamingBillShock) {
      score += 12;
      factors.push({ name: 'Roaming Bill Shock Alert', impact: 12, category: 'Billing', description: 'Unexpected roaming charges over base tariff' });
    }

    // Call Recording Sentiment
    if (inputs.callSentiment === 'Angry') {
      score += 20;
      factors.push({ name: 'Angry Call Sentiment (NLP)', impact: 20, category: 'Sentiment', description: 'Severe dissatisfaction recorded in support call' });
    } else if (inputs.callSentiment === 'Frustrated') {
      score += 13;
      factors.push({ name: 'Frustrated Call Sentiment (NLP)', impact: 13, category: 'Sentiment', description: 'Recurring complaints voiced to support' });
    } else if (inputs.callSentiment === 'Neutral') {
      score += 3;
      factors.push({ name: 'Neutral Call Sentiment', impact: 3, category: 'Sentiment', description: 'Standard transactional service inquiry' });
    } else {
      score -= 8;
      factors.push({ name: 'Positive Call Sentiment', impact: -8, category: 'Sentiment', description: 'High customer satisfaction recorded' });
    }

    // Support Calls
    if (inputs.supportCalls >= 4) {
      score += 10;
      factors.push({ name: 'High Support Volume (≥ 4 calls)', impact: 10, category: 'Support', description: 'Unresolved issues causing repeated contacts' });
    } else if (inputs.supportCalls >= 2) {
      score += 5;
      factors.push({ name: 'Moderate Support Calls (2–3)', impact: 5, category: 'Support', description: 'Active ticket assistance' });
    }

    // Call Drop Rate
    if (inputs.callDropRate > 10) {
      score += 12;
      factors.push({ name: 'Critical Call Drop Rate (> 10%)', impact: 12, category: 'Quality', description: 'Frequent radio link failures and dropped calls' });
    } else if (inputs.callDropRate >= 5) {
      score += 6;
      factors.push({ name: 'Elevated Call Drops (5–10%)', impact: 6, category: 'Quality', description: 'Intermittent signal degradation' });
    }

    // Data Speed Complaints
    if (inputs.dataSpeedComplaints) {
      score += 8;
      factors.push({ name: 'Data Latency / Speed Complaint', impact: 8, category: 'Quality', description: 'Slow 4G/5G throughput reported' });
    }

    // Clamp score between 5 and 98
    const riskScore = Math.min(98, Math.max(5, score));

    // Sort positive contributors to show Top 4 Risk Drivers
    const topDrivers = factors
      .filter((f) => f.impact > 0)
      .sort((a, b) => b.impact - a.impact)
      .slice(0, 4);

    // Determine category
    let riskLevel: 'High' | 'Medium' | 'Low' = 'Low';
    let riskColor = 'text-risk-low';
    let riskBg = 'bg-risk-lowBg';
    let riskBorder = 'border-emerald-200';
    let riskLabel = 'Low Risk (Likely to Stay)';

    if (riskScore >= 65) {
      riskLevel = 'High';
      riskColor = 'text-risk-high';
      riskBg = 'bg-risk-highBg';
      riskBorder = 'border-red-200';
      riskLabel = 'High Risk (Likely to Leave)';
    } else if (riskScore >= 35) {
      riskLevel = 'Medium';
      riskColor = 'text-risk-medium';
      riskBg = 'bg-risk-mediumBg';
      riskBorder = 'border-amber-200';
      riskLabel = 'Medium Risk (Watchlist)';
    }

    // Recommended Automated Retention Action logic
    let recommendedAction = '';
    let actionReason = '';
    let discountCode = 'RETAIN-30';

    if (inputs.roamingBillShock) {
      recommendedAction = 'Activate 30% Roaming Booster Discount & Waive Overcharge';
      actionReason = 'Detected Roaming Surcharge Shock Trigger';
      discountCode = 'WAIVE-ROAM-100';
    } else if (inputs.callSentiment === 'Angry' || inputs.callSentiment === 'Frustrated') {
      recommendedAction = 'Immediate Priority Callback from Senior Retention Specialist';
      actionReason = 'Triggered by Frustrated Voice NLP Sentiment Analysis';
      discountCode = 'VIP-CALLBACK-P1';
    } else if (inputs.callDropRate > 10) {
      recommendedAction = 'Trigger Network Tower Diagnostics + 10 GB Free Compensation Data';
      actionReason = 'Triggered by Critical >10% Call Drop Rate in Local Circle';
      discountCode = 'FREE-DATA-10GB';
    } else if (riskScore < 35) {
      recommendedAction = 'Enroll in Loyalty Rewards & Annual Plan Cashback';
      actionReason = 'Subscriber in Safe Health Band — Reinforce Brand Affinity';
      discountCode = 'LOYALTY-CASHBACK-500';
    } else {
      recommendedAction = 'Dispatch 15% Tariff Upgrade Waiver & Free VoWiFi Diagnostic';
      actionReason = 'Medium Risk Band — Proactive Price & Quality Stabilization';
      discountCode = 'UPGRADE-15-OFF';
    }

    return {
      riskScore,
      riskLevel,
      riskColor,
      riskBg,
      riskBorder,
      riskLabel,
      topDrivers,
      recommendedAction,
      actionReason,
      discountCode,
    };
  }, [inputs]);

  const handleExecuteAction = () => {
    setIsExecuting(true);
    setTimeout(() => {
      setIsExecuting(false);
      onShowToast(
        'Retention Action Executed Successfully',
        `Automated action: "${calculation.recommendedAction}" has been dispatched to subscriber CRM with coupon ${calculation.discountCode}.`,
        'success'
      );
    }, 700);
  };

  return (
    <section id="predictor" className="py-20 md:py-28 bg-slate-50/60 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-brand-blue text-xs font-bold tracking-wider uppercase mb-3">
            <Sliders className="w-3.5 h-3.5" />
            Interactive Simulation Engine
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Live Telecom Churn Risk Simulator
          </h2>
          <p className="text-base text-slate-600 mt-3 leading-relaxed">
            Adjust subscriber attributes and network telemetry below to see the deterministic ML risk scoring, top risk drivers, and automated retention interventions compute in real-time.
          </p>
        </div>

        {/* One-Click Demo Presets */}
        <div className="mb-10 bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 text-xs font-bold text-slate-700 uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-brand-blue" />
            <span>One-Click Presentation Presets:</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 w-full md:w-auto">
            <button
              onClick={() => setInputs(PRESET_HIGH_RISK)}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-2 border transition-all ${
                inputs === PRESET_HIGH_RISK
                  ? 'bg-red-50 text-red-700 border-red-300 shadow-sm'
                  : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
              }`}
            >
              <Flame className="w-3.5 h-3.5 text-risk-high" />
              <span>High-Risk Roaming Traveler</span>
            </button>

            <button
              onClick={() => setInputs(PRESET_FRUSTRATED_NETWORK)}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-2 border transition-all ${
                inputs === PRESET_FRUSTRATED_NETWORK
                  ? 'bg-amber-50 text-amber-700 border-amber-300 shadow-sm'
                  : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
              }`}
            >
              <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
              <span>Frustrated Network User</span>
            </button>

            <button
              onClick={() => setInputs(PRESET_LOYAL_LOW_RISK)}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-2 border transition-all ${
                inputs === PRESET_LOYAL_LOW_RISK
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-300 shadow-sm'
                  : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Loyal Low-Risk Subscriber</span>
            </button>
          </div>
        </div>

        {/* Main Simulator Grid (Left: Inputs, Right: Output) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Input Controls (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Tab navigation for inputs */}
            <div className="flex border-b border-slate-200 bg-white rounded-t-2xl px-3 pt-3 gap-2">
              <button
                onClick={() => setActiveTab('billing')}
                className={`flex items-center gap-2 pb-3 px-4 text-xs font-bold border-b-2 transition-all ${
                  activeTab === 'billing'
                    ? 'border-brand-blue text-brand-blue'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                <CreditCard className="w-4 h-4" />
                <span>1. Account & Billing</span>
              </button>

              <button
                onClick={() => setActiveTab('mobility')}
                className={`flex items-center gap-2 pb-3 px-4 text-xs font-bold border-b-2 transition-all ${
                  activeTab === 'mobility'
                    ? 'border-brand-blue text-brand-blue'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                <Radio className="w-4 h-4" />
                <span>2. Mobility & Roaming</span>
              </button>

              <button
                onClick={() => setActiveTab('network')}
                className={`flex items-center gap-2 pb-3 px-4 text-xs font-bold border-b-2 transition-all ${
                  activeTab === 'network'
                    ? 'border-brand-blue text-brand-blue'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                <Headphones className="w-4 h-4" />
                <span>3. Call & Network Quality</span>
              </button>
            </div>

            {/* Tab 1: Account & Billing */}
            {activeTab === 'billing' && (
              <div className="bg-white p-6 rounded-b-2xl rounded-t-none border border-slate-200 border-t-0 shadow-sm space-y-6">
                
                {/* Tenure Slider */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-xs font-bold text-slate-700">
                      Customer Tenure: <span className="text-brand-blue font-extrabold">{inputs.tenure} Months</span>
                    </label>
                    <span className="text-[11px] text-slate-400">1 to 72 Months</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="72"
                    value={inputs.tenure}
                    onChange={(e) => setInputs({ ...inputs, tenure: Number(e.target.value) })}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                    <span>1 mo (New Subscriber)</span>
                    <span>24 mos</span>
                    <span>72 mos (Long-term)</span>
                  </div>
                </div>

                {/* Monthly Charges Slider */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-xs font-bold text-slate-700">
                      Monthly Charges: <span className="text-brand-blue font-extrabold">₹{inputs.monthlyCharges}</span>
                    </label>
                    <span className="text-[11px] text-slate-400">₹199 to ₹2,999</span>
                  </div>
                  <input
                    type="range"
                    min="199"
                    max="2999"
                    step="50"
                    value={inputs.monthlyCharges}
                    onChange={(e) => setInputs({ ...inputs, monthlyCharges: Number(e.target.value) })}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                    <span>₹199 (Budget)</span>
                    <span>₹1,200 (Threshold)</span>
                    <span>₹2,999 (Premium Enterprise)</span>
                  </div>
                </div>

                {/* Contract Type Radio/Select */}
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-2">
                    Contract Agreement Type
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {(['Month-to-Month', '1-Year', '2-Year'] as const).map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setInputs({ ...inputs, contractType: type })}
                        className={`p-3 rounded-xl text-xs font-bold border transition-all text-center ${
                          inputs.contractType === type
                            ? 'bg-blue-50 border-brand-blue text-brand-dark shadow-sm'
                            : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        {type}
                        <div className="text-[10px] font-normal text-slate-500 mt-0.5">
                          {type === 'Month-to-Month' ? '+18 pts' : type === '1-Year' ? '+6 pts' : '-10 pts'}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Payment Method */}
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-2">
                    Payment Method
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {(['Electronic Check / Manual UPI', 'Auto-Pay Bank', 'Credit Card'] as const).map((method) => (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setInputs({ ...inputs, paymentMethod: method })}
                        className={`p-3 rounded-xl text-xs font-bold border transition-all text-left ${
                          inputs.paymentMethod === method
                            ? 'bg-blue-50 border-brand-blue text-brand-dark shadow-sm'
                            : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        <div className="truncate">{method}</div>
                        <div className="text-[10px] font-normal text-slate-500 mt-0.5">
                          {method === 'Electronic Check / Manual UPI' ? 'Manual (+5 pts)' : 'Automated (0 pts)'}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quick Next Tab Button */}
                <div className="pt-2 flex justify-end">
                  <button
                    onClick={() => setActiveTab('mobility')}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-blue hover:text-brand-dark transition-colors"
                  >
                    <span>Next: Mobility & Roaming Signals</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}

            {/* Tab 2: Mobility, Location & Data Roaming */}
            {activeTab === 'mobility' && (
              <div className="bg-white p-6 rounded-b-2xl rounded-t-none border border-slate-200 border-t-0 shadow-sm space-y-6">
                
                {/* Mobility Profile */}
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-2">
                    Mobility Profile Archetype
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {(['Static / Home City', 'Moderate Commuter', 'High Intercity Traveler'] as const).map((profile) => (
                      <button
                        key={profile}
                        type="button"
                        onClick={() => setInputs({ ...inputs, mobilityProfile: profile })}
                        className={`p-3 rounded-xl text-xs font-bold border transition-all text-left ${
                          inputs.mobilityProfile === profile
                            ? 'bg-blue-50 border-brand-blue text-brand-dark shadow-sm'
                            : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        <div>{profile}</div>
                        <div className="text-[10px] font-normal text-slate-500 mt-0.5">
                          {profile === 'High Intercity Traveler' ? '+10 pts' : profile === 'Moderate Commuter' ? '+4 pts' : '0 pts'}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Location Changes / Cell Tower Shifts */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-xs font-bold text-slate-700">
                      Location Changes / Tower Shifts per Month: <span className="text-brand-blue font-extrabold">{inputs.locationChanges} Shifts</span>
                    </label>
                    <span className="text-[11px] text-slate-400">0 to 30 shifts</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="30"
                    value={inputs.locationChanges}
                    onChange={(e) => setInputs({ ...inputs, locationChanges: Number(e.target.value) })}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                    <span>0 (Static)</span>
                    <span>8-15 (Moderate)</span>
                    <span>&gt;15 (Frequent Commuter / Transit)</span>
                  </div>
                </div>

                {/* Monthly Data Roaming Usage */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-xs font-bold text-slate-700">
                      Monthly Data Roaming Usage: <span className="text-brand-blue font-extrabold">{inputs.dataRoaming} GB</span>
                    </label>
                    <span className="text-[11px] text-slate-400">0 to 25 GB</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="25"
                    step="1"
                    value={inputs.dataRoaming}
                    onChange={(e) => setInputs({ ...inputs, dataRoaming: Number(e.target.value) })}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                    <span>0 GB</span>
                    <span>4–10 GB (+5 pts)</span>
                    <span>&gt;10 GB (+10 pts)</span>
                  </div>
                </div>

                {/* Roaming Bill Shock / Overcharge Alert (Toggle) */}
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-slate-900 block">
                      Roaming Bill Shock / Overcharge Alert
                    </span>
                    <span className="text-[11px] text-slate-500">
                      Unexpected surcharge exceeding 25% of baseline invoice (+12 pts risk)
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setInputs({ ...inputs, roamingBillShock: !inputs.roamingBillShock })}
                    className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out ${
                      inputs.roamingBillShock ? 'bg-risk-high' : 'bg-slate-300'
                    }`}
                  >
                    <span
                      className={`inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                        inputs.roamingBillShock ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>

                {/* Quick Next Tab Button */}
                <div className="pt-2 flex justify-between items-center">
                  <button
                    onClick={() => setActiveTab('billing')}
                    className="text-xs font-medium text-slate-500 hover:text-slate-800"
                  >
                    ← Back to Billing
                  </button>
                  <button
                    onClick={() => setActiveTab('network')}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-blue hover:text-brand-dark transition-colors"
                  >
                    <span>Next: Call & Network Quality</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}

            {/* Tab 3: Call Recording & Network Quality */}
            {activeTab === 'network' && (
              <div className="bg-white p-6 rounded-b-2xl rounded-t-none border border-slate-200 border-t-0 shadow-sm space-y-6">
                
                {/* Call Recording Sentiment */}
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-2">
                    Customer Support Call Sentiment (Audio NLP)
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {(
                      [
                        { label: 'Positive', impact: '-8 pts', color: 'border-emerald-300 text-emerald-700 bg-emerald-50' },
                        { label: 'Neutral', impact: '+3 pts', color: 'border-slate-300 text-slate-700 bg-slate-50' },
                        { label: 'Frustrated', impact: '+13 pts', color: 'border-amber-300 text-amber-700 bg-amber-50' },
                        { label: 'Angry', impact: '+20 pts', color: 'border-red-300 text-red-700 bg-red-50' },
                      ] as const
                    ).map((sentiment) => (
                      <button
                        key={sentiment.label}
                        type="button"
                        onClick={() => setInputs({ ...inputs, callSentiment: sentiment.label })}
                        className={`p-3 rounded-xl text-xs font-bold border transition-all text-center ${
                          inputs.callSentiment === sentiment.label
                            ? `${sentiment.color} ring-2 ring-brand-blue/30 shadow-sm`
                            : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        <div>{sentiment.label}</div>
                        <div className="text-[10px] font-normal opacity-80 mt-0.5">{sentiment.impact}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Support Calls in Last 30 Days */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-xs font-bold text-slate-700">
                      Support Calls in Last 30 Days: <span className="text-brand-blue font-extrabold">{inputs.supportCalls} Calls</span>
                    </label>
                    <span className="text-[11px] text-slate-400">0 to 10 calls</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="10"
                    value={inputs.supportCalls}
                    onChange={(e) => setInputs({ ...inputs, supportCalls: Number(e.target.value) })}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                    <span>0 calls</span>
                    <span>2-3 calls (+5 pts)</span>
                    <span>≥ 4 calls (+10 pts)</span>
                  </div>
                </div>

                {/* Call Drop Rate */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-xs font-bold text-slate-700">
                      Call Drop Rate: <span className="text-brand-blue font-extrabold">{inputs.callDropRate}%</span>
                    </label>
                    <span className="text-[11px] text-slate-400">0% to 25%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="25"
                    step="1"
                    value={inputs.callDropRate}
                    onChange={(e) => setInputs({ ...inputs, callDropRate: Number(e.target.value) })}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                    <span>0% (Perfect)</span>
                    <span>5-10% (+6 pts)</span>
                    <span>&gt;10% (+12 pts Critical)</span>
                  </div>
                </div>

                {/* Data Speed / Network Latency Complaints (Toggle) */}
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-slate-900 block">
                      Data Speed / Network Latency Complaints
                    </span>
                    <span className="text-[11px] text-slate-500">
                      Subscriber submitted 4G/5G throughput or packet loss ticket (+8 pts)
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setInputs({ ...inputs, dataSpeedComplaints: !inputs.dataSpeedComplaints })}
                    className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out ${
                      inputs.dataSpeedComplaints ? 'bg-brand-blue' : 'bg-slate-300'
                    }`}
                  >
                    <span
                      className={`inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                        inputs.dataSpeedComplaints ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>

                {/* Back to Mobility */}
                <div className="pt-2 flex justify-start">
                  <button
                    onClick={() => setActiveTab('mobility')}
                    className="text-xs font-medium text-slate-500 hover:text-slate-800"
                  >
                    ← Back to Mobility & Roaming
                  </button>
                </div>
              </div>
            )}

          </div>

          {/* Right Column: Real-Time Prediction Output Panel (5 cols) */}
          <div className="lg:col-span-5 sticky top-24">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-xl p-6 sm:p-7 relative overflow-hidden">
              
              {/* Header */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-brand-blue" />
                  <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                    Prediction Intelligence
                  </h3>
                </div>

                <button
                  onClick={() => setInputs(PRESET_LOYAL_LOW_RISK)}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 hover:text-slate-800 transition-colors"
                  title="Reset to default baseline"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset</span>
                </button>
              </div>

              {/* Animated Radial Gauge */}
              <div className="py-6 flex flex-col items-center justify-center text-center">
                <div className="relative w-44 h-44 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      className="text-slate-100"
                      strokeWidth="10"
                      stroke="currentColor"
                      fill="transparent"
                    />
                    {/* Circumference = 2 * PI * 40 = 251.327 */}
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      className={`transition-all duration-700 ease-out ${calculation.riskColor}`}
                      strokeWidth="10"
                      strokeDasharray="251.327"
                      strokeDashoffset={251.327 - (calculation.riskScore / 100) * 251.327}
                      strokeLinecap="round"
                      stroke="currentColor"
                      fill="transparent"
                    />
                  </svg>

                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-4xl font-black text-slate-900 tracking-tight">
                      {calculation.riskScore}%
                    </span>
                    <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest mt-0.5">
                      Churn Probability
                    </span>
                  </div>
                </div>

                {/* Risk Level Badge */}
                <div className="mt-3">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wide border ${calculation.riskBg} ${calculation.riskColor} ${calculation.riskBorder}`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${
                        calculation.riskLevel === 'High'
                          ? 'bg-risk-high animate-ping'
                          : calculation.riskLevel === 'Medium'
                          ? 'bg-risk-medium'
                          : 'bg-risk-low'
                      }`}
                    />
                    {calculation.riskLabel}
                  </span>
                </div>
              </div>

              {/* Top 4 Risk Drivers with Horizontal Impact Bars */}
              <div className="space-y-3 pt-4 border-t border-slate-100">
                <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                  <span>Top Contributing Risk Drivers</span>
                  <span className="text-[10px] text-slate-400 font-normal">Impact weight</span>
                </div>

                {calculation.topDrivers.length === 0 ? (
                  <p className="text-xs text-slate-500 italic py-2">
                    No active high-risk indicators detected. Profile in stable loyalty state.
                  </p>
                ) : (
                  calculation.topDrivers.map((driver, index) => {
                    const barWidth = Math.min(100, Math.round((driver.impact / 20) * 100));
                    return (
                      <div key={index} className="space-y-1">
                        <div className="flex justify-between items-center text-xs">
                          <span className="font-semibold text-slate-800 text-[11px] truncate max-w-[240px]">
                            {driver.name}
                          </span>
                          <span className="font-bold text-risk-high text-[11px]">
                            +{driver.impact}%
                          </span>
                        </div>
                        <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-amber-400 to-risk-high transition-all duration-500 rounded-full"
                            style={{ width: `${barWidth}%` }}
                          />
                        </div>
                        <p className="text-[10px] text-slate-400 truncate">{driver.description}</p>
                      </div>
                    );
                  })
                )}
              </div>

              {/* Recommended Automated Retention Action Card */}
              <div className="mt-6 p-4 rounded-xl bg-gradient-to-br from-blue-50/80 to-slate-50 border border-blue-200/80 space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-brand-dark">
                  <Sparkles className="w-3.5 h-3.5 text-brand-blue" />
                  <span>AI Recommended Retention Strategy</span>
                </div>

                <div className="p-2.5 rounded-lg bg-white border border-blue-100 shadow-xs">
                  <p className="text-xs font-bold text-slate-900 leading-snug">
                    {calculation.recommendedAction}
                  </p>
                  <div className="flex items-center justify-between mt-1 text-[10px] text-slate-500">
                    <span>{calculation.actionReason}</span>
                    <span className="font-mono font-semibold text-brand-blue bg-blue-50 px-1 rounded">
                      {calculation.discountCode}
                    </span>
                  </div>
                </div>

                {/* Execute Retention Action Button */}
                <button
                  type="button"
                  onClick={handleExecuteAction}
                  disabled={isExecuting}
                  className="w-full mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-brand-blue to-brand-accent hover:from-blue-700 hover:to-brand-dark shadow-md shadow-brand-blue/20 active:scale-95 transition-all duration-200"
                >
                  {isExecuting ? (
                    <span className="flex items-center gap-2">
                      <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Executing Action...
                    </span>
                  ) : (
                    <>
                      <span>Execute Retention Action</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
