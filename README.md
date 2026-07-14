# Calculadora de Emissão de CO2 🍃

Esta é uma aplicação web interativa e responsiva desenvolvida em HTML5 semântico, CSS3 customizado e JavaScript estruturado (Vanila JS). O objetivo principal é calcular, comparar e simular a pegada de carbono (emissões de CO₂) de viagens de acordo com o meio de transporte selecionado, estimando ainda o custo correspondente para compensar esse impacto através de Créditos de Carbono.

## 📁 Estrutura do Projeto

A arquitetura do projeto foi desenhada para manter separação clara de responsabilidades (dados, configuração, lógica, interface e controle):

```text
carbon-dio/
├── css/
│   └── styles.css          # Estilos globais e componentes seguindo a metodologia BEM
├── js/
│   ├── routes-data.js      # Banco de dados (RoutesDB) com rotas e distâncias brasileiras
│   ├── config.js           # Fatores de emissão, metadados e lógica de autofill de distâncias
│   ├── calculator.js       # Mecanismo de cálculo matemático de CO₂ e créditos
│   ├── ui.js               # Renderizadores HTML de componentes e utilitários de DOM/Formatação
│   └── app.js              # Controlador principal da aplicação (Event listeners e Fluxo)
├── index.html              # Estrutura HTML5 semântica principal da aplicação
└── README.md               # Documentação técnica do projeto (Este arquivo)
```

## ⚙️ Funcionalidades principais

1. **Autocompletação de Cidades**: Campos de origem e destino interligados a um `datalist` gerado dinamicamente a partir das rotas cadastradas.
2. **Cálculo Automático de Distâncias**: Ao selecionar uma origem e destino válidos, a distância é preenchida automaticamente e o input fica travado (`readonly`). Se a rota não estiver cadastrada, o sistema sugere que o usuário ative a inserção manual.
3. **Opção de Entrada Manual**: Caixa de seleção para habilitar a entrada livre de quilometragem.
4. **Comparativo Gráfico de Modos**: Apresenta de forma visual (gráfico de barras coloridas baseado em performance) o impacto ecológico de viajar de **Bicicleta**, **Carro**, **Ônibus** e **Caminhão**.
5. **Cálculo de Créditos de Carbono**: Traduz a massa de CO₂ emitida para o equivalente em créditos de carbono (onde 1 crédito = 1.000 kg CO₂) e estima o custo monetário da compensação financeira em Reais (BRL).
6. **Interface Responsiva & Premium**: UI escura moderna construída com CSS puro, sombras suaves, transições ricas e alertas baseados em padrões de design modernos.

## 🧮 Regras de Cálculo e Emissão

### Fatores de Emissão (kg CO₂ por km)
- **Bicicleta**: 0 kg CO₂/km
- **Ônibus**: 0,089 kg CO₂/km
- **Carro**: 0,12 kg CO₂/km (usado como baseline de comparação)
- **Caminhão**: 0,96 kg CO₂/km

### Créditos e Custos
- **Conversão**: $\text{Créditos} = \frac{\text{Emissão Total (kg)}}{1000}$
- **Faixa de Preço**: Mínimo de R$ 50,00 e Máximo de R$ 150,00 por crédito de carbono.

## 🚀 Como Executar o Projeto

1. Clone este repositório no seu computador:
   ```bash
   git clone https://github.com/LucasSaladini/carbon-dio.git
   ```
2. Entre na pasta raiz do projeto.
3. Abra o arquivo `index.html` em qualquer navegador web moderno para começar a usar a calculadora imediatamente.