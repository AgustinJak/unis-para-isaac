import { useEffect, useState } from 'react'
import { checklistGeneral } from '../data/universidades.js'

const CLAVE = 'isaac-checklist-v1'

function leerGuardado() {
  try {
    const raw = localStorage.getItem(CLAVE)
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
}

export default function Checklist() {
  const [marcados, setMarcados] = useState(leerGuardado)

  useEffect(() => {
    try {
      localStorage.setItem(CLAVE, JSON.stringify(marcados))
    } catch {
      // Modo privado o storage lleno: la lista sigue funcionando, no persiste.
    }
  }, [marcados])

  const listos = checklistGeneral.filter((i) => marcados[i.id]).length
  const total = checklistGeneral.length
  const pct = Math.round((listos / total) * 100)

  return (
    <div className="checklist">
      <div className="checklist-head">
        <div>
          <h3>Checklist de trámites</h3>
          <p>Se guarda en este dispositivo. Marcá lo que ya tengas resuelto.</p>
        </div>
        <div className="checklist-progreso">
          <span className="checklist-num">
            {listos}
            <em>/{total}</em>
          </span>
          <div className="barra" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
            <div className="barra-fill" style={{ width: `${pct}%` }} />
          </div>
        </div>
      </div>

      <ul className="checklist-items">
        {checklistGeneral.map((item) => (
          <li key={item.id}>
            <label className={marcados[item.id] ? 'hecho' : undefined}>
              <input
                type="checkbox"
                checked={Boolean(marcados[item.id])}
                onChange={(e) => setMarcados((prev) => ({ ...prev, [item.id]: e.target.checked }))}
              />
              <span className="tick" aria-hidden="true" />
              <span>{item.texto}</span>
            </label>
          </li>
        ))}
      </ul>

      {listos > 0 && (
        <button type="button" className="btn-fantasma" onClick={() => setMarcados({})}>
          Borrar todo
        </button>
      )}
    </div>
  )
}
