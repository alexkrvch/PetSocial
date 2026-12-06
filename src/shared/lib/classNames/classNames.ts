type Mods = Record<string, boolean | string>;

export function classNames(
    cls: string,
    mods: Mods = {},
    additional: (string | undefined)[] = []
): string | undefined {
    return [
        cls,
        ...Object.entries(mods)
            .filter(([, value]) => Boolean(value))
            .map(([className]) => className),
        ...additional.filter(Boolean),
    ]
        .filter(Boolean)
        .join(' ');
}
