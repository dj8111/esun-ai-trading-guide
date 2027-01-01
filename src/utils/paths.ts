/**
 * 建立相容 GitHub Pages 子路徑（base）的站內連結
 * 本地開發 base = '/'；GitHub Actions base = '/esun-ai-trading-guide'
 */
export function withBase(baseUrl: string, path: string): string {
  if (!path) return baseUrl || '/';
  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path;
  }

  const normalizedBase = baseUrl.endsWith('/') ? baseUrl.slice(0, -1) : baseUrl;
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;

  if (normalizedPath === '/') {
    return normalizedBase ? `${normalizedBase}/` : '/';
  }
  return `${normalizedBase}${normalizedPath}`;
}
