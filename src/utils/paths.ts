const base = import.meta.env.BASE_URL.endsWith("/")
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

export function withBase(path = ""): string {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  return `${base}${path.replace(/^\/+/, "")}`;
}

export function absoluteUrl(path = ""): string {
  const origin = import.meta.env.SITE || "https://example.com";
  return new URL(withBase(path), origin).toString();
}
