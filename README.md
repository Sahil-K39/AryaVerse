# AdSpark V2

This folder is an isolated V2 sandbox created from the current stable demo.

Use this copy when you want to experiment, add features, or redesign flows without risking the working demo in the project root.

What is copied here:
- `app/`
- `components/`
- `lib/`
- `types/`
- `data/`
- `public/`
- Next.js, Tailwind, Firebase, and TypeScript config files
- `.env.local` and Firebase config files

What stays safe:
- The live demo in the project root remains untouched unless you edit root files directly.

How to run V2:

```bash
cd V2
npm run dev -- --hostname 127.0.0.1 --port 3002
```

How to build V2:

```bash
cd V2
npm run build
npm run start -- --hostname 127.0.0.1 --port 3002
```

Note:
- `V2/node_modules` is linked to the root `node_modules` so you can run it immediately without reinstalling packages.
- If you change environment variables in `V2/.env.local`, it will not affect the root demo.
