# Maa Aashapura Jewellers

Landing page for Maa Aashapura Jewellers, Station Road, Kalwa West, Thane. Built with React, Vite, Astryx and three.js.

## Run it

Needs Node.js 22.13 or newer.

```sh
npm ci
npm run dev
```

`npm run build` writes the finished site to `dist`.

## Change it

- Shop details, phone and WhatsApp number: `src/shop.ts`
- Page text and sections: `src/pages/Shop.tsx`
- Colours and type: `src/themes/aashapura/aashapuraTheme.ts`, then `npx astryx theme build src/themes/aashapura/aashapuraTheme.ts`
- Bangle pictures: `node artwork/render.mjs` while `npm run dev` is running

## Security

The site has no forms, accounts, cookies or keys. Security headers are set in `vercel.json`. Never commit `.env` files or keys: this repository is public.

## License

The code is under the MIT License in `LICENSE`. The Maa Aashapura shrine artwork (`src/assets/maa-aashapura.webp`) and the shop's name are not covered by it and stay with their owners.
