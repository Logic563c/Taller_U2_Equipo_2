import logoTechSolutions from '../assets/marca/logo-techsolutions.svg'
import styles from './Logo.module.css'

export default function Logo() {
  return (
    <img
      className={styles.marca}
      src={logoTechSolutions}
      alt="TechSolutions"
      width="336"
      height="96"
    />
  )
}
