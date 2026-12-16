# @zag-js/preact: uncompiled JSX in dist

`@zag-js/preact` 1.48.0 through 1.49.3 ships JSX in `dist/portal.mjs` and `dist/portal.js`.

## main: published 1.49.3

```
npm ci
npm run build   # [PARSE_ERROR] Unexpected JSX expression at dist/portal.mjs:9:56
npm test        # SyntaxError: Unexpected token '<'
```

## fix: @zag-js/preact built with `"jsx": "react-jsx"`

```
git checkout fix
npm ci
npm run build   # passes
npm test        # passes, Portal renders into document.body
```

The tarball in `vendor/` is `@zag-js/preact` built from the fix branch with `pnpm pack`.

## Why not pin 1.47.0?

1.47.0 builds, but the test fails with `ReferenceError: React is not defined`.
That build compiled the JSX to `React.createElement` without importing React.
