import { useEffect, useRef } from 'react'
import { Bloque, Rich } from './Rich.jsx'
import { cuentaRegresiva, formatoFecha } from '../lib/fechas.js'

export default function Detalle({ uni, onCerrar }) {
  const panelRef = useRef(null)

  // Cerrar con Escape y bloquear el scroll del fondo mientras está abierto.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onCerrar()
    }
    document.addEventListener('keydown', onKey)
    const overflowPrevio = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    panelRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = overflowPrevio
    }
  }, [onCerrar])

  const cd = cuentaRegresiva(uni.proximaFecha.fecha)

  return (
    <div className="overlay" onClick={onCerrar}>
      <div
        className="panel"
        role="dialog"
        aria-modal="true"
        aria-label={`Ficha de ${uni.sigla}`}
        tabIndex={-1}
        ref={panelRef}
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="panel-cerrar" onClick={onCerrar} aria-label="Cerrar ficha">
          ✕
        </button>

        <div className="panel-scroll">
          <header className="panel-head">
            <span className="panel-orden">{uni.orden}</span>
            <h2>{uni.sigla}</h2>
            <p className="panel-nombre">{uni.nombre}</p>
            <p className="panel-facultad">{uni.facultad}</p>

            <div className="panel-pills">
              <span className={`pill ${uni.arancelada ? 'pill--alerta' : 'pill--ok'}`}>
                {uni.arancelada ? uni.cuota : 'Gratuita'}
              </span>
              <span className="pill">{uni.tipoTitulo}</span>
              <span className="pill">{uni.duracion}</span>
              <span className="pill">{uni.modalidad}</span>
              {uni.destacada && <span className="pill pill--estrella">Recomendada</span>}
            </div>

            <p className="panel-gancho">{uni.gancho}</p>

            <div className={`panel-fecha contador--${cd.estado}`}>
              <div>
                <span>{uni.proximaFecha.etiqueta}</span>
                <strong>
                  {formatoFecha(uni.proximaFecha.fecha)}
                  {uni.proximaFecha.proyectada && ' (estimada)'}
                </strong>
                {uni.proximaFecha.detalle && <small>{uni.proximaFecha.detalle}</small>}
              </div>
              <span className="panel-fecha-cd">{cd.texto}</span>
            </div>
          </header>

          <section className="panel-seccion">
            <h3>Datos generales</h3>
            <dl className="datos">
              {uni.datosGenerales.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>
                    <Rich>{v}</Rich>
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          {uni.secciones.map((s) => (
            <section className="panel-seccion" key={s.id}>
              <h3>{s.titulo}</h3>
              {s.bloques.map((b, i) => (
                <Bloque bloque={b} key={i} />
              ))}
            </section>
          ))}

          {uni.requisitos.length > 0 && (
            <section className="panel-seccion">
              <h3>Requisitos y documentación</h3>
              <ul className="lista">
                {uni.requisitos.map((r, i) => (
                  <li key={i}>
                    <Rich>{r}</Rich>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {uni.tramite.length > 0 && (
            <section className="panel-seccion">
              <h3>Cómo es el trámite</h3>
              {uni.tramite.map((t) => (
                <div className="tramite" key={t.etapa}>
                  <h4 className="subtitulo">{t.etapa}</h4>
                  {t.nota && (
                    <p className="tramite-nota">
                      <Rich>{t.nota}</Rich>
                    </p>
                  )}
                  <ol className="pasos">
                    {t.pasos.map((p, i) => (
                      <li key={i}>
                        <span className="paso-n">{String(i + 1).padStart(2, '0')}</span>
                        <span>
                          <Rich>{p}</Rich>
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </section>
          )}

          <section className="panel-seccion">
            <h3>Links oficiales</h3>
            <div className="links">
              {uni.links.map((l) => (
                <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className="link-btn">
                  <span>{l.label}</span>
                  <em>{new URL(l.url).hostname.replace('www.', '')}</em>
                </a>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
