/**
 * The current campus wall-clock time, stored as if it were UTC like
 * `Carpool.meetingTime`, so the two can be compared ("sv-SE" formats as ISO).
 */
export function campusNow() {
    const now = new Date().toLocaleString('sv-SE', { timeZone: 'America/New_York' })
    return new Date(now.replace(' ', 'T') + 'Z')
}
