export const TRANSPORTATION_TYPES = ['Uber', 'Lyft', 'Personal Car', 'Taxi'] as const;

export function normalizeTransportationType(value: string) {
    return value.trim().toLowerCase().replaceAll('_', ' ');
}
