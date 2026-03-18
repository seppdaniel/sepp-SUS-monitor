import { useEffect, useMemo, useState } from 'react'
import type { Regiao, TipoUnidade } from './types'
import {
  calcularKPIs,
  filterAlertas,
  filterMedicamentos,
  filterUnidades,
} from './data/mockData'
import { Header } from './components/Header'
import { SearchBar } from './components/SearchBar'
import { MetricsGrid } from './components/MetricsGrid'
import { UnidadesList } from './components/UnidadesList'
import { RemediosTable } from './components/RemediosTable'
import { AlertasPanel } from './components/AlertasPanel'
import { MapaCuritiba } from './components/MapaCuritiba'

function App() {
  const [tipoSelecionado, setTipoSelecionado] = useState<TipoUnidade | null>(null)
  const [regiaoSelecionada, setRegiaoSelecionada] = useState<Regiao | null>(null)

  const unidadesFiltradas = useMemo(
    () => filterUnidades(tipoSelecionado, regiaoSelecionada),
    [tipoSelecionado, regiaoSelecionada],
  )

  const kpis = useMemo(
    () => calcularKPIs(unidadesFiltradas),
    [unidadesFiltradas],
  )

  const medicamentosFiltrados = useMemo(
    () => filterMedicamentos(regiaoSelecionada),
    [regiaoSelecionada],
  )

  const alertasFiltrados = useMemo(
    () => filterAlertas(regiaoSelecionada),
    [regiaoSelecionada],
  )

  useEffect(() => {
    console.group('[SUS Monitor] estado derivado')
    console.log('filtros ativos →', { tipo: tipoSelecionado, regiao: regiaoSelecionada })
    console.log('unidades filtradas →', unidadesFiltradas.length, unidadesFiltradas)
    console.log('KPIs →', kpis)
    console.log('medicamentos →', medicamentosFiltrados.length, medicamentosFiltrados)
    console.log('alertas →', alertasFiltrados.length, alertasFiltrados)
    console.groupEnd()
  }, [tipoSelecionado, regiaoSelecionada, unidadesFiltradas, kpis, medicamentosFiltrados, alertasFiltrados])

  return (
    <>
      <Header />
      <main style={{ padding: '16px 20px', maxWidth: '1400px', margin: '0 auto' }}>
        <SearchBar
          tipoSelecionado={tipoSelecionado}
          onTipoChange={setTipoSelecionado}
          regiaoSelecionada={regiaoSelecionada}
          onRegiaoChange={setRegiaoSelecionada}
        />

        <MetricsGrid
          kpis={kpis}
          unidades={unidadesFiltradas}
          medicamentos={medicamentosFiltrados}
        />

        <div className="sus-main-grid">
          <div className="sus-card">
            <div className="sus-card-title">Mapa de disponibilidade por unidade</div>
            <MapaCuritiba
              unidades={unidadesFiltradas}
              regiao={regiaoSelecionada}
              height={280}
            />
          </div>
          <UnidadesList unidades={unidadesFiltradas} />
        </div>

        <div className="sus-bottom-grid">
          <RemediosTable medicamentos={medicamentosFiltrados} />
          <AlertasPanel alertas={alertasFiltrados} />
        </div>
      </main>
    </>
  )
}

export default App
