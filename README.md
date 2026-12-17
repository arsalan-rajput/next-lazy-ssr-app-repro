# turbopackLazyDynamicImportsSSR: server-side `import()` owned by `pages/_app` fails in `next dev`

Minimal Pages Router reproduction for Next.js `16.6.0-canary.24`.

`pages/_app.js` calls a plain dynamic `import()` from `getInitialProps`, so the chunk runs on the server and is owned by `_app`.

## Steps

```bash
npm install
rm -rf .next
npx next dev
```

Open http://localhost:3000.

## Current

Every request returns 500. The dev server logs:

```text
⨯ Error [PageNotFoundError]: Cannot find module for page: route not found /_app
```

## Expected

The page renders `hello from a dynamically imported module`.

## Controls

- Add `next.config.js` with `module.exports = { experimental: { turbopackLazyDynamicImportsSSR: false } }`: the page renders.
- `npm install next@16.5.2`: the page renders.
