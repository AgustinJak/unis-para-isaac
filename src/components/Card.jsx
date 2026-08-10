import { cuentaRegresiva, formatoFecha } from '../lib/fechas.js'

export default function Card({ uni, onAbrir }) {
  const cd = cuentaRegresiva(uni.proximaFecha.fecha)

  return (
    <article
      className={`card ${uni.destacada ? 'card--destacada' : ''} ${
        uni.arancelada ? 'card--aviso' : ''
      }`}
    >
      <button
        type="button"
        className="card-boton"
        onClick={() => onAbrir(uni.id)}
        aria-label={`Ver ficha completa de ${uni.sigla}`}
      >
        <header className="card-top">
          <span className="card-orden">{uni.orden}</span>
          {uni.destacada && <span className="pill pill--estrella">Recomendada</span>}
          {uni.arancelada && <span className="pill pill--alerta">Arancelada</span>}
        </header>

        <h3 className="card-sigla">{uni.sigla}</h3>
        <p className="card-nombre">{uni.nombre}</p>

        <p className="card-titulo">{uni.titulo}</p>

        <ul className="card-metas">
          <li>
            <span>Dónde</span>
            {uni.zona}
          </li>
          <li>
            <span>Duración</span>
            {uni.duracion}
          </li>
          <li>
            <span>Cuota</span>
            <strong className={uni.arancelada ? 'txt-alerta' : 'txt-ok'}>{uni.cuota}</strong>
          </li>
          <li>
            <span>Ingreso</span>
            {uni.dificultad}
          </li>
        </ul>

        <p className="card-gancho">{uni.gancho}</p>

        <footer className="card-fecha">
          <div>
            <span className="card-fecha-label">{uni.proximaFecha.etiqueta}</span>
            <time dateTime={uni.proximaFecha.fecha}>
              {formatoFecha(uni.proximaFecha.fecha)}
              {uni.proximaFecha.proyectada && <em> (estimada)</em>}
            </time>
          </div>
          <span className={`contador contador--${cd.estado}`}>{cd.texto}</span>
        </footer>

        <span className="card-cta">Ver ficha completa →</span>
      </button>
    </article>
  )
}
