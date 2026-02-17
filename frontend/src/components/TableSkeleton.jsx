export default function TableSkeleton({ rows = 10, cols = 6 }) {
  return (
    <>
      {Array.from({ length: rows }).map((_, ri) => (
        <tr key={ri} style={{ borderBottom: '1px solid var(--border)' }}>
          {Array.from({ length: cols }).map((_, ci) => (
            <td key={ci} style={{ padding: '14px 16px' }}>
              <div className="skeleton" style={{ height: '14px', width: ci === 0 ? '70%' : '55%' }} />
            </td>
          ))}
        </tr>
      ))}
    </>
  );
}