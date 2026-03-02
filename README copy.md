# shared-styles

Shared SCSS/CSS package for use across your apps. Builds to a single CSS file plus a small JS entry that imports it.

## Requirements

- **Node.js** 18+

## Quick start

```bash
npm install
npm run build
```

Output is in `dist/`: `index.css`, ES and UMD bundles, and type declarations.

## Using in your apps

**Option 1 – JS entry (recommended with a bundler)**  
Import the package so the CSS is applied:

```ts
import 'shared-styles';
```

**Option 2 – CSS only**  
Import the built CSS directly:

```ts
import 'shared-styles/styles.css';
```

Or in HTML:

```html
<link rel="stylesheet" href="node_modules/shared-styles/dist/index.css" />
```

## Structure

```
src/
├── index.ts              # Package entry (imports SCSS)
└── styles/
    ├── index.scss        # Main SCSS entry (imports all below)
    ├── tokens.scss       # CSS variables (colors, spacing, etc.)
    ├── fonts.scss        # Typography utility classes
    ├── resets.scss       # Base resets and #app styles
    └── themes.scss       # Light/dark and brand theme overrides
```

Edit these SCSS files and run `npm run build` to update `dist/index.css`.

## Scripts

| Script | Description |
|--------|-------------|
| `npm run build` | Build to `dist/` (ES + UMD + `index.css` + `.d.ts`) |
| `npm run type-check` | Type-check only |
| `npm run lint` | ESLint on `src/` |

## Publishing

Use a private registry or link locally:

```bash
# From this repo
npm link

# In your app
npm link shared-styles
```

Or publish to npm (set `"private": false` and use a scope if needed).
