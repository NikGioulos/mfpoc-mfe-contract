/**
 * Contract between the shell and every micro-frontend.
 * Each MFE's exposed component must accept these props.
 */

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
