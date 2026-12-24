# Stefanos Chatzikyriakou: Portfolio

Source of [chatzikys.github.io](https://chatzikys.github.io), the portfolio of an Electrical & Computer Engineering student focused on power systems.

The site is built with React, Vite and Tailwind CSS. Each page is generated as a static HTML file and hosted on GitHub Pages.

## Run it locally

You need Node.js 20 or newer and pnpm 10 on Linux x64.

```
pnpm install
PORT=3000 pnpm --filter @workspace/portfolio run dev
```

| Command | What it does |
|---|---|
| `pnpm build` | Builds the site into `artifacts/portfolio/dist/public` |
| `pnpm typecheck` | Checks the TypeScript code |
| `pnpm --filter @workspace/portfolio run cv` | Prints the built resume page to the CV PDF (needs Google Chrome) |

## Edit the content

See [PORTFOLIO_GUIDE.md](PORTFOLIO_GUIDE.md) for adding projects, updating the resume and changing contact details.

Every push to `main` is published automatically.
