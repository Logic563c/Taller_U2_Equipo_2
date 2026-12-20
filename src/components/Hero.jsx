import ilustracion from '../assets/ilustraciones/hero-infraestructura.svg'
import styles from './Hero.module.css'

export default function Hero() {
  return (
    <div className={styles.hero}>
      <div className={styles.contenido}>
        <h1 className={styles.titulo}>
          Soluciones digitales <span>a tu alcance.</span>
        </h1>
        <p className={styles.descripcion}>
          Soporte, desarrollo web y servicios de redes, seguridad y nube para personas y pequeñas empresas.
        </p>
        <a className={styles.explorar} href="#servicios">
          Explorar servicios
          <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M4 12h15m-6-6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>
      <img className={styles.ilustracion} src={ilustracion} width="480" height="288" alt="" />
    </div>
  )
}
