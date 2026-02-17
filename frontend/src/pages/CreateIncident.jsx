import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { incidentAPI } from '../api/incidents';

const SERVICES = ['Auth','Payments','Backend','Frontend','Database','API','CDN','Cache','Search','Notifications'];

export default function CreateIncident() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: '', service: '', severity: 'SEV3', status: 'OPEN', owner: '', summary: '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [apiError, setApiError] = useState(null);

  const update = (field, val) => { setForm(f => ({ ...f, [field]: val })); setErrors(e => ({ ...e, [field]: '' })); setApiError(null); };

  const validate = () => {
    const e = {};
    if (!form.title.trim() || form.title.trim().length < 3) e.title = 'Title kam se kam 3 characters ka hona chahiye.';
    if (!form.service) e.service = 'Service select karna zaroori hai.';
    return e;
  };

  const handleSubmit = async () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setSubmitting(true);
    try {
      const { data } = await incidentAPI.create({ ...form, owner: form.owner || null, summary: form.summary || null });
      navigate(`/incidents/${data.id}`);
    } catch (err) {
      const errData = err.response?.data;
      if (errData?.errors) {
        const mapped = {};
        Object.entries(errData.errors).forEach(([k, v]) => { mapped[k] = Array.isArray(v) ? v[0] : v; });
        setErrors(mapped);
      } else { setApiError('Kuch gadbad ho gaya. Backend server check karo.'); }
      setSubmitting(false);
    }
  };

  const Label = ({ children, required }) => (
    <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px' }}>
      {children}{required && <span style={{ color: '#F87171', marginLeft: '3px' }}>*</span>}
    </label>
  );

  return (
    <div className="fade-in" style={{ maxWidth: '680px' }}>
      <button className="btn-secondary" style={{ marginBottom: '16px', fontSize: '12px', padding: '6px 14px' }} onClick={() => navigate('/')}>← Back</button>
      <h1 style={{ fontSize: '22px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '4px' }}>Create New Incident</h1>
      <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '24px' }}>Production incident report karo</p>

      <div className="card" style={{ padding: '28px' }}>
        {/* Title */}
        <div style={{ marginBottom: '20px' }}>
          <Label required>Title</Label>
          <input className={`input ${errors.title ? 'error' : ''}`} style={{ width: '100%' }}
            placeholder="e.g. Payment service down in production"
            value={form.title} onChange={(e) => update('title', e.target.value)} />
          {errors.title && <div className="error-msg">{errors.title}</div>}
        </div>

        {/* Service */}
        <div style={{ marginBottom: '20px' }}>
          <Label required>Service</Label>
          <select className={`select ${errors.service ? 'error' : ''}`} style={{ width: '100%' }} value={form.service} onChange={(e) => update('service', e.target.value)}>
            <option value="">Select a service...</option>
            {SERVICES.map(s => <option key={s}>{s}</option>)}
          </select>
          {errors.service && <div className="error-msg">{errors.service}</div>}
        </div>

        {/* Severity + Status */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px' }}>
          <div>
            <Label required>Severity</Label>
            {[['SEV1','Critical','#F87171'],['SEV2','High','#FBBF24'],['SEV3','Medium','#60A5FA'],['SEV4','Low','#4ADE80']].map(([val, desc, color]) => (
              <label key={val} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '8px 12px', borderRadius: '8px', cursor: 'pointer', border: '1px solid', marginBottom: '6px',
                borderColor: form.severity === val ? color : 'var(--border)', background: form.severity === val ? `${color}18` : 'transparent', transition: 'all 0.15s' }}>
                <input type="radio" name="severity" value={val} checked={form.severity === val} onChange={() => update('severity', val)} style={{ accentColor: color }} />
                <span style={{ fontSize: '12px', fontFamily: 'var(--font-mono)', fontWeight: '700', color }}>{val}</span>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{desc}</span>
              </label>
            ))}
          </div>
          <div>
            <Label required>Status</Label>
            {[['OPEN','Active','#F87171'],['MITIGATED','Partial fix','#FBBF24'],['RESOLVED','Fixed','#4ADE80']].map(([val, desc, color]) => (
              <label key={val} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '8px 12px', borderRadius: '8px', cursor: 'pointer', border: '1px solid', marginBottom: '6px',
                borderColor: form.status === val ? color : 'var(--border)', background: form.status === val ? `${color}18` : 'transparent', transition: 'all 0.15s' }}>
                <input type="radio" name="status" value={val} checked={form.status === val} onChange={() => update('status', val)} style={{ accentColor: color }} />
                <div>
                  <div style={{ fontSize: '12px', fontFamily: 'var(--font-mono)', fontWeight: '700', color }}>{val}</div>
                  <div style={{ fontSize: '10px', color: 'var(--text-muted)' }}>{desc}</div>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Owner */}
        <div style={{ marginBottom: '20px' }}>
          <Label>Assigned To</Label>
          <input className="input" style={{ width: '100%' }} placeholder="owner@team.com (optional)" value={form.owner} onChange={(e) => update('owner', e.target.value)} />
        </div>

        {/* Summary */}
        <div style={{ marginBottom: '28px' }}>
          <Label>Summary</Label>
          <textarea className="textarea" rows={4} style={{ width: '100%', lineHeight: '1.6' }}
            placeholder="Kya hua, kya impact hai, current state kya hai..."
            value={form.summary} onChange={(e) => update('summary', e.target.value)} />
        </div>

        {apiError && <div style={{ padding: '10px 14px', borderRadius: '8px', marginBottom: '16px', background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', color: '#F87171', fontSize: '13px' }}>⚠️ {apiError}</div>}

        <div style={{ display: 'flex', gap: '10px' }}>
          <button className="btn-primary" onClick={handleSubmit} disabled={submitting} style={{ minWidth: '140px' }}>
            {submitting ? 'Creating...' : '+ Create Incident'}
          </button>
          <button className="btn-secondary" onClick={() => navigate('/')} disabled={submitting}>Cancel</button>
        </div>
      </div>
    </div>
  );
}