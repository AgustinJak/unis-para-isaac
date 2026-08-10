import { useMemo, useState } from 'react'
import { universidades, recomendacion, RELEVAMIENTO, AUTOR } from './data/universidades.js'
import { cuentaRegresiva, formatoFecha } from './lib/fechas.js'
import { descargarCSV } from './lib/csv.js'
import { Bloque } from './components/Rich.jsx'
import Card from './components/Card.jsx'
import Detalle from './components/Detalle.jsx'
import Comparativa from './components/Comparativa.jsx'
import Checklist from './components/Checklist.jsx'
import Nav from './components/Nav.jsx'

const FILTROS = [
  { id: 'todas', label: 'Todas', test: () => true },
  { id: 'ing', label: 'Título de Ingeniero', test: (u) => u.tipoTitulo === 'Ingeniería' },
  { id: 'cerca', label: 'Sin viajar a CABA', test: (u) => u.zona !== 'CABA' },
  { id: 'gratis', label: 'Gratuitas', test: (u) => !u.arancelada },
]

export default function App() {
  const [filtro, setFiltro] = useState('todas')
  const [abierta, setAbierta] = useState(null)

  const visibles = useMemo(
    () => universidades.filter(FILTROS.find((f) => f.id === filtro).test),
    [filtro],
  )

  const agenda = useMemo(
    () =>
      [...universidades]
        .map((u) => ({ uni: u, cd: cuentaRegresiva(u.proximaFecha.fecha) }))
        .sort((a, b) => a.cd.dias - b.cd.dias),
    [],
  )

  const uniAbierta = universidades.find((u) => u.id === abierta)

  return (
    <div className="app">
      <div className="grano" aria-hidden="true" />

      <Nav />

      {/* ---------------------------------------------------------------- */}
      <header className="hero" id="inicio">
        <div className="contenedor">
          <p className="kicker">
            <span className="punto" /> Para Isaac · relevado el {RELEVAMIENTO}
          </p>

          <h1>
            Dónde estudiar
            <br />
            <em>Ingeniería en Informática</em>
            <br />
            sin pagar un peso.
          </h1>

          <p className="bajada">
            Cinco opciones reales en zona Ituzaingó, GBA Oeste y CABA. Todas son universidades
            nacionales: la carrera de grado no tiene cuota mensual por la Ley 27.204 de gratuidad.
            Los únicos pagos que aparecen son tasas administrativas puntuales, y están aclarados
            en cada ficha.
          </p>

          <div className="hero-acciones">
            <a className="btn btn--primario" href="#universidades">
              Ver las universidades
            </a>
            <button type="button" className="btn btn--secundario" onClick={descargarCSV}>
              Descargar comparativa (Excel/CSV)
            </button>
          </div>
        </div>
      </header>

      {/* ---------------------------------------------------------------- */}
      <section className="seccion agenda-seccion" id="agenda">
        <div className="contenedor">
          <div className="seccion-head">
            <h2>Lo urgente primero</h2>
            <p>
              Si querés arrancar en 2027, el calendario ya está corriendo. Ordenado por lo que
              cierra antes.
            </p>
          </div>

          <ol className="agenda">
            {agenda.map(({ uni, cd }) => (
              <li key={uni.id} className={`agenda-item agenda-item--${cd.estado}`}>
                <button type="button" onClick={() => setAbierta(uni.id)}>
                  <span className="agenda-cd">{cd.texto}</span>
                  <span className="agenda-cuerpo">
                    <strong>{uni.sigla}</strong>
                    <span>{uni.proximaFecha.etiqueta}</span>
                  </span>
                  <time dateTime={uni.proximaFecha.fecha}>
                    {formatoFecha(uni.proximaFecha.fecha)}
                    {uni.proximaFecha.proyectada && <em> · estimada</em>}
                  </time>
                </button>
              </li>
            ))}
          </ol>

          <p className="nota">
            La primera instancia del Curso de Ingreso de UNLaM (la recomendada para quien ingresa
            por primera vez) ya cerró el 16/06/2026 y su cursada arrancó el 20/07/2026.
          </p>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      <section className="seccion" id="universidades">
        <div className="contenedor">
          <div className="seccion-head">
            <h2>Las opciones</h2>
            <p>Tocá cualquier tarjeta para abrir la ficha completa: costos, ingreso, plan de estudios, requisitos, trámite y links oficiales.</p>
          </div>

          <div className="filtros" role="group" aria-label="Filtrar universidades">
            {FILTROS.map((f) => (
              <button
                key={f.id}
                type="button"
                className={`chip ${filtro === f.id ? 'chip--activo' : ''}`}
                onClick={() => setFiltro(f.id)}
                aria-pressed={filtro === f.id}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="grid">
            {visibles.map((u) => (
              <Card key={u.id} uni={u} onAbrir={setAbierta} />
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      <section className="seccion" id="comparativa">
        <div className="contenedor">
          <div className="seccion-head">
            <h2>Comparativa rápida</h2>
            <p>Todo lado a lado. Se desplaza para el costado en pantallas chicas.</p>
          </div>
          <Comparativa onAbrir={setAbierta} />
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      <section className="seccion" id="recomendacion">
        <div className="contenedor">
          <div className="recomendacion">
            <h2>{recomendacion.titulo}</h2>
            {recomendacion.bloques.map((b, i) => (
              <Bloque bloque={b} key={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      <section className="seccion" id="checklist">
        <div className="contenedor">
          <Checklist />
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      <footer className="pie">
        <div className="contenedor">
          <p className="disclaimer">
            Los calendarios de UNAHUR 2027 y CBC 2027 todavía no están publicados; las fechas
            marcadas como estimadas son proyecciones basadas en el patrón de años anteriores.
            Verificá en los sitios oficiales antes de organizarte. Los montos de la tasa de UNLaM y
            de la matrícula TUTI pueden actualizarse.
          </p>

          <div className="autor">
            <div className="autor-txt">
              <span className="autor-label">Página desarrollada por</span>
              <strong>{AUTOR.nombre}</strong>
              <span className="autor-sub">Hecha a mano para que Isaac elija tranquilo.</span>
            </div>
            <div className="autor-links">
              <a href={AUTOR.repo} target="_blank" rel="noopener noreferrer" className="btn btn--primario">
                <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" fill="currentColor">
                  <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
                </svg>
                Ver el repositorio
              </a>
              <a href={AUTOR.github} target="_blank" rel="noopener noreferrer" className="btn btn--fantasma">
                @{AUTOR.handle}
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* ---------------------------------------------------------------- */}
      {uniAbierta && <Detalle uni={uniAbierta} onCerrar={() => setAbierta(null)} />}
    </div>
  )
}
