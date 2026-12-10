export function formatNumber(value: number | null): string {
    return value == null ? 'N/A' : value.toLocaleString('en-US')
};

export function formatDate(
    value: string | null | undefined
): string {
    if (!value) return 'N/A'

    const date = new Date(value)

    if (Number.isNaN(date.getTime())) return 'N/A'

    return date.toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        timeZone: 'UTC'
    })
};