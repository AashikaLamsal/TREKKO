
/**
 * Professional data formatting utilities for the Trekko platform
 */

/**
 * Formats seconds into a MM:SS string
 */
export const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
};

/**
 * Formats a date string into a human-readable format (e.g., "Oct 12, 2023")
 */
export const formatDate = (dateString: string): string => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
    });
};

/**
 * Formats numbers with commas (e.g., 1000 -> 1,000)
 */
export const formatNumber = (num: number): string => {
    return num.toLocaleString();
};
