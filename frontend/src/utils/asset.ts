export function asset(path: string): string {
  if (/^https?:\/\//.test(path)) {
    return path;
  }
  const base = import.meta.env.BASE_URL ?? '/';
  const clean = path.replace(/^\/+/, '');
  return `${base}${clean}`;
}