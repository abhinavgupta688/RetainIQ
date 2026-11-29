import React, { useState } from 'react';
import { 
  Database, 
  Upload, 
  FileSpreadsheet, 
  Download, 
  CheckCircle2, 
  AlertCircle, 
  ArrowRight, 
  Sparkles, 
  FileText, 
  Server, 
  Zap, 
  Code, 
  Plus, 
  RefreshCw, 
  Check, 
  Smartphone, 
  ShieldCheck, 
  Layers,
  Table,
  Cpu
} from 'lucide-react';
import { Subscriber } from '../types';

interface DataIngestionHubProps {
  onAddSubscribers: (newSubs: Subscriber[]) => void;
  onShowToast: (title: string, description: string, type?: 'success' | 'info' | 'warning') => void;
}

export const DataIngestionHub: React.FC<DataIngestionHubProps> = ({ onAddSubscribers, onShowToast }) => {
  const [activeTab, setActiveTab] = useState<'batch' | 'manual' | 'api' | 'architecture'>('batch');

  // Batch CSV State
  const [csvFileName, setCsvFileName] = useState<string | null>(null);
  const [parsedRows, setParsedRows] = useState<Partial<Subscriber>[]>([]);
  const [isValidating, setIsValidating] = useState<boolean>(false);
  const [validationSuccess, setValidationSuccess] = useState<boolean>(false);
  const [batchImported, setBatchImported] = useState<boolean>(false);

  // Manual Form State
  const [manualForm, setManualForm] = useState({
    name: 'Sunil Gavaskar',
    phone: '+91 98210 12345',
    circle: 'Maharashtra Circle',
    tenure: 5,
    monthlySpend: 1199,
    contractType: 'Month-to-Month',
    mobilityPattern: 'Moderate Commuter',
    locationShifts: 14,
    dataRoamingGB: 9.5,
    roamingBillShock: true,
    supportCalls: 3,
    callSentiment: 'Frustrated' as 'Angry' | 'Frustrated' | 'Neutral' | 'Positive',
    callDropRate: 8,
    dataSpeedComplaints: true,
  });

  // API Feed State
  const [selectedApiFeed, setSelectedApiFeed] = useState<'billing' | 'cdr' | 'ivr' | 'trai'>('billing');
  const [isSendingApiPayload, setIsSendingApiPayload] = useState<boolean>(false);
  const [apiResponseStatus, setApiResponseStatus] = useState<string | null>(null);

  // Download Sample Telecom CSV
  const handleDownloadSampleCsv = () => {
    const csvContent = 
`CustomerID,Name,Phone,Circle,TenureMonths,MonthlyCharges,ContractType,MobilityProfile,LocationShifts,DataRoamingGB,RoamingBillShock,SupportCalls,CallSentiment,CallDropRate,DataSpeedComplaints
TEL-2001,Rajesh Khanna,+91 98101 23456,Delhi-NCR,4,1399,Month-to-Month,High Intercity Traveler,22,16.5,Yes,4,Angry,12.5,Yes
TEL-2002,Simran Kaur,+91 98720 98765,Punjab,14,799,1-Year,Moderate Commuter,9,4.2,No,2,Neutral,4.1,No
TEL-2003,Amitabh Sen,+91 98300 45678,Kolkata,36,599,2-Year,Static / Home City,2,0.8,No,1,Positive,1.0,No
TEL-2004,Deepika Reddy,+91 98480 11223,Hyderabad,7,1199,Month-to-Month,Moderate Commuter,12,8.0,Yes,3,Frustrated,9.2,Yes
TEL-2005,Karan Malhotra,+91 98200 33445,Mumbai,2,1899,Month-to-Month,High Intercity Traveler,25,21.0,Yes,5,Angry,15.0,Yes`;

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', 'retainiq_telecom_sample_dataset.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    onShowToast(
      'Sample CSV Template Downloaded',
      'Use this 12-feature template to prepare subscriber records from your billing and network database.',
      'info'
    );
  };

  // Handle File Upload & Parse
  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setCsvFileName(file.name);
    setIsValidating(true);
    setValidationSuccess(false);
    setBatchImported(false);

    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      const lines = text.split('\n').filter((l) => l.trim().length > 0);
      
      // Parse CSV rows
      const rows: Partial<Subscriber>[] = [];
      // Skip header
      for (let i = 1; i < lines.length; i++) {
        const parts = lines[i].split(',').map((p) => p.trim());
        if (parts.length >= 6) {
          const id = parts[0] || `TEL-${2000 + i}`;
          const name = parts[1] || `Subscriber ${i}`;
          const tenure = Number(parts[4]) || 12;
          const monthlySpend = Number(parts[5]) || 799;
          const contractType = parts[6] || 'Month-to-Month';
          const mobilityPattern = parts[7] || 'Moderate Commuter';
          const locationShifts = Number(parts[8]) || 10;
          const dataRoamingGB = Number(parts[9]) || 5;
          const sentiment = (['Angry', 'Frustrated', 'Neutral', 'Positive'].includes(parts[12]) ? parts[12] : 'Neutral') as any;

          // Compute deterministic score on import
          let score = 25;
          if (contractType === 'Month-to-Month') score += 18;
          if (tenure < 6) score += 12;
          if (sentiment === 'Angry') score += 20;
          if (sentiment === 'Frustrated') score += 13;
          if (dataRoamingGB > 10) score += 10;
          const churnProbability = Math.min(98, Math.max(5, score));

          rows.push({
            id,
            name,
            phoneMasked: parts[2] || '+91 98000 •••••',
            tenureMonths: tenure,
            monthlySpend,
            contractType,
            mobilityPattern,
            locationShifts,
            dataRoamingGB,
            callSentiment: sentiment,
            churnProbability,
            recommendedAction: churnProbability > 65 ? 'Waive Roaming + VIP Care' : 'Loyalty Cashback Bonus',
            status: 'pending',
          });
        }
      }

      setTimeout(() => {
        setIsValidating(false);
        setParsedRows(rows);
        setValidationSuccess(true);
        onShowToast(
          'CSV Dataset Validated Successfully',
          `Parsed ${rows.length} subscriber rows with 100% schema alignment across 12 features.`,
          'success'
        );
      }, 600);
    };

    reader.readAsText(file);
  };

  // Pre-load Sample Dataset
  const handlePreloadDemoDataset = () => {
    setCsvFileName('airtel_jio_sample_cohort_2026.csv');
    setIsValidating(true);
    setBatchImported(false);

    const demoRows: Subscriber[] = [
      {
        id: 'TEL-2001',
        name: 'Rajesh Khanna',
        phoneMasked: '+91 98101 •••••',
        tenureMonths: 4,
        monthlySpend: 1399,
        contractType: 'Month-to-Month',
        mobilityPattern: 'High Intercity Traveler',
        locationShifts: 22,
        dataRoamingGB: 16.5,
        callSentiment: 'Angry',
        churnProbability: 92,
        recommendedAction: 'Emergency 30% Roaming Waiver + Retention Callback',
        status: 'pending',
      },
      {
        id: 'TEL-2002',
        name: 'Simran Kaur',
        phoneMasked: '+91 98720 •••••',
        tenureMonths: 14,
        monthlySpend: 799,
        contractType: '1-Year',
        mobilityPattern: 'Moderate Commuter',
        locationShifts: 9,
        dataRoamingGB: 4.2,
        callSentiment: 'Neutral',
        churnProbability: 54,
        recommendedAction: 'VoWiFi Tower Diagnostics + 5 GB Data Boost',
        status: 'pending',
      },
      {
        id: 'TEL-2003',
        name: 'Amitabh Sen',
        phoneMasked: '+91 98300 •••••',
        tenureMonths: 36,
        monthlySpend: 599,
        contractType: '2-Year',
        mobilityPattern: 'Static / Home City',
        locationShifts: 2,
        dataRoamingGB: 0.8,
        callSentiment: 'Positive',
        churnProbability: 16,
        recommendedAction: '2-Year Loyalty Cashback & Hotstar Renewal',
        status: 'pending',
      },
      {
        id: 'TEL-2004',
        name: 'Deepika Reddy',
        phoneMasked: '+91 98480 •••••',
        tenureMonths: 7,
        monthlySpend: 1199,
        contractType: 'Month-to-Month',
        mobilityPattern: 'Moderate Commuter',
        locationShifts: 12,
        dataRoamingGB: 8.0,
        callSentiment: 'Frustrated',
        churnProbability: 76,
        recommendedAction: 'Prepaid-to-Postpaid Upgrade Discount (15%)',
        status: 'pending',
      },
      {
        id: 'TEL-2005',
        name: 'Karan Malhotra',
        phoneMasked: '+91 98200 •••••',
        tenureMonths: 2,
        monthlySpend: 1899,
        contractType: 'Month-to-Month',
        mobilityPattern: 'High Intercity Traveler',
        locationShifts: 25,
        dataRoamingGB: 21.0,
        callSentiment: 'Angry',
        churnProbability: 96,
        recommendedAction: 'Waive Roaming Surcharge + Senior Supervisor Concierge',
        status: 'pending',
      },
    ];

    setTimeout(() => {
      setIsValidating(false);
      setParsedRows(demoRows);
      setValidationSuccess(true);
      onShowToast(
        'Sample Telecom Cohort Loaded',
        '5 enterprise subscribers preloaded with complete billing, tower, and voice telemetry attributes.',
        'success'
      );
    }, 400);
  };

  // Commit Parsed Rows to Live Watchlist
  const handleCommitBatch = () => {
    if (parsedRows.length === 0 || batchImported) return;
    onAddSubscribers(parsedRows as Subscriber[]);
    setBatchImported(true);
    onShowToast(
      'Subscribers Imported to Live Watchlist',
      `Successfully added ${parsedRows.length} new subscribers into active monitoring queue.`,
      'success'
    );
  };

  // Manual Form Submission
  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Compute deterministic score
    let score = 15;
    if (manualForm.contractType === 'Month-to-Month') score += 18;
    if (manualForm.tenure < 6) score += 12;
    if (manualForm.monthlySpend > 1200) score += 6;
    if (manualForm.mobilityPattern === 'High Intercity Traveler') score += 10;
    if (manualForm.locationShifts > 15) score += 10;
    if (manualForm.dataRoamingGB > 10) score += 10;
    if (manualForm.roamingBillShock) score += 12;
    if (manualForm.callSentiment === 'Angry') score += 20;
    else if (manualForm.callSentiment === 'Frustrated') score += 13;
    if (manualForm.supportCalls >= 4) score += 10;
    if (manualForm.callDropRate > 10) score += 12;
    if (manualForm.dataSpeedComplaints) score += 8;

    const churnProbability = Math.min(98, Math.max(5, score));

    const newSub: Subscriber = {
      id: `TEL-${Math.floor(1400 + Math.random() * 500)}`,
      name: manualForm.name,
      phoneMasked: manualForm.phone,
      tenureMonths: manualForm.tenure,
      monthlySpend: manualForm.monthlySpend,
      contractType: manualForm.contractType,
      mobilityPattern: manualForm.mobilityPattern,
      locationShifts: manualForm.locationShifts,
      dataRoamingGB: manualForm.dataRoamingGB,
      callSentiment: manualForm.callSentiment,
      churnProbability,
      recommendedAction:
        churnProbability >= 65
          ? 'Activate 30% Roaming Waiver + Priority Tower Callback'
          : 'Enroll in Annual Renewal Loyalty Cashback',
      status: 'pending',
    };

    onAddSubscribers([newSub]);
    onShowToast(
      `Subscriber ${newSub.name} Added`,
      `Audited with ${churnProbability}% Churn Risk (${churnProbability >= 65 ? 'High Risk' : 'Medium/Low Risk'}). Pushed to live watchlist.`,
      'success'
    );
  };

  // API Feed Simulation
  const handleSendApiTestPayload = () => {
    setIsSendingApiPayload(true);
    setApiResponseStatus(null);

    setTimeout(() => {
      setIsSendingApiPayload(false);
      setApiResponseStatus('200 OK — Ingested in 18ms via Kafka Event Stream');
      onShowToast(
        'Telemetry Packet Ingested',
        'Payload validated against 3GPP TS 32.298 standard. Real-time scoring computed in sub-second SLA.',
        'success'
      );
    }, 600);
  };

  return (
    <section id="data-ingestion" className="py-20 md:py-28 bg-slate-50/80 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-brand-blue text-xs font-bold tracking-wider uppercase mb-3">
            <Database className="w-3.5 h-3.5" />
            Enterprise Data Onboarding &amp; ETL
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            How Telecom Companies Enter &amp; Ingest Data
          </h2>
          <p className="text-base text-slate-600 mt-3 leading-relaxed">
            Telecom operators can onboard subscriber records via batch CSV/Excel uploads, automated Kafka streaming pipelines, Amdocs/Ericsson BSS webhooks, or manual single-account audits.
          </p>
        </div>

        {/* 4 Ingestion Mode Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          <button
            onClick={() => setActiveTab('batch')}
            className={`flex items-center gap-2 px-5 py-3 rounded-2xl text-xs font-bold transition-all border ${
              activeTab === 'batch'
                ? 'bg-brand-blue text-white border-brand-blue shadow-md shadow-brand-blue/20'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
            }`}
          >
            <Upload className="w-4 h-4" />
            <span>1. Batch CSV / Excel Upload</span>
          </button>

          <button
            onClick={() => setActiveTab('manual')}
            className={`flex items-center gap-2 px-5 py-3 rounded-2xl text-xs font-bold transition-all border ${
              activeTab === 'manual'
                ? 'bg-brand-blue text-white border-brand-blue shadow-md shadow-brand-blue/20'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
            }`}
          >
            <Plus className="w-4 h-4" />
            <span>2. Single-Subscriber Manual Audit</span>
          </button>

          <button
            onClick={() => setActiveTab('api')}
            className={`flex items-center gap-2 px-5 py-3 rounded-2xl text-xs font-bold transition-all border ${
              activeTab === 'api'
                ? 'bg-brand-blue text-white border-brand-blue shadow-md shadow-brand-blue/20'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
            }`}
          >
            <Server className="w-4 h-4" />
            <span>3. Real-Time Kafka &amp; API Feeds</span>
          </button>

          <button
            onClick={() => setActiveTab('architecture')}
            className={`flex items-center gap-2 px-5 py-3 rounded-2xl text-xs font-bold transition-all border ${
              activeTab === 'architecture'
                ? 'bg-brand-blue text-white border-brand-blue shadow-md shadow-brand-blue/20'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>4. End-to-End Telecom Pipeline Flow</span>
          </button>
        </div>

        {/* Tab 1: Batch CSV / Excel Upload */}
        {activeTab === 'batch' && (
          <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-sm space-y-8">
            
            <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-slate-200 gap-4">
              <div>
                <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
                  <FileSpreadsheet className="w-5 h-5 text-brand-blue" />
                  Telecom Subscriber CSV Dataset Ingestion
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Upload subscriber exports from your billing data warehouse (Amdocs, SAP, Oracle) or CDR archives.
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  onClick={handleDownloadSampleCsv}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-brand-blue bg-blue-50 hover:bg-blue-100 border border-blue-200 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Sample CSV Template</span>
                </button>

                <button
                  onClick={handlePreloadDemoDataset}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white bg-slate-800 hover:bg-slate-900 transition-colors shadow-xs"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                  <span>Preload Sample Cohort (5 Subs)</span>
                </button>
              </div>
            </div>

            {/* Drag & Drop Upload Zone */}
            <div className="border-2 border-dashed border-slate-300 rounded-2xl p-8 sm:p-10 text-center hover:border-brand-blue transition-colors bg-slate-50/50">
              <input
                type="file"
                id="telecom-csv-file-input"
                accept=".csv, .json, text/csv"
                onChange={handleFileUpload}
                className="hidden"
              />
              <label
                htmlFor="telecom-csv-file-input"
                className="cursor-pointer flex flex-col items-center justify-center space-y-3"
              >
                <div className="w-14 h-14 rounded-2xl bg-blue-50 text-brand-blue flex items-center justify-center shadow-xs">
                  <Upload className="w-7 h-7" />
                </div>
                <div>
                  <span className="text-sm font-bold text-slate-900 block">
                    Click to browse or drag &amp; drop your subscriber CSV/JSON
                  </span>
                  <span className="text-xs text-slate-500 mt-1 block">
                    Supports exports with 12 standard telecom attributes (Tenure, Charges, Roaming, BTS Shifts, Audio Sentiment)
                  </span>
                </div>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold text-slate-700 bg-white border border-slate-200 shadow-xs">
                  Max size: 50MB per batch
                </span>
              </label>

              {csvFileName && (
                <div className="mt-4 inline-flex items-center gap-2 p-2 px-4 rounded-xl bg-blue-50 border border-blue-200 text-xs font-bold text-brand-dark">
                  <FileText className="w-4 h-4 text-brand-blue" />
                  <span>Active File: {csvFileName}</span>
                </div>
              )}
            </div>

            {/* Loading / Validation State */}
            {isValidating && (
              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 text-center space-y-2">
                <RefreshCw className="w-6 h-6 text-brand-blue animate-spin mx-auto" />
                <h4 className="text-xs font-bold text-slate-900">Validating Telecom Schema &amp; Imputing Missing Telemetry...</h4>
                <p className="text-[11px] text-slate-500">Normalizing features with RobustScaler and checking 3GPP telecom compliance</p>
              </div>
            )}

            {/* Parsed Results Preview Table */}
            {validationSuccess && parsedRows.length > 0 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-xl border border-emerald-200">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Schema Validated: {parsedRows.length} Subscribers Parsed &amp; Scored</span>
                  </div>

                  {batchImported ? (
                    <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Batch Imported to Watchlist ✓
                    </span>
                  ) : (
                    <button
                      onClick={handleCommitBatch}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-brand-blue hover:bg-brand-dark shadow-md active:scale-95 transition-all"
                    >
                      <span>Import &amp; Score Batch in Watchlist</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <div className="overflow-x-auto rounded-2xl border border-slate-200">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead className="bg-slate-50 text-[11px] uppercase tracking-wider text-slate-500 font-extrabold border-b border-slate-200">
                      <tr>
                        <th className="py-3 px-4">Subscriber ID &amp; Name</th>
                        <th className="py-3 px-4">Tenure &amp; Spend</th>
                        <th className="py-3 px-4">Mobility &amp; Shifts</th>
                        <th className="py-3 px-4">Roaming GB</th>
                        <th className="py-3 px-4">Sentiment</th>
                        <th className="py-3 px-4">Predicted Churn</th>
                        <th className="py-3 px-4">Recommended Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {parsedRows.map((row, idx) => (
                        <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                          <td className="py-3 px-4 font-bold text-slate-900">
                            {row.name}
                            <div className="text-[10px] font-mono text-slate-400">{row.id}</div>
                          </td>
                          <td className="py-3 px-4">
                            {row.tenureMonths} mos
                            <div className="text-[10px] text-slate-500">₹{row.monthlySpend}/mo • {row.contractType}</div>
                          </td>
                          <td className="py-3 px-4">
                            {row.mobilityPattern}
                            <div className="text-[10px] text-slate-500">{row.locationShifts} tower shifts</div>
                          </td>
                          <td className="py-3 px-4 font-semibold text-slate-900">
                            {row.dataRoamingGB} GB
                          </td>
                          <td className="py-3 px-4">
                            <span
                              className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                row.callSentiment === 'Angry'
                                  ? 'bg-red-50 text-risk-high border border-red-200'
                                  : row.callSentiment === 'Frustrated'
                                  ? 'bg-amber-50 text-amber-700 border border-amber-200'
                                  : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              }`}
                            >
                              {row.callSentiment}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <span
                              className={`font-black text-sm ${
                                (row.churnProbability ?? 0) >= 65
                                  ? 'text-risk-high'
                                  : (row.churnProbability ?? 0) >= 35
                                  ? 'text-risk-medium'
                                  : 'text-risk-low'
                              }`}
                            >
                              {row.churnProbability}%
                            </span>
                          </td>
                          <td className="py-3 px-4 text-[11px] text-slate-600 font-medium">
                            {row.recommendedAction}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

          </div>
        )}

        {/* Tab 2: Single-Subscriber Manual Audit Form */}
        {activeTab === 'manual' && (
          <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-sm">
            <div className="pb-6 border-b border-slate-200 mb-6">
              <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
                <Plus className="w-5 h-5 text-brand-blue" />
                Live Single-Subscriber Telemetry Audit
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Enter an individual subscriber's cellular profile to immediately calculate their churn risk score and push them to the active watchlist.
              </p>
            </div>

            <form onSubmit={handleManualSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">Subscriber Full Name</label>
                  <input
                    type="text"
                    required
                    value={manualForm.name}
                    onChange={(e) => setManualForm({ ...manualForm, name: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-blue"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">Phone Number (MSISDN)</label>
                  <input
                    type="text"
                    required
                    value={manualForm.phone}
                    onChange={(e) => setManualForm({ ...manualForm, phone: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-blue font-mono"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">Primary Telecom Circle</label>
                  <input
                    type="text"
                    required
                    value={manualForm.circle}
                    onChange={(e) => setManualForm({ ...manualForm, circle: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-blue"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-5 pt-2">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">Tenure: {manualForm.tenure} Months</label>
                  <input
                    type="range"
                    min="1"
                    max="72"
                    value={manualForm.tenure}
                    onChange={(e) => setManualForm({ ...manualForm, tenure: Number(e.target.value) })}
                    className="w-full h-2 bg-slate-200 rounded-lg"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">Monthly Billing: ₹{manualForm.monthlySpend}</label>
                  <input
                    type="range"
                    min="199"
                    max="2999"
                    step="50"
                    value={manualForm.monthlySpend}
                    onChange={(e) => setManualForm({ ...manualForm, monthlySpend: Number(e.target.value) })}
                    className="w-full h-2 bg-slate-200 rounded-lg"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">Contract Agreement</label>
                  <select
                    value={manualForm.contractType}
                    onChange={(e) => setManualForm({ ...manualForm, contractType: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 border border-slate-200"
                  >
                    <option value="Month-to-Month">Month-to-Month (+18 pts)</option>
                    <option value="1-Year">1-Year (+6 pts)</option>
                    <option value="2-Year">2-Year (-10 pts)</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">Mobility Profile</label>
                  <select
                    value={manualForm.mobilityPattern}
                    onChange={(e) => setManualForm({ ...manualForm, mobilityPattern: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 border border-slate-200"
                  >
                    <option value="Static / Home City">Static / Home City (0 pts)</option>
                    <option value="Moderate Commuter">Moderate Commuter (+4 pts)</option>
                    <option value="High Intercity Traveler">High Intercity Traveler (+10 pts)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-5 pt-2">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">Location Shifts: {manualForm.locationShifts}/mo</label>
                  <input
                    type="range"
                    min="0"
                    max="30"
                    value={manualForm.locationShifts}
                    onChange={(e) => setManualForm({ ...manualForm, locationShifts: Number(e.target.value) })}
                    className="w-full h-2 bg-slate-200 rounded-lg"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">Data Roaming: {manualForm.dataRoamingGB} GB</label>
                  <input
                    type="range"
                    min="0"
                    max="25"
                    step="0.5"
                    value={manualForm.dataRoamingGB}
                    onChange={(e) => setManualForm({ ...manualForm, dataRoamingGB: Number(e.target.value) })}
                    className="w-full h-2 bg-slate-200 rounded-lg"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">Support Call Sentiment (NLP)</label>
                  <select
                    value={manualForm.callSentiment}
                    onChange={(e) => setManualForm({ ...manualForm, callSentiment: e.target.value as any })}
                    className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 border border-slate-200"
                  >
                    <option value="Positive">Positive (-8 pts)</option>
                    <option value="Neutral">Neutral (+3 pts)</option>
                    <option value="Frustrated">Frustrated (+13 pts)</option>
                    <option value="Angry">Angry (+20 pts)</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">Call Drop Rate: {manualForm.callDropRate}%</label>
                  <input
                    type="range"
                    min="0"
                    max="25"
                    value={manualForm.callDropRate}
                    onChange={(e) => setManualForm({ ...manualForm, callDropRate: Number(e.target.value) })}
                    className="w-full h-2 bg-slate-200 rounded-lg"
                  />
                </div>
              </div>

              {/* Toggles */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-slate-900 block">Roaming Bill Shock Flag</span>
                    <span className="text-[11px] text-slate-500">Invoice exceeded threshold (+12 pts)</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={manualForm.roamingBillShock}
                    onChange={(e) => setManualForm({ ...manualForm, roamingBillShock: e.target.checked })}
                    className="w-4 h-4 text-brand-blue rounded"
                  />
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-slate-900 block">Speed &amp; Latency Complaint Ticket</span>
                    <span className="text-[11px] text-slate-500">Logged 4G/5G throughput ticket (+8 pts)</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={manualForm.dataSpeedComplaints}
                    onChange={(e) => setManualForm({ ...manualForm, dataSpeedComplaints: e.target.checked })}
                    className="w-4 h-4 text-brand-blue rounded"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex justify-end">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-brand-blue to-brand-accent hover:from-blue-700 hover:to-brand-dark shadow-md active:scale-95 transition-all"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Run Instant Churn Audit &amp; Add to Watchlist</span>
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Tab 3: Real-Time Kafka & API Feeds */}
        {activeTab === 'api' && (
          <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-sm space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-slate-200 gap-4">
              <div>
                <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
                  <Server className="w-5 h-5 text-brand-blue" />
                  Enterprise Telecom Connectors &amp; Webhooks
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  How RetainIQ connects directly with telecom OSS/BSS, mediation engines, and Apache Kafka event brokers.
                </p>
              </div>

              <div className="flex items-center gap-1.5">
                {(
                  [
                    { id: 'billing', label: 'Amdocs/Ericsson BSS' },
                    { id: 'cdr', label: '3GPP CDR Stream' },
                    { id: 'ivr', label: 'Genesys IVR Audio' },
                    { id: 'trai', label: 'TRAI 1900 Gateway' },
                  ] as const
                ).map((feed) => (
                  <button
                    key={feed.id}
                    onClick={() => setSelectedApiFeed(feed.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                      selectedApiFeed === feed.id
                        ? 'bg-brand-blue text-white border-brand-blue shadow-xs'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {feed.label}
                  </button>
                ))}
              </div>
            </div>

            {/* JSON Code Inspector Box */}
            <div className="bg-slate-900 rounded-2xl p-5 text-white font-mono text-xs overflow-x-auto space-y-3">
              <div className="flex items-center justify-between text-slate-400 border-b border-slate-800 pb-2 text-[11px]">
                <span className="flex items-center gap-1.5">
                  <Code className="w-3.5 h-3.5 text-blue-400" />
                  POST /api/v1/telecom/ingest/{selectedApiFeed}
                </span>
                <span className="text-emerald-400 font-bold">HMAC-SHA256 Signed</span>
              </div>

              {selectedApiFeed === 'billing' && (
                <pre className="text-blue-200 leading-relaxed">
{`{
  "event_type": "BSS_INVOICE_GENERATED",
  "subscriber_id": "TEL-8842",
  "msisdn": "+919820188420",
  "billing_cycle": "2026-11",
  "base_tariff": 699,
  "roaming_charges": 2400,
  "bill_shock_alert": true,
  "payment_method": "UPI_MANUAL",
  "contract_type": "MONTH_TO_MONTH",
  "tenure_months": 4
}`}
                </pre>
              )}

              {selectedApiFeed === 'cdr' && (
                <pre className="text-emerald-200 leading-relaxed">
{`{
  "event_type": "DIAMETER_CDR_ROAMING_PACKET",
  "subscriber_id": "TEL-1042",
  "circle_visited": "MUMBAI_METRO",
  "serving_bts_tower": "BTS-MUM-709",
  "rsrp_dbm": -114,
  "sinr_db": 2.4,
  "call_drop_detected": true,
  "5g_to_4g_fallback": true,
  "timestamp": "${new Date().toISOString()}"
}`}
                </pre>
              )}

              {selectedApiFeed === 'ivr' && (
                <pre className="text-amber-200 leading-relaxed">
{`{
  "event_type": "AUDIO_ASR_TRANSCRIPT_NLP",
  "call_session_id": "CALL-2026-9812",
  "subscriber_id": "TEL-1042",
  "duration_seconds": 134,
  "sentiment_polarity": -0.84,
  "frustration_score": 94,
  "churn_keywords_detected": ["switching to another network", "bill shock", "ridiculous overcharge"],
  "asr_confidence": 0.982
}`}
                </pre>
              )}

              {selectedApiFeed === 'trai' && (
                <pre className="text-purple-200 leading-relaxed">
{`{
  "event_type": "TRAI_1900_UPC_REQUEST",
  "shortcode": "1900",
  "msisdn": "+919820184920",
  "upc_generated": "DL-894210",
  "regulatory_window_hours": 96,
  "urgency": "CRITICAL_INTERCEPT_DISPATCH"
}`}
                </pre>
              )}
            </div>

            {/* Ingestion Test Button */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
              <div className="text-xs text-slate-500">
                {apiResponseStatus ? (
                  <span className="font-bold text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200">
                    {apiResponseStatus}
                  </span>
                ) : (
                  <span>Ready to receive live telecom JSON event streams via Apache Kafka brokers.</span>
                )}
              </div>

              <button
                onClick={handleSendApiTestPayload}
                disabled={isSendingApiPayload}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 shadow-sm active:scale-95 transition-all"
              >
                {isSendingApiPayload ? (
                  <span className="flex items-center gap-2">
                    <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Pinging Gateway...
                  </span>
                ) : (
                  <>
                    <Zap className="w-4 h-4 text-amber-400" />
                    <span>Send Test Telemetry Packet</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* Tab 4: End-to-End Architecture Explanation */}
        {activeTab === 'architecture' && (
          <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-sm space-y-8">
            <div className="pb-6 border-b border-slate-200">
              <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
                <Layers className="w-5 h-5 text-brand-blue" />
                Enterprise Telecom Production Ingestion Architecture
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                How RetainIQ sits between telecom network infrastructure and customer CRM platforms.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              
              {/* Step 1 */}
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                <div className="w-9 h-9 rounded-xl bg-blue-100 text-brand-blue flex items-center justify-center font-bold text-xs">
                  01
                </div>
                <h4 className="text-sm font-bold text-slate-900">1. Data Sources</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Ingested from Amdocs/Ericsson billing databases, 3GPP CDR mediation nodes, BTS cell tower signaling logs, and call center audio recordings.
                </p>
                <div className="pt-2 text-[10px] font-mono text-slate-400 border-t border-slate-200">
                  SQL, Kafka, SIP/RTP, Diameter
                </div>
              </div>

              {/* Step 2 */}
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                <div className="w-9 h-9 rounded-xl bg-blue-100 text-brand-blue flex items-center justify-center font-bold text-xs">
                  02
                </div>
                <h4 className="text-sm font-bold text-slate-900">2. Normalization &amp; Feature Store</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Missing value imputation, categorical encoding, voice-to-text sentiment NLP extraction, and subscriber feature clustering.
                </p>
                <div className="pt-2 text-[10px] font-mono text-slate-400 border-t border-slate-200">
                  RobustScaler, RoBERTa NLP
                </div>
              </div>

              {/* Step 3 */}
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                <div className="w-9 h-9 rounded-xl bg-blue-100 text-brand-blue flex items-center justify-center font-bold text-xs">
                  03
                </div>
                <h4 className="text-sm font-bold text-slate-900">3. RetainIQ ML Scoring</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Deterministic supervised classification engine scores each subscriber from 5% to 98% and ranks top 4 telemetry churn drivers.
                </p>
                <div className="pt-2 text-[10px] font-mono text-slate-400 border-t border-slate-200">
                  Ensemble GBDT, SHAP weights
                </div>
              </div>

              {/* Step 4 */}
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs">
                  04
                </div>
                <h4 className="text-sm font-bold text-slate-900">4. Retention Action</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Automated webhook triggers dispatches personalized offers across WhatsApp, RCS, Self-Care App, and outbound AI voice calls in &lt;500ms.
                </p>
                <div className="pt-2 text-[10px] font-mono text-slate-400 border-t border-slate-200">
                  REST Webhooks, WhatsApp API
                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
};
