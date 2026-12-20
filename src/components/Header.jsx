import iconoCotizacion from '../assets/iconos/cotizacion.svg'
import Logo from './Logo.jsx'
import styles from './Header.module.css'

export default function Header({ cantidadCotizada }) {
  const cantidad = cantidadCotizada === 1
    ? '1 servicio seleccionado'
    : `${cantidadCotizada} servicios seleccionados`

  return (
    <header className={styles.encabezado} id="inicio" tabIndex={-1}>
      <div className={styles.contenido}>
        <a className={styles.logo} href="#inicio">
          <Logo />
        </a>
        <nav className={styles.navegacion} aria-label="Navegación principal">
          <a href="#inicio">Inicio</a>
          <a href="#servicios">Servicios</a>
          <a href="#nosotros">Nosotros</a>
        </nav>
        <a
          className={styles.cotizacion}
          href="#cotizacion"
          aria-label={`Mi cotización, ${cantidad}`}
        >
          <img src={iconoCotizacion} alt="" width="20" height="20" />
          <span>Mi cotización</span>{' '}
          <span className={styles.cantidad} aria-hidden="true">{cantidadCotizada}</span>
        </a>
      </div>
    </header>
  )
}
