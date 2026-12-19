// show date
export function formatDate(date: string): string {
    return new Date(date).toLocaleString("en-US", {
        timeZone: "UTC",
        weekday: "short",
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
    });
}

export function formatPrice(price: number): string {
    if (price === 0) {
        return "Free";
    }
    return `S/ ${price.toFixed(2)}`;
}
