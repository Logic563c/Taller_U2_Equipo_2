import styles from './Nosotros.module.css'

export default function Nosotros() {
  return (
    <section className={styles.nosotros} id="nosotros" tabIndex={-1} aria-labelledby="titulo-nosotros">
      <h2 className={styles.titulo} id="titulo-nosotros">Nosotros</h2>
      <p className={styles.descripcion}>
        En TechSolutions ofrecemos servicios tecnológicos para personas y pequeñas empresas.
        Te ayudamos a configurar, mantener y proteger las herramientas digitales que usas a diario.
      </p>
    </section>
  )
}
