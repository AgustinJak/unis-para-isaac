import { universidades, filasComparativa } from '../data/universidades.js'

function celda(v) {
  const s = v == null || v === '' ? '—' : String(v)
  return `"${s.replace(/"/g, '""')}"`
}

/**
 * Arma un CSV con la comparativa y lo descarga.
 * Usa `;` como separador y BOM UTF-8 para que Excel en español lo abra
 * en columnas y con acentos correctos de una.
 */
export function descargarCSV() {
  const filas = []

  filas.push(['Universidad', ...universidades.map((u) => `${u.sigla} — ${u.sedeCorta}`)])
  filas.push(['Carrera', ...universidades.map((u) => u.titulo)])

  for (const f of filasComparativa) {
    filas.push([f.label, ...universidades.map((u) => u[f.key] ?? f.vacio ?? '—')])
  }

  filas.push(['Modalidad', ...universidades.map((u) => u.modalidad)])
  filas.push(['Próxima fecha', ...universidades.map((u) => u.proximaFecha.etiqueta)])
  filas.push(['Cuándo', ...universidades.map((u) => u.proximaFecha.fecha)])
  filas.push(['Sitio principal', ...universidades.map((u) => u.links[0]?.url ?? '')])

  const csv = '﻿' + filas.map((f) => f.map(celda).join(';')).join('\r\n')
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'universidades-ingenieria-informatica.csv'
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}
