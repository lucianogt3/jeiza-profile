# Jeiza Profile — Modern React

Projeto de página profissional (visual/premium) em **React + Vite + TypeScript + Tailwind + Framer Motion + Recharts**.

## Rodar local
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
npm run preview
```

## Currículo PDF
Coloque o PDF na raiz do projeto e renomeie para:
`cv-jeiza.pdf`

## GitHub Pages
Este projeto já está com:
- `vite.config.ts` -> `base: "/jeiza-profile/"`

Para publicar no GitHub Pages, o jeito mais correto é usar **GitHub Actions** para build e deploy do `dist/`.
Se quiser, eu gero o workflow `.github/workflows/deploy.yml` pronto.
