# Redesign release checklist

## Preview
The redesign is isolated on redesign/3d-portfolio. Review its Vercel preview before merging into main.

## Local validation
Run npm ci, npm run build, and npm run preview. Check desktop and mobile widths, keyboard navigation, reduced motion, project dialog opening/closing, carousel controls, WebGL fallback, chat reset and voice, and contact form behavior.

## Playwright smoke check
From a terminal with Node installed, run npx playwright --version, then npx playwright install chromium. Use the smoke script in scripts/portfolio-smoke.mjs with Playwright installed locally (npm install --no-save playwright). Set PREVIEW_URL to the accessible Vercel preview or http://localhost:4173. Vercel authentication may be required.

## AI activation
Local answers work without credentials. Keep PORTFOLIO_AI_ENABLED disabled until a durable rate limiter, abuse protection and spending limits are configured. Set OPENAI_API_KEY only as a server-side Vercel environment variable, never a VITE_ variable. PORTFOLIO_AI_MODEL is optional. Do not commit secrets. Visitors' questions are sent to the configured provider when enabled; disclose this before activation.

## Design tools
The external skills (Impeccable, Taste Skill, Emil Kowalski), Figma MCP and Playwright MCP have not been executed in this environment. Review their source and permissions before installing in a local coding agent.

## Release
Confirm all smoke checks pass, visually review the preview, then merge the pull request and check the production deployment. Revert the merge if a regression occurs.
