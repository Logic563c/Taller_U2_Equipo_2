import { useEffect, useId, useState } from 'react'
import simboloTechSolutions from './assets/marca/simbolo-techsolutions.svg'
import CatalogoServicios from './components/CatalogoServicios.jsx'
import { servicios } from './data/servicios.js'
import styles from './App.module.css'

const claveCotizacion = 'techsolutions-cotizacion'

function leerCotizacion() {
  try {
    const datosGuardados = window.localStorage.getItem(claveCotizacion)
    const idsGuardados = JSON.parse(datosGuardados ?? '[]')

    if (!Array.isArray(idsGuardados)) {
      return []
    }

    const idsValidos = idsGuardados.filter((id) => (
      servicios.some((servicio) => servicio.id === id)
    ))

    return [...new Set(idsValidos)]
  } catch {
    return []
  }
}

function App() {
  const [idsCotizacion, setIdsCotizacion] = useState(leerCotizacion)
  const idCatalogo = useId()
  const cantidadCotizada = idsCotizacion.length
  const mensajeCotizacion = cantidadCotizada === 1
    ? '1 servicio agregado a la cotización.'
    : `${cantidadCotizada} servicios agregados a la cotización.`

  useEffect(() => {
    try {
      window.localStorage.setItem(claveCotizacion, JSON.stringify(idsCotizacion))
    } catch {
      return
    }
  }, [idsCotizacion])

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
