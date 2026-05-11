/**
 * Contract between the shell and every micro-frontend.
 * Each MFE's exposed component must accept these props.
 */

export type ShellUser = {
    username: string
    roles: string[]
    permissions: string[]
}

export type Mandator = {
    id: string
    name: string
}

/**
 * Shell-mediated audit / telemetry bus. MFEs construct only `{ type, payload? }`;
 * the shell stamps a timestamp and forwards to its own consumers. The full
 * envelope (with `ts`) is shell-internal — not part of this contract — because
 * MFEs neither receive events nor introspect their own emissions.
 */
export type AuditApi = {
    emit: (event: { type: string; payload?: Record<string, unknown> }) => void
}

export type MfeProps = {
    user: ShellUser
    /** Base path the shell mounted this MFE under (e.g. "/orders"). */
    basePath: string
    /** Programmatic navigation back into the shell's router. */
    navigate: (to: string) => void
    /**
     * Mandator the user is currently working in. Always non-null at the point
     * an MFE renders — the shell gates rendering on a selection.
     */
    selectedMandator: Mandator
    /**
     * Fire-and-forget audit/telemetry bus. MFEs emit; the shell forwards to
     * any number of shell-side consumers (audit log, metrics, etc.). MFEs do
     * NOT subscribe — that would turn the bus into a cross-team contract.
     */
    audit: AuditApi
}
