export type TipoUnidade = 'UPA' | 'Hospital' | 'UBS'

export type Regiao = 'Norte' | 'Sul' | 'Leste' | 'Oeste'

export type StatusDisponibilidade = 'disponivel' | 'lotado' | 'critico' | 'fechado'

export type StatusEstoque = 'normal' | 'baixo' | 'critico' | 'esgotado'

export type SeveridadeAlerta = 'info' | 'aviso' | 'critico'

export interface Coordenadas {
  lat: number
  lng: number
}

export interface Unidade {
  nome: string
  tipo: TipoUnidade
  regiao: Regiao
  distanciaKm: number
  especialidade: string
  leitosClinicos: {
    total: number
    livres: number
  }
  leitosUTI: {
    total: number
    livres: number
  }
  tempoEsperaMinutos: number
  status: StatusDisponibilidade
  coordenadas: Coordenadas
}

export interface Medicamento {
  nome: string
  indicacao: string
  percentualEstoque: number
  status: StatusEstoque
  regioesDisponiveis: Regiao[]
}

export interface Alerta {
  severidade: SeveridadeAlerta
  mensagem: string
  detalhe: string
  regioes: Regiao[]
}

export interface KPIs {
  totalUnidades: number
  leitosClinicosTotal: number
  leitosClinicosLivres: number
  leitosUTITotal: number
  leitosUTILivres: number
  tempoEsperaMedioMinutos: number
  unidadesDisponiveis: number
  unidadesCriticas: number
}
