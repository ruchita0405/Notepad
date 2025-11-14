// for formatting date in readable format

export function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {  // ← Check this word carefully!
        month: 'short',
        day: 'numeric',
        year: 'numeric',
    });
}