# Catarine Gonçalves — Portfolio

Portfólio pessoal de front-end developer com stack moderna, visual premium dark e animações 3D.

## Stack

- **React 18** + **Vite 5**
- **Tailwind CSS 3**
- **Three.js** — cena 3D interativa no Hero
- **Framer Motion** — animações e transições
- **Google Fonts** — Syne, DM Sans, JetBrains Mono

## Como rodar

```bash
npm install
npm run dev
```

Acesse: http://localhost:5173

## Build para produção

```bash
npm run build
npm run preview
```

## Estrutura

```
src/
├── components/
│   ├── Cursor.jsx        # Cursor customizado com spring
│   ├── Nav.jsx           # Navegação fixa com glass effect
│   ├── Hero.jsx          # Hero com Three.js integrado
│   ├── ThreeScene.jsx    # Cena 3D (icosaedro + partículas + rings)
│   ├── About.jsx         # Seção sobre
│   ├── Projects.jsx      # Grid de projetos
│   ├── ProjectCard.jsx   # Card individual de projeto
│   ├── Skills.jsx        # Skills com barra animada
│   ├── Contact.jsx       # Seção de contato
│   ├── Footer.jsx        # Rodapé
│   └── SectionLabel.jsx  # Label de seção reutilizável
├── hooks/
│   └── useInView.js      # Hook de intersection observer
├── App.jsx               # Root com loader animado
├── main.jsx
└── index.css             # Tailwind + estilos globais
```

## Personalização

- Cores: `tailwind.config.js` → `theme.extend.colors`
- Projetos: `src/components/Projects.jsx` → array `projects`
- Skills: `src/components/Skills.jsx` → array `skillGroups`
- Contatos: `src/components/Contact.jsx` → array `contacts`
