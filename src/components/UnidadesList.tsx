import type { StatusDisponibilidade, TipoUnidade, Unidade } from '../types'

const TIPO_ICON: Record<TipoUnidade, string> = {
  UPA:      '🚑',
  Hospital: '🏥',
  UBS:      '🏦',
}

const STATUS_BADGE: Record<StatusDisponibilidade, { cls: string; label: string }> = {
  disponivel: { cls: 'sus-badge sus-badge-green', label: 'Disponível' },
  lotado:     { cls: 'sus-badge sus-badge-amber', label: 'Lotado' },
  critico:    { cls: 'sus-badge sus-badge-red',   label: 'Crítico' },
  fechado:    { cls: 'sus-badge sus-badge-blue',  label: 'Fechado' },
}

const STATUS_ICON_BG: Record<StatusDisponibilidade, string> = {
  disponivel: 'var(--green-bg)',
  lotado:     'var(--amber-bg)',
  critico:    'var(--red-bg)',
  fechado:    'var(--bg-secondary)',
}

const STATUS_BAR_COLOR: Record<StatusDisponibilidade, string> = {
  disponivel: 'var(--green)',
  lotado:     'var(--amber)',
  critico:    'var(--red)',
  fechado:    'var(--text-tertiary)',
}

interface UnidadesListProps {
  unidades: Unidade[]
}

export function UnidadesList({ unidades }: UnidadesListProps) {
  if (unidades.length === 0) {
    return (
      <div className="sus-card">
        <div className="sus-card-title">Unidades — ocupação atual</div>
        <div className="sus-empty">
          Nenhuma unidade encontrada para os filtros selecionados.
        </div>
      </div>
    )
  }

  return (
    <div className="sus-card">
      <div className="sus-card-title">
        Unidades — ocupação atual ({unidades.length})
      </div>
      <div className="sus-unidade-list">
        {unidades.map((u) => {
          const total = u.leitosClinicos.total
          const livres = u.leitosClinicos.livres
          const pctOcupado = total > 0 ? ((total - livres) / total) * 100 : 0
          const badge = STATUS_BADGE[u.status]

          return (
            <div key={u.nome} className="sus-unidade">
              <div
                className="sus-unidade-icon"
                style={{ background: STATUS_ICON_BG[u.status] }}
              >
                {TIPO_ICON[u.tipo]}
              </div>

              <div className="sus-unidade-info">
                <div className="sus-unidade-name">{u.nome}</div>
                <div className="sus-unidade-type">
                  {u.tipo} · {u.distanciaKm.toFixed(1)} km · {u.especialidade}
                </div>
              </div>

              <div className="sus-unidade-right">
                <span className={badge.cls}>{badge.label}</span>
                <div className="sus-leito-bar">
                  <div
                    className="sus-leito-fill"
                    style={{
                      width: `${pctOcupado}%`,
                      background: STATUS_BAR_COLOR[u.status],
                    }}
                  />
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
