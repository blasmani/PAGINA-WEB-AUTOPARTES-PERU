/**
 * AUTOPARTES PERÚ — Catálogo de repuestos
 * --------------------------------------------------------------------------
 * Sin precios: cada repuesto se cotiza por WhatsApp.
 *
 * FOTOS: cada producto tiene una foto de estudio en assets/images/productos/
 * (imágenes ilustrativas de piezas nuevas). Para usar tu propia foto,
 * súbela a esa carpeta y cambia la ruta, por ejemplo:
 *   image: "assets/images/productos/pastillas-hilux.jpg"
 * Recomendado: 4:3, buena luz, 1200 px de ancho. Si dejas image: "" se
 * muestra la ilustración de la categoría.
 */

const PRODUCTS_DATA = [
  {
    id: 1,
    name: "Pastillas de Freno Delanteras Cerámica Premium",
    partNumber: "21121-TY401",
    oemEquivalent: "04465-0K260 / 04465-0K280",
    category: "frenos",
    categoryLabel: "Sistema de Frenos",
    vehicleBrand: "Toyota",
    compatibility: "Toyota Hilux (2012 - 2023), Fortuner 2.8 & 3.0 Diesel",
    partBrand: "Akebono (Made in Japan)",
    origin: "Japón",
    condition: "Nuevo / 100% Original Sellado",
    stock: "Disponible en Almacén Lima",
    featured: true,
    image: "assets/images/productos/01-pastillas-freno-ceramicas.webp",
    description: "Juego de 4 pastillas de freno delanteras cerámicas de coeficiente de fricción superior. Fórmula libre de asbesto con láminas antirruido de triple capa. Menor emisión de polvo y máxima respuesta de frenado a altas temperaturas.",
    specs: {
      "Posición": "Delantera (Ruedas izquierda y derecha)",
      "Material": "Compuesto Cerámico con láminas silenciadoras",
      "Sensor de desgaste": "Incluye lámina acústica",
      "Garantía": "12 meses o 25,000 km contra defecto de fábrica"
    }
  },
  {
    id: 2,
    name: "Amortiguador Delantero a Gas Excel-G",
    partNumber: "KYB-333338",
    oemEquivalent: "48510-52B20 / 48510-80494",
    category: "suspension",
    categoryLabel: "Suspensión y Dirección",
    vehicleBrand: "Toyota",
    compatibility: "Toyota Yaris Sedan / Hatchback (2014 - 2022)",
    partBrand: "KYB Kayaba (Made in Japan)",
    origin: "Japón",
    condition: "Nuevo / Sellado en Caja",
    stock: "Disponible en Almacén Lima",
    featured: true,
    image: "assets/images/productos/02-amortiguador-delantero.webp",
    description: "Amortiguador bitubo cargado con gas nitrógeno patentado. Restaura la estabilidad original de marcha, reduce el bamboleo en curvas y optimiza el agarre de neumáticos en pistas peruanas.",
    specs: {
      "Tipo": "Bitubo presurizado con nitrógeno",
      "Posición": "Delantero Derecho / Izquierdo",
      "Vástago": "Cromado duro con microacabado espejo",
      "Garantía": "12 meses de garantía directa"
    }
  },
  {
    id: 3,
    name: "Kit de Embrague Completo (Plato, Disco y Collarín)",
    partNumber: "KT-TY305-AISIN",
    oemEquivalent: "31210-0K040 / 31250-0K060",
    category: "embrague",
    categoryLabel: "Embrague y Transmisión",
    vehicleBrand: "Toyota",
    compatibility: "Toyota Hilux 1KD / 2KD 2.5cc - 3.0cc D4D (2005 - 2016)",
    partBrand: "AISIN Seiki (OEM Toyota)",
    origin: "Japón",
    condition: "Nuevo / Kit Sellado",
    stock: "Disponible en Almacén Lima",
    featured: true,
    image: "assets/images/productos/03-kit-embrague-hilux.webp",
    description: "Kit de embrague reforzado de alta durabilidad para trabajo pesado, minería o transporte. Diseñado por el proveedor original de Toyota Japón para acoplamiento suave y sin trepidación.",
    specs: {
      "Contenido": "Plato de presión + Disco reforzado + Rodamiento collarín",
      "Diámetro": "260 mm x 21 Estrías",
      "Aplicación": "Motores Turbo Diesel 1KD-FTV / 2KD-FTV",
      "Garantía": "1 año de garantía de fábrica"
    }
  },
  {
    id: 4,
    name: "Bujías de Iridio Punta Fina Iridium Tough (Set x4)",
    partNumber: "SK20R11-DENSO",
    oemEquivalent: "90919-01210 / 90919-01237",
    category: "electrico",
    categoryLabel: "Sistema Eléctrico y Encendido",
    vehicleBrand: "Toyota",
    compatibility: "Toyota Corolla 1.6/1.8, Yaris 1.3/1.5, RAV4 2.0/2.4",
    partBrand: "DENSO Japón",
    origin: "Japón",
    condition: "Nuevo / Blister x 4 unidades",
    stock: "Disponible en Almacén Lima",
    featured: true,
    image: "assets/images/productos/04-bujias-iridio.webp",
    description: "Electrodo central de iridio ultrafino de 0.7mm con punta de platino en el electrodo de tierra. Brinda chispa potente, aceleración inmediata y ahorro de combustible hasta por 100,000 km.",
    specs: {
      "Tipo de Electrodo": "Iridio / Platino Laser",
      "Luz de Calibración": "1.1 mm (Pre-calibrada)",
      "Rosca": "14 mm x paso 1.25",
      "Durabilidad": "Hasta 100,000 kilómetros"
    }
  },
  {
    id: 5,
    name: "Discos de Freno Delanteros Ventilados (Par)",
    partNumber: "40206-4KH0A",
    oemEquivalent: "40206-JR00A / 40206-EB70A",
    category: "frenos",
    categoryLabel: "Sistema de Frenos",
    vehicleBrand: "Nissan",
    compatibility: "Nissan Navara / Frontier NP300 (2016 - 2023) 4x2 y 4x4",
    partBrand: "Brembo / Fremax",
    origin: "Brasil / Unión Europea",
    condition: "Nuevo / Par en caja anticorrosión",
    stock: "Disponible en Almacén Lima",
    featured: true,
    image: "assets/images/productos/05-discos-freno-ventilados.webp",
    description: "Par de discos ventilados de fundición gris de alto carbono para disipación ultra rápida del calor. Resistentes al alabeo y con recubrimiento protector anticorrosión.",
    specs: {
      "Tipo": "Ventilado con aletas direccionales",
      "Diámetro Exterior": "296 mm",
      "Número de orificios": "6 pernos",
      "Espesor nominal": "28 mm"
    }
  },
  {
    id: 6,
    name: "Filtro de Aceite Blindado Sintético",
    partNumber: "90915-YZZD2",
    oemEquivalent: "90915-20003 / 90915-03002",
    category: "filtros",
    categoryLabel: "Filtros y Fluidos",
    vehicleBrand: "Toyota",
    compatibility: "Toyota Hilux, Fortuner, Land Cruiser Prado, Hiace 1KD/2KD/1GD",
    partBrand: "Toyota Genuine Parts / Mann Filter",
    origin: "Tailandia / Alemania",
    condition: "Nuevo / Con sello de fábrica",
    stock: "Disponible en Almacén Lima",
    featured: false,
    image: "assets/images/productos/06-filtro-aceite.webp",
    description: "Filtro de aceite con papel celulósico sintético de alta densidad. Retiene hasta el 99% de partículas dañinas y cuenta con válvula de alivio calibrada a presión de fábrica.",
    specs: {
      "Tipo": "Blindado roscado con válvula antirretorno",
      "Rosca": "3/4-16 UNF",
      "Retención": "Partículas desde 20 micras",
      "Cambio recomendado": "Cada 5,000 a 10,000 km"
    }
  },
  {
    id: 7,
    name: "Bomba de Agua para Motor con Empaque",
    partNumber: "GWN-86A-GMB",
    oemEquivalent: "21010-ED000 / 21010-ED025",
    category: "motor",
    categoryLabel: "Motor y Distribución",
    vehicleBrand: "Nissan",
    compatibility: "Nissan Tiida 1.6 / 1.8, Versa HR16DE, Sentra B16 (2007-2018)",
    partBrand: "GMB Corporation (Japan Quality)",
    origin: "Corea del Sur / Japón",
    condition: "Nuevo / Con empaque incluido",
    stock: "Disponible en Almacén Lima",
    featured: false,
    image: "assets/images/productos/07-bomba-agua.webp",
    description: "Bomba de refrigeración de alto caudal con rodamiento sellado y turbina balanceada para prevenir cavitación y sobrecalentamiento en climas exigentes.",
    specs: {
      "Cuerpo": "Aluminio fundido de alta resistencia",
      "Sello": "Cerámica y carbono mecánico de larga vida",
      "Incluye": "Empaquetadura metálica / O-ring de sellado",
      "Garantía": "12 meses"
    }
  },
  {
    id: 8,
    name: "Kit de Distribución (Faja de Distribución + Templador)",
    partNumber: "KD-93732622",
    oemEquivalent: "96352407 / 96440336",
    category: "motor",
    categoryLabel: "Motor y Distribución",
    vehicleBrand: "Chevrolet",
    compatibility: "Chevrolet Sail 1.4 / 1.5, Aveo 1.4, Spark GT",
    partBrand: "Gates PowerGrip / INA",
    origin: "Alemania / EE.UU.",
    condition: "Nuevo / Kit Sellado",
    stock: "Disponible en Almacén Lima",
    featured: true,
    image: "assets/images/productos/08-kit-distribucion.webp",
    description: "Kit completo de faja de distribución reforzada en HNBR resistente al calor y aceite de motor, junto con rodamiento templador automático para máxima seguridad motriz.",
    specs: {
      "Faja": "127 Dientes perfil curvo de alta resistencia",
      "Templador": "Rodamiento sellado de precisión INA",
      "Intervalo de cambio": "Cada 50,000 km recomendados",
      "Garantía": "1 año de garantía de fabricante"
    }
  },
  {
    id: 9,
    name: "Bobina de Encendido Electrónico Directo (COP)",
    partNumber: "22448-1KT0A",
    oemEquivalent: "22448-ED000 / AIC-4001G",
    category: "electrico",
    categoryLabel: "Sistema Eléctrico y Encendido",
    vehicleBrand: "Nissan",
    compatibility: "Nissan Sentra B17, Versa, March, Note, Qashqai 1.6 / 1.8",
    partBrand: "Hanshin / Diamond OEM",
    origin: "Japón",
    condition: "Nuevo / En empaque original",
    stock: "Disponible en Almacén Lima",
    featured: false,
    image: "assets/images/productos/09-bobina-encendido.webp",
    description: "Bobina tipo lápiz de alta energía que elimina fallas de cilindro (misfires), tirones al acelerar y luz de Check Engine. Diseñada para trabajar con bujías de iridio.",
    specs: {
      "Conector": "3 pines estándar OEM",
      "Voltaje": "12V salida reforzada hasta 35,000V",
      "Material": "Resina epóxica aislante de alto grado térmico",
      "Garantía": "6 meses contra falla eléctrica"
    }
  },
  {
    id: 10,
    name: "Faro Delantero Cromado con Luz Diurna LED",
    partNumber: "81110-0KP00",
    oemEquivalent: "81150-0KP00 / 81110-0KP10",
    category: "iluminacion",
    categoryLabel: "Carrocería e Iluminación",
    vehicleBrand: "Toyota",
    compatibility: "Toyota Hilux Revo (2016 - 2020) Lado Derecho / Izquierdo",
    partBrand: "TYC / DEPO Calidad Certificada CAPA",
    origin: "Taiwán",
    condition: "Nuevo / Con protección UV en mica",
    stock: "Disponible en Almacén Lima",
    featured: true,
    image: "assets/images/productos/10-faro-delantero-led.webp",
    description: "Óptica delantera con mica de policarbonato reforzada y tratamiento anti-amarillamiento por radiación solar. Alineación milimétrica para foco H4/LED y luz diurna.",
    specs: {
      "Lado": "Disponible Derecho (Copiloto) e Izquierdo (Piloto)",
      "Certificación": "SAE / DOT / E-Mark",
      "Tipo de Foco": "H4 / T10 / PY21W (halógeno o LED)",
      "Acabado": "Fondo cromado brillante con proyector nítido"
    }
  },
  {
    id: 11,
    name: "Terminales de Dirección y Rótulas (Juego Completo)",
    partNumber: "SE-4861-555",
    oemEquivalent: "48520-0M085 / 48520-50Y25",
    category: "suspension",
    categoryLabel: "Suspensión y Dirección",
    vehicleBrand: "Nissan",
    compatibility: "Nissan Sentra V16 (B13), Sentra B14, Sunny (1992 - 2017)",
    partBrand: "555 Sankei Industry (Made in Japan)",
    origin: "Japón",
    condition: "Nuevo / Grabado original 555 en relieve",
    stock: "Disponible en Almacén Lima",
    featured: false,
    image: "assets/images/productos/11-terminales-rotulas.webp",
    description: "Terminales exteriores de acero forjado en caliente con guardapolvos de cloropreno reforzado. Suaviza la dirección, elimina ruidos y evita el desgaste prematuro de llantas.",
    specs: {
      "Material": "Acero cromo-molibdeno forjado",
      "Engrasable": "Con grasera de lubricación periódica",
      "Par": "Incluye tuerca castillo y pasador chaveta",
      "Garantía": "1 año por defecto de fabricación"
    }
  },
  {
    id: 12,
    name: "Filtro de Combustible Trampa de Petróleo Diésel",
    partNumber: "23390-0L070",
    oemEquivalent: "23390-0L010 / 23390-0L041",
    category: "filtros",
    categoryLabel: "Filtros y Fluidos",
    vehicleBrand: "Toyota",
    compatibility: "Toyota Hilux 1KD/2KD/1GD/2GD (2006-2023), Prado 150 Diesel",
    partBrand: "Toyota Genuine / Sakura Filters",
    origin: "Japón / Indonesia",
    condition: "Nuevo / Con o-ring de tapa",
    stock: "Disponible en Almacén Lima",
    featured: false,
    image: "assets/images/productos/12-filtro-combustible-diesel.webp",
    description: "Elemento filtrante microporoso para separar agua e impurezas del diésel B5 peruano. Protege los inyectores Common Rail de alta presión (hasta 2000 bar).",
    specs: {
      "Eficiencia": "Separación de agua hasta 99.8%",
      "Compatibilidad": "Sistemas Common Rail Denso",
      "Incluye": "Empaque de goma NBR nuevo",
      "Reemplazo": "Cada 15,000 a 20,000 km"
    }
  },
  {
    id: 13,
    name: "Trapecio / Brazo de Suspensión Delantero Inferior",
    partNumber: "54500-3X000",
    oemEquivalent: "54501-3X000 / 54500-A5000",
    category: "suspension",
    categoryLabel: "Suspensión y Dirección",
    vehicleBrand: "Hyundai",
    compatibility: "Hyundai Elantra (2011 - 2016), Kia Cerato Forte (2013 - 2018)",
    partBrand: "CTR Central Corporation (OEM Corea)",
    origin: "Corea del Sur",
    condition: "Nuevo / Con bocinas y rótula prensadas",
    stock: "Disponible en Almacén Lima",
    featured: false,
    image: "assets/images/productos/13-trapecio-suspension.webp",
    description: "Brazo de suspensión inferior estampado en chapa de acero de alta ductilidad. Viene equipado con bujes de caucho vulcanizado y rótula blindada listo para montaje directo.",
    specs: {
      "Posición": "Delantero Inferior Izquierdo / Derecho",
      "Componentes": "Incluye 2 bocinas silenciosas + 1 rótula de suspensión",
      "Tratamiento": "Pintura electroforética anticorrosión",
      "Garantía": "12 meses"
    }
  },
  {
    id: 14,
    name: "Kit de Embrague (Plato + Disco + Collarín Mecánico)",
    partNumber: "VAL-826841",
    oemEquivalent: "41100-02500 / 41300-02500",
    category: "embrague",
    categoryLabel: "Embrague y Transmisión",
    vehicleBrand: "Hyundai",
    compatibility: "Hyundai Grand i10 1.0 / 1.2, Kia Picanto Ion (2012 - 2023)",
    partBrand: "Valeo PHC (Korea)",
    origin: "Corea del Sur",
    condition: "Nuevo / En caja precintada",
    stock: "Disponible en Almacén Lima",
    featured: false,
    image: "assets/images/productos/14-kit-embrague-compacto.webp",
    description: "Kit de embrague ultra suave para conducción en tráfico limeño. Reduce el esfuerzo en el pedal de embrague hasta un 25% y proporciona arranques progresivos sin vibraciones.",
    specs: {
      "Diámetro del disco": "180 mm con resortes de torsión reforzados",
      "Número de Estrías": "18 estrías",
      "Rodamiento": "Collarín sellado con jaula de polímero de alta resistencia",
      "Garantía": "1 año"
    }
  },
  {
    id: 15,
    name: "Alternador de Alta Carga 12V 90A",
    partNumber: "37300-2B101",
    oemEquivalent: "37300-2B300 / 2605330",
    category: "electrico",
    categoryLabel: "Sistema Eléctrico y Encendido",
    vehicleBrand: "Kia",
    compatibility: "Kia Rio (2012 - 2018), Hyundai Accent 1.4 / 1.6 Motor Gamma",
    partBrand: "Valeo / Mando Original",
    origin: "Corea del Sur",
    condition: "Nuevo / Con polea unidireccional instalada",
    stock: "Disponible en Almacén Lima",
    featured: true,
    image: "assets/images/productos/15-alternador.webp",
    description: "Alternador electrónico con regulador de voltaje incorporado y rectificador de 6 diodos avalanche. Proporciona carga estable para aire acondicionado, audio y accesorios.",
    specs: {
      "Amperaje": "90 Amperios a 12V",
      "Polea": "Tipo OAP de 6 canales (6PK)",
      "Regulación": "Sistema de gestión de carga COM / Lin",
      "Garantía": "12 meses"
    }
  },
  {
    id: 16,
    name: "Pastillas de Freno Delanteras Cerámicas",
    partNumber: "58101-2VA50",
    oemEquivalent: "58101-D3A00 / 58101-C1A00",
    category: "frenos",
    categoryLabel: "Sistema de Frenos",
    vehicleBrand: "Hyundai",
    compatibility: "Hyundai Tucson (2016-2022), Kia Sportage 2.0 (2016-2022)",
    partBrand: "Bendix / Hi-Q Sangsin",
    origin: "Corea del Sur",
    condition: "Nuevo / Juego de 4 piezas",
    stock: "Disponible en Almacén Lima",
    featured: false,
    image: "assets/images/productos/16-pastillas-freno-suv.webp",
    description: "Pastillas formuladas específicamente para SUVs con excelente mordida inicial tanto en frío como en caliente. Protegen los discos de rayaduras y evitan chillidos molestos.",
    specs: {
      "Posición": "Eje Delantero",
      "Material": "Fórmula Cerámica Ceramo-Metallic",
      "Accesorios": "Láminas antirruido de acero inoxidable incluidas",
      "Certificación": "ISO/TS 16949 y ECE R90"
    }
  },
  {
    id: 17,
    name: "Amortiguadores Traseros Heavy Duty a Gas (Par)",
    partNumber: "KYB-3430058",
    oemEquivalent: "48531-0K080 / 48531-0K100",
    category: "suspension",
    categoryLabel: "Suspensión y Dirección",
    vehicleBrand: "Toyota",
    compatibility: "Toyota Hilux 4x4 y 4x2 Chasis / Cabina Simple / Doble (2005-2023)",
    partBrand: "KYB Skorched4's / Gas-A-Just",
    origin: "Japón",
    condition: "Nuevo / Par en caja",
    stock: "Disponible en Almacén Lima",
    featured: false,
    image: "assets/images/productos/17-amortiguadores-traseros.webp",
    description: "Par de amortiguadores monotubo y bitubo de alto rendimiento reforzados para soportar carga pesada y rutas de trocha o puna. Evitan la fatiga de muelles y mejoran la estabilidad.",
    specs: {
      "Posición": "Trasero Derecho e Izquierdo",
      "Montaje": "Ojo superior e inferior con bujes vulcanizados",
      "Diámetro pistón": "Extragrande 36 mm",
      "Garantía": "12 meses"
    }
  },
  {
    id: 18,
    name: "Filtro de Aire Motor de Alto Rendimiento",
    partNumber: "16546-4KV0A",
    oemEquivalent: "16546-4BA1B / 16546-EZ00A",
    category: "filtros",
    categoryLabel: "Filtros y Fluidos",
    vehicleBrand: "Nissan",
    compatibility: "Nissan Frontier / Navara NP300 2.3 / 2.5cc Diesel (2016-2023)",
    partBrand: "Mann Filter / Sakura",
    origin: "Alemania / Indonesia",
    condition: "Nuevo / Empacado herméticamente",
    stock: "Disponible en Almacén Lima",
    featured: false,
    image: "assets/images/productos/18-filtro-aire.webp",
    description: "Filtro de aire con micropliegues ignífugos de alta retención. Asegura un caudal de aire limpio al turbocompresor evitando el ingreso de polvo de carretera y pérdida de potencia.",
    specs: {
      "Tipo": "Panel rectangular con junta de poliuretano elástica",
      "Eficiencia de filtrado": "99.5% de partículas",
      "Medidas": "OEM estándar ajuste perfecto",
      "Cambio sugerido": "Cada 10,000 km o antes en caminos polvorientos"
    }
  },
  {
    id: 19,
    name: "Faro Posterior LED Lado Derecho (Copiloto)",
    partNumber: "26550-4KH0A",
    oemEquivalent: "26555-4KH0A / 26550-4JA0A",
    category: "iluminacion",
    categoryLabel: "Carrocería e Iluminación",
    vehicleBrand: "Nissan",
    compatibility: "Nissan Frontier NP300 / Navara (2016 - 2022)",
    partBrand: "DEPO / TYC OEM",
    origin: "Taiwán",
    condition: "Nuevo / Con arnés y focos",
    stock: "Disponible en Almacén Lima",
    featured: false,
    image: "assets/images/productos/19-faro-posterior-led.webp",
    description: "Calavera / faro posterior con tubos guía de luz LED de alta visibilidad diurna y nocturna. Fabricado con acrílico de alta resistencia a impactos y filtración de agua.",
    specs: {
      "Lado": "Trasero Derecho (Copiloto)",
      "Tecnología": "LED integrado para stop y luz de posición",
      "Voltaje": "12V listo para conectar a ramal original",
      "Garantía": "6 meses"
    }
  },
  {
    id: 20,
    name: "Empaquetadura de Culata Multilámina de Acero (MLS)",
    partNumber: "11115-21091",
    oemEquivalent: "11115-21030 / 11115-21050",
    category: "motor",
    categoryLabel: "Motor y Distribución",
    vehicleBrand: "Toyota",
    compatibility: "Toyota Yaris 1NZ-FE (1.5) / 2NZ-FE (1.3), Etios, Probox",
    partBrand: "Toyota Genuine / Stone Japón",
    origin: "Japón",
    condition: "Nuevo / Con recubrimiento Viton",
    stock: "Disponible en Almacén Lima",
    featured: false,
    image: "assets/images/productos/20-empaquetadura-culata.webp",
    description: "Junta de culata de acero multicapa con reborde grabado a láser y sellado de fluoroelastómero. Soporta altas compresiones, temperatura extrema y evita fugas de refrigerante y aceite.",
    specs: {
      "Material": "MLS (Multi-Layer Steel)",
      "Diámetro de cilindro": "76 mm",
      "Espesor": "0.8 mm estándar",
      "Compatibilidad": "Motores Toyota 1NZ y 2NZ DOHC 16 Válvulas"
    }
  },
  {
    id: 21,
    name: "Arrancador / Motor de Arranque Reforzado 12V 2.2kW",
    partNumber: "28100-0L080",
    oemEquivalent: "428000-0340 / 28100-0L030",
    category: "electrico",
    categoryLabel: "Sistema Eléctrico y Encendido",
    vehicleBrand: "Toyota",
    compatibility: "Toyota Hilux 1KD / 2KD / 1GD / 2GD Diesel (2005 - 2023)",
    partBrand: "DENSO Japón",
    origin: "Japón",
    condition: "Nuevo / En caja Denso Original",
    stock: "Disponible en Almacén Lima",
    featured: false,
    image: "assets/images/productos/21-arrancador.webp",
    description: "Motor de arranque planetario de alta potencia diseñado para arranques rápidos incluso en temperaturas bajo cero en zonas andinas de altura en el Perú.",
    specs: {
      "Potencia": "2.2 kW a 12 Voltios",
      "Número de dientes": "10T",
      "Tipo": "Reducción planetaria con solenoide blindado",
      "Garantía": "12 meses"
    }
  },
  {
    id: 22,
    name: "Faja de Accesorios Serpentina 7PK1515",
    partNumber: "7PK1515-BANDO",
    oemEquivalent: "90916-02571 / 90916-T2024",
    category: "motor",
    categoryLabel: "Motor y Distribución",
    vehicleBrand: "Toyota",
    compatibility: "Toyota Hilux 1KD/2KD 2005-2016 con aire acondicionado",
    partBrand: "BANDO Chemical (Japan OEM)",
    origin: "Japón / EE.UU.",
    condition: "Nuevo / Precintada",
    stock: "Disponible en Almacén Lima",
    featured: false,
    image: "assets/images/productos/22-faja-serpentina.webp",
    description: "Faja estriada fabricada en caucho EPDM resistente a cuarteaduras, ozono y altas revoluciones continuas. Elimina chillidos y asegura el arrastre del alternador y compresor de A/C.",
    specs: {
      "Medida": "7 canales x 1515 mm de longitud",
      "Material": "EPDM sintético reforzado con cuerdas de aramida",
      "Resistencia térmica": "Hasta 130°C continuo",
      "Vida útil": "80,000 km"
    }
  },
  {
    id: 23,
    name: "Filtro de Aire Acondicionado / Cabina con Carbón Activado",
    partNumber: "97133-2E210",
    oemEquivalent: "97133-0Z000 / 08790-2E200",
    category: "filtros",
    categoryLabel: "Filtros y Fluidos",
    vehicleBrand: "Kia",
    compatibility: "Kia Sportage, Cerato, Soul / Hyundai Tucson, Elantra, i30",
    partBrand: "Mann Filter CUK / Hyundai Mobis",
    origin: "Alemania / Corea",
    condition: "Nuevo / Sellado",
    stock: "Disponible en Almacén Lima",
    featured: false,
    image: "assets/images/productos/23-filtro-cabina.webp",
    description: "Filtro de habitáculo multicapa con carbón activado que neutraliza malos olores, humo de diésel, polen y alérgenos dentro del habitáculo vehicular.",
    specs: {
      "Material": "Fleece electrostático con capa de carbón activado virgen",
      "Retención": "Partículas PM2.5, polen, gases NOx y SO2",
      "Medidas": "225 x 200 x 20 mm",
      "Reemplazo recomendado": "Cada 10,000 km o 1 año"
    }
  },
  {
    id: 24,
    name: "Kit de Neblineros / Luces Antiniebla con Biseles y Ramal",
    partNumber: "92201-M0000",
    oemEquivalent: "92202-M0000 / 92207-M0000",
    category: "iluminacion",
    categoryLabel: "Carrocería e Iluminación",
    vehicleBrand: "Hyundai",
    compatibility: "Hyundai Creta (2017 - 2021) Todas las versiones",
    partBrand: "DLAA / Depo Automotive",
    origin: "Taiwán",
    condition: "Nuevo / Kit completo con switch para tablero",
    stock: "Disponible en Almacén Lima",
    featured: false,
    image: "assets/images/productos/24-kit-neblineros.webp",
    description: "Kit completo de faros neblineros con carcasa impermeable IP67, biseles en acabado negro piano, switch original para tablero y cableado con fusible y relé de protección.",
    specs: {
      "Contenido": "2 faros + 2 biseles + 1 ramal completo + 1 switch interior",
      "Focos": "Halógenos H8 12V 35W (aptos para conversión LED)",
      "Lente": "Vidrio templado resistente a piedras de carretera",
      "Garantía": "6 meses"
    }
  }
];

// Marcas de autos para el filtro rápido
const VEHICLE_BRANDS = [
  "Todos",
  "Toyota",
  "Nissan",
  "Hyundai",
  "Kia",
  "Chevrolet",
  "Suzuki",
  "Mitsubishi"
];

// Categorías (id = valor de `category` en cada producto)
const CATEGORIES = [
  { id: "frenos",      name: "Frenos",               long: "Frenos y discos",          desc: "Pastillas, discos, zapatas y líquido de frenos.",           img: "assets/images/categorias/frenos.svg", photo: "assets/images/categorias/frenos.webp" },
  { id: "suspension",  name: "Suspensión",           long: "Suspensión y dirección",   desc: "Amortiguadores, rótulas, terminales y trapecios.",          img: "assets/images/categorias/suspension.svg", photo: "assets/images/categorias/suspension.webp" },
  { id: "motor",       name: "Motor",                long: "Motor y distribución",     desc: "Kits de distribución, bombas de agua, fajas y empaques.",   img: "assets/images/categorias/motor.svg", photo: "assets/images/categorias/motor.webp" },
  { id: "embrague",    name: "Embrague",             long: "Embrague y transmisión",   desc: "Kits completos: plato, disco y collarín.",                  img: "assets/images/categorias/embrague.svg", photo: "assets/images/categorias/embrague.webp" },
  { id: "electrico",   name: "Eléctrico",            long: "Sistema eléctrico",        desc: "Alternadores, arrancadores, bobinas y bujías.",             img: "assets/images/categorias/electrico.svg", photo: "assets/images/categorias/electrico.webp" },
  { id: "filtros",     name: "Filtros",              long: "Filtros y fluidos",        desc: "Aceite, combustible, aire y cabina.",                       img: "assets/images/categorias/filtros.svg", photo: "assets/images/categorias/filtros.webp" },
  { id: "iluminacion", name: "Iluminación",          long: "Iluminación y carrocería", desc: "Faros, calaveras LED y neblineros.",                        img: "assets/images/categorias/iluminacion.svg", photo: "assets/images/categorias/iluminacion.webp" }
];
