# Khaled's portfolio — redesign

A standalone, responsive portfolio in HTML, CSS and JavaScript, with Arabic (RTL) and English (LTR), light/dark themes, Arqamor branding, and the original portrait.

**Live site:** https://khaled.arqamor.com

## Run locally

No dependencies or build step are required to view the source locally.

```sh
python3 -m http.server 8080
```

Open http://localhost:8080 in a browser. Run the command from the repository root.

## Cloudflare build

```sh
npm ci
npm run build
npm run deploy
```

The build step creates a static-only `dist/` directory. The deployment command targets the existing `khaled-portfolio` Worker and its custom domain. Authenticate to Cloudflare before running a deployment locally. Production builds should use only the `portfolio-redesign` branch; the original portfolio branches remain separate.

The language and theme preferences are saved in the browser. Mizar and AmanCare are described as locally developed projects, not released to production.
