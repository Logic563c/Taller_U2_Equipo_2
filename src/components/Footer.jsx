import Logo from './Logo.jsx'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.pie}>
      <div className={styles.contenido}>
        <div className={styles.fila}>
          <a className={styles.logo} href="#inicio">
            <Logo />
          </a>
          <nav className={styles.navegacion} aria-label="Navegación del pie de página">
            <a href="#inicio">Inicio</a>
            <a href="#servicios">Servicios</a>
            <a href="#nosotros">Nosotros</a>
          </nav>
        </div>
        <p className={styles.derechos}>© 2026 TechSolutions. Derechos reservados.</p>
      </div>
    </footer>
  )
}
