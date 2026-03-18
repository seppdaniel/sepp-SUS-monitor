import type { Alerta, SeveridadeAlerta } from '../types'

const ALERTA_CLASS: Record<SeveridadeAlerta, string> = {
  critico: 'sus-alerta sus-alerta-critico',
  aviso:   'sus-alerta sus-alerta-aviso',
  info:    'sus-alerta sus-alerta-info',
}

interface AlertasPanelProps {
  alertas: Alerta[]
}

export function AlertasPanel({ alertas }: AlertasPanelProps) {
  return (
    <div className="sus-card">
      <div className="sus-card-title">Alertas e notificações</div>

      {alertas.length === 0 ? (
        <div className="sus-empty">
          Nenhum alerta para os filtros selecionados.
        </div>
      ) : (
        <div className="sus-alertas">
          {alertas.map((a) => (
            <div key={a.mensagem} className={ALERTA_CLASS[a.severidade]}>
              <div className="sus-alerta-msg">{a.mensagem}</div>
              <div className="sus-alerta-sub">{a.detalhe}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
