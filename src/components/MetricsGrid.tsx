import { useEffect, useRef, useState } from 'react'
import type { KPIs, Medicamento, Unidade } from '../types'

function useAnimatedNumber(value: number): number {
  const [displayed, setDisplayed] = useState(value)
  const stateRef = useRef({ current: value, frameId: 0 })

  useEffect(() => {
    cancelAnimationFrame(stateRef.current.frameId)
    const start = stateRef.current.current
    const end = value
    if (start === end) return

    const duration = 400
    const t0 = performance.now()

    const tick = (now: number) => {
      const p = Math.min((now - t0) / duration, 1)
      const eased = 1 - (1 - p) ** 3
      const next = Math.round(start + (end - start) * eased)
      stateRef.current.current = next
      setDisplayed(next)
      if (p < 1) stateRef.current.frameId = requestAnimationFrame(tick)
    }

    stateRef.current.frameId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(stateRef.current.frameId)
  }, [value])

  return displayed
}

interface MetricsGridProps {
  kpis: KPIs
  unidades: Unidade[]
  medicamentos: Medicamento[]
}

export function MetricsGrid({ kpis, unidades, medicamentos }: MetricsGridProps) {
  const upas = unidades.filter((u) => u.tipo === 'UPA')
  const upasAbaixo1h = upas.filter(
    (u) => u.tempoEsperaMinutos < 60 && u.status !== 'fechado',
  ).length
  const totalUpas = upas.length

  const medsFalta = medicamentos.filter(
    (m) => m.status === 'critico' || m.status === 'esgotado',
  ).length

  const animLeitosClinicos = useAnimatedNumber(kpis.leitosClinicosLivres)
  const animLeitosUTI = useAnimatedNumber(kpis.leitosUTILivres)
  const animUpas = useAnimatedNumber(upasAbaixo1h)
  const animFalta = useAnimatedNumber(medsFalta)

  return (
    <div className="sus-metrics">
      <div className="sus-card">
        <div className="sus-metric-label">Leitos clínicos livres</div>
        <div className="sus-metric-value">{animLeitosClinicos}</div>
        <div className="sus-metric-sub">
          de {kpis.leitosClinicosTotal} totais — {kpis.totalUnidades} unidades
        </div>
      </div>

      <div className="sus-card">
        <div className="sus-metric-label">Leitos UTI livres</div>
        <div className="sus-metric-value">{animLeitosUTI}</div>
        <div className="sus-metric-sub">
          de {kpis.leitosUTITotal} totais —{' '}
          <span className="sus-metric-up">
            {kpis.unidadesCriticas} críticas
          </span>
        </div>
      </div>

      <div className="sus-card">
        <div className="sus-metric-label">UPAs com espera &lt; 1h</div>
        <div className="sus-metric-value">
          {animUpas} / {totalUpas}
        </div>
        <div className="sus-metric-sub">
          {totalUpas - upasAbaixo1h} unidades com fila acima de 1h
        </div>
      </div>

      <div className="sus-card">
        <div className="sus-metric-label">Remédios em falta</div>
        <div className="sus-metric-value">{animFalta}</div>
        <div className="sus-metric-sub">
          de {medicamentos.length} monitorados na região
        </div>
      </div>
    </div>
  )
}
