export function Header() {
  return (
    <header
      style={{
        background: 'var(--bg-primary)',
        borderBottom: '0.5px solid var(--border)',
        padding: '12px 20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'sticky',
        top: 0,
        zIndex: 100,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div
          style={{
            width: '30px',
            height: '30px',
            background: 'var(--logo-bg)',
            borderRadius: 'var(--radius-sm)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <svg
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ width: '16px', height: '16px' }}
            aria-hidden="true"
          >
            <rect x="6" y="1" width="4" height="14" rx="1" fill="white" />
            <rect x="1" y="6" width="14" height="4" rx="1" fill="white" />
          </svg>
        </div>

        <div>
          <div
            style={{
              fontSize: '15px',
              fontWeight: 600,
              color: 'var(--text-primary)',
            }}
          >
            SUS Monitor — Curitiba/PR
          </div>
          <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>
            Disponibilidade de leitos e medicamentos em tempo real
          </div>
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          flexWrap: 'wrap',
        }}
      >
        <span className="sus-badge sus-badge-green">DATASUS ativo</span>
        <span className="sus-badge sus-badge-green">CNES ativo</span>
        <span className="sus-badge sus-badge-amber">REME parcial</span>
        <span style={{ fontSize: '11px', color: 'var(--text-tertiary)' }}>
          Atualizado: 16/03/2026 14:32
        </span>
      </div>
    </header>
  )
}
