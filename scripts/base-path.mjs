/** Normalize the GitHub Pages base path. Always starts and ends with `/`. */
export function resolveBase(raw = process.env.BASE_PATH || "/baihe-book/") {
  let base = String(raw).trim() || "/baihe-book/";
  if (!base.startsWith("/")) base = `/${base}`;
  if (!base.endsWith("/")) base = `${base}/`;
  return base;
}
