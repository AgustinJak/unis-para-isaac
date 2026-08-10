import { universidades, filasComparativa } from '../data/universidades.js'

export default function Comparativa({ onAbrir }) {
  return (
    <div className="tabla-wrap">
      <table className="tabla">
        <thead>
          <tr>
            <th scope="col" className="tabla-esquina">
              Comparativa
            </th>
            {universidades.map((u) => (
              <th scope="col" key={u.id}>
                <button type="button" className="tabla-uni" onClick={() => onAbrir(u.id)}>
                  <strong>{u.sigla}</strong>
                  <span>{u.sedeCorta}</span>
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {filasComparativa.map((f) => (
            <tr key={f.key}>
              <th scope="row">{f.label}</th>
              {universidades.map((u) => {
                const v = u[f.key] ?? f.vacio ?? '—'
                const esCero = f.key === 'cuota' && v === '$0'
                const esPago = f.key === 'cuota' && v !== '$0'
                return (
                  <td key={u.id} className={esCero ? 'txt-ok' : esPago ? 'txt-alerta' : undefined}>
                    {v}
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
