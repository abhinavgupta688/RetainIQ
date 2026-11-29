import { Subscriber, CallRecording, MnpAlert, TowerSectorTelemetry, TariffPlanOption } from '../types';

export const INITIAL_SUBSCRIBERS: Subscriber[] = [
  {
    id: 'TEL-1042',
    name: 'Aarav Sharma',
    phoneMasked: '+91 98201 •••••',
    mobilityPattern: 'High Intercity (Del-Mum)',
    locationShifts: 24,
    dataRoamingGB: 18.5,
    callSentiment: 'Angry',
    churnProbability: 88,
    contractType: 'Month-to-Month',
    monthlySpend: 1499,
    tenureMonths: 4,
    recommendedAction: '30% Roaming Discount + Waive Surcharge',
    status: 'pending',
  },
  {
    id: 'TEL-1089',
    name: 'Priya Verma',
    phoneMasked: '+91 98450 •••••',
    mobilityPattern: 'High Intercity (Blr-Hyd)',
    locationShifts: 21,
    dataRoamingGB: 14.2,
    callSentiment: 'Frustrated',
    churnProbability: 82,
    contractType: 'Month-to-Month',
    monthlySpend: 1299,
    tenureMonths: 5,
    recommendedAction: 'Priority Support Callback + Tower Reset',
    status: 'pending',
  },
  {
    id: 'TEL-1120',
    name: 'Rohan Mehta',
    phoneMasked: '+91 98112 •••••',
    mobilityPattern: 'Moderate Commuter',
    locationShifts: 12,
    dataRoamingGB: 6.8,
    callSentiment: 'Frustrated',
    churnProbability: 74,
    contractType: 'Month-to-Month',
    monthlySpend: 899,
    tenureMonths: 8,
    recommendedAction: '10 GB Free Data Booster + 5G Re-optimization',
    status: 'pending',
  },
  {
    id: 'TEL-1154',
    name: 'Sneha Patel',
    phoneMasked: '+91 99786 •••••',
    mobilityPattern: 'Moderate Commuter',
    locationShifts: 15,
    dataRoamingGB: 8.5,
    callSentiment: 'Neutral',
    churnProbability: 68,
    contractType: 'Month-to-Month',
    monthlySpend: 1099,
    tenureMonths: 11,
    recommendedAction: 'Prepaid-to-Postpaid Upgrade Discount (15%)',
    status: 'pending',
  },
  {
    id: 'TEL-1201',
    name: 'Vikram Singh',
    phoneMasked: '+91 97170 •••••',
    mobilityPattern: 'Moderate Commuter',
    locationShifts: 9,
    dataRoamingGB: 4.2,
    callSentiment: 'Neutral',
    churnProbability: 58,
    contractType: '1-Year',
    monthlySpend: 799,
    tenureMonths: 14,
    recommendedAction: 'Annual Plan Loyalty Bonus: 500 Talktime Mins',
    status: 'pending',
  },
  {
    id: 'TEL-1238',
    name: 'Ananya Iyer',
    phoneMasked: '+91 94440 •••••',
    mobilityPattern: 'Static / Home City',
    locationShifts: 4,
    dataRoamingGB: 2.1,
    callSentiment: 'Frustrated',
    churnProbability: 52,
    contractType: 'Month-to-Month',
    monthlySpend: 699,
    tenureMonths: 9,
    recommendedAction: 'Home Fiber Bundle Offer with ₹200 Monthly Off',
    status: 'pending',
  },
  {
    id: 'TEL-1290',
    name: 'Kabir Khan',
    phoneMasked: '+91 98920 •••••',
    mobilityPattern: 'Moderate Commuter',
    locationShifts: 7,
    dataRoamingGB: 3.5,
    callSentiment: 'Neutral',
    churnProbability: 44,
    contractType: '1-Year',
    monthlySpend: 599,
    tenureMonths: 18,
    recommendedAction: 'Family Add-On SIM Card at 50% Lifetime Off',
    status: 'pending',
  },
  {
    id: 'TEL-1315',
    name: 'Meera Nair',
    phoneMasked: '+91 94471 •••••',
    mobilityPattern: 'Static / Home City',
    locationShifts: 3,
    dataRoamingGB: 0.8,
    callSentiment: 'Positive',
    churnProbability: 26,
    contractType: '2-Year',
    monthlySpend: 549,
    tenureMonths: 28,
    recommendedAction: 'VIP Gold Club Access & OTT Streaming Pass',
    status: 'pending',
  },
  {
    id: 'TEL-1342',
    name: 'Arjun Rao',
    phoneMasked: '+91 98860 •••••',
    mobilityPattern: 'Static / Home City',
    locationShifts: 2,
    dataRoamingGB: 1.2,
    callSentiment: 'Positive',
    churnProbability: 18,
    contractType: '2-Year',
    monthlySpend: 699,
    tenureMonths: 36,
    recommendedAction: '2-Year Renewal Loyalty Rebate (₹1,000 Voucher)',
    status: 'pending',
  },
  {
    id: 'TEL-1388',
    name: 'Divya Joshi',
    phoneMasked: '+91 98220 •••••',
    mobilityPattern: 'Static / Home City',
    locationShifts: 1,
    dataRoamingGB: 0.4,
    callSentiment: 'Positive',
    churnProbability: 12,
    contractType: '2-Year',
    monthlySpend: 499,
    tenureMonths: 42,
    recommendedAction: 'Milestone 3-Year Platinum Rewards Membership',
    status: 'pending',
  },
];

export const SAMPLE_CALLS: CallRecording[] = [
  {
    id: 'CALL-001',
    title: 'Roaming Bill Dispute',
    duration: '02:14',
    customerName: 'Aarav Sharma (Delhi Circle)',
    customerId: 'TEL-1042',
    sentiment: 'Angry',
    riskImpact: '+20% Churn Risk',
    riskImpactValue: 20,
    category: 'Billing & Roaming',
    timestamp: 'Today, 10:42 AM',
    transcript: [
      { speaker: 'Agent', time: '00:05', text: 'Thank you for calling telecom priority support. How may I assist you today?' },
      { speaker: 'Customer', time: '00:14', text: 'I just got my monthly bill and you charged me ₹2,400 extra for national roaming data!', isTrigger: true },
      { speaker: 'Agent', time: '00:26', text: 'I understand your concern sir, let me check the roaming usage logs on your account.' },
      { speaker: 'Customer', time: '00:38', text: 'Your sales rep explicitly promised seamless free intercity roaming! This roaming bill shock is ridiculous.', isTrigger: true },
      { speaker: 'Agent', time: '00:54', text: 'I see a high usage spike across Mumbai-Pune highway sectors exceeding the fair usage limit.' },
      { speaker: 'Customer', time: '01:10', text: 'If this overcharge is not waived immediately, I am switching to another network this evening. I already initiated MNP porting!', isTrigger: true },
      { speaker: 'Agent', time: '01:32', text: 'Please allow me two minutes, I am submitting an urgent bill adjustment request for supervisor review.' },
      { speaker: 'Customer', time: '01:50', text: 'You have until 5 PM, or I am submitting the port out code.' }
    ],
    nlpMetrics: {
      polarityScore: -0.84,
      frustrationIndex: 94,
      keywords: ['switching to another network', 'roaming charges are ridiculous', 'bill shock', 'MNP porting', 'overcharge'],
      speechRate: '168 wpm (High agitation)',
      suggestedResponse: 'Immediately issue one-time goodwill credit of ₹2,400 and activate the zero-surcharge All-India Roaming Booster.'
    }
  },
  {
    id: 'CALL-002',
    title: 'Repeated Call Drops in Transit',
    duration: '01:48',
    customerName: 'Priya Verma (Bengaluru Circle)',
    customerId: 'TEL-1089',
    sentiment: 'Frustrated',
    riskImpact: '+13% Churn Risk',
    riskImpactValue: 13,
    category: 'Network Quality',
    timestamp: 'Yesterday, 04:15 PM',
    transcript: [
      { speaker: 'Agent', time: '00:04', text: 'Namaste Priya, how can I help you with your telecom service?' },
      { speaker: 'Customer', time: '00:12', text: 'Hello, I travel daily between Electronic City and Whitefield and my calls keep dropping constantly!', isTrigger: true },
      { speaker: 'Agent', time: '00:24', text: 'We sincerely apologize for the inconvenience. Are you experiencing 4G or 5G coverage drops?' },
      { speaker: 'Customer', time: '00:36', text: 'It drops completely to No Service during peak client meetings. That is 6 dropped calls just today!', isTrigger: true },
      { speaker: 'Agent', time: '00:52', text: 'Let me run a real-time cell tower handover diagnostic along your commute route.' },
      { speaker: 'Customer', time: '01:05', text: 'My colleagues on competitor networks have full 5G bars right next to me. I need this resolved or I am moving my corporate number.', isTrigger: true },
      { speaker: 'Agent', time: '01:25', text: 'I have escalated this ticket to our RF Engineering cell tower team with priority code P1.' }
    ],
    nlpMetrics: {
      polarityScore: -0.58,
      frustrationIndex: 78,
      keywords: ['calls keep dropping', 'no service', 'dropped calls', 'competitor networks', 'moving corporate number'],
      speechRate: '142 wpm (Elevated stress)',
      suggestedResponse: 'Deploy VoWiFi fallback configuration, dispatch tower optimization ticket, and credit 10 GB complimentary data booster.'
    }
  },
  {
    id: 'CALL-003',
    title: 'Plan Upgrade Inquiry',
    duration: '01:12',
    customerName: 'Meera Nair (Kochi Circle)',
    customerId: 'TEL-1315',
    sentiment: 'Positive',
    riskImpact: '-8% Churn Risk',
    riskImpactValue: -8,
    category: 'Loyalty & Upgrade',
    timestamp: '2 days ago, 11:30 AM',
    transcript: [
      { speaker: 'Agent', time: '00:04', text: 'Welcome to VIP Concierge Care. How may I assist you today, Ms. Nair?' },
      { speaker: 'Customer', time: '00:12', text: 'Hi! I have been on your 1-year annual plan and I want to explore family 5G post-paid bundles.' },
      { speaker: 'Agent', time: '00:25', text: 'That is wonderful to hear! We have an exclusive Platinum Family Plan with 200 GB roll-over.' },
      { speaker: 'Customer', time: '00:38', text: 'The network speeds at home have been fantastic, so I would love to add two more SIM cards for my parents.', isTrigger: false },
      { speaker: 'Agent', time: '00:50', text: 'I can activate the Platinum bundle with a 20% loyalty rebate right now.' },
      { speaker: 'Customer', time: '01:02', text: 'Perfect! Please go ahead and proceed with the activation. Thank you so much!' }
    ],
    nlpMetrics: {
      polarityScore: 0.76,
      frustrationIndex: 12,
      keywords: ['fantastic network', 'love to add SIM cards', 'upgrade', 'platinum family plan'],
      speechRate: '118 wpm (Calm & pleased)',
      suggestedResponse: 'Enroll in Platinum Loyalty tier, grant complimentary Disney+ Hotstar subscription, and send multi-SIM welcome kit.'
    }
  }
];

export const CXM_GROWTH_DATA = [
  { year: '2023', marketSizeUSD: 387, growthRate: 'Base Year', label: '$387M' },
  { year: '2024', marketSizeUSD: 457, growthRate: '+18.1%', label: '$457M' },
  { year: '2025', marketSizeUSD: 541, growthRate: '+18.4%', label: '$541M' },
  { year: '2026', marketSizeUSD: 639, growthRate: '+18.1%', label: '$639M' },
  { year: '2027', marketSizeUSD: 756, growthRate: '+18.3%', label: '$756M' },
  { year: '2028', marketSizeUSD: 894, growthRate: '+18.2%', label: '$894M' },
];

export const CHURN_TREND_DATA = [
  { month: 'Mo 1', beforeRetainIQ: 6.8, withRetainIQ: 6.8, retainedSubscribers: 23150 },
  { month: 'Mo 2', beforeRetainIQ: 6.5, withRetainIQ: 5.9, retainedSubscribers: 23420 },
  { month: 'Mo 3', beforeRetainIQ: 6.9, withRetainIQ: 5.1, retainedSubscribers: 23780 },
  { month: 'Mo 4', beforeRetainIQ: 6.6, withRetainIQ: 4.4, retainedSubscribers: 24100 },
  { month: 'Mo 5', beforeRetainIQ: 7.1, withRetainIQ: 3.7, retainedSubscribers: 24520 },
  { month: 'Mo 6', beforeRetainIQ: 6.8, withRetainIQ: 3.1, retainedSubscribers: 24850 },
];

export const TOP_CHURN_DRIVERS = [
  { driver: 'Call Recording Sentiment', percentage: 26, color: '#EF4444' },
  { driver: 'Data Roaming & Bill Shock', percentage: 22, color: '#F97316' },
  { driver: 'Call Drops & Network Latency', percentage: 19, color: '#F59E0B' },
  { driver: 'Contract & Pricing Models', percentage: 17, color: '#3B82F6' },
  { driver: 'Frequent Location Shifts', percentage: 16, color: '#6366F1' },
];

export const CHURN_DISTRIBUTION = [
  { name: 'Low Risk (<35%)', value: 62, color: '#10B981', count: '15,407 subs' },
  { name: 'Medium Risk (35-64%)', value: 24, color: '#F59E0B', count: '5,964 subs' },
  { name: 'High Risk (>=65%)', value: 14, color: '#EF4444', count: '3,479 subs' },
];

export const DATASET_FEATURES = [
  { feature: 'Customer Tenure', type: 'Numerical', range: '1 to 72 Months', impact: 'High', description: 'Duration in months subscriber has retained active SIM account.' },
  { feature: 'Monthly Charges', type: 'Numerical', range: '₹199 to ₹2,999', impact: 'Medium', description: 'Average monthly billing amount across voice, data, and value-added services.' },
  { feature: 'Contract Type', type: 'Categorical', range: 'Month-to-Month, 1-Yr, 2-Yr', impact: 'Very High', description: 'Binding period of subscriber agreement; Month-to-Month carries greatest churn risk.' },
  { feature: 'Payment Method', type: 'Categorical', range: 'UPI / Manual Check, Auto-Bank, CC', impact: 'Medium', description: 'Method of settlement; manual payments show 3.2x higher lapse rate.' },
  { feature: 'Mobility Profile', type: 'Categorical', range: 'Static, Commuter, Intercity', impact: 'High', description: 'Cluster classification of subscriber geographical movement across telecom circles.' },
  { feature: 'Location Shifts / Cell Handoffs', type: 'Numerical', range: '0 to 30 shifts/mo', impact: 'Very High', description: 'Monthly inter-tower or inter-circle switches indicating relocation or transit.' },
  { feature: 'Data Roaming Usage', type: 'Numerical', range: '0 to 25 GB', impact: 'High', description: 'Out-of-circle data consumption frequently precipitating tariff friction and bill shock.' },
  { feature: 'Roaming Bill Shock Alert', type: 'Binary', range: '0 (No), 1 (Yes)', impact: 'Critical', description: 'Rule-based indicator triggered when roaming surcharge exceeds 25% of base tariff.' },
  { feature: 'Call Recording Sentiment', type: 'Categorical / NLP', range: 'Positive, Neutral, Frustrated, Angry', impact: 'Critical', description: 'Real-time NLP sentiment polarity score extracted from customer support calls.' },
  { feature: 'Call Drop Rate', type: 'Numerical (%)', range: '0.0% to 25.0%', impact: 'High', description: 'Percentage of initiated voice calls abruptly terminated by radio network drops.' },
  { feature: 'Data Speed / Latency Complaints', type: 'Binary', range: '0 (No), 1 (Yes)', impact: 'Medium', description: 'Subscriber-logged tickets regarding slow 4G/5G throughput or packet loss.' },
  { feature: 'Target: Churn Outcome', type: 'Binary Ground Truth', range: '0 (Retained), 1 (Churned)', impact: 'Target Variable', description: 'Supervised label indicating customer disconnection or MNP port-out within 30 days.' },
];

export const SAMPLE_MNP_ALERTS: MnpAlert[] = [
  {
    id: 'MNP-7819',
    subscriberId: 'TEL-1042',
    customerName: 'Aarav Sharma',
    phoneNumber: '+91 98201 84920',
    circle: 'Delhi-NCR (North Circle)',
    upcCode: 'DL-894210',
    requestedAt: '2 hours ago',
    expiresInHours: 94,
    prePortIndicators: [
      '3x Speedtest app runs during 4G/5G dropouts',
      'DNS query logged for competitor port-in portal',
      'SMS request received to shortcode 1900'
    ],
    competitorTarget: 'Airtel Black Postpaid',
    counterOffer: 'Waive ₹2,400 Roaming Surcharge + 6 Months Free 5G Booster',
    status: 'active_risk'
  },
  {
    id: 'MNP-7824',
    subscriberId: 'TEL-1089',
    customerName: 'Priya Verma',
    phoneNumber: '+91 98450 31209',
    circle: 'Karnataka (Bengaluru Circle)',
    upcCode: 'KA-441029',
    requestedAt: '5 hours ago',
    expiresInHours: 91,
    prePortIndicators: [
      '6 dropped calls along Electronic City flyover',
      'Frustrated support call logged with NLP agitation score 78/100',
      'SIM porting query submitted via chatbot'
    ],
    competitorTarget: 'Jio True 5G Enterprise',
    counterOffer: 'Priority Tower Beamforming Re-route + ₹300 Plan Rebate for 1 Year',
    status: 'active_risk'
  },
  {
    id: 'MNP-7830',
    subscriberId: 'TEL-1120',
    customerName: 'Rohan Mehta',
    phoneNumber: '+91 98112 55901',
    circle: 'Mumbai (Maharashtra Circle)',
    upcCode: 'MH-102934',
    requestedAt: '12 hours ago',
    expiresInHours: 84,
    prePortIndicators: [
      'Heavy 14 GB roaming usage across highway',
      'Data speed throttle complaint ticket pending for >48h'
    ],
    competitorTarget: 'Vi Max Postpaid Family',
    counterOffer: 'Auto-upgrade to Unlimited High-Speed Highway Roaming Pack',
    status: 'active_risk'
  }
];

export const SAMPLE_TOWERS: TowerSectorTelemetry[] = [
  {
    towerId: 'BTS-DEL-402',
    sectorName: 'Sector 3A (Connaught Place & Barakhamba)',
    location: 'Delhi-NCR',
    rsrpDbm: -114, // Poor signal
    sinrDb: 2.4,   // High interference
    congestionPercentage: 89,
    callDropRatePercent: 14.2,
    fallbackTo4GRate: 62,
    activeSubscribersAtRisk: 142,
    beamformingOptimized: false
  },
  {
    towerId: 'BTS-BLR-118',
    sectorName: 'Sector 2B (Electronic City Phase 1)',
    location: 'Bengaluru Circle',
    rsrpDbm: -108,
    sinrDb: 4.8,
    congestionPercentage: 76,
    callDropRatePercent: 9.8,
    fallbackTo4GRate: 48,
    activeSubscribersAtRisk: 86,
    beamformingOptimized: false
  },
  {
    towerId: 'BTS-MUM-709',
    sectorName: 'Sector 1C (Bandra Kurla Complex South)',
    location: 'Mumbai Circle',
    rsrpDbm: -92,  // Good signal
    sinrDb: 16.2,  // Excellent SINR
    congestionPercentage: 42,
    callDropRatePercent: 1.1,
    fallbackTo4GRate: 12,
    activeSubscribersAtRisk: 14,
    beamformingOptimized: true
  }
];

export const SAMPLE_TARIFF_PLANS: TariffPlanOption[] = [
  {
    planId: 'PLAN-5G-ROAM',
    name: '5G Infinite Roamer & National Traveler',
    monthlyCost: 999,
    dataAllowance: '150 GB / mo + Unlimited 5G',
    roamingPerk: 'Zero-Surcharge Pan-India Roaming & 100 SMS/day',
    ottBundles: ['Hotstar Premium', 'SonyLIV VIP'],
    customerSavingsAnnual: 4800,
    arpuImpact: +120, // Increases ARPU sustainably
    churnReductionRate: 72,
    bestFitFor: 'Frequent Intercity Travelers with Roaming Bill Shock'
  },
  {
    planId: 'PLAN-VIP-STABLE',
    name: 'Executive Priority 5G + VoWiFi Assurance',
    monthlyCost: 799,
    dataAllowance: '100 GB / mo with 200 GB Roll-over',
    roamingPerk: 'VIP Tower Channel Priority & Zero Call Drops SLA',
    ottBundles: ['Amazon Prime Video', 'Zee5 Premium'],
    customerSavingsAnnual: 2400,
    arpuImpact: +40,
    churnReductionRate: 64,
    bestFitFor: 'Subscribers facing high transit call drops & voice latency'
  },
  {
    planId: 'PLAN-ANNUAL-LOCK',
    name: 'Annual Platinum 365 Super Saver',
    monthlyCost: 2499, // quarterly/annual normalized
    dataAllowance: '2.5 GB / Day + 50 GB Backup Pool',
    roamingPerk: 'National Roaming Free + 1-Year Device Screen Damage Protection',
    ottBundles: ['Disney+ Hotstar', 'Prime', 'Gaana Plus'],
    customerSavingsAnnual: 6200,
    arpuImpact: +250,
    churnReductionRate: 88,
    bestFitFor: 'High churn-risk Month-to-Month users needing long-term lock-in'
  }
];

