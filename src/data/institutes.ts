// Catálogo curado del PDF MINEDU (actualizado al 09-04-2026). Se omite por completo Priorización EDO.
export interface TechnicalInstituteCampus { region: string; distrito: string; modalidades: string[]; programas: string[] }
export interface TechnicalInstitute { id: number; nombre: string; tipo: 'Pública' | 'Privada'; tipoIes: string; sedes: TechnicalInstituteCampus[] }
export const TECHNICAL_INSTITUTES: TechnicalInstitute[] = [
  {
    "nombre": "CENTRO DE FORMACION EN TURISMO - CENFOTUR",
    "tipo": "Pública",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Cusco",
        "distrito": "Wanchaq",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion Hotelera De Nivel Profesional Tecnico",
          "Administracion Turistica Del Nivel Profesional Tecnico",
          "Gastronomia Peruana E Internacional Del Nivel Profesional Tecnico",
          "Guia Oficial De Turismo De Nivel Profesional Tecnico"
        ]
      },
      {
        "region": "Lambayeque",
        "distrito": "Chiclayo",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion Hotelera De Nivel Profesional Tecnico",
          "Administracion Turistica Del Nivel Profesional Tecnico",
          "Gastronomia Peruana E Internacional Del Nivel Profesional Tecnico",
          "Guia Oficial De Turismo De Nivel Profesional Tecnico"
        ]
      },
      {
        "region": "Lima",
        "distrito": "Barranco",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion Hotelera De Nivel Profesional Tecnico",
          "Administracion Turistica Del Nivel Profesional Tecnico",
          "Gastronomia Peruana E Internacional Del Nivel Profesional Tecnico",
          "Guia Oficial De Turismo De Nivel Profesional Tecnico"
        ]
      }
    ],
    "id": 1
  },
  {
    "nombre": "EEST PRIVADA ADEX",
    "tipo": "Privada",
    "tipoIes": "ESCUELA DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Lima",
        "distrito": "San Borja",
        "modalidades": [
          "Presencial",
          "Semipresencial"
        ],
        "programas": [
          "Administracion Y Gestion De Empresas",
          "Administracion Y Gestion De Negocios Internacionales",
          "Administracion Y Gestion Logistica",
          "Marketing Y Gestion De Medios Digitales"
        ]
      }
    ],
    "id": 2
  },
  {
    "nombre": "EEST PRIVADA CERTUS",
    "tipo": "Privada",
    "tipoIes": "ESCUELA DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Arequipa",
        "distrito": "Arequipa",
        "modalidades": [
          "Semipresencial"
        ],
        "programas": [
          "Arquitectura De Sistemas De Informacion",
          "Direccion De Empresas",
          "Direccion De Marketing Y Gestion Comercial",
          "Gestion De Sistemas De Informacion"
        ]
      },
      {
        "region": "Lima",
        "distrito": "Ate",
        "modalidades": [
          "Semipresencial"
        ],
        "programas": [
          "Direccion De Empresas"
        ]
      },
      {
        "region": "Lima",
        "distrito": "San Juan De Lurigancho",
        "modalidades": [
          "Semipresencial"
        ],
        "programas": [
          "Arquitectura De Sistemas De Informacion",
          "Direccion De Empresas",
          "Direccion De Marketing Y Gestion Comercial",
          "Gestion De Sistemas De Informacion"
        ]
      },
      {
        "region": "Lima",
        "distrito": "San Martin De Porres",
        "modalidades": [
          "Semipresencial"
        ],
        "programas": [
          "Arquitectura De Sistemas De Informacion",
          "Direccion De Empresas",
          "Direccion De Marketing Y Gestion Comercial",
          "Gestion De Sistemas De Informacion"
        ]
      },
      {
        "region": "Lima",
        "distrito": "Santiago De Surco",
        "modalidades": [
          "Semipresencial"
        ],
        "programas": [
          "Arquitectura De Sistemas De Informacion",
          "Direccion De Empresas",
          "Direccion De Marketing Y Gestion Comercial",
          "Gestion De Sistemas De Informacion"
        ]
      },
      {
        "region": "Lima",
        "distrito": "Villa El Salvador",
        "modalidades": [
          "Semipresencial"
        ],
        "programas": [
          "Arquitectura De Sistemas De Informacion",
          "Direccion De Empresas",
          "Direccion De Marketing Y Gestion Comercial"
        ]
      }
    ],
    "id": 3
  },
  {
    "nombre": "EEST PRIVADA CIBERTEC",
    "tipo": "Privada",
    "tipoIes": "ESCUELA DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "La Libertad",
        "distrito": "Trujillo",
        "modalidades": [
          "Semipresencial"
        ],
        "programas": [
          "Administracion De Empresas",
          "Administracion De Negocios Bancarios Y Financieros",
          "Administracion De Negocios Internacionales",
          "Arquitectura De Interiores",
          "Computacion E Informatica",
          "Contabilidad",
          "Diseño De Interiores",
          "Diseño Grafico",
          "Gestion De Recursos Humanos",
          "Ingenieria Industrial",
          "Marketing",
          "Seguridad Y Prevencion De Riesgos"
        ]
      },
      {
        "region": "Lima",
        "distrito": "Cercado De Lima",
        "modalidades": [
          "Semipresencial"
        ],
        "programas": [
          "Administracion De Empresas",
          "Administracion De Negocios Internacionales",
          "Administracion De Redes Y Comunicaciones",
          "Animacion Digital",
          "Arquitectura De Datos Empresariales Con Mencion En Big Data Developer",
          "Computacion E Informatica",
          "Contabilidad",
          "Direccion En Comunicacion Audiovisual",
          "Diseño De Interiores",
          "Diseño Grafico",
          "Electricidad Industrial",
          "Enfermeria Tecnica",
          "Farmacia Tecnica",
          "Fisioterapia Y Rehabilitacion",
          "Gestion De Recursos Humanos",
          "Ingenieria De Sistemas Informaticos Con Mencion En Transformacion Digital",
          "Ingenieria Industrial",
          "Ingenieria Mecatronica",
          "Marketing",
          "Mecanica Automotriz Y Autotronica",
          "Mecanica De Maquinaria Pesada",
          "Mecatronica Automotriz",
          "Produccion Y Realizacion De Television, Radio Y Medios Digitales",
          "Traduccion E Interpretacion"
        ]
      },
      {
        "region": "Lima",
        "distrito": "Independencia",
        "modalidades": [
          "Semipresencial"
        ],
        "programas": [
          "Administracion De Empresas",
          "Administracion De Negocios Bancarios Y Financieros",
          "Administracion De Negocios Internacionales",
          "Administracion De Redes Y Comunicaciones",
          "Animacion Digital",
          "Arquitectura De Interiores",
          "Computacion E Informatica",
          "Comunicacion Y Arte Digital",
          "Contabilidad",
          "Diseño De Interiores",
          "Diseño Grafico",
          "Electricidad Industrial",
          "Enfermeria Tecnica",
          "Fisioterapia Y Rehabilitacion",
          "Gestion De Recursos Humanos",
          "Ingenieria Industrial",
          "Marketing",
          "Mecanica Automotriz Y Autotronica",
          "Mecatronica Automotriz",
          "Mecatronica Industrial",
          "Seguridad Y Prevencion De Riesgos",
          "Traduccion E Interpretacion"
        ]
      }
    ],
    "id": 4
  },
  {
    "nombre": "EEST PRIVADA CONTINENTAL",
    "tipo": "Privada",
    "tipoIes": "ESCUELA DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Junin",
        "distrito": "Huancayo",
        "modalidades": [
          "Semipresencial"
        ],
        "programas": [
          "Administracion Y Direccion De Empresas",
          "Gastronomia E Innovacion Culinaria"
        ]
      }
    ],
    "id": 5
  },
  {
    "nombre": "EEST PRIVADA CORRIENTE ALTERNA",
    "tipo": "Privada",
    "tipoIes": "ESCUELA DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Lima",
        "distrito": "La Victoria",
        "modalidades": [
          "Semipresencial"
        ],
        "programas": [
          "Artes Visuales",
          "Direccion De Proyectos Visuales Y Fotografia",
          "Diseño De Interiores",
          "Diseño De Interiores Y Gestion De Proyectos",
          "Diseño Grafico",
          "Diseño Grafico Y Gestion De Proyectos",
          "Marketing",
          "Marketing Y Publicidad"
        ]
      }
    ],
    "id": 6
  },
  {
    "nombre": "EEST PRIVADA DANIEL ALCIDES CARRION",
    "tipo": "Privada",
    "tipoIes": "ESCUELA DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Lima",
        "distrito": "Cercado De Lima",
        "modalidades": [
          "Semipresencial"
        ],
        "programas": [
          "Cosmiatria Y Estetica Integral",
          "Gestion De Riesgos Y Salud Ocupacional"
        ]
      },
      {
        "region": "Lima",
        "distrito": "Jesus Maria",
        "modalidades": [
          "Semipresencial"
        ],
        "programas": [
          "Cosmiatria Y Estetica Integral",
          "Gestion De Riesgos Y Salud Ocupacional"
        ]
      },
      {
        "region": "Lima",
        "distrito": "San Juan De Lurigancho",
        "modalidades": [
          "Semipresencial"
        ],
        "programas": [
          "Cosmiatria Y Estetica Integral",
          "Gestion De Riesgos Y Salud Ocupacional"
        ]
      },
      {
        "region": "Lima",
        "distrito": "San Juan De Miraflores",
        "modalidades": [
          "Semipresencial"
        ],
        "programas": [
          "Cosmiatria Y Estetica Integral"
        ]
      },
      {
        "region": "Lima",
        "distrito": "San Luis",
        "modalidades": [
          "Semipresencial"
        ],
        "programas": [
          "Cosmiatria Y Estetica Integral",
          "Gestion De Riesgos Y Salud Ocupacional"
        ]
      }
    ],
    "id": 7
  },
  {
    "nombre": "EEST PRIVADA IDAT",
    "tipo": "Privada",
    "tipoIes": "ESCUELA DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Lima",
        "distrito": "San Juan De Miraflores",
        "modalidades": [
          "Semipresencial"
        ],
        "programas": [
          "Administracion De Negocios",
          "Administracion De Negocios Bancarios Y Financieros",
          "Administracion De Negocios Internacionales",
          "Administracion De Negocios Internacionales Y Gestion Aduanera",
          "Administracion De Negocios Internacionales Y Logistica Integral",
          "Contabilidad",
          "Contabilidad Financiera Y Tributaria",
          "Desarrollo De Aplicativos Moviles",
          "Desarrollo De Sistemas De Informacion",
          "Desarrollo De Sistemas Front-End Y Back-End",
          "Diseño De Interiores",
          "Diseño De Interiores E Innovacion De Espacios",
          "Diseño Grafico Publicitario",
          "Diseño Grafico Visual",
          "Diseño Grafico Y Animacion",
          "Diseño Grafico Y Experiencia De Usuario",
          "Gestion Administrativa",
          "Gestion Comercial De Banca",
          "Gestion De Recursos Humanos",
          "Gestion Estrategica Del Factor Humano",
          "Marketing",
          "Marketing Estrategico Y Gestion Comercial"
        ]
      }
    ],
    "id": 8
  },
  {
    "nombre": "EEST PRIVADA KHIPU",
    "tipo": "Privada",
    "tipoIes": "ESCUELA DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Cusco",
        "distrito": "Cusco",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Empresas",
          "Administracion De Empresas Turisticas Y Hoteleras",
          "Administracion De Hoteles Y Restaurantes"
        ]
      }
    ],
    "id": 9
  },
  {
    "nombre": "EEST PRIVADA LA PONTIFICIA",
    "tipo": "Privada",
    "tipoIes": "ESCUELA DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Ayacucho",
        "distrito": "Carmen Alto",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Empresas",
          "Contabilidad Y Finanzas",
          "Ingenieria De Sistemas De Informacion"
        ]
      }
    ],
    "id": 10
  },
  {
    "nombre": "EEST PRIVADA TOULOUSE LAUTREC",
    "tipo": "Privada",
    "tipoIes": "ESCUELA DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Arequipa",
        "distrito": "Arequipa",
        "modalidades": [
          "Semipresencial"
        ],
        "programas": [
          "Animacion Digital",
          "Arquitectura De Interiores",
          "Direccion De Innovacion Y Transformacion Empresarial",
          "Direccion De Negocios Digitales E Innovacion",
          "Direccion Y Diseño Grafico",
          "Direccion Y Gestion De Proyectos Animados",
          "Diseño De Interiores",
          "Diseño Grafico",
          "Diseño Y Gestion De La Moda",
          "Marketing",
          "Marketing Estrategico E Innovacion",
          "Publicidad Y Marketing Digital",
          "Publicidad Y Medios Digitales"
        ]
      },
      {
        "region": "Lima",
        "distrito": "Magdalena Del Mar",
        "modalidades": [
          "Semipresencial"
        ],
        "programas": [
          "Animacion Digital",
          "Arquitectura De Interiores",
          "Cinematografia",
          "Comunicacion Audiovisual",
          "Comunicacion Audiovisual Multimedia",
          "Direccion De Innovacion Y Transformacion Empresarial",
          "Direccion De Negocios Digitales E Innovacion",
          "Direccion Y Diseño Grafico",
          "Direccion Y Diseño Publicitario",
          "Direccion Y Gestion De Proyectos Animados",
          "Direccion Y Gestion De Proyectos De Videojuegos",
          "Diseño De Interiores",
          "Diseño De Videojuegos Y Entretenimiento Digital",
          "Diseño Grafico",
          "Diseño Y Gestion De La Moda",
          "Fotografia E Imagen Digital",
          "Fotografia Y Direccion De La Imagen",
          "Marketing",
          "Marketing Estrategico E Innovacion",
          "Publicidad Y Medios Digitales"
        ]
      },
      {
        "region": "Lima",
        "distrito": "Santiago De Surco",
        "modalidades": [
          "Semipresencial"
        ],
        "programas": [
          "Animacion Digital",
          "Arquitectura De Interiores",
          "Cinematografia",
          "Comunicacion Audiovisual",
          "Comunicacion Audiovisual Multimedia",
          "Direccion De Innovacion Y Transformacion Empresarial",
          "Direccion De Negocios Digitales E Innovacion",
          "Direccion Y Diseño Grafico",
          "Direccion Y Diseño Publicitario",
          "Direccion Y Gestion De Proyectos Animados",
          "Direccion Y Gestion De Proyectos De Videojuegos",
          "Diseño De Interiores",
          "Diseño De Producto E Innovacion Tecnologica",
          "Diseño De Videojuegos Y Entretenimiento Digital",
          "Diseño Grafico",
          "Diseño Y Gestion De La Moda",
          "Fotografia E Imagen Digital",
          "Fotografia Y Direccion De La Imagen",
          "Marketing",
          "Marketing Estrategico E Innovacion",
          "Publicidad Y Marketing Digital",
          "Publicidad Y Medios Digitales"
        ]
      }
    ],
    "id": 11
  },
  {
    "nombre": "EEST PRIVADA ZEGEL",
    "tipo": "Privada",
    "tipoIes": "ESCUELA DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Arequipa",
        "distrito": "Cayma",
        "modalidades": [
          "Semipresencial"
        ],
        "programas": [
          "Administracion De Negocios",
          "Administracion De Negocios Bancarios Y Financieros",
          "Administracion De Negocios Internacionales",
          "Contabilidad",
          "Desarrollo De Sistemas De La Informacion",
          "Diseño Grafico",
          "Diseño Y Gestion De Marcas",
          "Gestion Bancaria Y Financiera",
          "Gestion Contable, Financiera Y Tributaria",
          "Gestion De La Cadena De Suministros",
          "Gestion De Recursos Humanos",
          "Gestion De Sistemas De Informacion",
          "Gestion Estrategica De Marketing",
          "Gestion Estrategica De Negocios Internacionales",
          "Gestion Logistica",
          "Marketing",
          "Planificacion De Procesos Estrategicos De Recursos Humanos"
        ]
      },
      {
        "region": "Cusco",
        "distrito": "Cusco",
        "modalidades": [
          "Semipresencial"
        ],
        "programas": [
          "Administracion De Negocios",
          "Administracion De Negocios Bancarios Y Financieros",
          "Administracion De Negocios Internacionales",
          "Contabilidad",
          "Desarrollo De Sistemas De La Informacion",
          "Diseño Grafico",
          "Diseño Y Gestion De Marcas",
          "Gestion Bancaria Y Financiera",
          "Gestion Contable, Financiera Y Tributaria",
          "Gestion De La Cadena De Suministros",
          "Gestion De Recursos Humanos",
          "Gestion De Sistemas De Informacion",
          "Gestion Estrategica De Marketing",
          "Gestion Estrategica De Negocios Internacionales",
          "Gestion Logistica",
          "Marketing",
          "Planificacion De Procesos Estrategicos De Recursos Humanos"
        ]
      },
      {
        "region": "Ica",
        "distrito": "Ica",
        "modalidades": [
          "Semipresencial"
        ],
        "programas": [
          "Administracion De Negocios",
          "Administracion De Negocios Bancarios Y Financieros",
          "Administracion De Negocios Internacionales",
          "Contabilidad",
          "Desarrollo De Sistemas De La Informacion",
          "Diseño Grafico",
          "Diseño Y Gestion De Marcas",
          "Gestion Bancaria Y Financiera",
          "Gestion Contable, Financiera Y Tributaria",
          "Gestion De La Cadena De Suministros",
          "Gestion De Recursos Humanos",
          "Gestion De Sistemas De Informacion",
          "Gestion Estrategica De Marketing",
          "Gestion Estrategica De Negocios Internacionales",
          "Gestion Logistica",
          "Marketing",
          "Planificacion De Procesos Estrategicos De Recursos Humanos"
        ]
      },
      {
        "region": "Lambayeque",
        "distrito": "Chiclayo",
        "modalidades": [
          "Semipresencial"
        ],
        "programas": [
          "Administracion De Negocios",
          "Administracion De Negocios Bancarios Y Financieros",
          "Administracion De Negocios Internacionales",
          "Contabilidad",
          "Desarrollo De Sistemas De La Informacion",
          "Diseño Grafico",
          "Diseño Y Gestion De Marcas",
          "Gestion Bancaria Y Financiera",
          "Gestion Contable, Financiera Y Tributaria",
          "Gestion De La Cadena De Suministros",
          "Gestion De Recursos Humanos",
          "Gestion De Sistemas De Informacion",
          "Gestion Estrategica De Marketing",
          "Gestion Estrategica De Negocios Internacionales",
          "Gestion Logistica",
          "Marketing",
          "Planificacion De Procesos Estrategicos De Recursos Humanos"
        ]
      },
      {
        "region": "Lima",
        "distrito": "Ate",
        "modalidades": [
          "Semipresencial"
        ],
        "programas": [
          "Administracion De Negocios",
          "Administracion De Negocios Bancarios Y Financieros",
          "Administracion De Negocios Internacionales",
          "Contabilidad",
          "Desarrollo De Sistemas De La Informacion",
          "Diseño Grafico",
          "Diseño Y Gestion De Marcas",
          "Gestion Bancaria Y Financiera",
          "Gestion Contable, Financiera Y Tributaria",
          "Gestion De La Cadena De Suministros",
          "Gestion De Recursos Humanos",
          "Gestion De Sistemas De Informacion",
          "Gestion Estrategica De Marketing",
          "Gestion Estrategica De Negocios Internacionales",
          "Gestion Logistica",
          "Marketing",
          "Planificacion De Procesos Estrategicos De Recursos Humanos"
        ]
      },
      {
        "region": "Lima",
        "distrito": "Cercado De Lima",
        "modalidades": [
          "Semipresencial"
        ],
        "programas": [
          "Administracion De Negocios",
          "Administracion De Negocios Bancarios Y Financieros",
          "Administracion De Negocios Internacionales",
          "Contabilidad",
          "Desarrollo De Sistemas De La Informacion",
          "Diseño Grafico",
          "Diseño Y Gestion De Marcas",
          "Gestion Bancaria Y Financiera",
          "Gestion Contable, Financiera Y Tributaria",
          "Gestion De La Cadena De Suministros",
          "Gestion De Recursos Humanos",
          "Gestion De Sistemas De Informacion",
          "Gestion Estrategica De Marketing",
          "Gestion Estrategica De Negocios Internacionales",
          "Gestion Logistica",
          "Marketing",
          "Planificacion De Procesos Estrategicos De Recursos Humanos"
        ]
      },
      {
        "region": "Lima",
        "distrito": "Independencia",
        "modalidades": [
          "Semipresencial"
        ],
        "programas": [
          "Administracion De Negocios",
          "Administracion De Negocios Bancarios Y Financieros",
          "Administracion De Negocios Internacionales",
          "Contabilidad",
          "Desarrollo De Sistemas De La Informacion",
          "Diseño Grafico",
          "Diseño Y Gestion De Marcas",
          "Gestion Bancaria Y Financiera",
          "Gestion Contable, Financiera Y Tributaria",
          "Gestion De La Cadena De Suministros",
          "Gestion De Recursos Humanos",
          "Gestion De Sistemas De Informacion",
          "Gestion Estrategica De Marketing",
          "Gestion Estrategica De Negocios Internacionales",
          "Gestion Logistica",
          "Marketing",
          "Planificacion De Procesos Estrategicos De Recursos Humanos"
        ]
      },
      {
        "region": "Lima",
        "distrito": "San Juan De Lurigancho",
        "modalidades": [
          "Presencial",
          "Semipresencial"
        ],
        "programas": [
          "Administracion De Negocios",
          "Administracion De Negocios Bancarios Y Financieros",
          "Administracion De Negocios Internacionales",
          "Contabilidad",
          "Desarrollo De Sistemas De La Informacion",
          "Diseño Grafico",
          "Diseño Y Gestion De Marcas",
          "Farmacia Tecnica",
          "Gestion Bancaria Y Financiera",
          "Gestion Contable, Financiera Y Tributaria",
          "Gestion De La Cadena De Suministros",
          "Gestion De Recursos Humanos",
          "Gestion De Sistemas De Informacion",
          "Gestion Estrategica De Marketing",
          "Gestion Estrategica De Negocios Internacionales",
          "Gestion Logistica",
          "Marketing",
          "Planificacion De Procesos Estrategicos De Recursos Humanos"
        ]
      },
      {
        "region": "Lima",
        "distrito": "San Juan De Miraflores",
        "modalidades": [
          "Semipresencial"
        ],
        "programas": [
          "Administracion De Negocios",
          "Administracion De Negocios Bancarios Y Financieros",
          "Administracion De Negocios Internacionales",
          "Contabilidad",
          "Desarrollo De Sistemas De La Informacion",
          "Diseño Grafico",
          "Diseño Y Gestion De Marcas",
          "Gestion Bancaria Y Financiera",
          "Gestion Contable, Financiera Y Tributaria",
          "Gestion De La Cadena De Suministros",
          "Gestion De Recursos Humanos",
          "Gestion De Sistemas De Informacion",
          "Gestion Estrategica De Marketing",
          "Gestion Estrategica De Negocios Internacionales",
          "Gestion Logistica",
          "Marketing",
          "Planificacion De Procesos Estrategicos De Recursos Humanos"
        ]
      },
      {
        "region": "Piura",
        "distrito": "Piura",
        "modalidades": [
          "Semipresencial"
        ],
        "programas": [
          "Administracion De Negocios",
          "Administracion De Negocios Bancarios Y Financieros",
          "Administracion De Negocios Internacionales",
          "Contabilidad",
          "Desarrollo De Sistemas De La Informacion",
          "Diseño Grafico",
          "Diseño Y Gestion De Marcas",
          "Gestion Bancaria Y Financiera",
          "Gestion Contable, Financiera Y Tributaria",
          "Gestion De La Cadena De Suministros",
          "Gestion De Recursos Humanos",
          "Gestion De Sistemas De Informacion",
          "Gestion Estrategica De Marketing",
          "Gestion Estrategica De Negocios Internacionales",
          "Gestion Logistica",
          "Marketing",
          "Planificacion De Procesos Estrategicos De Recursos Humanos"
        ]
      }
    ],
    "id": 12
  },
  {
    "nombre": "IES PRIVADO AMAZONICO",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "San Martin",
        "distrito": "Tarapoto",
        "modalidades": [
          "Presencial",
          "Semipresencial"
        ],
        "programas": [
          "Contabilidad",
          "Enfermeria Tecnica",
          "Farmacia Tecnica",
          "Gestion Administrativa",
          "Laboratorio Clinico Y Anatomia Patologica"
        ]
      }
    ],
    "id": 13
  },
  {
    "nombre": "IES PRIVADO ANDRE VESALIO",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Lima",
        "distrito": "Puente Piedra",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Enfermeria Tecnica",
          "Gestion Administrativa"
        ]
      }
    ],
    "id": 14
  },
  {
    "nombre": "IES PRIVADO ANSIMAR",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Lima",
        "distrito": "Comas",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Diseño De Modas"
        ]
      }
    ],
    "id": 15
  },
  {
    "nombre": "IES PRIVADO BSG INSTITUTE",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Arequipa",
        "distrito": "Cayma",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Desarrollo De Sistemas De Informacion",
          "Gestion Administrativa"
        ]
      }
    ],
    "id": 16
  },
  {
    "nombre": "IES PRIVADO CAPECO",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Lima",
        "distrito": "Los Olivos",
        "modalidades": [
          "Semipresencial"
        ],
        "programas": [
          "Construccion Civil",
          "Procesos En Seguridad, Salud En El Trabajo Y Medio Ambiente"
        ]
      }
    ],
    "id": 17
  },
  {
    "nombre": "IES PRIVADO CENTRO PERUANO DE ESTUDIOS BANCARIOS - CEPEBAN",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Lima",
        "distrito": "Huaral",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Negocios Bancarios Y Financieros"
        ]
      },
      {
        "region": "San Martin",
        "distrito": "Tarapoto",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Negocios Bancarios Y Financieros",
          "Contabilidad"
        ]
      }
    ],
    "id": 18
  },
  {
    "nombre": "IES PRIVADO CERTUS",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Arequipa",
        "distrito": "Arequipa",
        "modalidades": [
          "Presencial",
          "Semipresencial"
        ],
        "programas": [
          "Administracion De Empresas",
          "Administracion De Empresas Y Gestion De Recursos Humanos",
          "Administracion De Negocios Bancarios, Financieros Y Banca Digital",
          "Administracion De Negocios Internacionales",
          "Contabilidad Y Tributacion",
          "Diseño Grafico",
          "Publicidad"
        ]
      },
      {
        "region": "Lambayeque",
        "distrito": "Chiclayo",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Empresas",
          "Administracion De Negocios Bancarios Y Financieros",
          "Administracion De Negocios Internacionales",
          "Administracion Y Gestion Comercial",
          "Contabilidad"
        ]
      },
      {
        "region": "Lima",
        "distrito": "Ate",
        "modalidades": [
          "Presencial",
          "Semipresencial"
        ],
        "programas": [
          "Administracion De Empresas",
          "Administracion De Negocios Bancarios, Financieros Y Banca Digital",
          "Administracion De Negocios Internacionales",
          "Administracion Y Gestion Comercial",
          "Contabilidad Y Tributacion"
        ]
      },
      {
        "region": "Lima",
        "distrito": "San Juan De Lurigancho",
        "modalidades": [
          "Presencial",
          "Semipresencial"
        ],
        "programas": [
          "Administracion De Empresas",
          "Administracion De Negocios Bancarios, Financieros Y Banca Digital",
          "Administracion De Negocios Internacionales",
          "Administracion Y Gestion Comercial",
          "Contabilidad Y Tributacion",
          "Diseño Grafico",
          "Publicidad"
        ]
      },
      {
        "region": "Lima",
        "distrito": "San Martin De Porres",
        "modalidades": [
          "Presencial",
          "Semipresencial"
        ],
        "programas": [
          "Administracion De Empresas",
          "Administracion De Empresas Y Gestion De Recursos Humanos",
          "Administracion De Negocios Bancarios, Financieros Y Banca Digital",
          "Administracion De Negocios Internacionales",
          "Administracion Y Gestion Comercial",
          "Contabilidad Y Tributacion",
          "Diseño Grafico"
        ]
      },
      {
        "region": "Lima",
        "distrito": "Santiago De Surco",
        "modalidades": [
          "Presencial",
          "Semipresencial"
        ],
        "programas": [
          "Administracion De Empresas",
          "Administracion De Empresas Y Gestion De Recursos Humanos",
          "Administracion De Negocios Bancarios, Financieros Y Banca Digital",
          "Administracion De Negocios Internacionales",
          "Administracion Y Gestion Comercial",
          "Contabilidad Y Tributacion",
          "Diseño Grafico"
        ]
      },
      {
        "region": "Lima",
        "distrito": "Villa El Salvador",
        "modalidades": [
          "Presencial",
          "Semipresencial"
        ],
        "programas": [
          "Administracion De Empresas",
          "Administracion De Negocios Bancarios, Financieros Y Banca Digital",
          "Administracion De Negocios Internacionales",
          "Contabilidad Y Tributacion",
          "Diseño Grafico"
        ]
      }
    ],
    "id": 19
  },
  {
    "nombre": "IES PRIVADO CESDE",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Ayacucho",
        "distrito": "Carmen Alto",
        "modalidades": [
          "Presencial",
          "Semipresencial"
        ],
        "programas": [
          "Administracion De Centros De Computo",
          "Administracion De Negocios Bancarios Y Financieros",
          "Asistencia Administrativa",
          "Contabilidad",
          "Enfermeria Tecnica",
          "Entrenamiento Deportivo",
          "Gestion Administrativa",
          "Gestion De Recursos Humanos",
          "Marketing"
        ]
      }
    ],
    "id": 20
  },
  {
    "nombre": "IES PRIVADO CETEMIN",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Lima",
        "distrito": "Lurigancho - Chosica",
        "modalidades": [
          "Semipresencial"
        ],
        "programas": [
          "Gestion De Mantenimiento Industrial"
        ]
      }
    ],
    "id": 21
  },
  {
    "nombre": "IES PRIVADO CETURGH PERU",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Piura",
        "distrito": "Piura",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Servicios De Hosteleria Y Restaurantes",
          "Gastronomia"
        ]
      }
    ],
    "id": 22
  },
  {
    "nombre": "IES PRIVADO CHIO LECCA",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Lima",
        "distrito": "San Isidro",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Diseño De Modas"
        ]
      }
    ],
    "id": 23
  },
  {
    "nombre": "IES PRIVADO CIRO ALEGRIA",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "San Martin",
        "distrito": "Morales",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Contabilidad",
          "Enfermeria Tecnica",
          "Farmacia Tecnica",
          "Gestion Administrativa",
          "Mecatronica Automotriz"
        ]
      }
    ],
    "id": 24
  },
  {
    "nombre": "IES PRIVADO COLUMBIA",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Lima",
        "distrito": "San Isidro",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Servicios De Hosteleria Y Restaurantes"
        ]
      }
    ],
    "id": 25
  },
  {
    "nombre": "IES PRIVADO COMPUTRON CAJAMARCA",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Cajamarca",
        "distrito": "Cajamarca",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Contabilidad",
          "Gestion Administrativa"
        ]
      }
    ],
    "id": 26
  },
  {
    "nombre": "IES PRIVADO CONDORAY",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Lima",
        "distrito": "San Vicente De Cañete",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Servicios De Hosteleria Y Restaurantes",
          "Contabilidad",
          "Gestion Administrativa"
        ]
      }
    ],
    "id": 27
  },
  {
    "nombre": "IES PRIVADO CONTINENTAL",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Junin",
        "distrito": "Huancayo",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Empresas",
          "Administracion De Negocios Bancarios Y Financieros",
          "Contabilidad",
          "Desarrollo De Sistemas De Informacion",
          "Diseño De Interiores",
          "Diseño De Modas",
          "Diseño Grafico Publicitario",
          "Gastronomia",
          "Gestion De La Construccion"
        ]
      }
    ],
    "id": 28
  },
  {
    "nombre": "IES PRIVADO CUMBRE",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Lambayeque",
        "distrito": "Chiclayo",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Gastronomia"
        ]
      }
    ],
    "id": 29
  },
  {
    "nombre": "IES PRIVADO DANIEL ALCIDES CARRION",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Lima",
        "distrito": "Cercado De Lima",
        "modalidades": [
          "Semipresencial"
        ],
        "programas": [
          "Cosmiatria",
          "Enfermeria Tecnica",
          "Farmacia Tecnica",
          "Laboratorio Clinico Y Anatomia Patologica",
          "Nutricion Y Dietetica",
          "Salud Y Seguridad Ocupacional",
          "Tecnica En Fisioterapia Y Rehabilitacion",
          "Tecnica En Protesis Dental"
        ]
      },
      {
        "region": "Lima",
        "distrito": "Jesus Maria",
        "modalidades": [
          "Semipresencial"
        ],
        "programas": [
          "Cosmiatria",
          "Enfermeria Tecnica",
          "Tecnica En Fisioterapia Y Rehabilitacion"
        ]
      },
      {
        "region": "Lima",
        "distrito": "Los Olivos",
        "modalidades": [
          "Semipresencial"
        ],
        "programas": [
          "Cosmiatria",
          "Enfermeria Tecnica",
          "Farmacia Tecnica",
          "Nutricion Y Dietetica",
          "Tecnica En Fisioterapia Y Rehabilitacion"
        ]
      },
      {
        "region": "Lima",
        "distrito": "San Juan De Lurigancho",
        "modalidades": [
          "Semipresencial"
        ],
        "programas": [
          "Cosmiatria",
          "Enfermeria Tecnica",
          "Farmacia Tecnica",
          "Nutricion Y Dietetica",
          "Tecnica En Fisioterapia Y Rehabilitacion"
        ]
      },
      {
        "region": "Lima",
        "distrito": "San Juan De Miraflores",
        "modalidades": [
          "Semipresencial"
        ],
        "programas": [
          "Cosmiatria",
          "Enfermeria Tecnica",
          "Farmacia Tecnica",
          "Nutricion Y Dietetica",
          "Tecnica En Fisioterapia Y Rehabilitacion"
        ]
      },
      {
        "region": "Lima",
        "distrito": "San Luis",
        "modalidades": [
          "Semipresencial"
        ],
        "programas": [
          "Cosmiatria",
          "Enfermeria Tecnica",
          "Farmacia Tecnica",
          "Nutricion Y Dietetica",
          "Tecnica En Fisioterapia Y Rehabilitacion"
        ]
      }
    ],
    "id": 30
  },
  {
    "nombre": "IES PRIVADO DE CIENCIAS MULTICULTURALES - ICIM",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Lima",
        "distrito": "Cercado De Lima",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Marketing"
        ]
      }
    ],
    "id": 31
  },
  {
    "nombre": "IES PRIVADO DE EMPRENDEDORES",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Lima",
        "distrito": "Independencia",
        "modalidades": [
          "Semipresencial"
        ],
        "programas": [
          "Administracion De Negocios Internacionales",
          "Administracion De Servicios De Hosteleria Y Restaurantes",
          "Contabilidad",
          "Diseño Grafico",
          "Enfermeria Tecnica",
          "Gastronomia",
          "Gestion Administrativa",
          "Marketing",
          "Medios Digitales Y Publicidad",
          "Terapia Fisica Y Rehabilitacion"
        ]
      }
    ],
    "id": 32
  },
  {
    "nombre": "IES PRIVADO DE EMPRENDEDORES ISAG",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Lambayeque",
        "distrito": "La Victoria",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Servicios De Hostelerias Y Restaurantes",
          "Desarrollo De Sistemas De La Informacion",
          "Diseño Publicitario",
          "Esteticismo",
          "Gastronomia",
          "Traduccion E Interpretacion De Idiomas"
        ]
      }
    ],
    "id": 33
  },
  {
    "nombre": "IES PRIVADO DE TECNICAS AGROPECUARIAS - INTAP",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Lima",
        "distrito": "Lurin",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Zootecnia Y Sanidad Pecuaria"
        ]
      }
    ],
    "id": 34
  },
  {
    "nombre": "IES PRIVADO DEL SUR",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Arequipa",
        "distrito": "Arequipa",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Negocios Bancarios Y Financieros",
          "Administracion De Negocios Internacionales",
          "Administracion De Servicios De Hosteleria Y Restaurantes",
          "Contabilidad",
          "Desarrollo De Sistemas De Informacion",
          "Diseño De Modas",
          "Diseño Grafico Y Multimedia",
          "Diseño Y Decoracion De Interiores",
          "Enfermeria Tecnica",
          "Farmacia Tecnica",
          "Fisioterapia Y Rehabilitacion",
          "Gastronomia",
          "Gestion Administrativa",
          "Gestion Logistica",
          "Guia Oficial De Turismo",
          "Marketing"
        ]
      }
    ],
    "id": 35
  },
  {
    "nombre": "IES PRIVADO ECOTUR",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Lima",
        "distrito": "Los Olivos",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Gastronomia"
        ]
      }
    ],
    "id": 36
  },
  {
    "nombre": "IES PRIVADO EDUCACION MEDICA SAN FERNANDO",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Lima",
        "distrito": "Independencia",
        "modalidades": [
          "Presencial",
          "Semipresencial"
        ],
        "programas": [
          "Enfermeria Tecnica",
          "Optometria Tecnica"
        ]
      },
      {
        "region": "Lima",
        "distrito": "Jesus Maria",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Enfermeria Tecnica",
          "Optometria Tecnica",
          "Terapia Fisica Y Rehabilitacion"
        ]
      }
    ],
    "id": 37
  },
  {
    "nombre": "IES PRIVADO ELMER FAUCETT",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Lima",
        "distrito": "Pueblo Libre",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Mantenimiento Aeronautico"
        ]
      }
    ],
    "id": 38
  },
  {
    "nombre": "IES PRIVADO FIBONACCI",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Huanuco",
        "distrito": "Huanuco",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Negocios Bancarios Y Financieros",
          "Contabilidad",
          "Enfermeria Tecnica",
          "Farmacia Tecnica",
          "Gestion Administrativa"
        ]
      },
      {
        "region": "Huanuco",
        "distrito": "Rupa Rupa",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Negocios Bancarios Y Financieros",
          "Contabilidad",
          "Enfermeria Tecnica",
          "Farmacia Tecnica",
          "Gestion Administrativa",
          "Laboratorio Clinico Y Anatomia Patologica"
        ]
      },
      {
        "region": "Ucayali",
        "distrito": "Calleria",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Negocios Bancarios Y Financieros",
          "Contabilidad",
          "Enfermeria Tecnica",
          "Farmacia Tecnica",
          "Gestion Administrativa"
        ]
      }
    ],
    "id": 39
  },
  {
    "nombre": "IES PRIVADO FRANKLIN ROOSEVELET",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Lima",
        "distrito": "Lince",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Esteticismo",
          "Farmacia Tecnica"
        ]
      }
    ],
    "id": 40
  },
  {
    "nombre": "IES PRIVADO FREDERICK WINSLOW TAYLOR",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Lima",
        "distrito": "Cercado De Lima",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Contabilidad",
          "Enfermeria Tecnica",
          "Gestion Administrativa"
        ]
      },
      {
        "region": "Lima",
        "distrito": "Lurigancho - Chosica",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Contabilidad",
          "Enfermeria Tecnica",
          "Gestion Administrativa"
        ]
      },
      {
        "region": "Lima",
        "distrito": "San Vicente De Cañete",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Plataformas Y Servicios Web",
          "Contabilidad",
          "Enfermeria Tecnica",
          "Gestion Administrativa"
        ]
      }
    ],
    "id": 41
  },
  {
    "nombre": "IES PRIVADO FUTURO DEL SUR-EL CARMEN",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Arequipa",
        "distrito": "Majes",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Enfermeria Tecnica",
          "Farmacia Tecnica",
          "Gastronomia",
          "Gestion Administrativa"
        ]
      }
    ],
    "id": 42
  },
  {
    "nombre": "IES PRIVADO IDATUR",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Lima",
        "distrito": "San Miguel",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion Turistica"
        ]
      }
    ],
    "id": 43
  },
  {
    "nombre": "IES PRIVADO INSTITUTO DE PROFESIONES EMPRESARIALES INTECI",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Lima",
        "distrito": "Santiago De Surco",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Gastronomia"
        ]
      }
    ],
    "id": 44
  },
  {
    "nombre": "IES PRIVADO INSTITUTO PERUANO DE ADMINISTRACION DE EMPRESAS - IPAE IQUITOS",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR",
    "sedes": [
      {
        "region": "Loreto",
        "distrito": "Iquitos",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Empresas",
          "Administracion De Negocios Bancarios Y Financieros",
          "Administracion De Negocios Internacionales",
          "Contabilidad",
          "Gestion De Recursos Humanos"
        ]
      }
    ],
    "id": 45
  },
  {
    "nombre": "IES PRIVADO INSTITUTO PERUANO DE ARTE Y DISEÑO",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Lima",
        "distrito": "Miraflores",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Diseño Grafico",
          "Fotografia"
        ]
      }
    ],
    "id": 46
  },
  {
    "nombre": "IES PRIVADO INSTITUTO PERUANO DE PUBLICIDAD",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Lima",
        "distrito": "Miraflores",
        "modalidades": [
          "Presencial",
          "Semipresencial"
        ],
        "programas": [
          "Ciencias Publicitarias",
          "Comunicacion Audiovisual",
          "Comunicacion Y Marketing De La Moda",
          "Diseño Publicitario",
          "Marketing Y Nuevas Tecnologias"
        ]
      }
    ],
    "id": 47
  },
  {
    "nombre": "IES PRIVADO INSTITUTO POLITECNICO",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Arequipa",
        "distrito": "Arequipa",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Empresas",
          "Contabilidad Con Mencion En Procesos De Tributacion",
          "Enfermeria Tecnica",
          "Farmacia Tecnica"
        ]
      },
      {
        "region": "Ica",
        "distrito": "Ica",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Negocios Internacionales",
          "Contabilidad Con Mencion En Procesos De Tributacion",
          "Enfermeria Tecnica",
          "Farmacia Tecnica",
          "Fisioterapia Y Rehabilitacion"
        ]
      },
      {
        "region": "Lambayeque",
        "distrito": "Pimentel",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Negocios Internacionales",
          "Enfermeria Tecnica",
          "Farmacia Tecnica",
          "Fisioterapia Y Rehabilitacion"
        ]
      },
      {
        "region": "Piura",
        "distrito": "Piura",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Empresas",
          "Arquitectura De Plataformas Y Servicios De Tecnologias De La Informacion Con Mencion En Programacion Multimedia",
          "Contabilidad Con Mencion En Procesos De Tributacion",
          "Enfermeria Tecnica"
        ]
      }
    ],
    "id": 48
  },
  {
    "nombre": "IES PRIVADO INTERAMERICANO",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Junin",
        "distrito": "Huancayo",
        "modalidades": [
          "Presencial",
          "Semipresencial"
        ],
        "programas": [
          "Construccion Civil",
          "Electricidad Industrial",
          "Enfermeria Tecnica",
          "Farmacia Tecnica",
          "Gestion Logistica",
          "Mantenimiento De Maquinaria Pesada"
        ]
      }
    ],
    "id": 49
  },
  {
    "nombre": "IES PRIVADO ISCEMP",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Lima",
        "distrito": "San Juan De Miraflores",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Cosmetologia",
          "Diseño De Modas",
          "Gastronomia"
        ]
      }
    ],
    "id": 50
  },
  {
    "nombre": "IES PRIVADO JHALEBET",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Ica",
        "distrito": "Ica",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Enfermeria Tecnica",
          "Farmacia Tecnica",
          "Fisioterapia Y Rehabilitacion",
          "Gestion Administrativa"
        ]
      }
    ],
    "id": 51
  },
  {
    "nombre": "IES PRIVADO JOHN VON NEUMANN",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Tacna",
        "distrito": "Tacna",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Negocios Internacionales",
          "Contabilidad"
        ]
      }
    ],
    "id": 52
  },
  {
    "nombre": "IES PRIVADO KHIPU",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Cusco",
        "distrito": "Cusco",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Desarrollo De Sistemas De Informacion",
          "Gastronomia",
          "Guia Oficial De Turismo"
        ]
      },
      {
        "region": "Cusco",
        "distrito": "San Sebastian",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Negocios Bancarios Y Financieros",
          "Administracion De Negocios Internacionales",
          "Contabilidad",
          "Marketing"
        ]
      }
    ],
    "id": 53
  },
  {
    "nombre": "IES PRIVADO LA PONTIFICIA",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Ayacucho",
        "distrito": "Andres A. Caceres",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Enfermeria Tecnica"
        ]
      },
      {
        "region": "Ayacucho",
        "distrito": "Carmen Alto",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Empresas",
          "Contabilidad",
          "Enfermeria Tecnica"
        ]
      }
    ],
    "id": 54
  },
  {
    "nombre": "IES PRIVADO LE CORDON BLEU PERU",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Lima",
        "distrito": "Miraflores",
        "modalidades": [
          "Semipresencial"
        ],
        "programas": [
          "Administracion De Servicios De Hosteleria Y Restaurantes",
          "Gastronomia"
        ]
      }
    ],
    "id": 55
  },
  {
    "nombre": "IES PRIVADO LIMA INSTITUTE OF TECHNICAL STUDIES - LITS",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Lima",
        "distrito": "Miraflores",
        "modalidades": [
          "Presencial",
          "Semipresencial"
        ],
        "programas": [
          "Produccion Musical",
          "Traduccion De Idiomas"
        ]
      },
      {
        "region": "Lima",
        "distrito": "Santiago De Surco",
        "modalidades": [
          "Presencial",
          "Semipresencial"
        ],
        "programas": [
          "Produccion Musical",
          "Traduccion De Idiomas"
        ]
      }
    ],
    "id": 56
  },
  {
    "nombre": "IES PRIVADO MANUEL MESONES MURO-MASTER SYSTEM",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Lambayeque",
        "distrito": "Chiclayo",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Enfermeria Tecnica",
          "Farmacia Tecnica"
        ]
      }
    ],
    "id": 57
  },
  {
    "nombre": "IES PRIVADO MARIA DE LOS ANGELES CIMA´S",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Lima",
        "distrito": "Cercado De Lima",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Asistencia Administrativa",
          "Contabilidad",
          "Desarrollo De Sistemas De Informacion",
          "Diseño Grafico",
          "Gestion Administrativa"
        ]
      }
    ],
    "id": 58
  },
  {
    "nombre": "IES PRIVADO MARIA PARADO DE BELLIDO",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Ayacucho",
        "distrito": "Ayacucho",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Enfermeria Tecnica"
        ]
      }
    ],
    "id": 59
  },
  {
    "nombre": "IES PRIVADO NORMEDIC - CAJAMARCA",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Cajamarca",
        "distrito": "Cajamarca",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Enfermeria Tecnica",
          "Farmacia Tecnica"
        ]
      }
    ],
    "id": 60
  },
  {
    "nombre": "IES PRIVADO ORSON WELLES",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Lima",
        "distrito": "San Isidro",
        "modalidades": [
          "Semipresencial"
        ],
        "programas": [
          "Produccion Musical",
          "Tecnicas En Ingenieria De Sonido"
        ]
      }
    ],
    "id": 61
  },
  {
    "nombre": "IES PRIVADO PAUL MÜLLER",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Lima",
        "distrito": "Cercado De Lima",
        "modalidades": [
          "Presencial",
          "Semipresencial"
        ],
        "programas": [
          "Administracion De Negocios Internacionales",
          "Contabilidad",
          "Desarrollo De Sistemas De Informacion",
          "Diseño Y Programacion Web",
          "Enfermeria Tecnica",
          "Farmacia Tecnica",
          "Gestion Administrativa"
        ]
      }
    ],
    "id": 62
  },
  {
    "nombre": "IES PRIVADO PERUANO DE CINE Y CREATIVIDAD - EPIC",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Lima",
        "distrito": "Barranco",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Post Produccion Y Animacion",
          "Produccion Y Realizacion Audiovisual"
        ]
      }
    ],
    "id": 63
  },
  {
    "nombre": "IES PRIVADO PERUANO DE SISTEMAS SISE",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Callao",
        "distrito": "Ventanilla",
        "modalidades": [
          "Semipresencial"
        ],
        "programas": [
          "Administracion De Negocios Internacionales",
          "Ciberseguridad",
          "Enfermeria Tecnica",
          "Fisioterapia Y Rehabilitacion",
          "Publicidad Y Marketing Digital"
        ]
      },
      {
        "region": "Lima",
        "distrito": "Ate",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Negocios Bancarios Y Financieros",
          "Administracion De Negocios Internacionales",
          "Administracion De Redes Y Comunicaciones",
          "Comunicacion Audiovisual",
          "Contabilidad",
          "Desarrollo De Sistemas De Informacion",
          "Diseño Grafico",
          "Enfermeria Tecnica",
          "Farmacia Tecnica",
          "Fisioterapia Y Rehabilitacion",
          "Gestion Administrativa",
          "Gestion Logistica",
          "Marketing",
          "Periodismo Audiovisual"
        ]
      },
      {
        "region": "Lima",
        "distrito": "Cercado De Lima",
        "modalidades": [
          "Presencial",
          "Semipresencial"
        ],
        "programas": [
          "Administracion De Negocios Internacionales",
          "Administracion De Redes Y Comunicaciones",
          "Ciberseguridad",
          "Comunicacion Audiovisual",
          "Desarrollo De Sistemas De Informacion",
          "Diseño De Interiores",
          "Diseño Grafico",
          "Enfermeria Tecnica",
          "Farmacia Tecnica",
          "Fisioterapia Y Rehabilitacion",
          "Gastronomia",
          "Gestion Administrativa",
          "Marketing"
        ]
      },
      {
        "region": "Lima",
        "distrito": "Comas",
        "modalidades": [
          "Presencial",
          "Semipresencial"
        ],
        "programas": [
          "Administracion De Negocios Bancarios Y Financieros",
          "Administracion De Negocios Internacionales",
          "Asistencia Administrativa",
          "Contabilidad",
          "Diseño De Modas",
          "Enfermeria Tecnica",
          "Farmacia Tecnica",
          "Fisioterapia Y Rehabilitacion",
          "Gastronomia",
          "Gestion Administrativa",
          "Marketing"
        ]
      },
      {
        "region": "Lima",
        "distrito": "Independencia",
        "modalidades": [
          "Presencial",
          "Semipresencial"
        ],
        "programas": [
          "Administracion De Negocios Bancarios Y Financieros",
          "Administracion De Negocios Internacionales",
          "Asistencia Administrativa",
          "Comunicacion Audiovisual",
          "Contabilidad",
          "Desarrollo De Sistemas De Informacion",
          "Diseño Grafico",
          "Enfermeria Tecnica",
          "Farmacia Tecnica",
          "Fisioterapia Y Rehabilitacion",
          "Gestion Administrativa",
          "Gestion Logistica",
          "Marketing"
        ]
      },
      {
        "region": "Lima",
        "distrito": "Puente Piedra",
        "modalidades": [
          "Presencial",
          "Semipresencial"
        ],
        "programas": [
          "Administracion De Negocios Bancarios Y Financieros",
          "Administracion De Negocios Internacionales",
          "Administracion De Redes Y Comunicaciones",
          "Asistencia Administrativa",
          "Ciberseguridad",
          "Contabilidad",
          "Desarrollo De Sistemas De Informacion",
          "Diseño Grafico",
          "Enfermeria Tecnica",
          "Farmacia Tecnica",
          "Fisioterapia Y Rehabilitacion",
          "Gastronomia",
          "Gestion Administrativa",
          "Marketing"
        ]
      },
      {
        "region": "Lima",
        "distrito": "San Juan De Lurigancho",
        "modalidades": [
          "Presencial",
          "Semipresencial"
        ],
        "programas": [
          "Administracion De Negocios Bancarios Y Financieros",
          "Administracion De Negocios Internacionales",
          "Administracion De Redes Y Comunicaciones",
          "Comunicacion Audiovisual",
          "Contabilidad",
          "Desarrollo De Sistemas De Informacion",
          "Diseño De Modas",
          "Diseño Grafico",
          "Gestion Administrativa",
          "Marketing"
        ]
      },
      {
        "region": "Lima",
        "distrito": "San Juan De Miraflores",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Asistencia Administrativa",
          "Contabilidad",
          "Enfermeria Tecnica",
          "Gestion Administrativa",
          "Marketing"
        ]
      },
      {
        "region": "Lima",
        "distrito": "San Miguel",
        "modalidades": [
          "Presencial",
          "Semipresencial"
        ],
        "programas": [
          "Administracion De Negocios Bancarios Y Financieros",
          "Administracion De Negocios Internacionales",
          "Asistencia Administrativa",
          "Comunicacion Audiovisual",
          "Contabilidad",
          "Diseño De Modas",
          "Diseño Grafico",
          "Enfermeria Tecnica",
          "Farmacia Tecnica",
          "Fisioterapia Y Rehabilitacion",
          "Gastronomia",
          "Gestion Administrativa",
          "Gestion Logistica",
          "Marketing",
          "Periodismo Audiovisual",
          "Publicidad Y Marketing Digital"
        ]
      },
      {
        "region": "Lima",
        "distrito": "Santiago De Surco",
        "modalidades": [
          "Presencial",
          "Semipresencial"
        ],
        "programas": [
          "Administracion De Negocios Bancarios Y Financieros",
          "Administracion De Negocios Internacionales",
          "Administracion De Redes Y Comunicaciones",
          "Comunicacion Audiovisual",
          "Contabilidad",
          "Desarrollo De Sistemas De Informacion",
          "Diseño De Interiores",
          "Diseño De Modas",
          "Diseño Grafico",
          "Gestion Administrativa",
          "Marketing",
          "Publicidad Y Marketing Digital"
        ]
      },
      {
        "region": "Lima",
        "distrito": "Villa El Salvador",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Negocios Bancarios Y Financieros",
          "Administracion De Redes Y Comunicaciones",
          "Contabilidad",
          "Desarrollo De Sistemas De Informacion",
          "Diseño Grafico",
          "Gestion Administrativa",
          "Marketing"
        ]
      }
    ],
    "id": 64
  },
  {
    "nombre": "IES PRIVADO PERUANO DE TURISMO Y FINANZAS - IPT NORTE",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Lima",
        "distrito": "Huacho",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Gastronomia",
          "Gestion Administrativa"
        ]
      }
    ],
    "id": 65
  },
  {
    "nombre": "IES PRIVADO RICARDO PALMA",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Lima",
        "distrito": "Ate",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Enfermeria Tecnica",
          "Farmacia Tecnica",
          "Fisioterapia Y Rehabilitacion",
          "Laboratorio Clinico Y Anatomia Patologica"
        ]
      }
    ],
    "id": 66
  },
  {
    "nombre": "IES PRIVADO SAN FRANCISCO DE SALES",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Huanuco",
        "distrito": "Amarilis",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Enfermeria Tecnica",
          "Gestion Administrativa"
        ]
      }
    ],
    "id": 67
  },
  {
    "nombre": "IES PRIVADO SAN IGNACIO DE MONTERRICO - SIDEM",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Lima",
        "distrito": "Pachacamac",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Contabilidad",
          "Desarrollo De Sistemas De Informacion",
          "Enfermeria Tecnica",
          "Farmacia Tecnica",
          "Gastronomia"
        ]
      }
    ],
    "id": 68
  },
  {
    "nombre": "IES PRIVADO SAN JAVIER DEL MARAÑON",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Cajamarca",
        "distrito": "Jaen",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Contabilidad",
          "Enfermeria Tecnica",
          "Farmacia Tecnica",
          "Gestion Administrativa"
        ]
      }
    ],
    "id": 69
  },
  {
    "nombre": "IES PRIVADO SAN JOSE ORIOL",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Arequipa",
        "distrito": "Arequipa",
        "modalidades": [
          "Presencial",
          "Semipresencial"
        ],
        "programas": [
          "Contabilidad",
          "Cosmetologia",
          "Diseño De Modas",
          "Gastronomia",
          "Gestion Administrativa"
        ]
      }
    ],
    "id": 70
  },
  {
    "nombre": "IES PRIVADO SAN LUCAS",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "San Martin",
        "distrito": "Elias Soplin Vargas",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Construccion Civil",
          "Contabilidad",
          "Enfermeria Tecnica",
          "Farmacia Tecnica",
          "Gestion Administrativa"
        ]
      }
    ],
    "id": 71
  },
  {
    "nombre": "IES PRIVADO SAN PEDRO",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Junin",
        "distrito": "El Tambo",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Contabilidad",
          "Gastronomia"
        ]
      }
    ],
    "id": 72
  },
  {
    "nombre": "IES PRIVADO SANTA LUCIA",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Junin",
        "distrito": "Tarma",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Asistencia Administrativa",
          "Enfermeria Tecnica",
          "Farmacia Tecnica"
        ]
      }
    ],
    "id": 73
  },
  {
    "nombre": "IES PRIVADO SANTA MARIA MAZZARELLO",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Lambayeque",
        "distrito": "Chiclayo",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Enfermeria Tecnica",
          "Farmacia Tecnica"
        ]
      }
    ],
    "id": 74
  },
  {
    "nombre": "IES PRIVADO SERGIO BERNALES",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Lima",
        "distrito": "Jesus Maria",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Enfermeria Tecnica",
          "Farmacia Tecnica",
          "Fisioterapia Y Rehabilitacion"
        ]
      }
    ],
    "id": 75
  },
  {
    "nombre": "IES PRIVADO SERGIO BERNALES GARCIA",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Lima",
        "distrito": "San Vicente De Cañete",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Enfermeria Tecnica",
          "Farmacia Tecnica"
        ]
      }
    ],
    "id": 76
  },
  {
    "nombre": "IES PRIVADO SERGIO BERNALES GARCIA DE HUARAL",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Lima",
        "distrito": "Huaral",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Enfermeria Tecnica",
          "Farmacia Tecnica"
        ]
      }
    ],
    "id": 77
  },
  {
    "nombre": "IES PRIVADO SIGNOS DE FE",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Cusco",
        "distrito": "Santa Ana",
        "modalidades": [
          "Presencial",
          "Semipresencial"
        ],
        "programas": [
          "Contabilidad",
          "Gestion Administrativa",
          "Marketing",
          "Procesos En Seguridad, Salud En El Trabajo Y Medio Ambiente",
          "Produccion Agropecuaria"
        ]
      }
    ],
    "id": 78
  },
  {
    "nombre": "IES PRIVADO SINERGIA",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Ayacucho",
        "distrito": "Ayacucho",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Empresas",
          "Contabilidad"
        ]
      }
    ],
    "id": 79
  },
  {
    "nombre": "IES PRIVADO TECNOTRONIC",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Puno",
        "distrito": "Juliaca",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Negocios Bancarios Y Financieros",
          "Arquitectura De Plataformas Y Servicios De Tecnologias De Informacion",
          "Contabilidad"
        ]
      }
    ],
    "id": 80
  },
  {
    "nombre": "IES PRIVADO TECSUP N° 1",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "La Libertad",
        "distrito": "Victor Larco Herrera",
        "modalidades": [
          "Presencial",
          "Semipresencial"
        ],
        "programas": [
          "Administracion Y Emprendimiento En Negocios Digitales",
          "Diseño Y Desarrollo De Software",
          "Gestion Y Mantenimiento De Maquinaria Pesada",
          "Marketing Digital Analitico",
          "Tecnologia De La Produccion",
          "Tecnologia Mecanica Electrica"
        ]
      },
      {
        "region": "Lima",
        "distrito": "Santa Anita",
        "modalidades": [
          "Presencial",
          "Semipresencial"
        ],
        "programas": [
          "Administracion De Redes Y Comunicaciones Con Mencion En Virtualizacion Y Seguridad Informatica",
          "Avionica Y Mecanica Aeronautica",
          "Big Data Y Ciencia De Datos",
          "Diseño Industrial",
          "Diseño Y Desarrollo De Simuladores Y Videojuegos",
          "Diseño Y Desarrollo De Software",
          "Electricidad Industrial Con Mencion En Sistemas Electricos De Potencia",
          "Electronica Y Automatizacion Industrial",
          "Gestion De Seguridad Y Salud En El Trabajo",
          "Gestion Y Mantenimiento De Maquinaria Pesada",
          "Mantenimiento Y Gestion De Plantas Industriales",
          "Marketing Digital Analitico",
          "Mecatronica Industrial",
          "Mecatronica Y Gestion Automotriz",
          "Operaciones Mineras",
          "Procesos Quimicos Y Metalurgicos",
          "Produccion Y Gestion Industrial"
        ]
      }
    ],
    "id": 81
  },
  {
    "nombre": "IES PRIVADO TECSUP N° 2",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Arequipa",
        "distrito": "Jose Luis Bustamante Y Rivero",
        "modalidades": [
          "Presencial",
          "Semipresencial"
        ],
        "programas": [
          "Administracion De Redes Y Comunicaciones Con Mencion En Virtualizacion Y Seguridad Informatica",
          "Diseño Y Desarrollo De Software",
          "Electricidad Industrial Con Mencion En Sistemas Electricos De Potencia",
          "Electronica Y Automatizacion Industrial",
          "Gestion De Seguridad Y Salud En El Trabajo",
          "Gestion Y Mantenimiento De Maquinaria Pesada",
          "Mantenimiento Y Gestion De Plantas Industriales",
          "Marketing Digital Analitico",
          "Mecatronica Industrial",
          "Mecatronica Y Gestion Automotriz",
          "Operacion De Plantas De Procesamiento De Minerales",
          "Operaciones Mineras"
        ]
      }
    ],
    "id": 82
  },
  {
    "nombre": "IES PRIVADO TUINEN STAR",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Cusco",
        "distrito": "San Sebastian",
        "modalidades": [
          "Presencial",
          "Semipresencial"
        ],
        "programas": [
          "Contabilidad",
          "Gastronomia",
          "Guia Oficial De Turismo"
        ]
      },
      {
        "region": "Cusco",
        "distrito": "Wanchaq",
        "modalidades": [
          "Presencial",
          "Semipresencial"
        ],
        "programas": [
          "Gestion Administrativa"
        ]
      }
    ],
    "id": 83
  },
  {
    "nombre": "IES PRIVADO URUSAYHUA",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Cusco",
        "distrito": "Santa Ana",
        "modalidades": [
          "Presencial",
          "Semipresencial"
        ],
        "programas": [
          "Arquitectura De Plataformas Y Servicios De Tecnologias De Informacion",
          "Contabilidad",
          "Enfermeria Tecnica",
          "Gestion Administrativa",
          "Produccion Agropecuaria"
        ]
      }
    ],
    "id": 84
  },
  {
    "nombre": "IES PRIVADO VALLE GRANDE",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Lima",
        "distrito": "San Vicente De Cañete",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Gestion Agricola"
        ]
      }
    ],
    "id": 85
  },
  {
    "nombre": "IES PRIVADO WERNHER VON BRAUN",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Lima",
        "distrito": "Lince",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Desarrollo De Sistemas De Informacion Con Mencion En Procesos De Automatizacion",
          "Marketing Con Mencion En Entornos Digitales"
        ]
      }
    ],
    "id": 86
  },
  {
    "nombre": "IES PUBLICO ALTO HUALLAGA",
    "tipo": "Pública",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "San Martin",
        "distrito": "Tocache",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Arquitectura De Plataformas Y Servicios De Tecnologias De Informacion",
          "Asistencia Administrativa",
          "Farmacia Tecnica",
          "Produccion Agropecuaria"
        ]
      }
    ],
    "id": 87
  },
  {
    "nombre": "IES PUBLICO AUCARA",
    "tipo": "Pública",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Ayacucho",
        "distrito": "Aucara",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Enfermeria Tecnica",
          "Produccion Agropecuaria"
        ]
      }
    ],
    "id": 88
  },
  {
    "nombre": "IES PUBLICO BELLAVISTA",
    "tipo": "Pública",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "San Martin",
        "distrito": "Bellavista",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Construccion Civil",
          "Contabilidad",
          "Mecanica Automotriz",
          "Mecatronica Automotriz"
        ]
      }
    ],
    "id": 89
  },
  {
    "nombre": "IES PUBLICO CAP. FAP. JOSE ABELARDO QUIÑONES",
    "tipo": "Pública",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Tumbes",
        "distrito": "Tumbes",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Arquitectura De Plataformas Y Servicios De Tecnologia De La Informacion",
          "Asistencia Administrativa",
          "Contabilidad",
          "Electronica Industrial",
          "Enfermeria Tecnica",
          "Gestion Administrativa",
          "Guia Oficial De Turismo",
          "Laboratorio Clinico Y Anatomia Patologica",
          "Mecanica De Produccion Industrial",
          "Mecatronica Automotriz"
        ]
      }
    ],
    "id": 90
  },
  {
    "nombre": "IES PUBLICO CHANCAY",
    "tipo": "Pública",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Lima",
        "distrito": "Chancay",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Contabilidad",
          "Desarrollo De Sistemas De Informacion"
        ]
      }
    ],
    "id": 91
  },
  {
    "nombre": "IES PUBLICO CLORINDA MATTO DE TURNER",
    "tipo": "Pública",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Cusco",
        "distrito": "Calca",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Enfermeria Tecnica",
          "Guia Oficial De Turismo",
          "Mecatronica Automotriz"
        ]
      }
    ],
    "id": 92
  },
  {
    "nombre": "IES PUBLICO CURAHUASI",
    "tipo": "Pública",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Apurimac",
        "distrito": "Curahuasi",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Enfermeria Tecnica",
          "Guia Oficial De Turismo",
          "Industrias De Alimentos Y Bebidas",
          "Produccion Agropecuaria"
        ]
      }
    ],
    "id": 93
  },
  {
    "nombre": "IES PUBLICO DE CRUCERO",
    "tipo": "Pública",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Puno",
        "distrito": "Crucero",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Gestion Administrativa"
        ]
      }
    ],
    "id": 94
  },
  {
    "nombre": "IES PUBLICO DE YUNGUYO",
    "tipo": "Pública",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Puno",
        "distrito": "Yunguyo",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Arquitectura De Plataformas Y Servicios De Tecnologias De La Informacion",
          "Enfermeria Tecnica"
        ]
      }
    ],
    "id": 95
  },
  {
    "nombre": "IES PUBLICO FRANCISCO DE PAULA GONZALES VIGIL",
    "tipo": "Pública",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Tacna",
        "distrito": "Alto De La Alianza",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Arquitectura De Plataformas Y Servicios De Tecnologias De La Informacion",
          "Asistencia Administrativa",
          "Construccion Civil",
          "Contabilidad",
          "Electricidad Industrial",
          "Electronica Industrial",
          "Mecanica De Produccion Industrial",
          "Mecatronica Automotriz",
          "Produccion Agropecuaria"
        ]
      }
    ],
    "id": 96
  },
  {
    "nombre": "IES PUBLICO HECTOR VASQUEZ JIMENEZ",
    "tipo": "Pública",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "La Libertad",
        "distrito": "Cachicadan",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Enfermeria Tecnica"
        ]
      }
    ],
    "id": 97
  },
  {
    "nombre": "IES PUBLICO HUANDO",
    "tipo": "Pública",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Lima",
        "distrito": "Huaral",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Negocios Internacionales",
          "Industrias Alimentarias",
          "Produccion Agropecuaria"
        ]
      }
    ],
    "id": 98
  },
  {
    "nombre": "IES PUBLICO HUANTA",
    "tipo": "Pública",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Ayacucho",
        "distrito": "Huanta",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Diseño Y Programacion Web",
          "Enfermeria Tecnica",
          "Industrias De Alimentos Y Bebidas",
          "Mecatronica Automotriz",
          "Produccion Agropecuaria"
        ]
      }
    ],
    "id": 99
  },
  {
    "nombre": "IES PUBLICO IBERIA-TAHUAMANU",
    "tipo": "Pública",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Madre De Dios",
        "distrito": "Iberia",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Manejo Forestal",
          "Produccion Agropecuaria"
        ]
      }
    ],
    "id": 100
  },
  {
    "nombre": "IES PUBLICO JOAQUIN REATEGUI MEDINA",
    "tipo": "Pública",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Loreto",
        "distrito": "Nauta",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Arquitectura De Plataformas Y Servicios De Tecnologias De Informacion",
          "Asistencia Administrativa",
          "Contabilidad",
          "Enfermeria Tecnica",
          "Guia Oficial De Turismo",
          "Produccion Agropecuaria"
        ]
      }
    ],
    "id": 101
  },
  {
    "nombre": "IES PUBLICO JOSE CARLOS MARIATEGUI",
    "tipo": "Pública",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Moquegua",
        "distrito": "Moquegua",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Produccion Agropecuaria"
        ]
      },
      {
        "region": "Moquegua",
        "distrito": "Samegua",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Arquitectura De Plataformas Y Servicios De Tecnologias De La Informacion",
          "Asistencia De Direccion Y Gerencia",
          "Construccion Civil",
          "Contabilidad",
          "Electronica Industrial",
          "Enfermeria Tecnica",
          "Laboratorio Clinico Y Anatomia Patologica",
          "Mecanica De Produccion Industrial",
          "Mecatronica Automotriz",
          "Produccion Agropecuaria"
        ]
      }
    ],
    "id": 102
  },
  {
    "nombre": "IES PUBLICO JULI",
    "tipo": "Pública",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Puno",
        "distrito": "Juli",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Arquitectura De Plataformas Y Servicios De Tecnologias De Informacion",
          "Contabilidad",
          "Desarrollo Pesquero Y Acuicola",
          "Enfermeria Tecnica",
          "Gestion Administrativa",
          "Produccion Agropecuaria"
        ]
      }
    ],
    "id": 103
  },
  {
    "nombre": "IES PUBLICO KIMBIRI",
    "tipo": "Pública",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Cusco",
        "distrito": "Kimbiri",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Construccion Civil",
          "Enfermeria Tecnica",
          "Produccion Agropecuaria"
        ]
      }
    ],
    "id": 104
  },
  {
    "nombre": "IES PUBLICO LA SALLE",
    "tipo": "Pública",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Cusco",
        "distrito": "Urubamba",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Servicios De Hosteleria Y Restaurantes",
          "Contabilidad",
          "Desarrollo De Sistemas De Informacion",
          "Guia Oficial De Turismo",
          "Industrias De Alimentos Y Bebidas",
          "Produccion Agropecuaria"
        ]
      }
    ],
    "id": 105
  },
  {
    "nombre": "IES PUBLICO LUIS FELIPE DE LAS CASAS GRIEVE",
    "tipo": "Pública",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Ica",
        "distrito": "Marcona",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Arquitectura De Plataformas Y Servicios De Tecnologias De La Informacion",
          "Enfermeria Tecnica",
          "Mecanica De Produccion Industrial",
          "Mecatronica Automotriz"
        ]
      }
    ],
    "id": 106
  },
  {
    "nombre": "IES PUBLICO MANUEL ANTONIO HIERRO POZO",
    "tipo": "Pública",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Ayacucho",
        "distrito": "Ayacucho",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Redes Y Comunicaciones",
          "Electricidad Industrial",
          "Gestion Administrativa",
          "Mecatronica Automotriz"
        ]
      }
    ],
    "id": 107
  },
  {
    "nombre": "IES PUBLICO NICANOR MUJICA ALVAREZ CALDERON",
    "tipo": "Pública",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Lima",
        "distrito": "Matucana",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Produccion Agropecuaria"
        ]
      }
    ],
    "id": 108
  },
  {
    "nombre": "IES PUBLICO NUEVA ESPERANZA",
    "tipo": "Pública",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "La Libertad",
        "distrito": "La Esperanza",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Arquitectura De Plataformas Y Servicios De Tecnologias De Informacion",
          "Construccion Civil",
          "Contabilidad",
          "Electricidad Industrial",
          "Electronica Industrial",
          "Mecanica De Produccion Industrial",
          "Mecatronica Automotriz",
          "Quimica Industrial"
        ]
      }
    ],
    "id": 109
  },
  {
    "nombre": "IES PUBLICO OTUZCO",
    "tipo": "Pública",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "La Libertad",
        "distrito": "Otuzco",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Contabilidad",
          "Enfermeria Tecnica",
          "Produccion Agropecuaria"
        ]
      }
    ],
    "id": 110
  },
  {
    "nombre": "IES PUBLICO PADRE ABAD",
    "tipo": "Pública",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Ucayali",
        "distrito": "Padre Abad",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Desarrollo De Sistemas De Informacion",
          "Enfermeria Tecnica"
        ]
      }
    ],
    "id": 111
  },
  {
    "nombre": "IES PUBLICO PALPA",
    "tipo": "Pública",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Ica",
        "distrito": "Rio Grande",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Arquitectura De Plataformas Y Servicios De Tecnologias De Informacion",
          "Enfermeria Tecnica",
          "Guia Oficial De Turismo",
          "Mecatronica Automotriz",
          "Produccion Agropecuaria"
        ]
      }
    ],
    "id": 112
  },
  {
    "nombre": "IES PUBLICO PASCO",
    "tipo": "Pública",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Pasco",
        "distrito": "Yanacancha",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Arquitectura De Plataformas Y Servicios De Tecnologias De Informacion",
          "Asistencia Administrativa",
          "Electronica Industrial",
          "Enfermeria Tecnica",
          "Farmacia Tecnica",
          "Guia Oficial De Turismo",
          "Mecatronica Automotriz"
        ]
      }
    ],
    "id": 113
  },
  {
    "nombre": "IES PUBLICO PEDRO VILCAPAZA",
    "tipo": "Pública",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Puno",
        "distrito": "Azangaro",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Arquitectura De Plataformas Y Servicios De Tecnologias De Informacion",
          "Contabilidad",
          "Enfermeria Tecnica",
          "Industrias De Alimentos Y Bebidas",
          "Produccion Agropecuaria"
        ]
      }
    ],
    "id": 114
  },
  {
    "nombre": "IES PUBLICO PERU - JAPON",
    "tipo": "Pública",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Amazonas",
        "distrito": "Chachapoyas",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Arquitectura De Plataformas Y Servicios De Tecnologias De La Informacion",
          "Asistencia Administrativa",
          "Electronica Industrial",
          "Enfermeria Tecnica",
          "Laboratorio Clinico Y Anatomia Patologica",
          "Mecatronica Automotriz",
          "Produccion Agropecuaria"
        ]
      }
    ],
    "id": 115
  },
  {
    "nombre": "IES PUBLICO PERU COREA DEL SUR",
    "tipo": "Pública",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Ayacucho",
        "distrito": "Huancapi",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Enfermeria Tecnica",
          "Produccion Agropecuaria"
        ]
      }
    ],
    "id": 116
  },
  {
    "nombre": "IES PUBLICO REPUBLICA FEDERAL DE ALEMANIA",
    "tipo": "Pública",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Lambayeque",
        "distrito": "Chiclayo",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Empresas",
          "Arquitectura De Plataformas Y Servicios De Tecnologias De La Informacion",
          "Contabilidad",
          "Electricidad Industrial",
          "Electronica Industrial",
          "Enfermeria Tecnica",
          "Mecanica De Produccion Industrial",
          "Mecatronica Automotriz"
        ]
      }
    ],
    "id": 117
  },
  {
    "nombre": "IES PUBLICO RICARDO RAMOS PLATA",
    "tipo": "Pública",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Piura",
        "distrito": "Sechura",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Arquitectura De Plataformas Y Servicios De Tecnologias De La Informacion",
          "Desarrollo Pesquero Y Acuicola",
          "Enfermeria Tecnica",
          "Farmacia Tecnica"
        ]
      }
    ],
    "id": 118
  },
  {
    "nombre": "IES PUBLICO RICARDO SALINAS VARA",
    "tipo": "Pública",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Huanuco",
        "distrito": "Jesus",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Enfermeria Tecnica",
          "Produccion Agropecuaria"
        ]
      }
    ],
    "id": 119
  },
  {
    "nombre": "IES PUBLICO SIMON BOLIVAR",
    "tipo": "Pública",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Callao",
        "distrito": "Bellavista",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Empresas",
          "Contabilidad",
          "Desarrollo De Sistemas De Informacion",
          "Electricidad Industrial",
          "Electronica Industrial",
          "Enfermeria Tecnica",
          "Tecnologia De Analisis Quimico"
        ]
      }
    ],
    "id": 120
  },
  {
    "nombre": "IES PUBLICO SIMON SANCHEZ REYES",
    "tipo": "Pública",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "La Libertad",
        "distrito": "Mollebamba",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Arquitectura De Plataformas Y Servicios De Tecnologias De Informacion",
          "Produccion Agropecuaria"
        ]
      }
    ],
    "id": 121
  },
  {
    "nombre": "IES PUBLICO SULLANA",
    "tipo": "Pública",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Piura",
        "distrito": "Sullana",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Construccion Civil",
          "Contabilidad",
          "Diseño Y Programacion Web",
          "Enfermeria Tecnica",
          "Industrias De Alimentos Y Bebidas",
          "Mecanica De Produccion Industrial",
          "Mecatronica Automotriz",
          "Produccion Agropecuaria"
        ]
      }
    ],
    "id": 122
  },
  {
    "nombre": "IES PUBLICO TRUJILLO",
    "tipo": "Pública",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "La Libertad",
        "distrito": "Trujillo",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Asistencia Administrativa",
          "Contabilidad",
          "Diseño Y Programacion Web",
          "Enfermeria Tecnica",
          "Guia Oficial De Turismo",
          "Laboratorio Clinico Y Anatomia Patologica",
          "Marketing"
        ]
      }
    ],
    "id": 123
  },
  {
    "nombre": "IES PUBLICO TUPAC AMARU",
    "tipo": "Pública",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Cusco",
        "distrito": "San Sebastian",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Servicios De Hosteleria Y Restaurantes",
          "Contabilidad",
          "Desarrollo De Sistemas De Informacion",
          "Electricidad Industrial",
          "Electronica Industrial",
          "Enfermeria Tecnica",
          "Guia Oficial De Turismo",
          "Laboratorio Clinico Y Anatomia Patologica",
          "Mecanica De Produccion Industrial",
          "Mecatronica Automotriz"
        ]
      }
    ],
    "id": 124
  },
  {
    "nombre": "IES PUBLICO VICTOR ALVAREZ HUAPAYA",
    "tipo": "Pública",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Ayacucho",
        "distrito": "San Juan Bautista",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Arquitectura De Plataformas Y Servicios De Tecnologias De Informacion",
          "Construccion Civil",
          "Contabilidad",
          "Enfermeria Tecnica",
          "Guia Oficial De Turismo",
          "Produccion Agropecuaria"
        ]
      }
    ],
    "id": 125
  },
  {
    "nombre": "IES TECNOLOGICO DE LAS FUERZAS ARMADAS",
    "tipo": "Pública",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Lima",
        "distrito": "Rimac",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Arquitectura De Plataformas Y Servicios De Tecnologias De Informacion",
          "Construccion Civil",
          "Diseño De Administracion Hotelera",
          "Diseño De Sistemas De Informacion",
          "Electronica Industrial",
          "Explotacion Minera",
          "Geodesia Y Topografia",
          "Industrias De Alimentos Y Bebidas",
          "Manejo Forestal",
          "Mantenimiento De Maquinaria Industrial",
          "Mecanica De Produccion Industrial",
          "Mecatronica Automotriz"
        ]
      }
    ],
    "id": 126
  },
  {
    "nombre": "SERVICIO NACIONAL DE ADIESTRAMIENTO EN TRABAJO INDUSTRIAL - SENATI",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR",
    "sedes": [
      {
        "region": "Huanuco",
        "distrito": "Huanuco",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Empresas",
          "Diseño Grafico Digital",
          "Diseño Y Gestion De Moda",
          "Electricidad Industrial",
          "Ingenieria De Software Con Inteligencia Artificial",
          "Mecanica De Vehiculos Y Equipos Menores",
          "Mecatronica Automotriz",
          "Redes Y Seguridad Informatica",
          "Seguridad Industrial Y Prevencion De Riesgos"
        ]
      },
      {
        "region": "La Libertad",
        "distrito": "La Esperanza",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Diseño Y Gestion De Moda"
        ]
      },
      {
        "region": "La Libertad",
        "distrito": "Trujillo",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Empresas",
          "Diseño Grafico Digital",
          "Ingenieria De Software Con Inteligencia Artificial",
          "Marketing Y Gestion Comercial"
        ]
      },
      {
        "region": "Lambayeque",
        "distrito": "Chiclayo",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Empresas",
          "Administracion De Negocios Internacionales",
          "Administracion Industrial",
          "Administracion Turistica",
          "Agroindustria",
          "Climatizacion Y Refrigeracion Industrial",
          "Diseño Grafico Digital",
          "Diseño Y Desarrollo De Videojuegos Y Realidad Aumentada",
          "Diseño Y Gestion De Moda",
          "Electricidad Industrial",
          "Electrotecnia Industrial Y Energias Renovables",
          "Estructuras Y Construcciones Metalicas",
          "Informatica Y Desarrollo De Aplicaciones Web",
          "Ingenieria De Ciberseguridad",
          "Ingenieria De Software Con Inteligencia Artificial",
          "Ingenieria De Soporte De Ti",
          "Instrumentacion Y Control De Procesos Industriales",
          "Marketing Y Gestion Comercial",
          "Mecanica De Produccion",
          "Mecanico Automotriz",
          "Mecanico De Mantenimiento",
          "Mecatronica Automotriz",
          "Mecatronica De Maquinaria Agricola",
          "Mecatronica Industrial",
          "Procesamiento Industrial De Alimentos",
          "Redes Y Seguridad Informatica",
          "Seguridad Industrial Y Prevencion De Riesgos",
          "Tecnologia De Procesos De Produccion De Prendas De Vestir"
        ]
      },
      {
        "region": "Lima",
        "distrito": "Cercado De Lima",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Empresas",
          "Administracion Industrial",
          "Administracion Logistica",
          "Administracion Turistica",
          "Desarrollo De Software",
          "Diseño Grafico Digital",
          "Diseño Y Desarrollo De Videojuegos Y Realidad Aumentada",
          "Ingenieria De Ciberseguridad",
          "Ingenieria De Software Con Inteligencia Artificial",
          "Ingenieria De Soporte De Ti",
          "Redes Y Seguridad Informatica",
          "Soporte Y Mantenimiento De Equipos De Computacion"
        ]
      },
      {
        "region": "Lima",
        "distrito": "Huaura",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion Industrial",
          "Administracion Logistica",
          "Desarrollo De Software",
          "Diseño Grafico Digital",
          "Electricidad Industrial",
          "Ingenieria De Software Con Inteligencia Artificial",
          "Mecanico Automotriz",
          "Mecanico De Mantenimiento",
          "Soporte Y Mantenimiento De Equipos De Computacion"
        ]
      },
      {
        "region": "Lima",
        "distrito": "Independencia",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Empresas",
          "Administracion De Negocios Internacionales",
          "Administracion De Sistemas De Informacion",
          "Administracion Industrial",
          "Administracion Logistica",
          "Analista De Calidad Textil",
          "Climatizacion Y Refrigeracion Industrial",
          "Cocina Peruana E Internacional",
          "Control De Calidad Y Procesos De La Industria Alimentaria",
          "Desarrollo De Software",
          "Diseño De Estructuras Metalicas Y Modelado Bim",
          "Diseño Grafico",
          "Diseño Grafico Digital",
          "Diseño Y Desarrollo De Maquinas",
          "Diseño Y Desarrollo De Videojuegos Y Realidad Aumentada",
          "Diseño Y Desarrollo Textil",
          "Diseño Y Gestion De Joyeria",
          "Diseño Y Gestion De La Moda",
          "Diseño Y Produccion De Animacion Digital",
          "Electricidad Industrial",
          "Electronica Y Automatizacion Industrial",
          "Estructuras Y Construcciones Metalicas",
          "Informatica Y Desarrollo De Aplicaciones Web",
          "Ingenieria De Ciberseguridad",
          "Ingenieria De Ciencia De Datos E Inteligencia Artificial",
          "Ingenieria De Cloud Computing Y Data Center",
          "Ingenieria De Industrias Alimentarias",
          "Ingenieria De Mantenimiento Industrial",
          "Ingenieria De Produccion Industrial",
          "Ingenieria De Software Con Inteligencia Artificial",
          "Ingenieria De Soporte De Ti",
          "Ingenieria De Tecnologias De La Informacion Y Comunicacion",
          "Ingenieria Mecatronica",
          "Instrumentacion Y Control De Procesos Industriales",
          "Mantenimiento De Maquinaria Pesada Para Construccion",
          "Mantenimiento De Plantas Industriales",
          "Marketing Y Gestion Comercial",
          "Mecanico Automotriz",
          "Mecanico De Mantenimiento",
          "Mecatronica Automotriz",
          "Mecatronica De Buses Y Camiones",
          "Mecatronica De Fabricacion Metalmecanica",
          "Mecatronica En La Industria De La Moda",
          "Mecatronica Industrial",
          "Mecatronica Textil",
          "Operaciones Industriales De Alimentos Y Bebidas",
          "Panaderia Y Pasteleria",
          "Procesamiento Industrial De Alimentos",
          "Procesos De La Industria Del Plastico",
          "Procesos De Produccion Textil",
          "Procesos Tecnologicos De Soldadura",
          "Produccion Grafica",
          "Redes Y Seguridad Informatica",
          "Seguridad Industrial Y Prevencion De Riesgos",
          "Soporte Y Mantenimiento De Equipos De Computacion",
          "Tintoreria Y Acabados Textiles"
        ]
      },
      {
        "region": "Lima",
        "distrito": "San Juan De Lurigancho",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Empresas",
          "Administracion Industrial",
          "Desarrollo De Software",
          "Diseño Grafico Digital",
          "Soporte Y Mantenimiento De Equipos De Computacion"
        ]
      },
      {
        "region": "Lima",
        "distrito": "San Martin De Porres",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Climatizacion Y Refrigeracion Industrial",
          "Cocina Peruana E Internacional",
          "Control De Calidad Y Procesos De La Industria Alimentaria",
          "Desarrollo De Software",
          "Diseño De Estructuras Metalicas Y Modelado Bim",
          "Diseño Grafico",
          "Diseño Grafico Digital",
          "Diseño Y Desarrollo De Maquinas",
          "Diseño Y Desarrollo De Videojuegos Y Realidad Aumentada",
          "Diseño Y Gestion De Joyeria",
          "Diseño Y Produccion De Animacion Digital",
          "Electricidad Industrial",
          "Electronica Y Automatizacion Industrial",
          "Estructuras Y Construcciones Metalicas",
          "Informatica Y Desarrollo De Aplicaciones Web",
          "Ingenieria De Ciberseguridad",
          "Ingenieria De Cloud Computing Y Data Center",
          "Ingenieria De Software Con Inteligencia Artificial",
          "Ingenieria De Soporte De Ti",
          "Instrumentacion Y Control De Procesos Industriales",
          "Mantenimiento De Maquinaria Pesada Para Construccion",
          "Mantenimiento De Plantas Industriales",
          "Mecanico Automotriz",
          "Mecanico De Mantenimiento",
          "Mecatronica Automotriz",
          "Mecatronica De Buses Y Camiones",
          "Mecatronica De Fabricacion Metalmecanica",
          "Mecatronica Industrial",
          "Operaciones Industriales De Alimentos Y Bebidas",
          "Panaderia Y Pasteleria",
          "Procesamiento Industrial De Alimentos",
          "Procesos De La Industria Del Plastico",
          "Procesos Tecnologicos De Soldadura",
          "Produccion Grafica",
          "Redes Y Seguridad Informatica",
          "Soporte Y Mantenimiento De Equipos De Computacion"
        ]
      },
      {
        "region": "Lima",
        "distrito": "San Vicente De Cañete",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion Industrial",
          "Diseño Grafico Digital",
          "Electricidad Industrial",
          "Mecanico Automotriz",
          "Mecanico De Mantenimiento",
          "Seguridad Industrial Y Prevencion De Riesgos"
        ]
      },
      {
        "region": "Lima",
        "distrito": "Surquillo",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Empresas",
          "Administracion De Negocios Internacionales",
          "Administracion Turistica",
          "Control De Calidad Y Procesos De La Industria Alimentaria",
          "Desarrollo De Software",
          "Diseño Grafico Digital",
          "Electricidad Industrial",
          "Electronica Y Automatizacion Industrial",
          "Quimica Industrial",
          "Seguridad Industrial Y Prevencion De Riesgos",
          "Tecnologias Ambientales",
          "Trade Marketing Y Visual Merchandising"
        ]
      },
      {
        "region": "Lima",
        "distrito": "Ventanilla",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion Industrial",
          "Administracion Logistica",
          "Desarrollo De Software",
          "Electricidad Industrial",
          "Ingenieria De Soporte De Ti",
          "Mecanico Automotriz",
          "Mecanico De Mantenimiento",
          "Soporte Y Mantenimiento De Equipos De Computacion"
        ]
      },
      {
        "region": "Lima",
        "distrito": "Villa El Salvador",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Empresas",
          "Administracion Industrial",
          "Administracion Logistica",
          "Desarrollo De Software",
          "Diseño Grafico Digital",
          "Electricidad Industrial",
          "Estructuras Y Construcciones Metalicas",
          "Ingenieria De Software Con Inteligencia Artificial",
          "Ingenieria De Soporte De Ti",
          "Mecanico Automotriz",
          "Mecanico De Mantenimiento",
          "Procesos Tecnologicos De Soldadura",
          "Soporte Y Mantenimiento De Equipos De Computacion"
        ]
      },
      {
        "region": "Loreto",
        "distrito": "Iquitos",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Empresas",
          "Administracion De Negocios Internacionales",
          "Administracion Industrial",
          "Diseño Grafico Digital",
          "Electricidad Industrial",
          "Guia Oficial De Turismo",
          "Ingenieria De Software Con Inteligencia Artificial",
          "Mecanico Automotriz",
          "Mecanico De Mantenimiento",
          "Mecatronica Automotriz",
          "Redes Y Seguridad Informatica"
        ]
      },
      {
        "region": "Loreto",
        "distrito": "Yurimaguas",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Empresas",
          "Ingenieria De Soporte De Ti",
          "Mecanico Automotriz"
        ]
      },
      {
        "region": "Moquegua",
        "distrito": "Ilo",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Empresas",
          "Administracion Industrial",
          "Electricidad Industrial",
          "Ingenieria De Software Con Inteligencia Artificial",
          "Mecanico De Mantenimiento",
          "Seguridad Industrial Y Prevencion De Riesgos",
          "Soldador Universal"
        ]
      },
      {
        "region": "Piura",
        "distrito": "Paita",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Empresas",
          "Administracion De Negocios Internacionales",
          "Administracion Industrial",
          "Administracion Logistica",
          "Climatizacion Y Refrigeracion Industrial",
          "Electricidad Industrial",
          "Ingenieria De Software Con Inteligencia Artificial",
          "Redes Y Seguridad Informatica",
          "Seguridad Industrial Y Prevencion De Riesgos"
        ]
      },
      {
        "region": "Piura",
        "distrito": "Pariñas",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Empresas",
          "Administracion Industrial",
          "Administracion Logistica",
          "Cocina Peruana E Internacional",
          "Diseño Grafico Digital",
          "Electricidad Industrial",
          "Ingenieria De Software Con Inteligencia Artificial",
          "Instrumentacion Y Control De Procesos Industriales",
          "Mantenimiento De Plantas Industriales",
          "Mecanico Automotriz",
          "Mecatronica Automotriz",
          "Seguridad Industrial Y Prevencion De Riesgos",
          "Soldador Universal"
        ]
      },
      {
        "region": "Piura",
        "distrito": "Piura",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Empresas",
          "Administracion De Negocios Internacionales",
          "Administracion Industrial",
          "Climatizacion Y Refrigeracion Industrial",
          "Diseño Grafico Digital",
          "Diseño Y Gestion De Moda",
          "Electricidad Industrial",
          "Electronica Y Automatizacion Industrial",
          "Informatica Y Desarrollo De Aplicaciones Web",
          "Ingenieria De Ciberseguridad",
          "Ingenieria De Software Con Inteligencia Artificial",
          "Instrumentacion Y Control De Procesos Industriales",
          "Marketing Y Gestion Comercial",
          "Mecanico Automotriz",
          "Mecanico De Construcciones Metalicas",
          "Mecanico De Mantenimiento",
          "Mecatronica Automotriz",
          "Mecatronica Industrial",
          "Redes Y Seguridad Informatica",
          "Seguridad Industrial Y Prevencion De Riesgos",
          "Soldador Universal",
          "Soporte Y Mantenimiento De Equipos De Computacion"
        ]
      },
      {
        "region": "Piura",
        "distrito": "Sechura",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Empresas",
          "Administracion Industrial",
          "Mecanica De Vehiculos Y Equipos Menores",
          "Mecanico Automotriz",
          "Mecanico De Mantenimiento",
          "Seguridad Industrial Y Prevencion De Riesgos"
        ]
      },
      {
        "region": "Piura",
        "distrito": "Sullana",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Empresas",
          "Administracion De Negocios Internacionales",
          "Administracion Industrial",
          "Agroindustria",
          "Diseño Grafico Digital",
          "Electricidad Industrial",
          "Ingenieria De Ciberseguridad",
          "Seguridad Industrial Y Prevencion De Riesgos",
          "Tecnologias Ambientales"
        ]
      },
      {
        "region": "Tacna",
        "distrito": "Gregorio Albarracin",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Empresas",
          "Diseño Grafico Digital",
          "Ingenieria De Ciberseguridad",
          "Ingenieria De Software Con Inteligencia Artificial",
          "Marketing Y Gestion Comercial",
          "Seguridad Industrial Y Prevencion De Riesgos"
        ]
      },
      {
        "region": "Tacna",
        "distrito": "Tacna",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Empresas",
          "Electricidad Industrial",
          "Mecanico Automotriz",
          "Mecanico De Mantenimiento",
          "Mecatronica Automotriz",
          "Seguridad Industrial Y Prevencion De Riesgos",
          "Soldador Universal",
          "Tecnologia De Procesos De Produccion De Prendas De Vestir"
        ]
      },
      {
        "region": "Tumbes",
        "distrito": "Tumbes",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Empresas",
          "Administracion De Negocios Internacionales",
          "Administracion Industrial",
          "Administracion Logistica",
          "Electricidad Industrial",
          "Mecanico Automotriz",
          "Mecatronica Automotriz"
        ]
      },
      {
        "region": "Ucayali",
        "distrito": "Pucallpa",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Empresas",
          "Diseño Grafico Digital",
          "Diseño Y Gestion De Moda",
          "Electricidad Industrial",
          "Guia Oficial De Turismo",
          "Ingenieria De Software Con Inteligencia Artificial",
          "Mecanica De Vehiculos Y Equipos Menores",
          "Mecatronica Automotriz",
          "Redes Y Seguridad Informatica",
          "Seguridad Industrial Y Prevencion De Riesgos",
          "Soldador Universal"
        ]
      }
    ],
    "id": 127
  },
  {
    "nombre": "SERVICIO NACIONAL DE ADIESTRAMIENTO EN TRABAJO INDUSTRIAL - SENATI",
    "tipo": "Privada",
    "tipoIes": "INSTITUTO DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Amazonas",
        "distrito": "Cajaruro",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Empresas",
          "Electricidad Industrial",
          "Ingenieria De Software Con Inteligencia Artificial",
          "Mecanico Automotriz",
          "Mecatronica Automotriz"
        ]
      },
      {
        "region": "Amazonas",
        "distrito": "Chachapoyas",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Empresas",
          "Contabilidad",
          "Diseño De Estructuras Metalicas Y Modelado Bim",
          "Diseño Grafico Digital",
          "Guia Oficial De Turismo",
          "Ingenieria De Software Con Inteligencia Artificial"
        ]
      },
      {
        "region": "Ancash",
        "distrito": "Huaraz",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Empresas",
          "Administracion Industrial",
          "Contabilidad",
          "Diseño Grafico Digital",
          "Electricidad Industrial",
          "Ingenieria De Software Con Inteligencia Artificial",
          "Mecanico Automotriz",
          "Mecanico De Mantenimiento",
          "Mecatronica Automotriz",
          "Mecatronica De Motores Diesel",
          "Seguridad Industrial Y Prevencion De Riesgos"
        ]
      },
      {
        "region": "Ancash",
        "distrito": "Nuevo Chimbote",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Empresas",
          "Administracion Industrial",
          "Administracion Logistica",
          "Climatizacion Y Refrigeracion Industrial",
          "Contabilidad",
          "Diseño Grafico Digital",
          "Electricidad Industrial",
          "Estructuras Y Construcciones Metalicas",
          "Ingenieria De Ciberseguridad",
          "Ingenieria De Software Con Inteligencia Artificial",
          "Instrumentacion Y Control De Procesos Industriales",
          "Mantenimiento De Plantas Industriales",
          "Mecanico Automotriz",
          "Mecatronica Automotriz",
          "Mecatronica De Motores Diesel",
          "Mecatronica Industrial",
          "Procesos De La Industria Alimentaria Y Productos Hidrobiologicos",
          "Seguridad Industrial Y Prevencion De Riesgos"
        ]
      },
      {
        "region": "Apurimac",
        "distrito": "Abancay",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Empresas",
          "Administracion De Negocios Internacionales",
          "Administracion Industrial",
          "Computacion E Informatica",
          "Contabilidad",
          "Diseño Grafico Digital",
          "Diseño Y Gestion De Moda",
          "Electricidad Industrial",
          "Ingenieria De Software Con Inteligencia Artificial",
          "Mecanico Automotriz",
          "Mecanico De Mantenimiento"
        ]
      },
      {
        "region": "Apurimac",
        "distrito": "Andahuaylas",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Empresas",
          "Computacion E Informatica",
          "Electricidad Industrial",
          "Mecanico Automotriz",
          "Mecanico De Mantenimiento"
        ]
      },
      {
        "region": "Arequipa",
        "distrito": "Arequipa",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Empresas",
          "Administracion De Negocios Internacionales",
          "Administracion De Recursos Humanos",
          "Administracion Industrial",
          "Administracion Logistica",
          "Climatizacion Y Refrigeracion En Edificaciones",
          "Contabilidad",
          "Control De Calidad Y Procesos De La Industria Alimentaria",
          "Diseño De Estructuras Metalicas Y Modelado Bim",
          "Diseño Grafico Digital",
          "Diseño Y Desarrollo De Videojuegos Y Realidad Aumentada",
          "Diseño Y Gestion De Moda",
          "Electricidad Industrial",
          "Electronica Y Automatizacion Industrial",
          "Electrotecnia Industrial Y Energias Renovables",
          "Estructuras Y Construcciones Metalicas",
          "Guia Oficial De Turismo",
          "Informatica Y Desarrollo De Aplicaciones Web",
          "Ingenieria De Ciberseguridad",
          "Ingenieria De Cloud Computing Y Data Center",
          "Ingenieria De Software Con Inteligencia Artificial",
          "Ingenieria De Soporte De Ti",
          "Instrumentacion Y Control De Procesos Industriales",
          "Mantenimiento De Maquinaria Pesada",
          "Mantenimiento De Plantas Industriales",
          "Marketing Y Gestion Comercial",
          "Mecanica De Produccion",
          "Mecanico Automotriz",
          "Mecanico De Mantenimiento",
          "Mecatronica Automotriz",
          "Mecatronica De Fabricacion Metalmecanica",
          "Mecatronica Industrial",
          "Procesamiento Industrial De Alimentos",
          "Procesos Tecnologicos De Soldadura",
          "Redes Y Seguridad Informatica",
          "Seguridad Industrial Y Prevencion De Riesgos",
          "Tecnologia De Procesos De Produccion De Prendas De Vestir",
          "Tecnologias Ambientales"
        ]
      },
      {
        "region": "Arequipa",
        "distrito": "Mollendo",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Empresas",
          "Administracion Industrial",
          "Contabilidad",
          "Ingenieria De Software Con Inteligencia Artificial",
          "Mecanico De Mantenimiento",
          "Seguridad Industrial Y Prevencion De Riesgos"
        ]
      },
      {
        "region": "Ayacucho",
        "distrito": "Ayacucho",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Empresas",
          "Computacion E Informatica",
          "Contabilidad",
          "Diseño Grafico Digital",
          "Electricidad Industrial",
          "Ingenieria De Software Con Inteligencia Artificial",
          "Mecanica De Vehiculos Y Equipos Menores",
          "Mecanico Automotriz",
          "Mecanico De Mantenimiento",
          "Mecatronica Automotriz"
        ]
      },
      {
        "region": "Cajamarca",
        "distrito": "Baños Del Inca",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Empresas",
          "Administracion De Recursos Humanos",
          "Administracion Industrial",
          "Contabilidad",
          "Diseño Grafico Digital",
          "Electricidad Industrial",
          "Ingenieria De Ciberseguridad",
          "Ingenieria De Software Con Inteligencia Artificial",
          "Mecanico Automotriz",
          "Mecanico De Mantenimiento",
          "Mecanico De Maquinaria Pesada",
          "Mecatronica Automotriz",
          "Seguridad Industrial Y Prevencion De Riesgos"
        ]
      },
      {
        "region": "Cajamarca",
        "distrito": "Jaen",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Empresas",
          "Contabilidad",
          "Diseño Grafico Digital",
          "Electricidad Industrial",
          "Ingenieria De Software Con Inteligencia Artificial",
          "Mecatronica Automotriz"
        ]
      },
      {
        "region": "Callao",
        "distrito": "Ventanilla",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Mecanica De Vehiculos Y Equipos Menores",
          "Mecatronica Automotriz",
          "Seguridad Industrial Y Prevencion De Riesgos"
        ]
      },
      {
        "region": "Cusco",
        "distrito": "Cusco",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Empresas",
          "Administracion De Negocios Internacionales",
          "Administracion Industrial",
          "Computacion E Informatica",
          "Diseño Grafico Digital",
          "Diseño Y Gestion De Moda",
          "Electricidad Industrial",
          "Guia Oficial De Turismo",
          "Ingenieria De Ciberseguridad",
          "Ingenieria De Software Con Inteligencia Artificial",
          "Ingenieria De Soporte De Ti",
          "Marketing Y Gestion Comercial",
          "Mecanico Automotriz",
          "Mecanico De Construcciones Metalicas",
          "Mecanico De Mantenimiento",
          "Mecatronica Automotriz",
          "Procesamiento Industrial De Alimentos",
          "Seguridad Industrial Y Prevencion De Riesgos",
          "Tecnologia De Procesos De Produccion De Prendas De Vestir"
        ]
      },
      {
        "region": "Huancavelica",
        "distrito": "Huancavelica",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Empresas",
          "Computacion E Informatica",
          "Contabilidad",
          "Electricidad Industrial",
          "Ingenieria De Software Con Inteligencia Artificial",
          "Mecanico Automotriz",
          "Mecatronica Automotriz",
          "Seguridad Industrial Y Prevencion De Riesgos"
        ]
      },
      {
        "region": "Huanuco",
        "distrito": "Huanuco",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Contabilidad"
        ]
      },
      {
        "region": "Ica",
        "distrito": "Chincha Baja",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Empresas",
          "Administracion De Negocios Internacionales",
          "Administracion Industrial",
          "Computacion E Informatica",
          "Contabilidad",
          "Diseño Grafico Digital",
          "Diseño Y Gestion De Moda",
          "Electricidad Industrial",
          "Ingenieria De Software Con Inteligencia Artificial",
          "Mecanico De Mantenimiento",
          "Procesos Tecnologicos De Soldadura",
          "Seguridad Industrial Y Prevencion De Riesgos"
        ]
      },
      {
        "region": "Ica",
        "distrito": "Pisco",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Empresas",
          "Administracion Industrial",
          "Cocina Peruana E Internacional",
          "Computacion E Informatica",
          "Contabilidad",
          "Diseño Grafico Digital",
          "Electricidad Industrial",
          "Estructuras Y Construcciones Metalicas",
          "Guia Oficial De Turismo",
          "Ingenieria De Ciberseguridad",
          "Ingenieria De Software Con Inteligencia Artificial",
          "Mecanico Automotriz",
          "Mecanico De Mantenimiento",
          "Mecatronica Automotriz",
          "Mecatronica Industrial",
          "Seguridad Industrial Y Prevencion De Riesgos"
        ]
      },
      {
        "region": "Ica",
        "distrito": "Subtanjalla",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Empresas",
          "Administracion Industrial",
          "Computacion E Informatica",
          "Contabilidad",
          "Diseño Grafico Digital",
          "Electricidad Industrial",
          "Ingenieria De Ciberseguridad",
          "Ingenieria De Software Con Inteligencia Artificial",
          "Mecanico Automotriz",
          "Mecanico De Mantenimiento",
          "Mecatronica Automotriz",
          "Seguridad Industrial Y Prevencion De Riesgos"
        ]
      },
      {
        "region": "Junin",
        "distrito": "Huancayo",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Empresas",
          "Administracion De Negocios Internacionales",
          "Administracion De Recursos Humanos",
          "Contabilidad",
          "Diseño Grafico Digital",
          "Diseño Y Gestion De Moda",
          "Electricidad Industrial",
          "Ingenieria De Ciberseguridad",
          "Ingenieria De Software Con Inteligencia Artificial",
          "Mecanico Automotriz",
          "Mecanico De Mantenimiento",
          "Mecatronica Automotriz",
          "Mecatronica Industrial",
          "Seguridad Industrial Y Prevencion De Riesgos"
        ]
      },
      {
        "region": "Junin",
        "distrito": "La Oroya",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Empresas",
          "Contabilidad",
          "Diseño Grafico Digital",
          "Electricidad Industrial",
          "Ingenieria De Software Con Inteligencia Artificial",
          "Mecanico De Mantenimiento",
          "Mecanico De Maquinaria Pesada",
          "Mecatronica De Motores Diesel",
          "Seguridad Industrial Y Prevencion De Riesgos"
        ]
      },
      {
        "region": "Junin",
        "distrito": "Rio Negro",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Empresas",
          "Administracion De Negocios Internacionales",
          "Administracion Logistica",
          "Contabilidad",
          "Diseño Grafico Digital",
          "Electricidad Industrial",
          "Ingenieria De Software Con Inteligencia Artificial",
          "Mecanico De Maquinaria Pesada",
          "Mecatronica Automotriz"
        ]
      },
      {
        "region": "Junin",
        "distrito": "San Ramon",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Empresas",
          "Administracion De Negocios Internacionales",
          "Contabilidad",
          "Electricidad Industrial",
          "Ingenieria De Software Con Inteligencia Artificial",
          "Mecatronica Automotriz"
        ]
      },
      {
        "region": "La Libertad",
        "distrito": "La Esperanza",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion Industrial",
          "Administracion Logistica",
          "Agroindustria",
          "Climatizacion Y Refrigeracion En Edificaciones",
          "Electricidad Industrial",
          "Electronica Y Automatizacion Industrial",
          "Estructuras Y Construcciones Metalicas",
          "Ingenieria De Ciberseguridad",
          "Ingenieria De Soporte De Ti",
          "Mecanica De Produccion",
          "Mecanico Automotriz",
          "Mecanico De Mantenimiento",
          "Mecanico De Maquinaria Pesada",
          "Mecatronica Automotriz",
          "Mecatronica De Motores Diesel",
          "Mecatronica Industrial",
          "Redes Y Seguridad Informatica",
          "Seguridad Industrial Y Prevencion De Riesgos",
          "Soldador Universal"
        ]
      },
      {
        "region": "La Libertad",
        "distrito": "Trujillo",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Computacion E Informatica",
          "Contabilidad"
        ]
      },
      {
        "region": "Lambayeque",
        "distrito": "Chiclayo",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Recursos Humanos",
          "Computacion E Informatica",
          "Contabilidad"
        ]
      },
      {
        "region": "Lima",
        "distrito": "Cercado De Lima",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Recursos Humanos",
          "Computacion E Informatica",
          "Contabilidad",
          "Informatica Y Desarrollo De Aplicaciones Web",
          "Trade Marketing Y Visual Merchandising"
        ]
      },
      {
        "region": "Lima",
        "distrito": "Huaura",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Negocios Internacionales",
          "Computacion E Informatica"
        ]
      },
      {
        "region": "Lima",
        "distrito": "Independencia",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Recursos Humanos",
          "Computacion E Informatica",
          "Confeccionista De Prendas De Vestir",
          "Contabilidad"
        ]
      },
      {
        "region": "Lima",
        "distrito": "San Juan De Lurigancho",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Computacion E Informatica",
          "Contabilidad",
          "Ingenieria De Software Con Inteligencia Artificial"
        ]
      },
      {
        "region": "Lima",
        "distrito": "San Martin De Porres",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Recursos Humanos",
          "Computacion E Informatica",
          "Contabilidad"
        ]
      },
      {
        "region": "Lima",
        "distrito": "San Vicente De Cañete",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Computacion E Informatica"
        ]
      },
      {
        "region": "Lima",
        "distrito": "Surquillo",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Computacion E Informatica"
        ]
      },
      {
        "region": "Loreto",
        "distrito": "Iquitos",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Contabilidad"
        ]
      },
      {
        "region": "Madre De Dios",
        "distrito": "Puerto Maldonado",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Empresas",
          "Administracion De Negocios Internacionales",
          "Computacion E Informatica",
          "Diseño Grafico Digital",
          "Guia Oficial De Turismo",
          "Ingenieria De Soporte De Ti",
          "Mecanico Automotriz"
        ]
      },
      {
        "region": "Pasco",
        "distrito": "Yanacancha",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Empresas",
          "Contabilidad",
          "Electricidad Industrial",
          "Ingenieria De Software Con Inteligencia Artificial",
          "Mecanico De Mantenimiento",
          "Mecanico De Maquinaria Pesada",
          "Mecatronica Automotriz"
        ]
      },
      {
        "region": "Piura",
        "distrito": "Paita",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Computacion E Informatica"
        ]
      },
      {
        "region": "Piura",
        "distrito": "Pariñas",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Negocios Internacionales",
          "Contabilidad",
          "Ingenieria De Ciberseguridad"
        ]
      },
      {
        "region": "Piura",
        "distrito": "Piura",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Recursos Humanos",
          "Contabilidad"
        ]
      },
      {
        "region": "Piura",
        "distrito": "Sechura",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Contabilidad"
        ]
      },
      {
        "region": "Piura",
        "distrito": "Sullana",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Contabilidad"
        ]
      },
      {
        "region": "Puno",
        "distrito": "Juliaca",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Empresas",
          "Administracion De Negocios Internacionales",
          "Administracion Industrial",
          "Administracion Logistica",
          "Computacion E Informatica",
          "Contabilidad",
          "Diseño Grafico Digital",
          "Diseño Y Gestion De Moda",
          "Electricidad Industrial",
          "Electronica Y Automatizacion Industrial",
          "Ingenieria De Software Con Inteligencia Artificial",
          "Ingenieria De Soporte De Ti",
          "Marketing Y Gestion Comercial",
          "Mecanica De Produccion",
          "Mecanico Automotriz",
          "Mecanico De Mantenimiento",
          "Mecatronica Automotriz",
          "Mecatronica De Buses Y Camiones",
          "Procesos Tecnologicos De Soldadura",
          "Redes Y Seguridad Informatica",
          "Seguridad Industrial Y Prevencion De Riesgos"
        ]
      },
      {
        "region": "Puno",
        "distrito": "Puno",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Empresas",
          "Administracion De Negocios Internacionales",
          "Administracion Industrial",
          "Administracion Turistica",
          "Computacion E Informatica",
          "Contabilidad",
          "Diseño Grafico Digital",
          "Electricidad Industrial",
          "Ingenieria De Software Con Inteligencia Artificial",
          "Mecanico Automotriz",
          "Mecatronica Automotriz",
          "Seguridad Industrial Y Prevencion De Riesgos",
          "Tecnologia De Procesos De Produccion De Prendas De Vestir"
        ]
      },
      {
        "region": "San Martin",
        "distrito": "Moyobamba",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Empresas",
          "Administracion De Negocios Internacionales",
          "Administracion Industrial",
          "Contabilidad",
          "Diseño Grafico Digital",
          "Electricidad Industrial",
          "Ingenieria De Software Con Inteligencia Artificial",
          "Ingenieria De Soporte De Ti",
          "Marketing Y Gestion Comercial",
          "Mecanico Automotriz",
          "Mecatronica Automotriz",
          "Seguridad Industrial Y Prevencion De Riesgos"
        ]
      },
      {
        "region": "San Martin",
        "distrito": "Tarapoto",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Empresas",
          "Contabilidad",
          "Diseño De Estructuras Metalicas Y Modelado Bim",
          "Diseño Grafico Digital",
          "Ingenieria De Software Con Inteligencia Artificial"
        ]
      },
      {
        "region": "Tacna",
        "distrito": "Gregorio Albarracin",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Contabilidad"
        ]
      },
      {
        "region": "Ucayali",
        "distrito": "Pucallpa",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Contabilidad"
        ]
      }
    ],
    "id": 128
  },
  {
    "nombre": "SERVICIO NACIONAL DE CAPACITACION PARA LA INDUSTRIA DE LA CONSTRUCCION - SENCICO",
    "tipo": "Pública",
    "tipoIes": "ESCUELA DE EDUCACION SUPERIOR TECNOLOGICA",
    "sedes": [
      {
        "region": "Arequipa",
        "distrito": "Arequipa",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Diseño De Interiores",
          "Edificaciones",
          "Topografia Y Geodesia"
        ]
      },
      {
        "region": "Ayacucho",
        "distrito": "San Juan Bautista",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Topografia Y Geodesia"
        ]
      },
      {
        "region": "Cajamarca",
        "distrito": "Cajamarca",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Diseño De Interiores",
          "Topografia Y Geodesia"
        ]
      },
      {
        "region": "Cusco",
        "distrito": "Wanchaq",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Diseño De Interiores",
          "Edificaciones",
          "Topografia Y Geodesia"
        ]
      },
      {
        "region": "Junin",
        "distrito": "El Tambo",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Obras De Construccion Civil",
          "Topografia Y Geodesia"
        ]
      },
      {
        "region": "La Libertad",
        "distrito": "Trujillo",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Diseño De Interiores",
          "Edificaciones",
          "Topografia Y Geodesia"
        ]
      },
      {
        "region": "Lambayeque",
        "distrito": "Chiclayo",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Diseño De Interiores",
          "Edificaciones",
          "Topografia Y Geodesia"
        ]
      },
      {
        "region": "Lima",
        "distrito": "San Borja",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Obras De Construccion Civil",
          "Diseño De Interiores",
          "Edificaciones",
          "Geomatica",
          "Topografia Y Geodesia"
        ]
      },
      {
        "region": "Loreto",
        "distrito": "Iquitos",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Administracion De Obras De Construccion Civil",
          "Topografia Y Geodesia"
        ]
      },
      {
        "region": "Piura",
        "distrito": "Piura",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Diseño De Interiores",
          "Edificaciones",
          "Topografia Y Geodesia"
        ]
      },
      {
        "region": "Puno",
        "distrito": "Puno",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Topografia Y Geodesia"
        ]
      },
      {
        "region": "Tacna",
        "distrito": "Ciudad Nueva",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Diseño De Interiores",
          "Topografia Y Geodesia"
        ]
      },
      {
        "region": "Ucayali",
        "distrito": "Calleria",
        "modalidades": [
          "Presencial"
        ],
        "programas": [
          "Edificaciones",
          "Topografia Y Geodesia"
        ]
      }
    ],
    "id": 129
  }
];
