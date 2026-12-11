export const formatDate = (iso: string): string =>
  iso ? new Date(iso).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' }) : '—';

/** Local calendar day as YYYY-MM-DD, the format of <input type="date">. */
export const toLocalDay = (iso: string): string => (iso ? new Date(iso).toLocaleDateString('en-CA') : '');
