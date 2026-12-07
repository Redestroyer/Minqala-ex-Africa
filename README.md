# 🎮 Mancala Game — Kalah & Oware

Um jogo de Mancala com duas variantes clássicas, implementado em [Preact](https://preactjs.com) com design moderno e tema dark, inspirado na sabedoria africana sobre semeadura e colheita.

> "De origem africana e com ricas variações, o Mancala nos ensina que a vida é um fascinante exercício de semeadura. Mais do que um jogo, é uma lição sobre como cultivar e distribuir nossos recursos e essência para que, ao final do ciclo, possamos colher os melhores frutos."

---

## 📋 Pré-requisitos

Antes de começar, você precisa ter instalado em sua máquina:

- [**Bun**](https://bun.sh) (versão 1.4.5 ou superior)


### Verificando as versões instaladas:

```bash
bun --version
```

---

## 🚀 Instalação e Execução

### 1. Clone o repositório

```bash
git clone https://github.com/Redestroyer/Minqala-ex-Africa.git
cd Minqala-ex-Africa
```

### 2. Instale as dependências

```bash
bun install
```

### 3. Execute o projeto em modo desenvolvimento

```bash
bun run dev
```

O servidor de desenvolvimento será iniciado e você verá algo como:

```
$ bun run --watch --check index.html
 DEV  Bun vX.X.X ready in XXX ms

➜ http://localhost:3000/

Press h + Enter to show shortcuts
```

### 4. Abra no navegador

Acesse `http://localhost:3000/` para jogar!

---

## 🏗️ Build para Produção

```bash
bun run build
```

Os arquivos otimizados serão gerados na pasta `build/`.

### Visualizar o build localmente:

```bash
bun run preview
```

---

## 🎯 Variantes do Jogo

Este projeto oferece duas variantes clássicas do Mancala, cada uma com suas próprias regras e estratégias.

---

### 🏛️ Kalah — Variante Ocidental

**Descrição**: A versão mais popular no ocidente, ideal para iniciantes que desejam aprender os fundamentos do Mancala.

**Características**:
- Foco em turnos extras e capturas diretas
- Regras simples e intuitivas
- Partidas mais rápidas

**Regras Completas**:
1. **Configuração**: 12 casas com 4 sementes cada; Mancalas começam com 0.
2. **Objetivo**: Acumular mais sementes no seu Mancala que o adversário.
3. **Como Jogar**:
   - Clique em uma casa do seu lado para semear no sentido anti-horário.
   - O Mancala do adversário é pulado durante a distribuição.
   - Se a última semente cair em uma casa **vazia do seu lado** e a casa adversária oposta **tiver sementes**, ambas são capturadas para o seu Mancala.
   - Se a última semente cair **no seu próprio Mancala**, você ganha um turno extra.
4. **Fim do Jogo**: Quando um lado fica sem sementes, o outro jogador coleta o que restar no seu lado. Quem tiver mais sementes no Mancala vence.

---

### 🌍 Oware — Variante Africana Tradicional

**Descrição**: O jogo tradicional da África Ocidental com mecânicas complexas, exigindo cálculo estratégico profundo e antecipação de movimentos.

**Características**:
- Captura em cascata com múltiplas estratégias
- Regras elaboradas e desafiadoras
- Vitória por maioria absoluta (25 de 48 sementes)
- Ideal para jogadores experientes

**Regras Completas**:
1. **Configuração**: 12 casas com 4 sementes cada; Armazéns começam com 0.
2. **Objetivo**: Acumular 25 ou mais das 48 sementes totais do jogo.
3. **Como Jogar**:
   - Clique em uma casa do seu lado para semear no sentido anti-horário.
   - **Ambos os armazéns são pulados** — sementes nunca são semeadas neles diretamente.
   - **Semeadura com 12+ sementes**: Se uma casa tiver 12 ou mais sementes (completando a volta no tabuleiro), a própria casa de origem é pulada na distribuição.
   - **Alimentação Obrigatória (Feed Rule)**: Se o adversário estiver sem sementes, o jogador é obrigado a realizar uma jogada que dê sementes a ele (se possível). Apenas casas válidas ficam ativas.
   - Capturas ocorrem quando a última semente cai em uma **casa adversária** que, após receber a semente, contém exatamente **2 ou 3 sementes**.
   - O efeito **cascata** captura também as casas adversárias anteriores consecutivas que tenham 2 ou 3 sementes.
   - **Grand Slam Proibido**: Se uma captura fosse recolher todas as sementes restantes do adversário (deixando-o sem peças para jogar), a captura é anulada e as sementes permanecem no tabuleiro.
   - Nunca há turno extra; o turno sempre passa ao adversário.
4. **Vitória Imediata**: Ao atingir **25 sementes** no armazém, o jogador vence instantaneamente (maioria absoluta).
5. **Empate**: Se ambos atingirem exatamente 24 sementes, a partida é declarada empatada.
6. **Fim do Jogo (alternativo)**: Quando um lado fica sem sementes e o adversário não pode alimentá-lo, o jogo termina e o jogador com sementes recolhe as suas. Quem tiver mais sementes vence.

---

### 🖥️ Interface do Jogo

- **Menu Principal** — Escolha entre Kalah ou Oware ao iniciar.
- **Nomes dos Jogadores** — Personalize os nomes antes de começar. Pressione **Enter** para iniciar rapidamente.
- **Tabuleiro** — 6 casas por jogador e um Mancala/Armazém em cada extremidade.
- **Status** — Informações em tempo real sobre o turno atual, capturas e resultado.
- **Botão Voltar** — Retorne ao menu a qualquer momento para trocar de variante.
- **Controles** — Botões para ajuda contextual, reiniciar partida e voltar à tela inicial.

---

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Versão | Função |
|---|---|---|
| **Preact** | 11.x | Framework de interface mais leve do que React |
| **Vite** | 5.x | Build tool e servidor de desenvolvimento |
| **CSS Vanilla** | — | Estilização com design tokens, Grid e Flexbox |
| **JavaScript ESNext** | — | Lógica de jogo com hooks customizados |
| **Google Fonts** | — | Tipografia (Inter + Josefin Sans) |

### Recursos Visuais:
- **Tema Dark** com paleta terracota, ocre e esmeralda
- **Glassmorphism** — Efeitos de vidro translúcido em superfícies
- **Design Tokens** centralizados em `tokens.css`
- **Responsividade** — Compatível com desktop, tablet e mobile
- **Animações** — Transições suaves, pulse no último movimento e efeitos de hover
- **Favicon SVG** — Ícone vetorial customizado para identificação na aba do navegador

---

## 📁 Estrutura do Projeto

```
Kanay_Oware/
├── src/
│   ├── components/
│   │   ├── GameBoard.jsx        # Tabuleiro interativo compartilhado entre variantes
│   │   └── StartupScreen.jsx    # Formulário de nomes e painel de regras
│   ├── hooks/
│   │   └── useGameEngine.js     # Motor de estado: turnos, capturas, fim de jogo
│   ├── img/
│   │   └── LogoMancala.jpg      # Arte de background do jogo
│   ├── styles/
│   │   └── tokens.css           # Design tokens globais e CSS base
│   ├── App.css                  # Estilos do menu principal e navegação
│   ├── App.jsx                  # Roteamento entre menu e variantes
│   ├── MancalaGame.css          # Estilos do tabuleiro, cavidades e controles
│   ├── MancalaGame.jsx          # Lógica e layout da variante Kalah
│   ├── Oware.jsx                # Lógica e layout da variante Oware
│   └── main.jsx                 # Ponto de entrada da aplicação React
├── index.html                   # HTML principal (com favicon e metatags)
├── package.json                 # Dependências e scripts npm
├── vite.config.js               # Configuração do Vite + plugin React
└── README.md                    # Documentação do projeto
```

---

## 🎨 Personalização

### Cores do Tema

Todas as cores são definidas como variáveis CSS em `src/styles/tokens.css`:

```css
:root {
  --color-terracotta: #B35A38;
  --color-ochre:      #D49137;
  --color-orange:     #EC631A;
  --color-cream:      #FCFAF2;
  --color-indigo:     #1A2B4C;
  --color-emerald:    #2E7D32;
  --color-ebony:      #121212;
  --color-night:      #0B1220;
  --color-dusk:       #162243;
  --color-sand:       #E6C280;
}
```

### Fontes

O projeto utiliza Google Fonts (carregadas via `index.html`):
- **Inter** — Para textos gerais e UI
- **Josefin Sans** — Para títulos e destaque

---

## 🐛 Solução de Problemas

### `npm start` não funciona
Use `npm run dev` em vez de `npm start`. O script correto está definido no `package.json`.

### Porta 5173 ocupada
O Vite escolhe automaticamente a próxima porta disponível, ou especifique manualmente:
```bash
npm run dev -- --port 3000
```

### Erro de build ou módulos faltando
Reinstale as dependências do zero:
```bash
rm -rf node_modules package-lock.json
npm install
```

### O jogo não carrega no navegador
1. Verifique se o servidor de desenvolvimento está rodando.
2. Limpe o cache do navegador com **Ctrl+Shift+R** (ou **Cmd+Shift+R** no Mac).
3. Abra o console do navegador (**F12**) e verifique se há erros.

### Vulnerabilidades de dependências
As dependências de desenvolvimento (Vite, PostCSS, Babel) foram auditadas. Para aplicar as atualizações de segurança disponíveis:
```bash
npm audit fix
```
> A vulnerabilidade residual do `esbuild` requer upgrade do Vite para a versão 6+ (`npm audit fix --force`) e pode conter breaking changes.

---

## 📝 Scripts Disponíveis

```bash
npm run dev      # Inicia servidor de desenvolvimento (http://localhost:5173)
npm run build    # Gera build otimizado para produção em /dist
npm run preview  # Visualiza o build de produção localmente
npm test         # Executa a suíte de testes unitários com Vitest
```

---

## 🤝 Contribuição

Sinta-se à vontade para contribuir com melhorias, correções de bugs ou novas funcionalidades!

---

## 📄 Licença

Este projeto está licenciado sob a **MIT License** — veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---

**Divirta-se jogando Mancala! 🌱**