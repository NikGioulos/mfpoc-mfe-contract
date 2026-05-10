# mfe-contract

Shared TypeScript types describing the contract between the shell and every
micro-frontend in the platform.

## Usage

Consumers depend on this package via a `file:` reference (PoC) or a published
version (production):

```jsonc
// in shell/package.json or any mfe-*/package.json
{
  "dependencies": {
    "mfe-contract": "file:../mfe-contract"
  }
}
```

Then import:

```ts
import type { MfeProps, ShellUser } from 'mfe-contract'
```

## Versioning

Treat any change here as a breaking change to the platform contract. Bump the
version, coordinate the upgrade with every MFE team, and roll the shell only
after the MFEs have shipped against the new version.
