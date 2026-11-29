import React, { useState, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProblemSolution } from './components/ProblemSolution';
import { ChurnPredictor } from './components/ChurnPredictor';
import { TelecomInnovations } from './components/TelecomInnovations';
import { SignalLab } from './components/SignalLab';
import { DataIngestionHub } from './components/DataIngestionHub';
import { Dashboard } from './components/Dashboard';
import { Pipeline } from './components/Pipeline';
import { MarketOpportunity } from './components/MarketOpportunity';
import { Footer } from './components/Footer';
import { ToastContainer } from './components/Toast';
import { ToastMessage, Subscriber } from './types';
import { INITIAL_SUBSCRIBERS } from './data/mockData';

export const App: React.FC = () => {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [subscribers, setSubscribers] = useState<Subscriber[]>(INITIAL_SUBSCRIBERS);

  const handleAddSubscribers = useCallback((newSubs: Subscriber[]) => {
    setSubscribers((prev) => {
      const existingIds = new Set(prev.map((s) => s.id));
      const nonDuplicates = newSubs.filter((s) => !existingIds.has(s.id));
      return [...nonDuplicates, ...prev];
    });
  }, []);

  const addToast = useCallback(
    (title: string, description: string, type: 'success' | 'info' | 'warning' = 'success') => {
      const newToast: ToastMessage = {
        id: `${Date.now()}-${Math.random()}`,
        type,
        title,
        description,
      };

      setToasts((prev) => [...prev, newToast]);

      // Auto dismiss after 4.5 seconds
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== newToast.id));
      }, 4500);
    },
    []
  );

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const handleNavigateToPredictor = () => {
    const el = document.getElementById('predictor');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNavigateToDashboard = () => {
    const el = document.getElementById('dashboard');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800 font-sans selection:bg-brand-blue selection:text-white">
      {/* Toast Notification Container */}
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />

      {/* Sticky Glassmorphic Navbar */}
      <Navbar onNavigateToPredictor={handleNavigateToPredictor} />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* Section 1: Hero */}
        <Hero
          onTryPredictor={handleNavigateToPredictor}
          onExploreDashboard={handleNavigateToDashboard}
        />

        {/* Section 2: Problem vs. Solution */}
        <ProblemSolution />

        {/* Section 3: Interactive Live Churn Predictor */}
        <ChurnPredictor onShowToast={addToast} />

        {/* Section 3B: Advanced Telecom-Specific Innovations */}
        <TelecomInnovations onShowToast={addToast} />

        {/* Section 4: Telecom Signal Lab */}
        <SignalLab />

        {/* Section 4B: How Company Data Enters (Data Ingestion Hub) */}
        <DataIngestionHub onAddSubscribers={handleAddSubscribers} onShowToast={addToast} />

        {/* Section 5: Executive Analytics Dashboard */}
        <Dashboard subscribers={subscribers} setSubscribers={setSubscribers} onShowToast={addToast} />

        {/* Section 6: How It Works & ML Architecture */}
        <Pipeline />

        {/* Section 7: Market Opportunity & Future Scope */}
        <MarketOpportunity />
      </main>

      {/* Section 8: Footer & Project Credits */}
      <Footer />
    </div>
  );
};

export default App;
