import { useEffect, useId, useState } from 'react'
import CatalogoServicios from './components/CatalogoServicios.jsx'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import ResumenCotizacion from './components/ResumenCotizacion.jsx'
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
  const serviciosCotizados = idsCotizacion.map((id) => (
    servicios.find((servicio) => servicio.id === id)
  ))
  const total = serviciosCotizados.reduce((centavos, servicio) => (
    centavos + Math.round(servicio.precio * 100)
  ), 0) / 100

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

  function eliminarServicio(id) {
    setIdsCotizacion((idsActuales) => idsActuales.filter((idActual) => idActual !== id))
  }

  function vaciarCotizacion() {
    setIdsCotizacion([])
  }

  return (
    <>
      <Header cantidadCotizada={serviciosCotizados.length} />
      <main>
        <div className={styles.pagina}>
          <h1 className={styles.titulo}>TechSolutions</h1>
          <p className={styles.descripcion} id="nosotros" tabIndex={-1}>
            Servicios tecnológicos para personas y pequeñas empresas.
          </p>

          <section className={styles.catalogo} id="servicios" tabIndex={-1} aria-labelledby={idCatalogo}>
            <h2 className={styles.tituloCatalogo} id={idCatalogo}>Nuestros servicios</h2>
            <CatalogoServicios
              servicios={servicios}
              idsCotizacion={idsCotizacion}
              onAgregar={agregarServicio}
            />
          </section>
        </div>

        <ResumenCotizacion
          serviciosCotizados={serviciosCotizados}
          total={total}
          onEliminar={eliminarServicio}
          onVaciar={vaciarCotizacion}
        />
      </main>
      <Footer />
    </>
  )
}

export default App
