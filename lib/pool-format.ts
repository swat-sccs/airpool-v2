export const formatTime = (date: Date) => date.toLocaleTimeString('en-US', { timeZone: 'UTC' });

export const formatDate = (date: Date) => date.toLocaleDateString('en-US', {
    timeZone: 'UTC', weekday: 'short', month: 'short', day: '2-digit', year: 'numeric'
}).replaceAll(',', '');
