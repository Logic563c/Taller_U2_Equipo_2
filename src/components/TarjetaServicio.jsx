import { useId } from 'react'
import styles from './TarjetaServicio.module.css'

export default function TarjetaServicio({ servicio, agregado, onAgregar }) {
  const idNombre = useId()
  const textoBoton = agregado ? 'Agregado' : 'Agregar a cotización'

  function agregarServicio() {
    if (!agregado) {
      onAgregar(servicio.id)
    }
  }

  return (
    <article className={styles.tarjeta} aria-labelledby={idNombre}>
      <div className={styles.categoria}>
        <span className={styles.icono}>
          <img src={servicio.icono} alt="" width="24" height="24" />
        </span>
        <span>{servicio.categoria}</span>
      </div>

      <h3 id={idNombre} className={styles.nombre}>{servicio.nombre}</h3>
      <p className={styles.descripcion}>{servicio.descripcion}</p>

      <div className={styles.acciones}>
        <p className={styles.precio}>
          <span>${servicio.precio.toFixed(2)}</span>
          <span className={styles.moneda}>USD</span>
        </p>
        <button
          className={styles.boton}
          type="button"
          onClick={agregarServicio}
          aria-label={`${textoBoton}, ${servicio.nombre}`}
          aria-disabled={agregado}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path
              d={agregado ? 'M5 12l4 4L19 6' : 'M12 5v14M5 12h14'}
              fill="none"
              stroke="currentColor"
              strokeWidth="1.65"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          {textoBoton}
        </button>
      </div>
    </article>
  )
}
