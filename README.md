# Devashish — Developer Portfolio

Personal portfolio of a B.Tech Artificial Intelligence & Machine Learning student exploring full-stack web development, Android applications and AI/ML.

## Explore my work

- [Portfolio website](https://devashish.codes)
- [GitHub profile](https://github.com/devashish10079)
- [LinkedIn](https://linkedin.com/in/devashish-kumar-0a8295253/)

The portfolio presents project summaries, technical interests and a contact form for internship and project inquiries. Project descriptions reflect personal project work rather than verified commercial outcomes.

## Technology

React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui, React Router and EmailJS. The site was originally scaffolded using Lovable.

## Local development

Use a supported Node.js LTS version and npm.

```sh
git clone https://github.com/devashish10079/portfolio.git
cd portfolio
npm install
npm run dev
```

## Quality checks and deployment

```sh
npm run lint
npm run build
npm run preview
```

Deploy the generated `dist` directory to a static hosting provider with SPA route fallback. Before publishing, verify project links, mobile layouts, keyboard navigation and contact delivery. The contact form uses EmailJS browser configuration; restrict allowed origins and configure abuse protection in the EmailJS dashboard. Never commit private API keys.

## Collaboration

Open to discussing remote internships and scoped web development projects. Please include your goals, scope and timeline when reaching out through the portfolio.

## Portfolio features

Services describe scoped offerings; project case studies distinguish personal projects from measured commercial outcomes. The portfolio assistant uses deterministic local rules, not an LLM, and does not transmit or persist visitor questions. Edit its knowledge in `src/lib/portfolio-assistant.ts`.

## Continuous integration

GitHub Actions runs dependency installation, lint, TypeScript checking, assistant tests and a production build on pushes and pull requests. Run locally with `npm ci`, `npm run lint`, `npx tsc --noEmit -p tsconfig.app.json`, `node --experimental-strip-types --test tests/portfolio-assistant.test.mjs` (Node 22), and `npm run build`.
