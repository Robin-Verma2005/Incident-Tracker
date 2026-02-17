import { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { incidentAPI } from '../api/incidents';
import { SeverityBadge, StatusBadge } from '../components/Badges';
import TableSkeleton from '../components/TableSkeleton';

const PAGE_SIZE = 20;

export default function IncidentList() {
  const navigate = useNavigate();
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [page, setPage] = useState(1);
  const [searchInput, setSearchInput] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [filterSeverity, setFilterSeverity] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [filterService, setFilterService] = useState('');
  const [sort, setSort] = useState('-created_at');
  const debounceRef = useRef(null);

  const handleSearchChange = (val) => {
    setSearchInput(val);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => { setDebouncedSearch(val); setPage(1); }, 400);
  };

  const handleSort = (field) => {
    setSort(prev => prev === field ? '-' + field : field);
    setPage(1);
  };

  const getSortIcon = (field) => {
    if (sort === field) return ' ▲';
    if (sort === '-' + field) return ' ▼';
    return ' ⇅';
  };

  const fetchIncidents = useCallback(async () => {
    setLoading(true); setError(null);
    try {
      const { data } = await incidentAPI.list({
        page, page_size: PAGE_SIZE,
        search: debouncedSearch,
        severity: filterSeverity,
        status: filterStatus,
        service: filterService,
        sort,
      });
      setIncidents(data.results);
      setTotal(data.total);
      setTotalPages(data.total_pages);
    } catch {
      setError('Backend se connect nahi ho pa raha. Django server chala hua hai?');
    } finally {
      setLoading(false);
    }
  }, [page, debouncedSearch, filterSeverity, filterStatus, filterService, sort]);

  useEffect(() => { fetchIncidents(); }, [fetchIncidents]);

  const getPaginationRange = () => {
    const range = [];
    for (let i = Math.max(1, page - 2); i <= Math.min(totalPages, page + 2); i++) range.push(i);
    return range;
  };

  const formatDate = (d) => new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });

  const clearFilters = () => {
    setSearchInput(''); setDebouncedSearch('');
    setFilterSeverity(''); setFilterStatus(''); setFilterService('');
    setSort('-created_at'); setPage(1);
  };

  const COLS = [
    { label: 'Title', field: 'title', width: '32%' },
    { label: 'Service', field: 'service', width: '12%' },
    { label: 'Severity', field: 'severity', width: '10%' },
    { label: 'Status', field: 'status', width: '10%' },
    { label: 'Created', field: 'created_at', width: '14%' },
    { label: 'Owner', field: null, width: '22%' },
  ];

  return (
    <div className="fade-in">
      <div style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h1 style={{ fontSize: '22px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '4px' }}>Production Incidents</h1>
          <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>{loading ? '...' : `${total} incidents total`}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="card" style={{ padding: '16px', marginBottom: '16px' }}>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
          <div style={{ position: 'relative', flex: 1, minWidth: '200px', maxWidth: '300px' }}>
            <span style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}>🔍</span>
            <input className="input" style={{ paddingLeft: '36px', width: '100%' }}
              placeholder="Search title, service..."
              value={searchInput} onChange={(e) => handleSearchChange(e.target.value)} />
          </div>
          <select className="select" style={{ minWidth: '140px' }} value={filterSeverity}
            onChange={(e) => { setFilterSeverity(e.target.value); setPage(1); }}>
            <option value="">All Severities</option>
            {['SEV1','SEV2','SEV3','SEV4'].map(s => <option key={s}>{s}</option>)}
          </select>
          <select className="select" style={{ minWidth: '130px' }} value={filterStatus}
            onChange={(e) => { setFilterStatus(e.target.value); setPage(1); }}>
            <option value="">All Status</option>
            {['OPEN','MITIGATED','RESOLVED'].map(s => <option key={s}>{s}</option>)}
          </select>
          <select className="select" style={{ minWidth: '130px' }} value={filterService}
            onChange={(e) => { setFilterService(e.target.value); setPage(1); }}>
            <option value="">All Services</option>
            {['Auth','Payments','Backend','Frontend','Database','API','CDN','Cache','Search','Notifications'].map(s => (
              <option key={s}>{s}</option>
            ))}
          </select>
          {(searchInput || filterSeverity || filterStatus || filterService) && (
            <button className="btn-secondary" onClick={clearFilters} style={{ fontSize: '12px', padding: '7px 12px' }}>✕ Clear</button>
          )}
        </div>
      </div>

      {error && (
        <div style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: '8px', padding: '16px', marginBottom: '16px', color: '#F87171' }}>
          ⚠️ {error}
        </div>
      )}

      {/* Table */}
      <div className="card" style={{ overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '700px' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border)' }}>
                {COLS.map(({ label, field, width }) => (
                  <th key={label} onClick={() => field && handleSort(field)}
                    style={{ padding: '12px 16px', textAlign: 'left', fontSize: '11px', fontWeight: '600',
                      fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', letterSpacing: '0.08em',
                      textTransform: 'uppercase', cursor: field ? 'pointer' : 'default',
                      userSelect: 'none', width }}>
                    {label}
                    {field && <span style={{ color: (sort === field || sort === '-' + field) ? 'var(--accent)' : 'var(--text-muted)', marginLeft: '4px', fontSize: '10px' }}>{getSortIcon(field)}</span>}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading ? <TableSkeleton rows={10} cols={6} /> :
               incidents.length === 0 ? (
                <tr><td colSpan={6} style={{ textAlign: 'center', padding: '60px', color: 'var(--text-muted)' }}>
                  <div style={{ fontSize: '32px', marginBottom: '12px' }}>🔍</div>
                  <div>Koi incident nahi mila</div>
                </td></tr>
              ) : incidents.map((inc, i) => (
                <tr key={inc.id} onClick={() => navigate(`/incidents/${inc.id}`)}
                  style={{ borderBottom: '1px solid var(--border)', cursor: 'pointer',
                    background: i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.01)' }}
                  onMouseEnter={(e) => e.currentTarget.style.background = 'var(--bg-hover)'}
                  onMouseLeave={(e) => e.currentTarget.style.background = i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.01)'}>
                  <td style={{ padding: '13px 16px', maxWidth: 0 }}>
                    <div style={{ fontWeight: '500', color: 'var(--text-primary)', fontSize: '13px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{inc.title}</div>
                  </td>
                  <td style={{ padding: '13px 16px' }}><span style={{ fontSize: '12px', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>{inc.service}</span></td>
                  <td style={{ padding: '13px 16px' }}><SeverityBadge severity={inc.severity} /></td>
                  <td style={{ padding: '13px 16px' }}><StatusBadge status={inc.status} /></td>
                  <td style={{ padding: '13px 16px' }}><span style={{ fontSize: '12px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>{formatDate(inc.created_at)}</span></td>
                  <td style={{ padding: '13px 16px' }}><span style={{ fontSize: '12px', color: 'var(--text-secondary)', display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '180px' }}>{inc.owner || <span style={{ color: 'var(--text-muted)' }}>Unassigned</span>}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      {!loading && totalPages > 1 && (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '16px', flexWrap: 'wrap', gap: '10px' }}>
          <span style={{ fontSize: '12px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>Page {page} of {totalPages} — {total} results</span>
          <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
            <button className="btn-secondary" style={{ padding: '6px 10px', fontSize: '12px' }} disabled={page === 1} onClick={() => setPage(1)}>«</button>
            <button className="btn-secondary" style={{ padding: '6px 12px', fontSize: '12px' }} disabled={page === 1} onClick={() => setPage(p => p - 1)}>‹ Prev</button>
            {getPaginationRange().map(p => (
              <button key={p} onClick={() => setPage(p)} style={{
                padding: '6px 12px', fontSize: '12px', fontFamily: 'var(--font-mono)',
                border: '1px solid', borderRadius: '6px', cursor: 'pointer',
                background: p === page ? 'var(--accent)' : 'transparent',
                borderColor: p === page ? 'var(--accent)' : 'var(--border)',
                color: p === page ? 'white' : 'var(--text-secondary)',
              }}>{p}</button>
            ))}
            <button className="btn-secondary" style={{ padding: '6px 12px', fontSize: '12px' }} disabled={page === totalPages} onClick={() => setPage(p => p + 1)}>Next ›</button>
            <button className="btn-secondary" style={{ padding: '6px 10px', fontSize: '12px' }} disabled={page === totalPages} onClick={() => setPage(totalPages)}>»</button>
          </div>
        </div>
      )}
    </div>
  );
}