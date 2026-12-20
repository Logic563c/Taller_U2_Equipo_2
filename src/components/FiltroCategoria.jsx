import styles from './FiltroCategoria.module.css'

export default function FiltroCategoria({ categorias, categoriaActiva, onCambiarCategoria }) {
  return (
    <div className={styles.filtros} role="group" aria-label="Filtrar servicios por categoría">
      {categorias.map((categoria) => (
        <button
          className={styles.filtro}
          key={categoria}
          type="button"
          aria-pressed={categoriaActiva === categoria}
          onClick={() => onCambiarCategoria(categoria)}
        >
          {categoria}
        </button>
      ))}
    </div>
  )
}
