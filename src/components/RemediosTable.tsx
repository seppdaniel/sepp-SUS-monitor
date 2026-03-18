import type { Medicamento, StatusEstoque } from '../types'

const ESTOQUE_BAR_COLOR: Record<StatusEstoque, string> = {
  normal:   'var(--green)',
  baixo:    'var(--amber)',
  critico:  'var(--red)',
  esgotado: 'var(--red)',
}

const ESTOQUE_BADGE: Record<StatusEstoque, { cls: string; label: string }> = {
  normal:   { cls: 'sus-badge sus-badge-green', label: 'Ok' },
  baixo:    { cls: 'sus-badge sus-badge-amber', label: 'Baixo' },
  critico:  { cls: 'sus-badge sus-badge-red',   label: 'Crítico' },
  esgotado: { cls: 'sus-badge sus-badge-red',   label: 'Esgotado' },
}

interface RemediosTableProps {
  medicamentos: Medicamento[]
}

export function RemediosTable({ medicamentos }: RemediosTableProps) {
  return (
    <div className="sus-card">
      <div className="sus-card-title">Remédios — estoque por região</div>

      {medicamentos.length === 0 ? (
        <div className="sus-empty">
          Nenhum medicamento disponível para esta região.
        </div>
      ) : (
        <table className="sus-remedios-table">
          <thead>
            <tr>
              <th>Medicamento</th>
              <th>Indicação</th>
              <th>Estoque</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {medicamentos.map((m) => {
              const badge = ESTOQUE_BADGE[m.status]
              return (
                <tr key={m.nome}>
                  <td>{m.nome}</td>
                  <td style={{ color: 'var(--text-secondary)' }}>
                    {m.indicacao}
                  </td>
                  <td>
                    <div className="sus-estoque-bar">
                      <div className="sus-mini-bar">
                        <div
                          className="sus-mini-fill"
                          style={{
                            width: `${m.percentualEstoque}%`,
                            background: ESTOQUE_BAR_COLOR[m.status],
                          }}
                        />
                      </div>
                      <span
                        style={{
                          fontSize: '11px',
                          color: 'var(--text-secondary)',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {m.percentualEstoque}%
                      </span>
                    </div>
                  </td>
                  <td>
                    <span className={badge.cls}>{badge.label}</span>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      )}
    </div>
  )
}
