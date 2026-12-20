import { useEffect, useState } from 'react'
import CatalogoServicios from './components/CatalogoServicios.jsx'
import FiltroCategoria from './components/FiltroCategoria.jsx'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Nosotros from './components/Nosotros.jsx'
import ResumenCotizacion from './components/ResumenCotizacion.jsx'
import Seccion from './components/Seccion.jsx'
import { servicios } from './data/servicios.js'
import styles from './App.module.css'

const claveCotizacion = 'techsolutions-cotizacion'
const todasLasCategorias = 'Todos'
const categorias = [todasLasCategorias, ...new Set(servicios.map((servicio) => servicio.categoria))]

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
  const [categoriaActiva, setCategoriaActiva] = useState(todasLasCategorias)
  const serviciosVisibles = categoriaActiva === todasLasCategorias
    ? servicios
    : servicios.filter((servicio) => servicio.categoria === categoriaActiva)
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
      <main className={styles.pagina}>
        <Hero />
        <div className={styles.catalogo}>
          <Seccion title="Nuestros servicios" id="servicios">
            <FiltroCategoria
              categorias={categorias}
              categoriaActiva={categoriaActiva}
              onCambiarCategoria={setCategoriaActiva}
            />
            <CatalogoServicios
              servicios={serviciosVisibles}
              idsCotizacion={idsCotizacion}
              onAgregar={agregarServicio}
            />
          </Seccion>
        </div>
        <div className={styles.cotizacion}>
          <Seccion title="Mi cotización" id="cotizacion">
            <ResumenCotizacion
              serviciosCotizados={serviciosCotizados}
              total={total}
              onEliminar={eliminarServicio}
              onVaciar={vaciarCotizacion}
            />
          </Seccion>
        </div>
        <Nosotros />
      </main>
      <Footer />
    </>
  )
}

export default App
