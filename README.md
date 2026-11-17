# Kiyona Tracy — Portfolio

Personal portfolio of Kiyona Tracy, a full-stack engineer who also designs and builds the UI. Available in English and Japanese.

**Live site:** https://portfolio.voyageandcode.com/en/

## Tech stack

- [Next.js](https://nextjs.org/) (App Router) with static export
- TypeScript
- Tailwind CSS and plain CSS
- Cloudflare Workers static assets for hosting

The site is plain static HTML, CSS, and JavaScript. There is no server runtime, database, or authentication.

## Getting started

Requires Node.js 22 or later (Wrangler 4 needs it).

```bash
npm ci
npm run dev
```

Open http://localhost:3000 for Japanese, or http://localhost:3000/en/ for English.

## Build

```bash
npm run build
```

The static site is written to `out/`.

## Project structure

| Path | Purpose |
|---|---|
| `app/(ja)/` | Japanese route (`/`) |
| `app/(en)/en/` | English route (`/en`) |
| `components/` | UI shared by both languages |
| `content/ja.ts`, `content/en.ts` | Page copy, kept to the same shape by `content/types.ts` |
| `public/works/` | Work samples as WebP, with metadata removed |
| `wrangler.jsonc` | Cloudflare Workers configuration |

Each language has its own root layout so that `<html lang>` is correct in the static output.

## Deployment

```bash
npm run build
CLOUDFLARE_ACCOUNT_ID=<your-account-id> npx wrangler deploy
```

The account ID is passed as an environment variable and is not stored in this repository.

## Development notes

This site was developed with AI assistance (Claude Code). I reviewed and take responsibility for the result.

## License

Copyright (c) Kiyona Tracy. All rights reserved. The source is public so that it can be read. The work samples and copy may not be reused without permission.
