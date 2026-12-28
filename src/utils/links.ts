/**
 * Helpers de rutas internas.
 *
 * Los enlaces lógicos ("/servicios") se prefijan con `import.meta.env.BASE_URL`
 * para respetar el base path configurado. En Cloudflare Pages la producción
 * usa `/`, pero la lógica sigue siendo compatible con previews con subruta.
 *
 * Con `trailingSlash: 'always'` en astro.config.mjs, todas las rutas de página
 * deben terminar en `/`. Los assets con extensión (.webp, .jpg, .xml, etc.)
 * y URLs externas (http://, https://, mailto:, tel:, #hash) no se modifican.
 */

const BASE = import.meta.env.BASE_URL;

function normalizedBase(): string {
  if (BASE === '/' || BASE === '') return '';
  return BASE.endsWith('/') ? BASE.slice(0, -1) : BASE;
}

const ASSET_EXTENSIONS =
  /\.(webp|jpg|jpeg|png|svg|gif|avif|xml|txt|mp4|webm|pdf|ico|woff2?|ttf|eot|css|js|map|json)$/i;

/** Prefija una ruta interna con el base path y asegura barra final para páginas. */
export function withBase(path: string): string {
  if (!path.startsWith('/')) return path;

  const base = normalizedBase();

  // URLs con hash, query, o extensiones de asset: no agregar barra final
  if (path.includes('#') || path.includes('?') || ASSET_EXTENSIONS.test(path)) {
    return `${base}${path}`;
  }

  // Rutas de página: asegurar barra final incluso con base '/', coherente con
  // `trailingSlash: 'always'` y con los `index.html` del build estático.
  const withSlash = path === '/' ? '/' : path.endsWith('/') ? path : `${path}/`;
  if (base === '') return withSlash;
  if (withSlash === base || withSlash.startsWith(`${base}/`)) return withSlash;
  return `${base}${withSlash}`;
}

/** Quita el base path de una ruta para compararla con las rutas lógicas. */
export function stripBase(pathname: string): string {
  const base = normalizedBase();
  if (base === '') return pathname;
  if (pathname === base) return '/';
  if (pathname.startsWith(`${base}/`)) return pathname.slice(base.length) || '/';
  return pathname;
}

/** Normaliza una ruta para compararla: sin barra final salvo la raíz. */
export function normalizePath(path: string): string {
  return path.length > 1 && path.endsWith('/') ? path.slice(0, -1) : path;
}

/** true si la ruta actual (Astro.url.pathname) corresponde a la ruta lógica dada. */
export function isCurrentPath(pathname: string, logicalPath: string): boolean {
  return normalizePath(stripBase(pathname)) === normalizePath(logicalPath);
}
