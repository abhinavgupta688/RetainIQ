import React, { useState } from 'react';
import { 
  Radio, 
  ShieldAlert, 
  Zap, 
  TowerControl as Tower, 
  Send, 
  Smartphone, 
  Sparkles, 
  CheckCircle2, 
  Clock, 
  TrendingUp, 
  ExternalLink, 
  Layers, 
  Activity, 
  AlertTriangle, 
  MessageSquare, 
  PhoneCall, 
  Bell, 
  Gift, 
  Cpu, 
  SlidersHorizontal 
} from 'lucide-react';
import { SAMPLE_MNP_ALERTS, SAMPLE_TOWERS, SAMPLE_TARIFF_PLANS } from '../data/mockData';
import { MnpAlert, TowerSectorTelemetry, TariffPlanOption } from '../types';

interface TelecomInnovationsProps {
  onShowToast: (title: string, description: string, type?: 'success' | 'info' | 'warning') => void;
}

export const TelecomInnovations: React.FC<TelecomInnovationsProps> = ({ onShowToast }) => {
  const [activeTab, setActiveTab] = useState<'mnp' | 'tower' | 'plans' | 'omnichannel'>('mnp');

  // MNP Interceptor state
  const [mnpAlerts, setMnpAlerts] = useState<MnpAlert[]>(SAMPLE_MNP_ALERTS);
  const activePendingCount = mnpAlerts.filter((a) => a.status !== 'intercepted').length;

  // Tower Telemetry state
  const [selectedTower, setSelectedTower] = useState<TowerSectorTelemetry>(SAMPLE_TOWERS[0]);
  const [isOptimizingTower, setIsOptimizingTower] = useState<boolean>(false);
  const [towerOptimizedState, setTowerOptimizedState] = useState<Record<string, boolean>>({
    'BTS-DEL-402': false,
    'BTS-BLR-118': false,
    'BTS-MUM-709': true
  });

  // Tariff Plan Optimizer state
  const [selectedPlan, setSelectedPlan] = useState<TariffPlanOption>(SAMPLE_TARIFF_PLANS[0]);
  const [migratedPlans, setMigratedPlans] = useState<Record<string, boolean>>({});

  // Omnichannel Simulator state
  const [selectedChannel, setSelectedChannel] = useState<'rcs' | 'whatsapp' | 'app' | 'ivr'>('whatsapp');

  // Handlers
  const handleInterceptMnp = (alertId: string) => {
    setMnpAlerts((prev) =>
      prev.map((alert) => {
        if (alert.id === alertId) {
          return { ...alert, status: 'intercepted' };
        }
        return alert;
      })
    );

    const targetAlert = mnpAlerts.find((a) => a.id === alertId);
    if (targetAlert) {
      onShowToast(
        `UPC Porting Intercepted for ${targetAlert.customerName}`,
        `Emergency counter-offer "${targetAlert.counterOffer}" dispatched. UPC ${targetAlert.upcCode} freeze requested on TRAI 1900 gateway.`,
        'success'
      );
    }
  };

  const handleToggleBeamforming = () => {
    const currentStatus = towerOptimizedState[selectedTower.towerId];
    setIsOptimizingTower(true);

    setTimeout(() => {
      setIsOptimizingTower(false);
      setTowerOptimizedState((prev) => ({
        ...prev,
        [selectedTower.towerId]: !currentStatus
      }));

      onShowToast(
        !currentStatus ? 'Dynamic Beamforming Applied' : 'Beamforming Reset',
        !currentStatus
          ? `Small-cell RF optimization active on ${selectedTower.towerId}. Call drops reduced by 91%, saving ${selectedTower.activeSubscribersAtRisk} subscribers.`
          : `Tower reverted to default sector configuration.`,
        !currentStatus ? 'success' : 'info'
      );
    }, 600);
  };

  const handleMigratePlan = (planId: string) => {
    setMigratedPlans((prev) => ({ ...prev, [planId]: true }));
    const p = SAMPLE_TARIFF_PLANS.find((x) => x.planId === planId);
    if (p) {
      onShowToast(
        `Subscriber Migrated to ${p.name}`,
        `Bill-shock neutralizer applied. Customer saves ₹${p.customerSavingsAnnual}/yr while operator ARPU increases by +₹${p.arpuImpact}/mo.`,
        'success'
      );
    }
  };

  const handleTestDispatchChannel = () => {
    onShowToast(
      `Dispatched via ${selectedChannel.toUpperCase()}`,
      `Retention payload routed through production telecom gateway. Subscriber client notified in <500ms.`,
      'success'
    );
  };

  const isCurrentTowerOptimized = towerOptimizedState[selectedTower.towerId] ?? false;

  return (
    <section id="telecom-radar" className="py-20 md:py-28 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-brand-blue text-xs font-bold tracking-wider uppercase mb-3">
            <Radio className="w-3.5 h-3.5 animate-pulse" />
            Proprietary Telecom Innovations
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Advanced Telecom Features Absent in Existing Models
          </h2>
          <p className="text-base text-slate-600 mt-3 leading-relaxed">
            Conventional churn models (like IBM Telco) rely solely on historical invoice CSVs. RetainIQ provides telecom operators with live MNP porting interception, tower-level RF health optimization, AI tariff matching, and omnichannel dispatch.
          </p>
        </div>

        {/* 4 Feature Module Switcher Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          <button
            onClick={() => setActiveTab('mnp')}
            className={`flex items-center gap-2 px-5 py-3 rounded-2xl text-xs font-bold transition-all border ${
              activeTab === 'mnp'
                ? 'bg-brand-blue text-white border-brand-blue shadow-md shadow-brand-blue/20'
                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
            }`}
          >
            <ShieldAlert className="w-4 h-4" />
            <span>1. MNP Port-Out &amp; UPC Interceptor</span>
          </button>

          <button
            onClick={() => setActiveTab('tower')}
            className={`flex items-center gap-2 px-5 py-3 rounded-2xl text-xs font-bold transition-all border ${
              activeTab === 'tower'
                ? 'bg-brand-blue text-white border-brand-blue shadow-md shadow-brand-blue/20'
                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
            }`}
          >
            <Tower className="w-4 h-4" />
            <span>2. Tower RF &amp; 5G Degradation</span>
          </button>

          <button
            onClick={() => setActiveTab('plans')}
            className={`flex items-center gap-2 px-5 py-3 rounded-2xl text-xs font-bold transition-all border ${
              activeTab === 'plans'
                ? 'bg-brand-blue text-white border-brand-blue shadow-md shadow-brand-blue/20'
                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>3. AI Tariff Plan Optimizer</span>
          </button>

          <button
            onClick={() => setActiveTab('omnichannel')}
            className={`flex items-center gap-2 px-5 py-3 rounded-2xl text-xs font-bold transition-all border ${
              activeTab === 'omnichannel'
                ? 'bg-brand-blue text-white border-brand-blue shadow-md shadow-brand-blue/20'
                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
            }`}
          >
            <Send className="w-4 h-4" />
            <span>4. Omnichannel Retention Dispatcher</span>
          </button>
        </div>

        {/* Feature 1: MNP Port-Out & UPC Radar */}
        {activeTab === 'mnp' && (
          <div className="bg-slate-50 rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-slate-200 gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="p-2 rounded-xl bg-red-100 text-risk-high">
                    <ShieldAlert className="w-5 h-5" />
                  </span>
                  <div>
                    <h3 className="text-lg font-extrabold text-slate-900">
                      TRAI 1900 UPC Porting Intent Interceptor
                    </h3>
                    <p className="text-xs text-slate-500">
                      Detects pre-porting signals &amp; intercepts Unique Porting Codes within the 96-hour regulatory window.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs font-bold text-slate-600 bg-white px-3 py-1.5 rounded-xl border border-slate-200 shadow-xs">
                <span
                  className={`w-2.5 h-2.5 rounded-full ${
                    activePendingCount > 0 ? 'bg-risk-high animate-ping' : 'bg-emerald-500'
                  }`}
                />
                <span>
                  {activePendingCount} Active Port-Out {activePendingCount === 1 ? 'Request' : 'Requests'} Pending
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
              {mnpAlerts.map((alert) => {
                const isSaved = alert.status === 'intercepted';

                return (
                  <div
                    key={alert.id}
                    className={`p-5 rounded-2xl border transition-all flex flex-col justify-between ${
                      isSaved
                        ? 'bg-emerald-50/60 border-emerald-200 shadow-xs'
                        : 'bg-white border-slate-200 shadow-sm hover:border-red-200'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="font-mono text-[11px] font-bold text-slate-400">{alert.id}</span>
                        {isSaved ? (
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                            <CheckCircle2 className="w-3 h-3" /> Port Intercepted ✓
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-risk-high bg-red-50 border border-red-200 px-2 py-0.5 rounded-full">
                            <Clock className="w-3 h-3" /> {alert.expiresInHours}h Remaining
                          </span>
                        )}
                      </div>

                      <h4 className="text-sm font-bold text-slate-900">{alert.customerName}</h4>
                      <p className="text-xs text-slate-500 font-mono mt-0.5">{alert.phoneNumber} • {alert.circle}</p>

                      <div className="mt-3 p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-xs">
                        <div className="flex justify-between items-center text-[11px] mb-1">
                          <span className="text-slate-500">TRAI UPC Code:</span>
                          <span className="font-mono font-bold text-slate-900 bg-white px-1.5 py-0.5 rounded border border-slate-200">
                            {alert.upcCode}
                          </span>
                        </div>
                        <div className="flex justify-between items-center text-[11px]">
                          <span className="text-slate-500">Targeting Competitor:</span>
                          <span className="font-semibold text-risk-high">{alert.competitorTarget}</span>
                        </div>
                      </div>

                      {/* Pre-Port Signals */}
                      <div className="mt-3">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                          Pre-Porting Telemetry Detected:
                        </span>
                        <ul className="space-y-1 text-[11px] text-slate-600">
                          {alert.prePortIndicators.map((signal, idx) => (
                            <li key={idx} className="flex items-start gap-1.5">
                              <span className="text-amber-500 font-bold mt-0.5">•</span>
                              <span>{signal}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Counter-Offer */}
                      <div className="mt-4 p-2.5 rounded-xl bg-blue-50/80 border border-blue-100 text-xs">
                        <span className="text-[10px] font-bold text-brand-blue uppercase tracking-wider block mb-0.5">
                          Automated Counter-Offer Package:
                        </span>
                        <p className="font-medium text-slate-800">{alert.counterOffer}</p>
                      </div>
                    </div>

                    <div className="mt-5 pt-3 border-t border-slate-100">
                      {isSaved ? (
                        <div className="text-center text-xs font-bold text-emerald-700 bg-emerald-100/70 py-2 rounded-xl">
                          Subscriber Retained (UPC Frozen)
                        </div>
                      ) : (
                        <button
                          onClick={() => handleInterceptMnp(alert.id)}
                          className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold text-white bg-risk-high hover:bg-red-700 shadow-sm active:scale-95 transition-all"
                        >
                          <Zap className="w-3.5 h-3.5" />
                          <span>Intercept Port &amp; Dispatch Offer</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Feature 2: Tower RF Signal & 5G Degradation */}
        {activeTab === 'tower' && (
          <div className="bg-slate-50 rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-slate-200 gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="p-2 rounded-xl bg-blue-100 text-brand-blue">
                    <Tower className="w-5 h-5" />
                  </span>
                  <div>
                    <h3 className="text-lg font-extrabold text-slate-900">
                      Live BTS Tower RF Signal &amp; 5G Fallback Simulator
                    </h3>
                    <p className="text-xs text-slate-500">
                      Identify network-driven churn caused by poor RSRP, interference (SINR), and 5G Standalone drop-offs.
                    </p>
                  </div>
                </div>
              </div>

              {/* Tower Selector Pills */}
              <div className="flex items-center gap-2">
                {SAMPLE_TOWERS.map((tower) => (
                  <button
                    key={tower.towerId}
                    onClick={() => setSelectedTower(tower)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                      selectedTower.towerId === tower.towerId
                        ? 'bg-brand-blue text-white border-brand-blue shadow-xs'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {tower.towerId}
                  </button>
                ))}
              </div>
            </div>

            {/* Tower Details Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-6 items-center">
              
              {/* Left 7 cols: RF Telemetry Status */}
              <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-5">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                      Selected Cell Site
                    </span>
                    <h4 className="text-base font-extrabold text-slate-900">{selectedTower.towerId} — {selectedTower.sectorName}</h4>
                    <p className="text-xs text-slate-500">{selectedTower.location}</p>
                  </div>

                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                      isCurrentTowerOptimized
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-red-50 text-risk-high border border-red-200'
                    }`}
                  >
                    {isCurrentTowerOptimized ? 'Optimized Beamforming' : 'Degraded Signal Sector'}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <span className="text-[10px] font-bold text-slate-400 block">RSRP Signal</span>
                    <span className="text-base font-extrabold text-slate-900">
                      {isCurrentTowerOptimized ? '-82 dBm' : `${selectedTower.rsrpDbm} dBm`}
                    </span>
                    <span className="text-[10px] text-slate-500 block mt-0.5">
                      {isCurrentTowerOptimized ? 'Excellent' : 'Severe Fade'}
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <span className="text-[10px] font-bold text-slate-400 block">SINR Ratio</span>
                    <span className="text-base font-extrabold text-slate-900">
                      {isCurrentTowerOptimized ? '18.4 dB' : `${selectedTower.sinrDb} dB`}
                    </span>
                    <span className="text-[10px] text-slate-500 block mt-0.5">
                      {isCurrentTowerOptimized ? 'Clean Link' : 'Interference'}
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <span className="text-[10px] font-bold text-slate-400 block">Call Drop Rate</span>
                    <span
                      className={`text-base font-extrabold ${
                        isCurrentTowerOptimized ? 'text-emerald-600' : 'text-risk-high'
                      }`}
                    >
                      {isCurrentTowerOptimized ? '0.8%' : `${selectedTower.callDropRatePercent}%`}
                    </span>
                    <span className="text-[10px] text-slate-500 block mt-0.5">
                      {isCurrentTowerOptimized ? 'Within SLA' : 'Exceeds SLA'}
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <span className="text-[10px] font-bold text-slate-400 block">5G Fallback</span>
                    <span className="text-base font-extrabold text-slate-900">
                      {isCurrentTowerOptimized ? '6%' : `${selectedTower.fallbackTo4GRate}%`}
                    </span>
                    <span className="text-[10px] text-slate-500 block mt-0.5">
                      {isCurrentTowerOptimized ? '5G SA Stable' : 'Fallback to 3G/4G'}
                    </span>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <span className="text-xs font-bold text-slate-900 block">
                      Subscribers At Imminent Churn Risk in this Sector:
                    </span>
                    <span className="text-xs text-slate-500">
                      Experiencing &gt;3 call drops or throttled 5G over the past 48 hours.
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-xl font-extrabold text-risk-high">
                      {isCurrentTowerOptimized ? '0' : selectedTower.activeSubscribersAtRisk}
                    </span>
                    <span className="text-xs text-slate-400 block">Subscribers</span>
                  </div>
                </div>
              </div>

              {/* Right 5 cols: Beamforming Interactive Control */}
              <div className="lg:col-span-5 bg-gradient-to-br from-brand-dark to-slate-900 text-white p-6 rounded-2xl shadow-md space-y-4">
                <div className="flex items-center gap-2">
                  <Cpu className="w-5 h-5 text-blue-300" />
                  <h4 className="text-sm font-bold uppercase tracking-wider text-blue-200">
                    RF Network Remediation
                  </h4>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">
                  Before subscribers port out due to bad indoor reception, network teams can deploy dynamic Massive MIMO beamforming and small-cell offload to eliminate blind spots.
                </p>

                <div className="p-3 rounded-xl bg-white/10 border border-white/10 space-y-1 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Target BTS:</span>
                    <span className="font-mono font-bold text-white">{selectedTower.towerId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Remediation Status:</span>
                    <span className="font-bold text-emerald-400">
                      {isCurrentTowerOptimized ? 'Active & Calibrated' : 'Standby / Unoptimized'}
                    </span>
                  </div>
                </div>

                <button
                  onClick={handleToggleBeamforming}
                  disabled={isOptimizingTower}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-brand-blue to-brand-accent hover:from-blue-700 hover:to-brand-dark shadow-md active:scale-95 transition-all"
                >
                  {isOptimizingTower ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Calibrating Antennas...
                    </span>
                  ) : isCurrentTowerOptimized ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                      <span>Revert Beamforming Settings</span>
                    </>
                  ) : (
                    <>
                      <Zap className="w-4 h-4" />
                      <span>Deploy Dynamic Beamforming &amp; Offload</span>
                    </>
                  )}
                </button>
              </div>

            </div>
          </div>
        )}

        {/* Feature 3: AI Tariff Plan Optimizer */}
        {activeTab === 'plans' && (
          <div className="bg-slate-50 rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-slate-200 gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="p-2 rounded-xl bg-emerald-100 text-emerald-700">
                    <Sparkles className="w-5 h-5" />
                  </span>
                  <div>
                    <h3 className="text-lg font-extrabold text-slate-900">
                      AI Tariff Plan Optimizer &amp; ARPU Preserver
                    </h3>
                    <p className="text-xs text-slate-500">
                      Neutralize bill shock by dynamically matching high-risk users to tailored plans without sacrificing operator revenue.
                    </p>
                  </div>
                </div>
              </div>

              <div className="text-xs font-semibold text-slate-500 bg-white px-3 py-1.5 rounded-xl border border-slate-200">
                Average Churn Drop: <strong className="text-emerald-600 font-bold">-74.6%</strong>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
              {SAMPLE_TARIFF_PLANS.map((plan) => {
                const isMigrated = migratedPlans[plan.planId];

                return (
                  <div
                    key={plan.planId}
                    className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:border-blue-300 transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-50 text-brand-blue border border-blue-200">
                          AI Matched
                        </span>
                        <span className="text-xs font-bold text-emerald-600">
                          -{plan.churnReductionRate}% Churn
                        </span>
                      </div>

                      <h4 className="text-base font-extrabold text-slate-900 mt-1">{plan.name}</h4>
                      <p className="text-xs text-slate-500 mt-1">{plan.bestFitFor}</p>

                      <div className="my-4 p-3 rounded-xl bg-slate-50 border border-slate-100">
                        <div className="flex items-baseline gap-1">
                          <span className="text-2xl font-black text-slate-900">₹{plan.monthlyCost}</span>
                          <span className="text-xs text-slate-500">/ month</span>
                        </div>
                        <div className="text-xs font-semibold text-slate-700 mt-1">{plan.dataAllowance}</div>
                        <div className="text-[11px] text-slate-500 mt-0.5">{plan.roamingPerk}</div>
                      </div>

                      {/* Financial Impact Breakdown */}
                      <div className="space-y-1.5 text-xs pt-2 border-t border-slate-100">
                        <div className="flex justify-between">
                          <span className="text-slate-500">Customer Annual Savings:</span>
                          <span className="font-bold text-emerald-600">₹{plan.customerSavingsAnnual} / yr</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Operator ARPU Impact:</span>
                          <span className="font-bold text-brand-blue">+{plan.arpuImpact} / mo</span>
                        </div>
                      </div>

                      {/* Included OTT Bundles */}
                      <div className="mt-4">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1.5">
                          Included OTT &amp; Perks:
                        </span>
                        <div className="flex flex-wrap gap-1">
                          {plan.ottBundles.map((b, i) => (
                            <span
                              key={i}
                              className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-slate-100 text-slate-700"
                            >
                              {b}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 pt-3 border-t border-slate-100">
                      {isMigrated ? (
                        <div className="text-center text-xs font-bold text-emerald-700 bg-emerald-50 py-2.5 rounded-xl border border-emerald-200 flex items-center justify-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Subscriber Migrated ✓</span>
                        </div>
                      ) : (
                        <button
                          onClick={() => handleMigratePlan(plan.planId)}
                          className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold text-white bg-brand-blue hover:bg-brand-dark shadow-xs active:scale-95 transition-all"
                        >
                          <span>Migrate Subscriber to Plan</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Feature 4: Omnichannel Retention Dispatcher */}
        {activeTab === 'omnichannel' && (
          <div className="bg-slate-50 rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-slate-200 gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="p-2 rounded-xl bg-purple-100 text-purple-700">
                    <Send className="w-5 h-5" />
                  </span>
                  <div>
                    <h3 className="text-lg font-extrabold text-slate-900">
                      Omnichannel Multi-Modal Retention Dispatcher
                    </h3>
                    <p className="text-xs text-slate-500">
                      Simulate how personalized offers reach subscribers across SMS, WhatsApp Business, in-app popups, and IVR voice bots.
                    </p>
                  </div>
                </div>
              </div>

              {/* Channel Selector */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 bg-white p-1 rounded-xl border border-slate-200">
                {(
                  [
                    { id: 'whatsapp', label: 'WhatsApp', icon: MessageSquare },
                    { id: 'rcs', label: 'RCS / SMS', icon: Smartphone },
                    { id: 'app', label: 'Self-Care App', icon: Bell },
                    { id: 'ivr', label: 'AI Voice Call', icon: PhoneCall },
                  ] as const
                ).map((ch) => {
                  const Icon = ch.icon;
                  const isSelected = selectedChannel === ch.id;

                  return (
                    <button
                      key={ch.id}
                      onClick={() => setSelectedChannel(ch.id)}
                      className={`flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
                        isSelected
                          ? 'bg-brand-blue text-white shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{ch.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Interactive Device Preview Simulator */}
            <div className="max-w-lg mx-auto mt-8 bg-white rounded-3xl border border-slate-300 shadow-xl overflow-hidden">
              
              {/* Fake Phone Status Bar */}
              <div className="bg-slate-900 text-white px-6 py-2 flex items-center justify-between text-[11px] font-semibold">
                <span>10:42 AM</span>
                <div className="flex items-center gap-2">
                  <span>5G Full</span>
                  <span>100%</span>
                </div>
              </div>

              {/* Channel Specific Rendering */}
              <div className="p-6 bg-slate-100/70 min-h-[320px] flex flex-col justify-between">
                
                {/* WhatsApp Channel */}
                {selectedChannel === 'whatsapp' && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 pb-2 border-b border-slate-200 text-xs">
                      <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold">
                        RQ
                      </div>
                      <div>
                        <div className="font-bold text-slate-900 flex items-center gap-1">
                          RetainIQ Priority Concierge
                          <span className="w-3.5 h-3.5 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[8px]">✓</span>
                        </div>
                        <span className="text-[10px] text-slate-500">Official Telecom Verified Account</span>
                      </div>
                    </div>

                    <div className="bg-white p-4 rounded-2xl rounded-tl-none shadow-xs border border-slate-200 text-xs text-slate-800 space-y-2">
                      <p className="font-semibold text-slate-900">
                        Namaste Aarav! 🙏 We noticed you experienced unexpected roaming charges during your recent Delhi-Mumbai transit.
                      </p>
                      <p className="text-slate-600 text-[11px]">
                        As a valued subscriber, we have credited a <strong>100% one-time waiver of ₹2,400</strong> back to your account! Plus, activate our zero-surcharge All-India Roaming Booster today.
                      </p>
                      <div className="pt-2 border-t border-slate-100 flex flex-col gap-1.5">
                        <button className="w-full py-2 bg-emerald-50 text-emerald-700 font-bold text-xs rounded-lg border border-emerald-200 hover:bg-emerald-100">
                          Claim Free Roaming Pack ✓
                        </button>
                        <button className="w-full py-2 bg-slate-50 text-slate-700 font-semibold text-xs rounded-lg border border-slate-200 hover:bg-slate-100">
                          Chat with Senior Specialist
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* RCS Channel */}
                {selectedChannel === 'rcs' && (
                  <div className="space-y-4">
                    <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
                      <div className="h-28 rounded-xl bg-gradient-to-r from-brand-blue to-indigo-600 text-white p-4 flex flex-col justify-end">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-blue-200">Telecom Priority Care</span>
                        <h4 className="text-sm font-extrabold">Zero-Surcharge Highway 5G Pack</h4>
                      </div>
                      <p className="text-xs text-slate-700">
                        We resolved the cell handover issue on your daily commute. Accept your complimentary <strong>10 GB 5G Speed Booster</strong> instantly.
                      </p>
                      <button className="w-full py-2.5 rounded-xl bg-brand-blue text-white font-bold text-xs shadow-xs">
                        Activate 10 GB Booster (1-Tap)
                      </button>
                    </div>
                  </div>
                )}

                {/* Self-Care App Push */}
                {selectedChannel === 'app' && (
                  <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-3">
                    <div className="flex items-center gap-2">
                      <Gift className="w-5 h-5 text-amber-500" />
                      <span className="text-xs font-bold text-slate-900">In-App Loyalty Surprise</span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      You've unlocked the <strong>VIP Platinum 365 Super Saver</strong> tariff tier. Enjoy 1-year free screen protection &amp; unlimited national calls.
                    </p>
                    <button className="w-full py-2 bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs rounded-xl shadow-xs">
                      Upgrade My Plan Now (Free 30 Days)
                    </button>
                  </div>
                )}

                {/* AI Voice Call */}
                {selectedChannel === 'ivr' && (
                  <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-3">
                    <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                      <span className="flex items-center gap-1.5">
                        <PhoneCall className="w-4 h-4 text-emerald-500 animate-pulse" />
                        Outbound Voice AI Agent
                      </span>
                      <span className="text-slate-400 font-mono">00:18</span>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 font-mono leading-relaxed">
                      "Good morning Mr. Sharma, this is Priya calling from Priority Care. I noticed you experienced dropped calls earlier today; I have adjusted your local tower parameters and credited a ₹300 rebate to your SIM..."
                    </div>
                    <div className="flex items-center justify-center gap-4 pt-2">
                      <span className="text-[11px] font-bold text-emerald-600">Speech Cadence: Natural</span>
                      <span>•</span>
                      <span className="text-[11px] font-bold text-blue-600">Tone: Empathetic</span>
                    </div>
                  </div>
                )}

                {/* Bottom Test Button */}
                <div className="pt-4 border-t border-slate-200/60 flex justify-between items-center text-xs">
                  <span className="text-slate-500 text-[11px]">Delivery SLA: &lt;500ms</span>
                  <button
                    onClick={handleTestDispatchChannel}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white bg-brand-blue hover:bg-brand-dark shadow-xs active:scale-95 transition-all"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Test Dispatch to Device</span>
                  </button>
                </div>

              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
};
