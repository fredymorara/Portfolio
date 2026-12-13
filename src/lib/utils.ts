export function safeUrl(url?: string): string {
  if (!url) return '';
  return encodeURI(decodeURI(url));
}
