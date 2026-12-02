
const productos = [
  // COCINA
  {
    id: 1,
    categoria: "cocina",
    nombre: "Chocolate Caliente",
    precio: 2.00,
    unidad: "por vaso",
    descripcion: "Un detalle dulce y rico para compartir en esta Navidad. Nuestro chocolate caliente está preparado con dedicación y amor, ideal para sorprender a alguien querido y regalarle un momento lleno de dulzura."
  },
  {
    id: 2,
    categoria: "cocina",
    nombre: "Brownie",
    precio: 3.00,
    unidad: "por porción",
    descripcion: "Nuestro brownie combina el delicioso sabor del chocolate con una textura suave y esponjosa. Es perfecto para acompañar una tarde navideña, compartir con familiares y amigos o sorprender con un pequeño regalo preparado con mucho cariño."
  },
  {
    id: 3,
    categoria: "cocina",
    nombre: "Mini cupcakes",
    precio: 3.50,
    unidad: "por unidad",
    descripcion: "Pequeños, deliciosos y llenos de creatividad. Nuestros mini cupcakes están decorados con detalles inspirados en la Navidad, convirtiéndose en un regalo encantador para endulzar cualquier celebración y compartir momentos especiales."
  },
  {
    id: 4,
    categoria: "cocina",
    nombre: "Alfajores",
    precio: 0.90,
    unidad: "por unidad",
    descripcion: "Nuestros alfajores artesanales están elaborados con suaves tapas y un delicioso relleno de manjar blanco. Su presentación especial los convierte en un detalle dulce y tradicional, ideal para regalar y disfrutar durante estas fiestas."
  },
  {
    id: 5,
    categoria: "cocina",
    nombre: "Galletas navideñas",
    precio: 1.00,
    unidad: "por unidad",
    descripcion: "Cada galleta está preparada y decorada con inspiración navideña, incorporando formas, colores y detalles que transmiten alegría. Son ideales para acompañar una chocolatada, decorar una mesa festiva o compartir con las personas que más queremos."
  },
  {
    id: 6,
    categoria: "cocina",
    nombre: "Trufas",
    precio: 5.00,
    unidad: "por unidad",
    descripcion: "Nuestras trufas artesanales son pequeños bocaditos de chocolate preparados para conquistar a quienes disfrutan de los sabores dulces. Su presentación delicada y festiva las convierte en un regalo especial para sorprender en Navidad."
  },
  {
    id: 7,
    categoria: "cocina",
    nombre: "Keke navideño",
    precio: 3.00,
    unidad: "por unidad",
    descripcion: "Un delicioso keke artesanal inspirado en los sabores tradicionales de la Navidad. Su presentación festiva y su preparación cuidadosa lo convierten en una excelente opción para compartir en familia, acompañar una reunión o expresar cariño mediante un regalo."
  },

  // COSTURA
  {
    id: 8,
    categoria: "costura",
    nombre: "Gorro navideño",
    precio: 7.00,
    unidad: "por unidad",
    descripcion: "Nuestro gorro navideño está confeccionado con materiales textiles y detalles festivos que le dan un toque alegre y especial. Es un accesorio ideal para complementar las celebraciones, participar en reuniones navideñas y regalar un poquito de espíritu navideño."
  },
  {
    id: 9,
    categoria: "costura",
    nombre: "Vincha navideña",
    precio: 2.00,
    unidad: "por unidad",
    descripcion: "Una vincha elaborada con telas y accesorios decorativos inspirados en la Navidad. Su diseño creativo permite complementar los atuendos festivos y añadir un detalle divertido y original a las celebraciones de esta temporada."
  },
  {
    id: 10,
    categoria: "costura",
    nombre: "Servilletas decoradas",
    precio: 5.00,
    unidad: "por unidad",
    descripcion: "Nuestras servilletas decoradas están confeccionadas y personalizadas con detalles navideños que aportan calidez y creatividad a cualquier mesa. Son perfectas para complementar cenas especiales, decorar reuniones familiares y hacer que cada celebración tenga un toque único."
  },
  {
    id: 11,
    categoria: "costura",
    nombre: "Calcetines decorativos",
    precio: 5.00,
    unidad: "por par",
    descripcion: "Estos calcetines decorativos están elaborados con materiales textiles y detalles inspirados en la Navidad. Son ideales para adornar diferentes espacios del hogar, complementar la decoración navideña y crear un ambiente acogedor durante estas fiestas."
  },
  {
    id: 12,
    categoria: "costura",
    nombre: "Fundas de almohada",
    precio: 8.00,
    unidad: "por unidad",
    descripcion: "Nuestras fundas de almohada presentan diseños navideños elaborados con dedicación, ideales para renovar pequeños espacios del hogar. Sus detalles decorativos aportan un ambiente cálido y festivo, convirtiéndolas en un regalo útil y lleno de creatividad."
  },
  {
    id: 13,
    categoria: "costura",
    nombre: "Mini cojines",
    precio: 8.00,
    unidad: "por unidad",
    descripcion: "Pequeños detalles que pueden transformar cualquier espacio. Nuestros mini cojines están confeccionados con telas y decoraciones navideñas, perfectos para adornar habitaciones, muebles o rincones especiales y regalar un detalle hecho con cariño."
  },
  {
    id: 14,
    categoria: "costura",
    nombre: "Bolsa navideña de tela",
    precio: 5.00,
    unidad: "por unidad",
    descripcion: "Nuestra bolsa navideña está elaborada artesanalmente con tela y detalles decorativos que la hacen especial. Es una alternativa creativa para presentar regalos, transportar pequeños objetos y sorprender con un empaque reutilizable y lleno de espíritu navideño."
  },

  // MANUALIDADES
  {
    id: 15,
    categoria: "manualidades",
    nombre: "Esferas decorativas",
    precio: 2.00,
    unidad: "por unidad",
    descripcion: "Nuestras esferas decorativas están elaboradas artesanalmente con detalles y combinaciones de colores inspirados en la Navidad. Son perfectas para adornar el árbol, complementar la decoración del hogar y darle un toque personal a cada rincón festivo."
  },
  {
    id: 16,
    categoria: "manualidades",
    nombre: "Mini corona de Adviento",
    precio: 8.00,
    unidad: "por unidad",
    descripcion: "Una pequeña corona decorativa elaborada a mano, inspirada en una de las tradiciones más especiales de la Navidad. Sus detalles aportan calidez y significado a los espacios del hogar, convirtiéndola en un bonito obsequio para compartir durante esta temporada."
  },
  {
    id: 17,
    categoria: "manualidades",
    nombre: "Llaveros",
    precio: 2.00,
    unidad: "por unidad",
    descripcion: "Nuestros llaveros artesanales combinan creatividad y diseños navideños en un accesorio pequeño, práctico y especial. Son ideales para llevar un detalle festivo a todas partes, decorar mochilas o entregar un recuerdo lleno de cariño."
  },
  {
    id: 18,
    categoria: "manualidades",
    nombre: "Mini centro de mesa",
    precio: 8.00,
    unidad: "por unidad",
    descripcion: "Un pequeño adorno elaborado a mano para darle vida y alegría a cualquier mesa. Nuestro mini centro de mesa incorpora detalles navideños que ayudan a crear un ambiente acogedor y especial durante reuniones, cenas y celebraciones familiares."
  },
  {
    id: 19,
    categoria: "manualidades",
    nombre: "Tarjeta 3D",
    precio: 3.00,
    unidad: "por unidad",
    descripcion: "Nuestra tarjeta 3D transforma un mensaje navideño en una sorpresa creativa. Está elaborada con detalles tridimensionales que le dan un toque original y especial, permitiendo expresar buenos deseos y transmitir sentimientos de una manera diferente."
  },
  {
    id: 20,
    categoria: "manualidades",
    nombre: "Bolsas de regalo de papel",
    precio: 7.00,
    unidad: "por unidad",
    descripcion: "Nuestras bolsas de papel están decoradas artesanalmente con motivos navideños y detalles llenos de creatividad. Son ideales para presentar pequeños obsequios de una manera bonita y especial, haciendo que la sorpresa comience desde el empaque."
  },
  {
    id: 21,
    categoria: "manualidades",
    nombre: "Broche navideño",
    precio: 2.00,
    unidad: "por unidad",
    descripcion: "Un accesorio artesanal diseñado para añadir un toque navideño a cualquier atuendo. Nuestro broche combina pequeños detalles decorativos y creatividad, convirtiéndose en un obsequio original para sorprender y compartir la alegría de estas fiestas."
  }
];

// Imágenes de los 21 productos de Fil & Saveur
const imagenesProductos = [
  "chocolate-caliente.jpg",
  "brownie.jpg",
  "mini-cupcakes.jpg",
  "alfajores.jpg",
  "galletas-navideñas.jpg",
  "trufas.jpg",
  "keke-navideño.jpg",
  "gorro-navideño.jpg",
  "vincha-navideña.jpg",
  "servilletas.jpg",
  "calcetines.jpg",
  "fundas-almohada.jpg",
  "mini-cojines.jpg",
  "bolsa-tela.jpg",
  "esferas.jpg",
  "corona-adviento.jpg",
  "llaveros.jpg",
  "centro-mesa.jpg",
  "tarjeta-3d.jpg",
  "bolsas-papel.jpg",
  "broche.jpg"
];

// Asignar cada imagen a su producto
productos.forEach((producto) => {
  producto.imagen = imagenesProductos[producto.id - 1];
});
