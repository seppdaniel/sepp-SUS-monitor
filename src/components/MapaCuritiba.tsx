import 'leaflet/dist/leaflet.css'
import { useEffect, useRef } from 'react'
import { CircleMarker, MapContainer, Popup, TileLayer, useMap } from 'react-leaflet'
import type { Regiao, StatusDisponibilidade, Unidade } from '../types'

const CURITIBA_CENTER: [number, number] = [-25.4297, -49.2717]

const REGIAO_CENTER: Record<Regiao, [number, number]> = {
  Norte: [-25.355, -49.260],
  Sul:   [-25.514, -49.261],
  Leste: [-25.434, -49.231],
  Oeste: [-25.458, -49.330],
}

const MARKER_COLOR: Record<StatusDisponibilidade, string> = {
  disponivel: '#27ae60',
  lotado:     '#f39c12',
  critico:    '#e74c3c',
  fechado:    '#5f6368',
}

// ── FlyToRegion ───────────────────────────────────────────────────────────────

interface FlyToRegionProps {
  regiao: Regiao | null
}

function FlyToRegion({ regiao }: FlyToRegionProps) {
  const map = useMap()
  const mounted = useRef(false)

  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true
      return
    }
    const target = regiao === null ? CURITIBA_CENTER : REGIAO_CENTER[regiao]
    const zoom = regiao === null ? 12 : 13
    map.flyTo(target, zoom, { duration: 0.8 })
  }, [map, regiao])

  return null
}

// ── MapaCuritiba ──────────────────────────────────────────────────────────────

interface MapaCuritibaProps {
  unidades: Unidade[]
  regiao: Regiao | null
  height: number
}

export function MapaCuritiba({ unidades, regiao, height }: MapaCuritibaProps) {
  return (
    <MapContainer
      center={CURITIBA_CENTER}
      zoom={12}
      scrollWheelZoom={false}
      style={{
        height: `${height}px`,
        borderRadius: 'var(--radius-md)',
        zIndex: 0,
      }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <FlyToRegion regiao={regiao} />

      {unidades.map((u) => (
        <CircleMarker
          key={u.nome}
          center={[u.coordenadas.lat, u.coordenadas.lng]}
          radius={9}
          pathOptions={{
            fillColor: MARKER_COLOR[u.status],
            color: '#1a1c1e',
            weight: 2,
            fillOpacity: 0.9,
          }}
        >
          <Popup>
            <strong>{u.nome}</strong>
            <br />
            {u.tipo} · {u.regiao}
            <br />
            Leitos clínicos: {u.leitosClinicos.livres} / {u.leitosClinicos.total}
            <br />
            Espera: {u.tempoEsperaMinutos} min
          </Popup>
        </CircleMarker>
      ))}
    </MapContainer>
  )
}
