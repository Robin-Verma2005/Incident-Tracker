import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { incidentAPI } from '../api/incidents';
import { SeverityBadge, StatusBadge } from '../components/Badges';

export default function IncidentDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [incident, setIncident] = useState(null);
  const [form, setForm] = useState({ status: '', owner: '', summary: '' });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState(null);
  const [changed, setChanged] = useState(false);

  useEffect(() => {
    incidentAPI.get(id).then(({ data }) => {
      setIncident(data);
      setForm({ status: data.status, owner: data.owner || '', summary: data.summary || '' });
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [id]);

  const handleChange = (field, val) => {
    setForm(f => ({ ...f, [field]: val }));
    setChanged(true);
    setSaveMsg(null);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const { data } = await incidentAPI.update(id, {
        status: form.status,
        owner: form.owner || null,
        summary: form.summary || null,
      });
      setIncident(data);
      setChanged(false);
      setSaveMsg({ type: 'success', text: '✓ Saved successfully!' });
      setTimeout(() => setSaveMsg(null), 3000);
    } catch {
      setSaveMsg({ type: 'error', text: 'Save nahi ho pa raya. Try again.' });
    } finally {
      setSaving(false);
    }
  };

  const formatDT = (d) => new Date(d).toLocaleString('en-IN', { day: '2-digit', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' });

  if (loading) return (
    <div style={{ maxWidth: '800px' }}>
      {[1,2,3,4].map(i => <div key={i} className="skeleton" style={{ height: '60px', marginBottom: '12px', borderRadius: '8px' }} />)}
    </div>
  );

  if (!incident) return (
    <div style={{ textAlign: 'center', padding: '80px' }}>
      <div style={{ fontSize: '40px', marginBottom: '16px' }}>⚠️</div>
      <p style={{ color: 'var(--text-secondary)' }}>Incident nahi mila.</p>
      <button className="btn-secondary" style={{ marginTop: '16px' }} onClick={() => navigate('/')}>← Wapas jao</button>
    </div>
  );

  return (
    <div className="fade-in" style={{ maxWidth: '800px' }}>
      <button className="btn-secondary" style={{ marginBottom: '20px', fontSize: '12px', padding: '6px 14px' }} onClick={() => navigate('/')}>← All Incidents</button>

      {/* Header card */}
      <div className="card" style={{ padding: '24px', marginBottom: '20px' }}>
        <div style={{ display: 'flex', gap: '10px', marginBottom: '12px', flexWrap: 'wrap' }}>
          <SeverityBadge severity={incident.severity} />
          <StatusBadge status={incident.status} />
          <span style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', background: 'var(--bg-elevated)', padding: '3px 10px', borderRadius: '20px', border: '1px solid var(--border)' }}>{incident.service}</span>
        </div>
        <h1 style={{ fontSize: '20px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '16px', lineHeight: '1.4' }}>{incident.title}</h1>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          {[['Created At', formatDT(incident.created_at)], ['Last Updated', formatDT(incident.updated_at)]].map(([label, val]) => (
            <div key={label}>
              <div style={{ fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>{label}</div>
              <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{val}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Edit card */}
      <div className="card" style={{ padding: '24px' }}>
        <h2 style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-primary)', marginBottom: '20px' }}>✏️ Update Incident</h2>

        {/* Status toggle buttons */}
        <div style={{ marginBottom: '18px' }}>
          <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px' }}>Status</label>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {[['OPEN','#F87171'],['MITIGATED','#FBBF24'],['RESOLVED','#4ADE80']].map(([s, color]) => (
              <button key={s} onClick={() => handleChange('status', s)} style={{
                padding: '8px 18px', borderRadius: '8px', border: '1px solid', cursor: 'pointer',
                fontFamily: 'var(--font-mono)', fontSize: '12px', fontWeight: '600', transition: 'all 0.15s',
                borderColor: form.status === s ? color : 'var(--border)',
                background: form.status === s ? `${color}20` : 'transparent',
                color: form.status === s ? color : 'var(--text-muted)',
              }}>{s}</button>
            ))}
          </div>
        </div>

        {/* Owner */}
        <div style={{ marginBottom: '18px' }}>
          <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px' }}>Assigned To (Optional)</label>
          <input className="input" style={{ width: '100%', maxWidth: '360px' }} placeholder="owner@team.com" value={form.owner} onChange={(e) => handleChange('owner', e.target.value)} />
        </div>

        {/* Summary */}
        <div style={{ marginBottom: '24px' }}>
          <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px' }}>Summary</label>
          <textarea className="textarea" rows={5} style={{ width: '100%', lineHeight: '1.6' }}
            placeholder="Kya hua, kya impact hai, current state..."
            value={form.summary} onChange={(e) => handleChange('summary', e.target.value)} />
        </div>

        {saveMsg && (
          <div style={{ padding: '10px 14px', borderRadius: '8px', marginBottom: '16px', fontSize: '13px',
            background: saveMsg.type === 'success' ? 'rgba(34,197,94,0.1)' : 'rgba(239,68,68,0.1)',
            border: `1px solid ${saveMsg.type === 'success' ? 'rgba(34,197,94,0.3)' : 'rgba(239,68,68,0.3)'}`,
            color: saveMsg.type === 'success' ? '#4ADE80' : '#F87171' }}>{saveMsg.text}</div>
        )}

        <div style={{ display: 'flex', gap: '10px' }}>
          <button className="btn-primary" onClick={handleSave} disabled={saving || !changed}>{saving ? 'Saving...' : 'Save Changes'}</button>
          <button className="btn-secondary" disabled={!changed} onClick={() => { setForm({ status: incident.status, owner: incident.owner || '', summary: incident.summary || '' }); setChanged(false); }}>Reset</button>
        </div>
      </div>
    </div>
  );
}