const DEFAULT_RENDER_API = 'https://shiftrelay-r98r.onrender.com';

export function apiUrl(path: string): string {
  const envUrl = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '');
  if (envUrl) {
    return `${envUrl}${path}`;
  }

  if (
    typeof window !== 'undefined' &&
    window.location.hostname !== 'localhost' &&
    window.location.hostname !== '127.0.0.1'
  ) {
    return `${DEFAULT_RENDER_API}${path}`;
  }

  return path;
}
