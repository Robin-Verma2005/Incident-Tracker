import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const location = useLocation();
  return (
    <nav style={{
      background: 'rgba(10,15,28,0.95)', backdropFilter: 'blur(12px)',
      borderBottom: '1px solid var(--border)', padding: '0 24px',
      position: 'sticky', top: 0, zIndex: 100,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '56px',
    }}>
      <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div style={{
          width: '28px', height: '28px',
          background: 'linear-gradient(135deg, #3B82F6, #8B5CF6)',
          borderRadius: '7px', display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>⚡</div>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '14px', fontWeight: '700', color: 'var(--text-primary)' }}>
          INCIDENT<span style={{ color: 'var(--accent)' }}>TRACKER</span>
        </span>
      </Link>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Link to="/" style={{
          textDecoration: 'none', padding: '6px 14px', borderRadius: '6px',
          fontSize: '13px', fontWeight: '500',
          color: location.pathname === '/' ? 'var(--accent)' : 'var(--text-secondary)',
          background: location.pathname === '/' ? 'rgba(59,130,246,0.1)' : 'transparent',
        }}>All Incidents</Link>
        <Link to="/create" className="btn-primary" style={{ textDecoration: 'none' }}>
          + New Incident
        </Link>
      </div>
    </nav>
  );
}