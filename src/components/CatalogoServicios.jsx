import TarjetaServicio from './TarjetaServicio.jsx'
import styles from './CatalogoServicios.module.css'

export default function CatalogoServicios({ servicios, idsCotizacion, onAgregar }) {
  if (servicios.length === 0) {
    return <p className={styles.sinResultados}>Sin resultados</p>
  }

  return (
    <ul className={styles.rejilla} role="list">
      {servicios.map((servicio) => (
        <li className={styles.elemento} key={servicio.id}>
          <TarjetaServicio
            servicio={servicio}
            agregado={idsCotizacion.includes(servicio.id)}
            onAgregar={onAgregar}
          />
        </li>
      ))}
    </ul>
  )
}
