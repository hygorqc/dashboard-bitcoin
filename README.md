# Dashboard de Criptomoedas

Um dashboard moderno e responsivo para visualizar dados de criptomoedas em tempo real, ex: Bitcoin. Desenvolvido com HTML, CSS e JavaScript puro, sem dependências de frameworks.

## 🚀 Funcionalidades

- **Visualização em Tempo Real**: Exibe o preço atual do Bitcoin em USD
- **Variação Percentual**: Mostra a variação de preço nos últimos 7, 30 ou 60 dias
- **Sistema de Cache Inteligente**: Utiliza `localStorage` para evitar chamadas desnecessárias à API
- **Filtros por Período**: Seletor para visualizar variações em diferentes períodos
- **Indicadores Visuais**: Cores diferentes para variações positivas (verde) e negativas (vermelho)
- **Responsivo**: Adaptável a diferentes tamanhos de tela

## 🛠️ Tecnologias Utilizadas

- **HTML5**: Estrutura semântica
- **CSS3**: Estilização com variáveis CSS
- **JavaScript (Vanilla)**: Lógica e integração com APIs
- **CoinGecko API**: Fonte de dados de criptomoedas
- **LocalStorage**: Sistema de cache local

## 📦 Instalação

1. Clone o repositório:

```bash
git clone https://github.com/hygorqc/dashboard-bitcoin.git
cd dashboard-bitcoin
```

2. Abra o arquivo `index.html` no seu navegador:

```bash
# Ou use um servidor local
python -m http.server 8000
# Acesse http://localhost:8000
```

## 📁 Estrutura do Projeto

```
dashboard-bitcoin/
│
├── index.html          # Estrutura HTML do dashboard
├── styles.css          # Estilos e tema dark mode
├── script.js           # Lógica JavaScript e integração com API
└── README.md           # Documentação do projeto
```

## 🔧 Como Funciona

### Sistema de Cache

O projeto implementa um sistema de cache usando `localStorage` para otimizar o uso da API:

- **Duração do Cache**: 1 minuto (60.000ms)
- **Armazenamento**: Preço, variação e período selecionado
- **Atualização Automática**: Cache expira automaticamente após 1 minuto
- **Fallback**: Em caso de erro na API, utiliza dados do cache (mesmo que expirado)

### Integração com API

O dashboard utiliza a [CoinGecko API](https://www.coingecko.com/en/api) para obter dados do Bitcoin:

- **Endpoint**: `/api/v3/coins/bitcoin`
- **Dados Obtidos**:
  - Preço atual em USD
  - Variação percentual (7d, 30d, 60d)

### Filtros de Período

O seletor de período permite visualizar a variação de preço em diferentes intervalos:

- **7 dias**: Variação semanal
- **30 dias**: Variação mensal
- **60 dias**: Variação bimestral

Ao alterar o período, os dados são atualizados e salvos no cache.

## 🎨 Personalização

### Cores e Tema

As cores podem ser personalizadas através das variáveis CSS em `styles.css`:

```css
:root {
  --primary: #171717;
  --primary-light: #383838;
  --primary-dark: #000;
  --secondary: #ffffff;
  --secondary-light: #acacac;
  --green: #1eb581;
  --red: #972626;
}
```

### Duração do Cache

Para alterar o tempo de cache, modifique a constante `durationCache` em `script.js`:

```javascript
const durationCache = 60000; // 1 minuto (em milissegundos)
```

## 📱 Responsividade

O dashboard é totalmente responsivo e se adapta a:

- Desktops
- Tablets
- Smartphones

## 🔮 Melhorias Futuras

- [ ] Adicionar gráficos com Chart.js
- [ ] Suporte para múltiplas criptomoedas (Ethereum, etc.)
- [ ] Histórico de preços
- [ ] Modo claro/escuro alternável

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para:

1. Fazer um Fork do projeto
2. Criar uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abrir um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 👤 Autor

**Seu Nome**

- GitHub: [@hygorqc](https://github.com/hygorqc)

---

⭐ Se este projeto foi útil para você, considere dar uma estrela no repositório!
