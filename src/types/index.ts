export type RiskLevel = 'High' | 'Medium' | 'Low';

export interface Subscriber {
  id: string;
  name: string;
  phoneMasked: string;
  mobilityPattern: string;
  locationShifts: number;
  dataRoamingGB: number;
  callSentiment: 'Angry' | 'Frustrated' | 'Neutral' | 'Positive';
  churnProbability: number;
  contractType: string;
  monthlySpend: number;
  tenureMonths: number;
  recommendedAction: string;
  status: 'pending' | 'sent';
}

export interface PredictorInputs {
  // Account & Billing
  tenure: number;              // 1 to 72 months
  monthlyCharges: number;      // 199 to 2999
  contractType: 'Month-to-Month' | '1-Year' | '2-Year';
  paymentMethod: 'Electronic Check / Manual UPI' | 'Auto-Pay Bank' | 'Credit Card';
  
  // Mobility, Location & Data Roaming
  mobilityProfile: 'Static / Home City' | 'Moderate Commuter' | 'High Intercity Traveler';
  locationChanges: number;     // 0 to 30 shifts/mo
  dataRoaming: number;         // 0 to 25 GB
  roamingBillShock: boolean;   // Yes / No
  
  // Call Recording & Network Quality
  supportCalls: number;        // 0 to 10
  callSentiment: 'Positive' | 'Neutral' | 'Frustrated' | 'Angry';
  callDropRate: number;        // 0 to 25 %
  dataSpeedComplaints: boolean;// Yes / No
}

export interface RiskBreakdownItem {
  name: string;
  points: number;
  category: string;
  description: string;
}

export interface CallRecording {
  id: string;
  title: string;
  duration: string;
  customerName: string;
  customerId: string;
  sentiment: 'Angry' | 'Frustrated' | 'Positive';
  riskImpact: string;
  riskImpactValue: number;
  category: string;
  timestamp: string;
  transcript: {
    speaker: 'Agent' | 'Customer';
    text: string;
    isTrigger?: boolean;
    time: string;
  }[];
  nlpMetrics: {
    polarityScore: number;       // -1.0 to 1.0
    frustrationIndex: number;    // 0 to 100
    keywords: string[];
    speechRate: string;
    suggestedResponse: string;
  };
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'info' | 'warning';
  title: string;
  description: string;
}

// Advanced Telecom-Specific Models (Novel features absent in generic churn models)
export interface MnpAlert {
  id: string;
  subscriberId: string;
  customerName: string;
  phoneNumber: string;
  circle: string;
  upcCode: string;
  requestedAt: string;
  expiresInHours: number;
  prePortIndicators: string[];
  competitorTarget: string;
  counterOffer: string;
  status: 'intercepted' | 'active_risk' | 'saved';
}

export interface TowerSectorTelemetry {
  towerId: string;
  sectorName: string;
  location: string;
  rsrpDbm: number;          // Reference Signal Received Power (-120 to -70 dBm)
  sinrDb: number;           // Signal to Interference plus Noise Ratio (-5 to 25 dB)
  congestionPercentage: number;
  callDropRatePercent: number;
  fallbackTo4GRate: number; // 5G SA to NSA/4G fallback %
  activeSubscribersAtRisk: number;
  beamformingOptimized: boolean;
}

export interface TariffPlanOption {
  planId: string;
  name: string;
  monthlyCost: number;
  dataAllowance: string;
  roamingPerk: string;
  ottBundles: string[];
  customerSavingsAnnual: number;
  arpuImpact: number;
  churnReductionRate: number;
  bestFitFor: string;
}
