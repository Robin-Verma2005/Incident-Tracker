export function SeverityBadge({ severity }) {
  const map = { SEV1: 'badge-sev1', SEV2: 'badge-sev2', SEV3: 'badge-sev3', SEV4: 'badge-sev4' };
  return <span className={`badge ${map[severity] || ''}`}>{severity}</span>;
}

export function StatusBadge({ status }) {
  const map = { OPEN: 'badge-open', MITIGATED: 'badge-mitigated', RESOLVED: 'badge-resolved' };
  const icons = { OPEN: '●', MITIGATED: '◐', RESOLVED: '○' };
  return (
    <span className={`badge ${map[status] || ''}`}>
      <span style={{ marginRight: '5px', fontSize: '8px' }}>{icons[status]}</span>{status}
    </span>
  );
}