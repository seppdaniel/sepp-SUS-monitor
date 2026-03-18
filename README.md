# SUS Monitor — Curitiba/PR

Dashboard em tempo real para monitoramento de leitos e medicamentos no sistema de saúde de Curitiba, Paraná.

## 🚀 Demonstração

[🌐 Acessar dashboard](https://sepp-sus-monitor-xxxx.vercel.app)

## ✨ Funcionalidades

- **Mapa interativo** com localização real das unidades de saúde em Curitiba
- **Filtros dinâmicos** por tipo de unidade (UPA, Hospital, UBS) e região (Norte, Sul, Leste, Oeste)
- **KPIs em tempo real** com animações suaves
- **Status visual** com cores: verde (disponível), amarelo (atenção), vermelho (crítico)
- **Dark mode** otimizado para visualização noturna
- **Design responsivo** para desktop e mobile

## 🛠️ Stack

- **Frontend**: React 19 + TypeScript + Vite 8
- **Estilos**: Tailwind CSS v4 com CSS variables
- **Mapas**: React-Leaflet + OpenStreetMap
- **Deploy**: Vercel com CI/CD automático

## 📦 Estrutura do Projeto

```
src/
├── components/          # Componentes React
│   ├── Header.tsx      # Cabeçalho com logo e status
│   ├── SearchBar.tsx   # Filtros por tipo e região
│   ├── MetricsGrid.tsx # KPIs com animação
│   ├── MapaCuritiba.tsx# Mapa interativo com marcadores
│   ├── UnidadesList.tsx# Lista de unidades com ocupação
│   ├── RemediosTable.tsx# Tabela de medicamentos
│   └── AlertasPanel.tsx# Painel de alertas
├── data/
│   └── mockData.ts     # Dados mock e funções de filtro
├── types/
│   └── index.ts        # Tipos TypeScript
└── App.tsx             # Componente principal com estado
```

## 🚀 Desenvolvimento Local

### Pré-requisitos

- Node.js 20+
- npm ou yarn

### Instalação

```bash
# Clone o repositório
git clone https://github.com/seppdaniel/sepp-SUS-monitor.git
cd sepp-SUS-monitor

# Instale dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

Acesse `http://localhost:5173` para visualizar o dashboard.

### Comandos Disponíveis

```bash
npm run dev      # Servidor de desenvolvimento
npm run build    # Build para produção
npm run preview  # Preview do build local
npm run lint     # Lint com ESLint
```

## 🎨 Design System

O projeto utiliza CSS variables para garantir consistência visual e suporte a dark mode:

```css
:root {
  --bg-primary:    #1a1c1e;
  --bg-secondary:  #22262b;
  --text-primary:  #e8eaed;
  --green:         #34a85a;
  --amber:         #e8a838;
  --red:           #e05252;
  /* ... */
}
```

## 📍 Dados Geográficos

As coordenadas das unidades de saúde são baseadas em localizações reais de Curitiba:

- **Centro da cidade**: -25.4297, -49.2717
- **Regiões**: Norte, Sul, Leste, Oeste com centros calculados
- **Precisão**: Coordenadas com 4 casas decimais para precisão urbana

## 🔄 Deploy Automático

O projeto está configurado para deploy automático no Vercel:

- **Trigger**: Push para branch `main`
- **Build**: `npm run build`
- **Output**: Diretório `dist`
- **Framework**: Vite (detectado automaticamente)

## 🤝 Contribuindo

1. Fork o repositório
2. Crie uma branch: `git checkout -b feature/nova-funcionalidade`
3. Commit suas mudanças: `git commit -m 'feat: adicionar nova funcionalidade'`
4. Push: `git push origin feature/nova-funcionalidade`
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob licença MIT. Veja o arquivo [LICENSE](LICENSE) para detalhes.

## 🙏 Agradecimentos

- **OpenStreetMap** pelos tiles do mapa
- **React Leaflet** pela integração de mapas
- **Vercel** pelo hosting e CI/CD
- **Tailwind CSS** pelo sistema de estilos

---

**Desenvolvido com ❤️ para a comunidade de Curitiba**
