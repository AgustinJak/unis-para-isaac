const MS_DIA = 1000 * 60 * 60 * 24

/** Medianoche local, para que la cuenta de días no dependa de la hora del día. */
function aMedianoche(d) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate())
}

/** Días que faltan hasta `iso` (negativo si ya pasó). */
export function diasHasta(iso) {
  const [a, m, d] = iso.split('-').map(Number)
  const objetivo = new Date(a, m - 1, d)
  return Math.round((aMedianoche(objetivo) - aMedianoche(new Date())) / MS_DIA)
}

export function formatoFecha(iso) {
  const [a, m, d] = iso.split('-').map(Number)
  return new Date(a, m - 1, d).toLocaleDateString('es-AR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

/** Texto corto para el contador: "en 18 días", "mañana", "hoy", "ya pasó". */
export function cuentaRegresiva(iso) {
  const dias = diasHasta(iso)
  if (dias < 0) return { texto: 'ya pasó', dias, estado: 'pasado' }
  if (dias === 0) return { texto: 'es hoy', dias, estado: 'hoy' }
  if (dias === 1) return { texto: 'es mañana', dias, estado: 'hoy' }
  if (dias <= 30) return { texto: `en ${dias} días`, dias, estado: 'cerca' }
  return { texto: `en ${dias} días`, dias, estado: 'lejos' }
}
