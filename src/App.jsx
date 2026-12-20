import { useId, useState } from 'react'
import simboloTechSolutions from './assets/marca/simbolo-techsolutions.svg'
import CatalogoServicios from './components/CatalogoServicios.jsx'
import { servicios } from './data/servicios.js'
import styles from './App.module.css'

function App() {
  const [idsCotizacion, setIdsCotizacion] = useState([])
  const idCatalogo = useId()
  const cantidadCotizada = idsCotizacion.length
  const mensajeCotizacion = cantidadCotizada === 1
    ? '1 servicio agregado a la cotización.'
    : `${cantidadCotizada} servicios agregados a la cotización.`

  function agregarServicio(id) {
    setIdsCotizacion((idsActuales) => (
      idsActuales.includes(id) ? idsActuales : [...idsActuales, id]
    ))
  }

  return (
    <main className={styles.pagina}>
      <h1 className={styles.titulo}>
        <img src={simboloTechSolutions} width="40" height="40" alt="" />
        TechSolutions
      </h1>
      <p className={styles.descripcion}>
        Servicios tecnológicos para personas y pequeñas empresas.
      </p>

      <section className={styles.catalogo} aria-labelledby={idCatalogo}>
        <h2 className={styles.tituloCatalogo} id={idCatalogo}>Nuestros servicios</h2>
        <CatalogoServicios
          servicios={servicios}
          idsCotizacion={idsCotizacion}
          onAgregar={agregarServicio}
        />
        <p className={styles.estadoCotizacion} role="status">{mensajeCotizacion}</p>
      </section>
    </main>
  )
}

export default App
