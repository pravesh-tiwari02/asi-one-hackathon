import React, { useState, useEffect } from 'react';
import { PlusCircle, Activity, ShieldAlert } from 'lucide-react';
import Dashboard from './components/Dashboard';
import ReportForm from './components/ReportForm';
import './index.css';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [issues, setIssues] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem('asi_issues');
    if (saved) {
      try { setIssues(JSON.parse(saved)); } catch (e) {}
    } else {
      const mockIssues = [
        {
          id: '1',
          timestamp: Date.now() - 86400000,
          title: 'Deep Pothole on 5th Avenue',
          description: 'A massive pothole has opened up in the middle lane causing several cars to swerve dangerously.',
          address: '5th Avenue & E 42nd St',
          analysis: {
            category: 'Roads/Infrastructure',
            severity: 'High',
            actionPlan: 'Immediate patching required to prevent accidents.'
          }
        }
      ];
      setIssues(mockIssues);
      localStorage.setItem('asi_issues', JSON.stringify(mockIssues));
    }
  }, []);

  const handleNewIssue = (issue) => {
    const updated = [issue, ...issues];
    setIssues(updated);
    localStorage.setItem('asi_issues', JSON.stringify(updated));
    setActiveTab('dashboard');
  };

  return (
    <div className="app-container">
      <aside className="sidebar">
        <div className="logo">
          <ShieldAlert size={28} color="var(--accent-primary)" />
          ASI One
        </div>
        
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '16px' }}>
          <button 
            className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
            style={{ border: 'none', background: 'transparent', width: '100%', textAlign: 'left', fontSize: '1rem' }}
          >
            <Activity size={20} />
            Live Feed
          </button>
          
          <button 
            className={`nav-item ${activeTab === 'report' ? 'active' : ''}`}
            onClick={() => setActiveTab('report')}
            style={{ border: 'none', background: 'transparent', width: '100%', textAlign: 'left', fontSize: '1rem' }}
          >
            <PlusCircle size={20} />
            Report Issue
          </button>
        </nav>

        <div style={{ marginTop: 'auto', padding: '16px', background: 'rgba(99, 102, 241, 0.05)', borderRadius: 'var(--radius-md)', border: '1px solid rgba(99, 102, 241, 0.1)' }}>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)' }}>
            Powered by ASI1 AI
            <br />
            Fetch.ai Ecosystem
          </p>
        </div>
      </aside>

      <main className="main-content">
        {activeTab === 'dashboard' ? (
          <Dashboard issues={issues} />
        ) : (
          <ReportForm onIssueSubmit={handleNewIssue} />
        )}
      </main>
    </div>
  );
}

export default App;
