export const OFFLINE = location.protocol === 'file:';
export const BASENAME = (import.meta.env.VITE_BASE ?? '').replace(/\/$/, '');
export const asset = (file: string) => (OFFLINE ? './' : BASENAME + '/') + file;
