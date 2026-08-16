export const categories = [
  { id: 1, nombre: 'Hamburguesas', slug: 'hamburguesas', descripcion: 'Clásicas y más sabrosas.', image: '/images/categorias/hamburguesas.jpg' },
  { id: 2, nombre: 'Papas', slug: 'papas', descripcion: 'Acompañantes para cualquier pedido.', image: '/images/categorias/papas.jpg' },
  { id: 3, nombre: 'Alitas', slug: 'alitas', descripcion: 'Crujientes y bien sazonadas.', image: '/images/categorias/alitas.jpg' },
  { id: 4, nombre: 'Tacos', slug: 'tacos', descripcion: 'Tacos para compartir o solo.', image: '/images/categorias/tacos.jpg' },
  { id: 5, nombre: 'Bandejitas', slug: 'bandejitas', descripcion: 'Bandejitas y porciones.', image: '/images/categorias/bandejitas.jpg' },
  { id: 6, nombre: 'Bebidas', slug: 'bebidas', descripcion: 'Agua, cola y jugos.', image: '/images/categorias/bebidas.jpg' },
]

export const products = [
  { id: 1, category: 'Hamburguesas', nombre: 'Big Burger', descripcion: 'Hamburguesa gigante.', precio: 4.0, image: '/images/productos/big-burger.jpg', // AQUÍ PON LA RUTA DE LA IMAGEN DE BIG BURGER
  },
  { id: 2, category: 'Hamburguesas', nombre: 'Alemana', descripcion: 'Hamburguesa alemana.', precio: 5.0, image: '/images/productos/alemana.jpg', // AQUÍ PON LA RUTA DE LA IMAGEN DE ALEMANA
  },
  { id: 3, category: 'Hamburguesas', nombre: 'Francesa', descripcion: 'Hamburguesa francesa.', precio: 5.0, image: '/images/productos/francesa.jpg', // AQUÍ PON LA RUTA DE LA IMAGEN DE FRANCESA
  },
  { id: 4, category: 'Hamburguesas', nombre: 'Tradicional', descripcion: 'Hamburguesa tradicional.', precio: 2.5, image: '/images/productos/tradicional.jpg', // AQUÍ PON LA RUTA DE LA IMAGEN DE TRADICIONAL
  },
  { id: 5, category: 'Papas', nombre: 'Salchipapa', descripcion: 'Papas con salchicha.', precio: 2.5, image: '/images/productos/salchipapa.jpg', // AQUÍ PON LA RUTA DE LA IMAGEN DE SALCHIPAPA
  },
  { id: 6, category: 'Papas', nombre: 'Papas Full', descripcion: 'Papas a lo grande.', precio: 4.5, image: '/images/productos/papas-full.jpg', // AQUÍ PON LA RUTA DE LA IMAGEN DE PAPAS FULL
  },
  { id: 7, category: 'Papas', nombre: 'Papi Pollo Presa', descripcion: 'Presa con papas.', precio: 3.5, image: '/images/productos/papi-pollo-presa.jpg', // AQUÍ PON LA RUTA DE LA IMAGEN DE PAPI POLLO PRESA
  },
  { id: 8, category: 'Papas', nombre: 'Papi Pollo Pechuga', descripcion: 'Pechuga con papas.', precio: 4.0, image: '/images/productos/papi-pollo-pechuga.jpg', // AQUÍ PON LA RUTA DE LA IMAGEN DE PAPI POLLO PECHUGA
  },
  { id: 9, category: 'Papas', nombre: 'Porción', descripcion: 'Porción de papas.', precio: 2.0, image: '/images/productos/porcion.jpg', // AQUÍ PON LA RUTA DE LA IMAGEN DE PORCIÓN
  },
  { id: 10, category: 'Alitas', nombre: 'Alitas', descripcion: 'Alitas crocantes.', precio: 6.0, image: '/images/productos/alitas.jpg', // AQUÍ PON LA RUTA DE LA IMAGEN DE ALITAS
  },
  { id: 11, category: 'Tacos', nombre: 'Tradicional', descripcion: 'Taco tradicional.', precio: 3.5, image: '/images/productos/taco-tradicional.jpg', // AQUÍ PON LA RUTA DE LA IMAGEN DE TACO TRADICIONAL
  },
  { id: 12, category: 'Tacos', nombre: 'Mixto', descripcion: 'Taco mixto.', precio: 4.5, image: '/images/productos/taco-mixto.jpg', // AQUÍ PON LA RUTA DE LA IMAGEN DE TACO MIXTO
  },
  { id: 13, category: 'Tacos', nombre: 'Full', descripcion: 'Taco full.', precio: 5.5, image: '/images/productos/taco-full.jpg', // AQUÍ PON LA RUTA DE LA IMAGEN DE TACO FULL
  },
  { id: 14, category: 'Bandejitas', nombre: 'Personal', descripcion: 'Bandejita personal.', precio: 4.0, image: '/images/productos/bandejita-personal.jpg', // AQUÍ PON LA RUTA DE LA IMAGEN DE BANDEJITA PERSONAL
  },
  { id: 15, category: 'Bandejitas', nombre: 'Full', descripcion: 'Bandejita full.', precio: 5.5, image: '/images/productos/bandejita-full.jpg', // AQUÍ PON LA RUTA DE LA IMAGEN DE BANDEJITA FULL
  },
  { id: 16, category: 'Bebidas', nombre: 'Jugo de Jamaica', descripcion: 'Bebida fresca.', precio: 1.0, image: '/images/productos/jugo-jamaica.jpg', // AQUÍ PON LA RUTA DE LA IMAGEN DE JUGO DE JAMAICA
  },
  { id: 17, category: 'Bebidas', nombre: 'Cola', descripcion: 'Refresco cola.', precio: 0.5, image: '/images/productos/cola.jpg', // AQUÍ PON LA RUTA DE LA IMAGEN DE COLA
  },
  { id: 18, category: 'Bebidas', nombre: 'Agua', descripcion: 'Agua fresca.', precio: 0.5, image: '/images/productos/agua.jpg', // AQUÍ PON LA RUTA DE LA IMAGEN DE AGUA
  },
]

export const combos = [
  { id: 101, nombre: 'Big Duo', descripcion: '2 Big burgers + Bebidas + Papas Parrilleras', precio: 10.5, image: '/images/combos/big-duo.jpg', // AQUÍ PON LA RUTA DE LA IMAGEN DE BIG DUO
  },
  { id: 102, nombre: 'Entre Panas', descripcion: '3 Cheese burgers + Bebidas + Papas Parrilleras', precio: 11.0, image: '/images/combos/entre-panas.jpg', // AQUÍ PON LA RUTA DE LA IMAGEN DE ENTRE PANAS
  },
  { id: 103, nombre: 'Familiar Burger\'s', descripcion: '4 Cheese burgers + Bebida + Papas Parrilleras', precio: 15.0, image: '/images/combos/familiar-burgers.jpg', // AQUÍ PON LA RUTA DE LA IMAGEN DE FAMILIAR BURGER'S
  },
  { id: 104, nombre: 'Papi Pollo Familiar', descripcion: '5 Presas + Bebida Familiar + Papas Parrilleras', precio: 15.0, image: '/images/combos/papi-pollo-familiar.jpg', // AQUÍ PON LA RUTA DE LA IMAGEN DE PAPI POLLO FAMILIAR
  },
  { id: 105, nombre: 'Papi Pollo Duo', descripcion: '2 Presas + Bebida + Papas Parrilleras', precio: 7.0, image: '/images/combos/papi-pollo-duo.jpg', // AQUÍ PON LA RUTA DE LA IMAGEN DE PAPI POLLO DUO
  },
  { id: 106, nombre: 'Peque Cheto', descripcion: '1 Hamburguesa + Papas + Bebida', precio: 6.0, image: '/images/combos/peque-cheto.jpg', // AQUÍ PON LA RUTA DE LA IMAGEN DE PEQUE CHETO
  },
  { id: 107, nombre: 'Tío Cheto', descripcion: '1 Doble Carne + Bebida + Papas Parrilleras', precio: 6.0, image: '/images/combos/tio-cheto.jpg', // AQUÍ PON LA RUTA DE LA IMAGEN DE TÍO CHETO
  },
]

export const fallbackImage = '/images/logo/placeholder.svg'
