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
}
