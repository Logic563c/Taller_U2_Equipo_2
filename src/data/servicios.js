import iconoSoporte from '../assets/iconos/soporte-tecnico.svg'
import iconoMantenimiento from '../assets/iconos/mantenimiento.svg'
import iconoDesarrolloWeb from '../assets/iconos/desarrollo-web.svg'
import iconoRedes from '../assets/iconos/redes.svg'
import iconoSeguridad from '../assets/iconos/seguridad.svg'
import iconoNube from '../assets/iconos/nube.svg'

export const servicios = [
  {
    id: 'soporte-remoto',
    nombre: 'Soporte técnico remoto',
    categoria: 'Soporte técnico',
    descripcion: 'Ayuda a distancia para resolver fallas y configurar tus herramientas digitales.',
    precio: 15,
    icono: iconoSoporte,
  },
  {
    id: 'mantenimiento',
    nombre: 'Mantenimiento preventivo',
    categoria: 'Soporte técnico',
    descripcion: 'Revisión y ajustes para mantener tu equipo en buenas condiciones.',
    precio: 25,
    icono: iconoMantenimiento,
  },
  {
    id: 'desarrollo-web',
    nombre: 'Desarrollo de página web',
    categoria: 'Desarrollo web',
    descripcion: 'Creación de una página para presentar tu negocio en internet.',
    precio: 150,
    icono: iconoDesarrolloWeb,
  },
  {
    id: 'configuracion-redes',
    nombre: 'Configuración de redes',
    categoria: 'Redes',
    descripcion: 'Configura tu red local y conecta los equipos de tu casa o negocio.',
    precio: 40,
    icono: iconoRedes,
  },
  {
    id: 'antivirus',
    nombre: 'Configuración de antivirus',
    categoria: 'Seguridad',
    descripcion: 'Instalación y ajustes del antivirus para ayudar a proteger tu equipo.',
    precio: 20,
    icono: iconoSeguridad,
  },
  {
    id: 'nube',
    nombre: 'Almacenamiento en la nube',
    categoria: 'Nube',
    descripcion: 'Configura un espacio para guardar archivos y acceder a ellos en línea.',
    precio: 30,
    icono: iconoNube,
  },
]
