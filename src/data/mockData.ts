import type {
  Alerta,
  KPIs,
  Medicamento,
  Regiao,
  TipoUnidade,
  Unidade,
} from '../types'

// ─── Unidades de Saúde ───────────────────────────────────────────────────────

export const unidades: Unidade[] = [
  // ── Norte ──────────────────────────────────────────────────────────────────
  {
    nome: 'UPA Boa Vista',
    tipo: 'UPA',
    regiao: 'Norte',
    distanciaKm: 9.8,
    especialidade: 'Urgência e Emergência',
    leitosClinicos: { total: 20, livres: 8 },
    leitosUTI: { total: 6, livres: 2 },
    tempoEsperaMinutos: 45,
    status: 'disponivel',
    coordenadas: { lat: -25.358, lng: -49.2768 },
  },
  {
    nome: 'Hospital Cajuru',
    tipo: 'Hospital',
    regiao: 'Norte',
    distanciaKm: 7.5,
    especialidade: 'Ortopedia e Traumatologia',
    leitosClinicos: { total: 80, livres: 3 },
    leitosUTI: { total: 12, livres: 1 },
    tempoEsperaMinutos: 180,
    status: 'lotado',
    coordenadas: { lat: -25.3762, lng: -49.234 },
  },
  {
    nome: 'UBS Santa Cândida',
    tipo: 'UBS',
    regiao: 'Norte',
    distanciaKm: 12.1,
    especialidade: 'Atenção Básica',
    leitosClinicos: { total: 0, livres: 0 },
    leitosUTI: { total: 0, livres: 0 },
    tempoEsperaMinutos: 20,
    status: 'disponivel',
    coordenadas: { lat: -25.3312, lng: -49.2702 },
  },

  // ── Leste ──────────────────────────────────────────────────────────────────
  {
    nome: 'HC-UFPR',
    tipo: 'Hospital',
    regiao: 'Leste',
    distanciaKm: 3.2,
    especialidade: 'Clínica Médica e Alta Complexidade',
    leitosClinicos: { total: 120, livres: 2 },
    leitosUTI: { total: 20, livres: 0 },
    tempoEsperaMinutos: 240,
    status: 'critico',
    coordenadas: { lat: -25.4163, lng: -49.26 },
  },
  {
    nome: 'UPA Boqueirão',
    tipo: 'UPA',
    regiao: 'Leste',
    distanciaKm: 10.4,
    especialidade: 'Urgência e Emergência',
    leitosClinicos: { total: 18, livres: 6 },
    leitosUTI: { total: 4, livres: 1 },
    tempoEsperaMinutos: 60,
    status: 'disponivel',
    coordenadas: { lat: -25.4977, lng: -49.2266 },
  },
  {
    nome: 'UBS Bairro Alto',
    tipo: 'UBS',
    regiao: 'Leste',
    distanciaKm: 9.1,
    especialidade: 'Atenção Básica',
    leitosClinicos: { total: 0, livres: 0 },
    leitosUTI: { total: 0, livres: 0 },
    tempoEsperaMinutos: 15,
    status: 'disponivel',
    coordenadas: { lat: -25.39, lng: -49.2074 },
  },

  // ── Sul ────────────────────────────────────────────────────────────────────
  {
    nome: 'Hospital do Trabalhador',
    tipo: 'Hospital',
    regiao: 'Sul',
    distanciaKm: 6.3,
    especialidade: 'Ortopedia e Medicina do Trabalho',
    leitosClinicos: { total: 90, livres: 5 },
    leitosUTI: { total: 15, livres: 1 },
    tempoEsperaMinutos: 200,
    status: 'lotado',
    coordenadas: { lat: -25.4674, lng: -49.3159 },
  },
  {
    nome: 'UBS Umbará',
    tipo: 'UBS',
    regiao: 'Sul',
    distanciaKm: 17.2,
    especialidade: 'Atenção Básica',
    leitosClinicos: { total: 0, livres: 0 },
    leitosUTI: { total: 0, livres: 0 },
    tempoEsperaMinutos: 25,
    status: 'disponivel',
    coordenadas: { lat: -25.55, lng: -49.22 },
  },
  {
    nome: 'UBS Sítio Cercado',
    tipo: 'UBS',
    regiao: 'Sul',
    distanciaKm: 14.0,
    especialidade: 'Atenção Básica',
    leitosClinicos: { total: 0, livres: 0 },
    leitosUTI: { total: 0, livres: 0 },
    tempoEsperaMinutos: 0,
    status: 'fechado',
    coordenadas: { lat: -25.5244, lng: -49.2471 },
  },

  // ── Oeste ──────────────────────────────────────────────────────────────────
  {
    nome: 'UPA Fazendinha',
    tipo: 'UPA',
    regiao: 'Oeste',
    distanciaKm: 8.7,
    especialidade: 'Urgência e Emergência',
    leitosClinicos: { total: 16, livres: 1 },
    leitosUTI: { total: 4, livres: 0 },
    tempoEsperaMinutos: 210,
    status: 'critico',
    coordenadas: { lat: -25.47, lng: -49.35 },
  },
  {
    nome: 'Hospital Evangélico',
    tipo: 'Hospital',
    regiao: 'Oeste',
    distanciaKm: 5.1,
    especialidade: 'Cardiologia e Oncologia',
    leitosClinicos: { total: 70, livres: 18 },
    leitosUTI: { total: 14, livres: 5 },
    tempoEsperaMinutos: 90,
    status: 'disponivel',
    coordenadas: { lat: -25.4157, lng: -49.31 },
  },
  {
    nome: 'UBS Xaxim',
    tipo: 'UBS',
    regiao: 'Oeste',
    distanciaKm: 8.2,
    especialidade: 'Atenção Básica',
    leitosClinicos: { total: 0, livres: 0 },
    leitosUTI: { total: 0, livres: 0 },
    tempoEsperaMinutos: 55,
    status: 'lotado',
    coordenadas: { lat: -25.4882, lng: -49.3302 },
  },
]

// ─── Medicamentos ────────────────────────────────────────────────────────────

export const medicamentos: Medicamento[] = [
  {
    nome: 'Amoxicilina 500mg',
    indicacao: 'Antibiótico — infecções bacterianas',
    percentualEstoque: 72,
    status: 'normal',
    regioesDisponiveis: ['Norte', 'Leste', 'Oeste'],
  },
  {
    nome: 'Metformina 850mg',
    indicacao: 'Antidiabético — diabetes tipo 2',
    percentualEstoque: 85,
    status: 'normal',
    regioesDisponiveis: ['Norte', 'Sul', 'Leste', 'Oeste'],
  },
  {
    nome: 'Enalapril 10mg',
    indicacao: 'Anti-hipertensivo — controle da pressão arterial',
    percentualEstoque: 34,
    status: 'baixo',
    regioesDisponiveis: ['Norte', 'Sul'],
  },
  {
    nome: 'Paracetamol 500mg',
    indicacao: 'Analgésico e antitérmico',
    percentualEstoque: 91,
    status: 'normal',
    regioesDisponiveis: ['Norte', 'Sul', 'Leste', 'Oeste'],
  },
  {
    nome: 'Salbutamol 100mcg',
    indicacao: 'Broncodilatador — asma e DPOC',
    percentualEstoque: 28,
    status: 'baixo',
    regioesDisponiveis: ['Sul', 'Leste', 'Oeste'],
  },
  {
    nome: 'Omeprazol 20mg',
    indicacao: 'Antiúlcera — proteção gástrica',
    percentualEstoque: 15,
    status: 'critico',
    regioesDisponiveis: ['Norte', 'Sul', 'Leste'],
  },
  {
    nome: 'Insulina NPH 100UI/mL',
    indicacao: 'Antidiabético — insulinoterapia',
    percentualEstoque: 8,
    status: 'critico',
    regioesDisponiveis: ['Leste', 'Oeste'],
  },
  {
    nome: 'Losartana 50mg',
    indicacao: 'Anti-hipertensivo — insuficiência cardíaca',
    percentualEstoque: 61,
    status: 'normal',
    regioesDisponiveis: ['Norte', 'Sul', 'Leste'],
  },
]

// ─── Alertas ─────────────────────────────────────────────────────────────────

export const alertas: Alerta[] = [
  {
    severidade: 'critico',
    mensagem: 'Colapso de leitos UTI no Leste',
    detalhe: 'HC-UFPR sem nenhum leito de UTI disponível — risco iminente para pacientes graves.',
    regioes: ['Leste'],
  },
  {
    severidade: 'critico',
    mensagem: 'Estoque crítico de Insulina NPH',
    detalhe: 'Menos de 10% de estoque disponível nas regiões Norte e Sul — reposição urgente necessária.',
    regioes: ['Norte', 'Sul'],
  },
  {
    severidade: 'aviso',
    mensagem: 'Superlotação no Hospital Cajuru',
    detalhe: 'Hospital Cajuru operando acima de 95% da capacidade clínica — triagem de baixo risco sendo redirecionada.',
    regioes: ['Norte'],
  },
  {
    severidade: 'aviso',
    mensagem: 'Omeprazol esgotado no Oeste',
    detalhe: 'UPA Fazendinha e Hospital Evangélico sem estoque de Omeprazol — solicitar transferência inter-regional.',
    regioes: ['Oeste'],
  },
  {
    severidade: 'info',
    mensagem: 'UBS Sítio Cercado em manutenção',
    detalhe: 'Unidade fechada para reforma preventiva. Previsão de reabertura: 30/03/2026.',
    regioes: ['Sul'],
  },
  {
    severidade: 'info',
    mensagem: 'Ampliação cardiológica no Oeste',
    detalhe: 'Hospital Evangélico abre novos turnos de cardiologia a partir de 25/03/2026.',
    regioes: ['Oeste'],
  },
]

// ─── Funções puras de filtro e agregação ─────────────────────────────────────

export function filterUnidades(
  tipo: TipoUnidade | null,
  regiao: Regiao | null,
): Unidade[] {
  return unidades.filter((u) => {
    const matchTipo = tipo === null || u.tipo === tipo
    const matchRegiao = regiao === null || u.regiao === regiao
    return matchTipo && matchRegiao
  })
}

export function calcularKPIs(unidadesFiltradas: Unidade[]): KPIs {
  if (unidadesFiltradas.length === 0) {
    return {
      totalUnidades: 0,
      leitosClinicosTotal: 0,
      leitosClinicosLivres: 0,
      leitosUTITotal: 0,
      leitosUTILivres: 0,
      tempoEsperaMedioMinutos: 0,
      unidadesDisponiveis: 0,
      unidadesCriticas: 0,
    }
  }

  const comAtendimento = unidadesFiltradas.filter((u) => u.status !== 'fechado')

  return {
    totalUnidades: unidadesFiltradas.length,
    leitosClinicosTotal: unidadesFiltradas.reduce((acc, u) => acc + u.leitosClinicos.total, 0),
    leitosClinicosLivres: unidadesFiltradas.reduce((acc, u) => acc + u.leitosClinicos.livres, 0),
    leitosUTITotal: unidadesFiltradas.reduce((acc, u) => acc + u.leitosUTI.total, 0),
    leitosUTILivres: unidadesFiltradas.reduce((acc, u) => acc + u.leitosUTI.livres, 0),
    tempoEsperaMedioMinutos:
      comAtendimento.length > 0
        ? Math.round(
            comAtendimento.reduce((acc, u) => acc + u.tempoEsperaMinutos, 0) /
              comAtendimento.length,
          )
        : 0,
    unidadesDisponiveis: unidadesFiltradas.filter((u) => u.status === 'disponivel').length,
    unidadesCriticas: unidadesFiltradas.filter((u) => u.status === 'critico').length,
  }
}

export function filterMedicamentos(regiao: Regiao | null): Medicamento[] {
  if (regiao === null) return medicamentos
  return medicamentos.filter((m) => m.regioesDisponiveis.includes(regiao))
}

export function filterAlertas(regiao: Regiao | null): Alerta[] {
  if (regiao === null) return alertas
  return alertas.filter((a) => a.regioes.includes(regiao))
}
