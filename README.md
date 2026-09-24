# Jeiza Profile — v3.0

Perfil profissional React/Vite modernizado para `https://jeiza.nursetec.com.br`.

## Principais mudanças
- visual executivo claro e premium;
- remoção de percentuais subjetivos e gráficos sem base objetiva;
- foco em experiência, áreas de atuação e ferramentas reais;
- responsividade reforçada para celular e tablet;
- SEO e metadados para compartilhamento;
- currículo publicado em `/assets/cv-jeiza.pdf`;
- QR Code para o próprio perfil profissional;
- sem dependência do Recharts.

## Desenvolvimento
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```

## Produção
Copie o conteúdo de `dist/` para a raiz pública configurada no Nginx do domínio da Jeiza.

Para SPA React no Nginx, mantenha fallback para `/index.html`.
