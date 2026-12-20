import iconoEliminar from '../assets/iconos/eliminar.svg'
import styles from './ItemCotizacion.module.css'

export default function ItemCotizacion({ servicio, onEliminar }) {
  return (
    <li className={styles.item}>
      <span className={styles.icono}>
        <img src={servicio.icono} alt="" width="20" height="20" />
      </span>
      <span className={styles.nombre}>{servicio.nombre}</span>
      <span className={styles.precio}>${servicio.precio.toFixed(2)}</span>
      <button
        className={styles.eliminar}
        type="button"
        aria-label={`Eliminar ${servicio.nombre} de la cotización`}
        onClick={() => onEliminar(servicio.id)}
      >
        <img src={iconoEliminar} alt="" width="20" height="20" />
      </button>
    </li>
  )
}
