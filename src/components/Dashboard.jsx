import React from 'react';
import { AlertTriangle, MapPin, Clock } from 'lucide-react';

export default function Dashboard({ issues }) {
  if (!issues || issues.length === 0) {
    return (
      <div className="animate-fade-in" style={{ textAlign: 'center', marginTop: '64px' }}>
        <div style={{ padding: '64px', border: '1px dashed var(--border)', borderRadius: 'var(--radius-lg)' }}>
          <h2 style={{ color: 'var(--text-secondary)' }}>No issues reported yet</h2>
          <p style={{ marginTop: '8px', color: 'var(--text-tertiary)' }}>Be the first to report a civic issue in your area.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1>Local Issues Feed</h1>
        <p>Real-time updates on community infrastructure and safety reports.</p>
      </div>
      
      <div style={{ display: 'grid', gap: '20px' }}>
        {issues.map(issue => (
          <div key={issue.id} className={`issue-card severity-${issue.analysis.severity}`}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
              <div className={`badge badge-${issue.analysis.severity}`}>
                <AlertTriangle size={14} />
                {issue.analysis.severity} Priority
              </div>
              <span style={{ fontSize: '0.875rem', color: 'var(--text-tertiary)' }}>
                {new Date(issue.timestamp).toLocaleDateString()}
              </span>
            </div>
            
            <h3 style={{ marginBottom: '12px', fontSize: '1.25rem', color: 'var(--text-primary)' }}>
              {issue.title}
            </h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '24px', lineHeight: '1.6' }}>
              {issue.description}
            </p>
            
            <div style={{ display: 'flex', gap: '24px', borderTop: '1px solid var(--border)', paddingTop: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-tertiary)', fontSize: '0.875rem' }}>
                <MapPin size={16} />
                {issue.address || 'Location provided'}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent-primary)', fontSize: '0.875rem', fontWeight: '500' }}>
                <Clock size={16} />
                {issue.analysis.actionPlan}
              </div>
            </div>
            
            <div style={{ marginTop: '16px' }}>
              <span style={{ fontSize: '0.8rem', padding: '4px 8px', borderRadius: '4px', background: 'var(--bg-main)', color: 'var(--text-secondary)', border: '1px solid var(--border)' }}>
                Category: {issue.analysis.category}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
