import { Fragment } from 'react'

const URL_RE = /(https?:\/\/[^\s)]+)/g

/** Convierte URLs sueltas en enlaces clicables. */
function conEnlaces(texto, keyBase) {
  return texto.split(URL_RE).map((parte, i) =>
    parte.startsWith('http') ? (
      <a key={`${keyBase}-u${i}`} href={parte} target="_blank" rel="noopener noreferrer">
        {parte.replace(/^https?:\/\//, '')}
      </a>
    ) : (
      <Fragment key={`${keyBase}-t${i}`}>{parte}</Fragment>
    ),
  )
}

/**
 * Renderiza el markdown mínimo que usan los datos: **negrita** y *cursiva*,
 * más autolinks. Sin dangerouslySetInnerHTML.
 */
export function Rich({ children }) {
  const texto = children ?? ''
  const partes = texto.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).filter(Boolean)

  return (
    <>
      {partes.map((p, i) => {
        if (p.startsWith('**') && p.endsWith('**')) {
          return <strong key={i}>{conEnlaces(p.slice(2, -2), i)}</strong>
        }
        if (p.startsWith('*') && p.endsWith('*') && p.length > 2) {
          return <em key={i}>{conEnlaces(p.slice(1, -1), i)}</em>
        }
        return <Fragment key={i}>{conEnlaces(p, i)}</Fragment>
      })}
    </>
  )
}

const ICONO_ALERTA = { warn: '!', info: 'i', ok: '✓' }

/** Renderiza un bloque de contenido según su `tipo`. */
export function Bloque({ bloque }) {
  switch (bloque.tipo) {
    case 'parrafo':
      return (
        <p className="cuerpo">
          <Rich>{bloque.texto}</Rich>
        </p>
      )

    case 'destacado':
      return (
        <p className="cuerpo destacado">
          <Rich>{bloque.texto}</Rich>
        </p>
      )

    case 'subtitulo':
      return <h4 className="subtitulo">{bloque.texto}</h4>

    case 'lista':
      return (
        <ul className="lista">
          {bloque.items.map((t, i) => (
            <li key={i}>
              <Rich>{t}</Rich>
            </li>
          ))}
        </ul>
      )

    case 'pasos':
      return (
        <ol className="pasos">
          {bloque.items.map((t, i) => (
            <li key={i}>
              <span className="paso-n">{String(i + 1).padStart(2, '0')}</span>
              <span>
                <Rich>{t}</Rich>
              </span>
            </li>
          ))}
        </ol>
      )

    case 'alerta':
      return (
        <div className={`alerta alerta--${bloque.tono}`}>
          <span className="alerta-icono" aria-hidden="true">
            {ICONO_ALERTA[bloque.tono] ?? '!'}
          </span>
          <p>
            <Rich>{bloque.texto}</Rich>
          </p>
        </div>
      )

    case 'plan':
      return (
        <div className="plan">
          {bloque.anios.map((a) => (
            <article className="plan-bloque" key={a.titulo}>
              <h5>{a.titulo}</h5>
              <ul>
                {a.materias.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      )

    default:
      return null
  }
}
