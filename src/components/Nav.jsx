import { useEffect, useRef, useState } from 'react'
import { descargarCSV } from '../lib/csv.js'

export const SECCIONES = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'agenda', label: 'Fechas' },
  { id: 'universidades', label: 'Universidades' },
  { id: 'comparativa', label: 'Comparativa' },
  { id: 'recomendacion', label: 'Recomendación' },
  { id: 'checklist', label: 'Checklist' },
]

export default function Nav() {
  const [activa, setActiva] = useState('inicio')
  const [scrolleado, setScrolleado] = useState(false)
  const listaRef = useRef(null)

  useEffect(() => {
    const onScroll = () => {
      // Fondo sólido recién cuando la barra se despega del tope.
      setScrolleado(window.scrollY > 40)

      // Activa = la última sección cuyo arranque ya pasó la línea de lectura.
      const linea = window.innerHeight * 0.35
      let actual = SECCIONES[0].id
      for (const s of SECCIONES) {
        const el = document.getElementById(s.id)
        if (el && el.getBoundingClientRect().top <= linea) actual = s.id
      }

      // Al llegar al fondo gana la última, aunque no haya cruzado la línea.
      const fondo = window.innerHeight + window.scrollY >= document.body.scrollHeight - 80
      setActiva(fondo ? SECCIONES[SECCIONES.length - 1].id : actual)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  // En pantallas chicas la barra se desliza: centro el chip activo para que se vea.
  // Ajusto scrollLeft a mano en vez de scrollIntoView, que arrastraría toda la página.
  useEffect(() => {
    const lista = listaRef.current
    if (!lista || lista.scrollWidth <= lista.clientWidth) return

    const chip = lista.querySelector(`a[href="#${activa}"]`)
    if (!chip) return

    const destino = chip.offsetLeft - (lista.clientWidth - chip.offsetWidth) / 2
    lista.scrollTo({
      left: Math.max(0, Math.min(destino, lista.scrollWidth - lista.clientWidth)),
      behavior: 'smooth',
    })
  }, [activa])

  return (
    <nav className={`nav ${scrolleado ? 'nav--solido' : ''}`} aria-label="Secciones de la página">
      <div className="nav-inner">
        <a className="nav-marca" href="#inicio">
          <span className="nav-marca-icono" aria-hidden="true">
            ⌘
          </span>
          <span className="nav-marca-txt">
            Unis <em>para Isaac</em>
          </span>
        </a>

        <ul className="nav-links" ref={listaRef}>
          {SECCIONES.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                className={activa === s.id ? 'activo' : undefined}
                aria-current={activa === s.id ? 'true' : undefined}
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>

        <button type="button" className="nav-csv" onClick={descargarCSV} title="Descargar comparativa en CSV">
          <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <path d="M8 1.5v9m0 0L4.5 7M8 10.5 11.5 7" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M2 12v1.5A1.5 1.5 0 0 0 3.5 15h9a1.5 1.5 0 0 0 1.5-1.5V12" strokeLinecap="round" />
          </svg>
          <span>CSV</span>
        </button>
      </div>
    </nav>
  )
}
