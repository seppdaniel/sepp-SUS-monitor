import type { Regiao, TipoUnidade } from '../types'

interface SearchBarProps {
  tipoSelecionado: TipoUnidade | null
  onTipoChange: (tipo: TipoUnidade | null) => void
  regiaoSelecionada: Regiao | null
  onRegiaoChange: (regiao: Regiao | null) => void
}

export function SearchBar({
  tipoSelecionado,
  onTipoChange,
  regiaoSelecionada,
  onRegiaoChange,
}: SearchBarProps) {
  return (
    <div style={{ display: 'flex', gap: '8px', marginBottom: '14px' }}>
      <select
        className="sus-select"
        value={tipoSelecionado ?? ''}
        onChange={(e) =>
          onTipoChange(
            e.target.value === '' ? null : (e.target.value as TipoUnidade),
          )
        }
        aria-label="Filtrar por tipo de unidade"
      >
        <option value="">Todos os tipos</option>
        <option value="UPA">UPA</option>
        <option value="Hospital">Hospital</option>
        <option value="UBS">UBS</option>
      </select>

      <select
        className="sus-select"
        value={regiaoSelecionada ?? ''}
        onChange={(e) =>
          onRegiaoChange(
            e.target.value === '' ? null : (e.target.value as Regiao),
          )
        }
        aria-label="Filtrar por região"
      >
        <option value="">Todas as regiões</option>
        <option value="Norte">Norte</option>
        <option value="Sul">Sul</option>
        <option value="Leste">Leste</option>
        <option value="Oeste">Oeste</option>
      </select>
    </div>
  )
}
