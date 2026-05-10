# mfe-contract

The single source of truth for the contract between the **shell** and
every **MFE** in the platform. This repo contains TypeScript types only
— no runtime code — so it stays tiny and version-stable.

## Related repos

| Repo | Role |
|---|---|
| `shell` | Host application. Reads `ShellUser` to populate its context, hands `MfeProps` to every MFE it renders. |
| `mfe-customers`, `mfe-orders`, `mfe-billing` | Each MFE's default-exported component accepts `MfeProps`. |

## The contract

```ts
export type ShellUser = {
    username: string
    roles: string[]
    permissions: string[]
}

export type MfeProps = {
    user: ShellUser
    /** Base path the shell mounted this MFE under (e.g. "/orders"). */
    basePath: string
    /** Programmatic navigation back into the shell's router. */
    navigate: (to: string) => void
}
```

Every federated component in the platform is expected to be:

```ts
const MyMfe: ComponentType<MfeProps>
```

Nothing else — props in, JSX out. No imports from the shell. This keeps
the coupling one-way: the shell knows about MFEs (via its runtime
manifest); MFEs only know about this contract.

## Consume

This package isn't published to a registry yet. Consumers reference it
by relative path:

```jsonc
// shell/package.json, mfe-customers/package.json, etc.
{
  "dependencies": {
    "mfe-contract": "file:../mfe-contract"
  }
}
```

Then in source:

```ts
import type { MfeProps, ShellUser } from 'mfe-contract'
```

For production, publish to a real registry (private npm, GitHub
Packages, Verdaccio) and replace the `file:` reference with the
semver-versioned package — the consumer code doesn't change.

## Changes are breaking changes

Any change to a type in this package is a **breaking change to the
platform contract**. The rollout order matters:

1. Bump the version here (semver-major when shape changes).
2. Ship the new version to every MFE first. Each MFE adapts its
   `bootstrap.tsx` to the new shape and deploys.
3. Only after every MFE is on the new version do you roll the shell
   that produces the new shape.

Doing it in the other order breaks every MFE at once. Adding **optional**
fields (`requiredPermission?: string`) is the safe path because old MFEs
ignore unknown props.

## Files

```
index.ts        the types — that's it
package.json    name + main/types pointing at index.ts; no deps
```
