import { useId } from 'react'
import styles from './Seccion.module.css'

export default function Seccion({ title, children, id }) {
  const idTitulo = useId()

  return (
    <section className={styles.seccion} id={id} tabIndex={-1} aria-labelledby={idTitulo}>
      <h2 className={styles.titulo} id={idTitulo}>{title}</h2>
      {children}
    </section>
  )
}
