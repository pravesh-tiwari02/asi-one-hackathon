import React, { useState } from 'react';
import { Send, MapPin, Key } from 'lucide-react';
import { analyzeIssue } from '../services/aiAnalyzer';

export default function ReportForm({ onIssueSubmit }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [address, setAddress] = useState('');
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !description) return;
    
    setIsSubmitting(true);
    setError(null);
    
    try {
      const analysis = await analyzeIssue(description);
      
      const newIssue = {
        id: Date.now().toString(),
        timestamp: Date.now(),
        title,
        description,
        address,
        analysis
      };
      
      onIssueSubmit(newIssue);
      
      // Reset form
      setTitle('');
      setDescription('');
      setAddress('');
    } catch (err) {
      setError("Failed to analyze issue with ASI1 AI. Ensure your API key is correct or leave it blank to simulate.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="animate-fade-in" style={{ maxWidth: '800px' }}>
      <div className="page-header">
        <h1>Report a Civic Issue</h1>
        <p>Your report is analyzed by AI to alert the right municipal departments instantly.</p>
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        
        <div className="glass-panel" style={{ padding: '32px' }}>
          <div style={{ marginBottom: '24px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Issue Title</label>
            <input 
              type="text" 
              className="input-field" 
              placeholder="e.g. Broken Streetlight on Main St"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div style={{ marginBottom: '24px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Detailed Description</label>
            <textarea 
              className="input-field" 
              placeholder="Describe what happened or what you observed..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>

          <div style={{ marginBottom: '24px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Location (Address / Coordinates)</label>
            <div style={{ position: 'relative' }}>
              <MapPin size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-tertiary)' }} />
              <input 
                type="text" 
                className="input-field" 
                style={{ paddingLeft: '44px' }}
                placeholder="Where is this issue?"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
            </div>
          </div>
        </div>

        {error && (
          <div style={{ padding: '16px', borderRadius: 'var(--radius-sm)', background: 'rgba(239, 68, 68, 0.1)', color: '#FCA5A5', border: '1px solid rgba(239, 68, 68, 0.2)' }}>
            {error}
          </div>
        )}

        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button type="submit" className="btn-primary" disabled={isSubmitting || !title || !description}>
            {isSubmitting ? (
              <>
                <div className="spinner" /> Analyzing with AI...
              </>
            ) : (
              <>
                Submit Report <Send size={18} />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
