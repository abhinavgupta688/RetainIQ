import React, { useState, useEffect, useRef } from 'react';
import { 
  Headphones, 
  Play, 
  Pause, 
  RotateCcw, 
  Radio, 
  MapPin, 
  Activity, 
  Zap, 
  AlertTriangle, 
  ShieldCheck, 
  Sparkles,
  PhoneCall,
  Volume2,
  TrendingUp,
  Signal,
  TowerControl as Tower,
  ChevronRight
} from 'lucide-react';
import { SAMPLE_CALLS } from '../data/mockData';
import { CallRecording } from '../types';

export const SignalLab: React.FC = () => {
  const [selectedCall, setSelectedCall] = useState<CallRecording>(SAMPLE_CALLS[0]);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [activeTranscriptIndex, setActiveTranscriptIndex] = useState<number>(0);
  const [playbackSeconds, setPlaybackSeconds] = useState<number>(0);
  const [activeSignalTab, setActiveSignalTab] = useState<'location' | 'roaming' | 'mobility' | 'quality'>('location');

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Playback timer simulation
  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        setPlaybackSeconds((prev) => {
          const next = prev + 1;
          // approximate step through transcripts
          const progressRatio = next / 60; // 60s sample loop
          const newIndex = Math.min(
            selectedCall.transcript.length - 1,
            Math.floor(progressRatio * selectedCall.transcript.length)
          );
          setActiveTranscriptIndex(newIndex);
          return next;
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, selectedCall]);

  const handleSelectCall = (call: CallRecording) => {
    setSelectedCall(call);
    setIsPlaying(false);
    setPlaybackSeconds(0);
    setActiveTranscriptIndex(0);
  };

  const handleTogglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const handleResetAudio = () => {
    setIsPlaying(false);
    setPlaybackSeconds(0);
    setActiveTranscriptIndex(0);
  };

  // Format playback timer
  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${rem.toString().padStart(2, '0')}`;
  };

  return (
    <section id="signal-lab" className="py-20 md:py-28 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-brand-blue text-xs font-bold tracking-wider uppercase mb-3">
            <Radio className="w-3.5 h-3.5 animate-pulse" />
            Advanced Telecom Telemetry
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Telecom Signal Lab: Call Audio & Mobility Intelligence
          </h2>
          <p className="text-base text-slate-600 mt-3 leading-relaxed">
            Unstructured voice conversations and cellular tower mobility logs provide earlier churn warnings than static CRM records. Explore RetainIQ's signal extraction models below.
          </p>
        </div>

        {/* 2 Main Modules Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Module 1: Call Recording Sentiment Analyzer (7 cols) */}
          <div className="lg:col-span-7 bg-slate-50/70 rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-5 border-b border-slate-200 gap-3">
              <div>
                <span className="inline-flex items-center gap-2 text-xs font-extrabold text-brand-blue uppercase tracking-wider">
                  <Headphones className="w-4 h-4" /> Real-Time Voice NLP Analyzer
                </span>
                <h3 className="text-lg font-extrabold text-slate-900 mt-0.5">
                  Customer Support Call Sentiment
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
                <span className="text-xs font-bold text-slate-600 font-mono">NLP Engine v4.2 Active</span>
              </div>
            </div>

            {/* Call Selector Pills */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 my-5">
              {SAMPLE_CALLS.map((call) => {
                const isSelected = selectedCall.id === call.id;
                return (
                  <button
                    key={call.id}
                    onClick={() => handleSelectCall(call)}
                    className={`p-3 rounded-2xl text-left border transition-all ${
                      isSelected
                        ? 'bg-white border-brand-blue shadow-md ring-2 ring-brand-blue/20'
                        : 'bg-white/80 hover:bg-white border-slate-200 text-slate-600'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px] mb-1">
                      <span className="font-mono font-bold text-slate-400">{call.id}</span>
                      <span
                        className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                          call.sentiment === 'Angry'
                            ? 'bg-red-50 text-risk-high'
                            : call.sentiment === 'Frustrated'
                            ? 'bg-amber-50 text-amber-600'
                            : 'bg-emerald-50 text-emerald-600'
                        }`}
                      >
                        {call.sentiment}
                      </span>
                    </div>
                    <div className="text-xs font-bold text-slate-900 truncate">{call.title}</div>
                    <div className="text-[10px] text-slate-500 mt-1 flex justify-between">
                      <span>{call.duration}</span>
                      <span className="font-semibold text-brand-blue">{call.riskImpact}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Audio Waveform Simulator & Controls */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm mb-6">
              
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <button
                    onClick={handleTogglePlay}
                    className="w-11 h-11 rounded-xl bg-brand-blue hover:bg-brand-dark text-white flex items-center justify-center shadow-md shadow-brand-blue/25 active:scale-95 transition-all"
                    aria-label={isPlaying ? 'Pause Audio' : 'Play Audio'}
                  >
                    {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
                  </button>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">{selectedCall.title}</h4>
                    <p className="text-[11px] text-slate-500">{selectedCall.customerName} • {selectedCall.timestamp}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono font-bold text-brand-dark bg-slate-100 px-2 py-1 rounded">
                    {formatTime(playbackSeconds)} / {selectedCall.duration}
                  </span>
                  <button
                    onClick={handleResetAudio}
                    className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors"
                    title="Restart Audio"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Animated Waveform Bars */}
              <div className="h-14 bg-slate-900 rounded-xl px-4 flex items-center justify-between gap-1 overflow-hidden">
                {Array.from({ length: 36 }).map((_, i) => {
                  // create pseudo-random organic audio wave heights
                  const baseHeight = 12 + ((i * 7) % 28);
                  const dynamicHeight = isPlaying ? Math.min(42, baseHeight + ((playbackSeconds * 4 + i) % 24)) : baseHeight;
                  const isCurrentPosition = i === Math.floor((playbackSeconds % 36));

                  return (
                    <div
                      key={i}
                      className={`w-1 rounded-full transition-all duration-200 ${
                        isCurrentPosition
                          ? 'bg-amber-400 shadow-sm shadow-amber-300'
                          : isPlaying
                          ? selectedCall.sentiment === 'Angry'
                            ? 'bg-red-500'
                            : selectedCall.sentiment === 'Frustrated'
                            ? 'bg-amber-500'
                            : 'bg-emerald-400'
                          : 'bg-slate-700'
                      }`}
                      style={{ height: `${dynamicHeight}px` }}
                    />
                  );
                })}
              </div>

              <div className="flex justify-between items-center text-[10px] text-slate-400 mt-2 px-1">
                <span>00:00</span>
                <span className="flex items-center gap-1 text-slate-500">
                  <Volume2 className="w-3 h-3 text-brand-blue" />
                  {isPlaying ? 'Synthesized Audio Stream Active' : 'Click Play to stream transcript & NLP markers'}
                </span>
                <span>{selectedCall.duration}</span>
              </div>
            </div>

            {/* Live Interactive Transcript */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm mb-6">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
                <span className="text-xs font-bold text-slate-700">Synchronized Conversation Transcript</span>
                <span className="text-[10px] font-semibold text-slate-400">
                  Highlighted lines trigger churn scoring
                </span>
              </div>

              <div className="space-y-3 max-h-56 overflow-y-auto pr-2">
                {selectedCall.transcript.map((line, idx) => {
                  const isActive = idx === activeTranscriptIndex;
                  return (
                    <div
                      key={idx}
                      className={`p-2.5 rounded-xl text-xs transition-all ${
                        isActive
                          ? 'bg-blue-50/80 border border-blue-200 shadow-xs'
                          : 'bg-slate-50/50 border border-transparent'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[10px] text-slate-400 mb-1">
                        <span className="font-bold text-slate-700">{line.speaker}</span>
                        <span className="font-mono">{line.time}</span>
                      </div>
                      <p className="text-slate-800 leading-relaxed">
                        {line.isTrigger ? (
                          <mark className="bg-red-100 text-red-900 font-semibold px-1 py-0.5 rounded border border-red-200">
                            "{line.text}"
                          </mark>
                        ) : (
                          line.text
                        )}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Extracted NLP Metrics */}
            <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
              <div className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                Extracted NLP Telemetry
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="text-[10px] font-semibold text-slate-500 block">Sentiment Polarity</span>
                  <span
                    className={`text-sm font-extrabold ${
                      selectedCall.nlpMetrics.polarityScore < 0 ? 'text-risk-high' : 'text-risk-low'
                    }`}
                  >
                    {selectedCall.nlpMetrics.polarityScore > 0 ? '+' : ''}
                    {selectedCall.nlpMetrics.polarityScore}
                  </span>
                </div>

                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="text-[10px] font-semibold text-slate-500 block">Frustration Index</span>
                  <span className="text-sm font-extrabold text-slate-900">
                    {selectedCall.nlpMetrics.frustrationIndex} / 100
                  </span>
                </div>

                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 col-span-2 sm:col-span-1">
                  <span className="text-[10px] font-semibold text-slate-500 block">Speech Cadence</span>
                  <span className="text-xs font-bold text-slate-800 truncate block">
                    {selectedCall.nlpMetrics.speechRate}
                  </span>
                </div>
              </div>

              {/* Detected Trigger Keywords */}
              <div>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">
                  Detected Churn Phrases & Trigger Entities:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {selectedCall.nlpMetrics.keywords.map((kw, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-red-50 text-red-700 border border-red-200/80"
                    >
                      • {kw}
                    </span>
                  ))}
                </div>
              </div>

              {/* Suggested Agent Retention Script */}
              <div className="pt-2 border-t border-slate-100">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
                  Suggested Agent Countermeasure:
                </span>
                <p className="text-xs font-medium text-slate-700 bg-blue-50/50 p-2.5 rounded-xl border border-blue-100">
                  {selectedCall.nlpMetrics.suggestedResponse}
                </p>
              </div>

            </div>

          </div>

          {/* Module 2: Mobility, Location Changes & Data Roaming Panel (5 cols) */}
          <div className="lg:col-span-5 bg-slate-50/70 rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
            
            <div className="pb-5 border-b border-slate-200">
              <span className="inline-flex items-center gap-2 text-xs font-extrabold text-brand-blue uppercase tracking-wider">
                <Tower className="w-4 h-4" /> Cellular Network Telemetry
              </span>
              <h3 className="text-lg font-extrabold text-slate-900 mt-0.5">
                Mobility & Roaming Intelligence
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                4 critical behavioural indicators captured directly from Base Transceiver Station (BTS) signaling logs.
              </p>
            </div>

            {/* Signal Indicator Tabs */}
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setActiveSignalTab('location')}
                className={`p-3 rounded-xl text-left border transition-all ${
                  activeSignalTab === 'location'
                    ? 'bg-white border-brand-blue shadow-sm ring-1 ring-brand-blue text-brand-dark'
                    : 'bg-white/80 border-slate-200 text-slate-600 hover:bg-white'
                }`}
              >
                <div className="flex items-center gap-1.5 text-xs font-bold">
                  <MapPin className="w-3.5 h-3.5 text-brand-blue" />
                  <span>1. Location Shifts</span>
                </div>
                <div className="text-[10px] text-slate-500 mt-1">Cell circle transitions</div>
              </button>

              <button
                onClick={() => setActiveSignalTab('roaming')}
                className={`p-3 rounded-xl text-left border transition-all ${
                  activeSignalTab === 'roaming'
                    ? 'bg-white border-brand-blue shadow-sm ring-1 ring-brand-blue text-brand-dark'
                    : 'bg-white/80 border-slate-200 text-slate-600 hover:bg-white'
                }`}
              >
                <div className="flex items-center gap-1.5 text-xs font-bold">
                  <Zap className="w-3.5 h-3.5 text-amber-500" />
                  <span>2. Roaming Spikes</span>
                </div>
                <div className="text-[10px] text-slate-500 mt-1">Bill shock prevention</div>
              </button>

              <button
                onClick={() => setActiveSignalTab('mobility')}
                className={`p-3 rounded-xl text-left border transition-all ${
                  activeSignalTab === 'mobility'
                    ? 'bg-white border-brand-blue shadow-sm ring-1 ring-brand-blue text-brand-dark'
                    : 'bg-white/80 border-slate-200 text-slate-600 hover:bg-white'
                }`}
              >
                <div className="flex items-center gap-1.5 text-xs font-bold">
                  <Activity className="w-3.5 h-3.5 text-indigo-500" />
                  <span>3. Mobility Profile</span>
                </div>
                <div className="text-[10px] text-slate-500 mt-1">Commuter vs Traveler</div>
              </button>

              <button
                onClick={() => setActiveSignalTab('quality')}
                className={`p-3 rounded-xl text-left border transition-all ${
                  activeSignalTab === 'quality'
                    ? 'bg-white border-brand-blue shadow-sm ring-1 ring-brand-blue text-brand-dark'
                    : 'bg-white/80 border-slate-200 text-slate-600 hover:bg-white'
                }`}
              >
                <div className="flex items-center gap-1.5 text-xs font-bold">
                  <Signal className="w-3.5 h-3.5 text-risk-high" />
                  <span>4. Quality & Porting</span>
                </div>
                <div className="text-[10px] text-slate-500 mt-1">Drop rates & latency</div>
              </button>
            </div>

            {/* Dynamic Signal Explainer Card */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
              {activeSignalTab === 'location' && (
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="p-2 rounded-xl bg-blue-50 text-brand-blue">
                      <MapPin className="w-5 h-5" />
                    </span>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">Inter-Circle Location Handoffs</h4>
                      <p className="text-[11px] text-slate-500">Geographic relocations and travel corridors</p>
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    When a subscriber shifts primary cell tower associations across telecom circles (e.g., Delhi to Bengaluru), porting probability spikes by <strong className="text-slate-900 font-semibold">3.8x</strong> if signal attenuation or indoor coverage drops below 3 bars at the new destination address.
                  </p>
                  <div className="mt-4 p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-slate-700">Predictive Churn Weight:</span>
                      <span className="text-brand-blue font-bold">+10 Risk Points</span>
                    </div>
                    <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                      <div className="bg-brand-blue h-full rounded-full" style={{ width: '75%' }} />
                    </div>
                    <p className="text-[10px] text-slate-500">
                      Automated Trigger: Triggers local circle tower coverage check and welcome roaming booster.
                    </p>
                  </div>
                </div>
              )}

              {activeSignalTab === 'roaming' && (
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="p-2 rounded-xl bg-amber-50 text-amber-500">
                      <Zap className="w-5 h-5" />
                    </span>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">Data Roaming Spikes & Bill Shock</h4>
                      <p className="text-[11px] text-slate-500">Sudden surges in out-of-circle megabytes</p>
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Bill shock remains the #1 direct trigger for immediate MNP requests in India. 78% of customers who experience unpredicted out-of-bundle roaming charges seek porting within 14 calendar days.
                  </p>
                  <div className="mt-4 p-3 rounded-xl bg-amber-50/60 border border-amber-200 space-y-2">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-amber-900">Predictive Churn Weight:</span>
                      <span className="text-risk-high font-bold">+12 Risk Points</span>
                    </div>
                    <div className="w-full bg-amber-200 h-2 rounded-full overflow-hidden">
                      <div className="bg-amber-500 h-full rounded-full" style={{ width: '85%' }} />
                    </div>
                    <p className="text-[10px] text-amber-800">
                      Automated Trigger: Immediate SMS notification with 1-click surcharge waiver and roaming pack.
                    </p>
                  </div>
                </div>
              )}

              {activeSignalTab === 'mobility' && (
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="p-2 rounded-xl bg-indigo-50 text-indigo-600">
                      <Activity className="w-5 h-5" />
                    </span>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">Mobility Cluster Archetypes</h4>
                      <p className="text-[11px] text-slate-500">Classifying daily commutes vs. airline corridors</p>
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Subscribers are continuously clustered into Static (Home/Office), Daily Commuters (Metro/Train corridors), and Intercity Travelers. High intercity travelers require specialized low-latency roaming guarantees to stay loyal.
                  </p>
                  <div className="mt-4 p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-slate-700">Predictive Churn Weight:</span>
                      <span className="text-indigo-600 font-bold">+10 Risk Points</span>
                    </div>
                    <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                      <div className="bg-indigo-600 h-full rounded-full" style={{ width: '70%' }} />
                    </div>
                    <p className="text-[10px] text-slate-500">
                      Automated Trigger: Dynamic assignment of national roaming pass and travel lounge benefits.
                    </p>
                  </div>
                </div>
              )}

              {activeSignalTab === 'quality' && (
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="p-2 rounded-xl bg-red-50 text-risk-high">
                      <Signal className="w-5 h-5" />
                    </span>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">Radio Quality & Porting Warnings</h4>
                      <p className="text-[11px] text-slate-500">Call drop rate, 5G-to-4G fallbacks, throughput</p>
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    A call drop rate exceeding <strong className="text-slate-900 font-semibold">10%</strong> in a 14-day rolling window creates acute subscriber churn sentiment. Combined with 5G fallback to 3G/EDGE, porting is almost guaranteed.
                  </p>
                  <div className="mt-4 p-3 rounded-xl bg-red-50/60 border border-red-200 space-y-2">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-red-900">Predictive Churn Weight:</span>
                      <span className="text-risk-high font-bold">+12 Risk Points</span>
                    </div>
                    <div className="w-full bg-red-200 h-2 rounded-full overflow-hidden">
                      <div className="bg-risk-high h-full rounded-full" style={{ width: '90%' }} />
                    </div>
                    <p className="text-[10px] text-red-800">
                      Automated Trigger: Immediate tower RF realignment ticket + 10 GB free apology data credit.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Architecture telemetry mini banner */}
            <div className="p-4 rounded-2xl bg-gradient-to-br from-brand-dark to-slate-900 text-white shadow-md">
              <div className="flex items-center justify-between text-xs font-bold mb-2">
                <span className="text-blue-300">Continuous Signal Ingestion</span>
                <span className="font-mono text-emerald-400 text-[10px]">● Live Kafka Topics</span>
              </div>
              <p className="text-[11px] text-slate-300 leading-relaxed">
                RetainIQ processes CDRs, SS7/Diameter roaming alerts, and ASR speech audio streams with sub-second latency for immediate CRM retention dispatch.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
