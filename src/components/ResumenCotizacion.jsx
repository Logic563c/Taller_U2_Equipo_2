import { useId, useRef } from 'react'
import iconoCotizacion from '../assets/iconos/cotizacion.svg'
import iconoEliminar from '../assets/iconos/eliminar.svg'
import ItemCotizacion from './ItemCotizacion.jsx'
import styles from './ResumenCotizacion.module.css'

export default function ResumenCotizacion({ serviciosCotizados, total, onEliminar, onVaciar }) {
  const idTitulo = useId()
  const titulo = useRef(null)
  const cantidad = serviciosCotizados.length
  const cantidadTexto = cantidad === 1 ? '1 servicio seleccionado' : `${cantidad} servicios seleccionados`
  const totalFormateado = `$${total.toFixed(2)}`
  const mensaje = cantidad === 0
    ? 'Tu cotización está vacía.'
    : `${cantidadTexto}. Total de ${totalFormateado} USD.`

  function eliminarServicio(id) {
    titulo.current.focus()
    onEliminar(id)
  }

  function vaciarCotizacion() {
    titulo.current.focus()
    onVaciar()
  }

  return (
    <section className={styles.resumen} id="cotizacion" tabIndex={-1} aria-labelledby={idTitulo}>
      <div className={styles.contenido}>
        <div className={styles.encabezado}>
          <h2 className={styles.titulo} id={idTitulo} ref={titulo} tabIndex={-1}>Mi cotización</h2>
          <p className={styles.cantidad}>{cantidadTexto}</p>
        </div>

        {cantidad === 0 ? (
          <div className={`${styles.panel} ${styles.vacio}`}>
            <span className={styles.iconoVacio}>
              <img src={iconoCotizacion} width="28" height="28" alt="" />
            </span>
            <h3>Tu cotización está vacía</h3>
            <p>Agrega servicios para calcular tu total.</p>
            <a className={styles.explorar} href="#servicios">
              Explorar servicios
              <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M4 12h15m-6-6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        ) : (
          <div className={`${styles.panel} ${styles.seleccion}`}>
            <ul className={styles.lista} role="list" aria-label="Servicios seleccionados">
              {serviciosCotizados.map((servicio) => (
                <ItemCotizacion key={servicio.id} servicio={servicio} onEliminar={eliminarServicio} />
              ))}
            </ul>
            <p className={styles.total}>
              <span>Total (USD)</span>
              <strong>{totalFormateado}</strong>
            </p>
            <button className={styles.vaciar} type="button" onClick={vaciarCotizacion}>
              <img src={iconoEliminar} width="20" height="20" alt="" />
              Vaciar cotización
            </button>
          </div>
        )}

        <p className={styles.anuncio} role="status" aria-live="polite">{mensaje}</p>
      </div>
    </section>
  )
}
