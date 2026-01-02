# 🔐 Keystatic Implementation Guide (RR7 Monorepo)

> **Status**: Verified Pattern
> **Stack**: React Router 7, Vite, Keystatic Core

## 🚨 The "Missing Package" Trap
**Do NOT install `@keystatic/react`**. It does not exist as a standalone package for RR7.
Keystatic's UI is bundled within `@keystatic/core/ui`.

## 🛠️ Installation Pattern

### 1. Dependencies
Only `@keystatic/core` is strictly required for the admin UI in a custom router setup.

```bash
pnpm --filter marketing add @keystatic/core
```

### 2. The Admin Route (`app/routes/keystatic.tsx`)
Create a "catch-all" or specific route for the admin interface. In RR7, a simple file route works wonders.

```tsx
// apps/marketing/app/routes/keystatic.tsx
import { makePage } from '@keystatic/core/ui';
import config from '../../keystatic.config';

export default makePage(config);
```

### 3. The Config (`keystatic.config.ts`)
Ensure your `storage` mode matches your environment.
- **Dev**: `kind: 'local'`
- **Prod**: `kind: 'github'` usually, or `cloud`.

## 🧪 Verification
1. Run `pnpm dev`.
2. Visit `/keystatic`.
3. If it loads the Dashboard, you are golden.

## ⚠️ React Native Safety
- **Avoid**: Importing Keystatic config directly into `packages/ui` if it relies on Node.js built-ins.
- **Strategy**: Keep Keystatic strictly in the `apps/marketing` blade. It has no business in the `mobile` app unless consuming the *generated JSON*.
