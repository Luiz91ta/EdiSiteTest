/**
 * Converte un percorso assoluto della cartella public in un URL compatibile
 * con il base path configurato da Vite (anche dentro un repository GitHub Pages).
 */
export function publicAsset(path) {
  if (typeof path !== 'string' || !path.startsWith('/')) return path
  return `${import.meta.env.BASE_URL}${path.slice(1)}`
}
