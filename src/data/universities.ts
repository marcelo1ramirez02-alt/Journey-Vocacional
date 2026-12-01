// Directorio curado de 93 universidades del Perú (SUNEDU / MINEDU) con sedes centrales y filiales
export interface UniversityCampus {
  sede: string;
  region: string;
  provinciaDistrito: string;
  carreras: string[];
  modalidades?: string[];
  carrerasDistancia?: string[];
}

export interface LicensedUniversity {
  id: number;
  nombre: string;
  tipo: 'Pública' | 'Privada';
  regionPrincipal: string;
  direccionSedeCentral: string;
  telefono: string;
  sitioWeb: string;
  estadoLicenciamiento: string;
  licenciada: boolean;
  sedes: UniversityCampus[];
}

export const PERU_REGIONS: string[] = [
  "Amazonas",
  "Áncash",
  "Apurímac",
  "Arequipa",
  "Ayacucho",
  "Cajamarca",
  "Callao",
  "Cusco",
  "Huancavelica",
  "Huánuco",
  "Ica",
  "Junín",
  "La Libertad",
  "Lambayeque",
  "Lima",
  "Loreto",
  "Madre de Dios",
  "Moquegua",
  "Pasco",
  "Piura",
  "Puno",
  "San Martín",
  "Tacna",
  "Tumbes",
  "Ucayali"
];

export const LICENSED_UNIVERSITIES: LicensedUniversity[] = [
  {
    "id": 1,
    "nombre": "Universidad Nacional Intercultural Fabiola Salazar Leguía de Bagua",
    "tipo": "Pública",
    "regionPrincipal": "Amazonas",
    "direccionSedeCentral": "Jr. Áncash N.° 520, Bagua",
    "telefono": "(041) 471-005",
    "sitioWeb": "https://www.unibagua.edu.pe",
    "estadoLicenciamiento": "Licenciada",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Amazonas",
        "provinciaDistrito": "Bagua",
        "carreras": [
          "Administración de Negocios Globales",
          "Biotecnología",
          "Ingeniería Civil",
          "Derecho",
          "Enfermería",
          "Educación Tecnológica"
        ]
      }
    ]
  },
  {
    "id": 2,
    "nombre": "Universidad Nacional Toribio Rodríguez de Mendoza",
    "tipo": "Pública",
    "regionPrincipal": "Amazonas",
    "direccionSedeCentral": "Calle Higos Urco N.° 342, Chachapoyas",
    "telefono": "(041) 477-694",
    "sitioWeb": "https://www.untrm.edu.pe/",
    "estadoLicenciamiento": "Licenciada",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Amazonas",
        "provinciaDistrito": "Chachapoyas",
        "carreras": [
          "Administración de Empresas",
          "Administración en Turismo",
          "Construcción Civil",
          "Contabilidad",
          "Economía",
          "Derecho y Ciencias Políticas",
          "Enfermería",
          "Estomatología",
          "Medicina",
          "Psicología",
          "Tecnología Médica (Radiología; Terapia Física y Rehabilitación)",
          "Ingeniería Agroindustrial",
          "Ingeniería Agrónoma",
          "Ingeniería Forestal",
          "Ingeniería Civil",
          "Ingeniería Ambiental",
          "Biotecnología",
          "Agronegocios",
          "Ingeniería Genética",
          "Ingeniería Zootecnista",
          "Ingeniería Energética",
          "Ingeniería Mecatrónica",
          "Ingeniería de Sistemas",
          "Ingeniería de Ciberseguridad",
          "Ciencias de la Comunicación",
          "Educación Primaria",
          "Educación Secundaria (Historia, Geografía y Economía; Lengua y Literatura)",
          "Educación Intercultural Bilingüe (Inicial Intercultural Bilingüe; Primaria Intercultural Bilingüe; Secundaria Intercultural Bilingüe)"
        ]
      },
      {
        "sede": "Filial Bagua",
        "region": "Amazonas",
        "provinciaDistrito": "Bagua",
        "carreras": [
          "Educación Primaria Intercultural Bilingüe"
        ]
      },
      {
        "sede": "Filial Utcubamba",
        "region": "Amazonas",
        "provinciaDistrito": "Utcubamba",
        "carreras": [
          "Negocios Internacionales",
          "Contabilidad",
          "Enfermería"
        ]
      },
      {
        "sede": "Filial Rodríguez de Mendoza",
        "region": "Amazonas",
        "provinciaDistrito": "Rodríguez de Mendoza (San Nicolás)",
        "carreras": [
          "Ingeniería Ambiental"
        ]
      }
    ]
  },
  {
    "id": 3,
    "nombre": "Universidad Nacional José María Arguedas",
    "tipo": "Pública",
    "regionPrincipal": "Apurímac",
    "direccionSedeCentral": "Jr. Juan Francisco Ramos N.° 380, Andahuaylas",
    "telefono": "(083) 422-176",
    "sitioWeb": "https://www.unajma.edu.pe/",
    "estadoLicenciamiento": "Licenciada",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Apurímac",
        "provinciaDistrito": "Andahuaylas",
        "carreras": [
          "Administración de Empresas",
          "Contabilidad",
          "Enfermería",
          "Psicología",
          "Educación Primaria Intercultural",
          "Ingeniería Agroindustrial",
          "Ingeniería Ambiental",
          "Ingeniería Civil",
          "Ingeniería de Sistemas",
          "Matemáticas y Estadística Aplicadas"
        ]
      }
    ]
  },
  {
    "id": 4,
    "nombre": "Universidad Nacional Micaela Bastidas de Apurímac",
    "tipo": "Pública",
    "regionPrincipal": "Apurímac",
    "direccionSedeCentral": "Av. Inca Garcilaso de la Vega s/n, Abancay",
    "telefono": "(083) 321-965",
    "sitioWeb": "https://www.unamba.edu.pe/",
    "estadoLicenciamiento": "Licenciada",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Apurímac",
        "provinciaDistrito": "Abancay",
        "carreras": [
          "Administración",
          "Ciencia Política y Gobernabilidad",
          "Educación Inicial Intercultural Bilingüe: Primera y Segunda Infancia",
          "Ingeniería Agroecológica y Desarrollo Rural",
          "Ingeniería Agroindustrial",
          "Ingeniería Civil",
          "Ingeniería de Minas",
          "Ingeniería Informática y Sistemas",
          "Medicina Veterinaria y Zootecnia"
        ]
      }
    ]
  },
  {
    "id": 5,
    "nombre": "Universidad Nacional de San Agustín",
    "tipo": "Pública",
    "regionPrincipal": "Arequipa",
    "direccionSedeCentral": "Calle Santa Catalina N.° 117, Cercado, Arequipa",
    "telefono": "(054) 237-808",
    "sitioWeb": "https://www.unsa.edu.pe/",
    "estadoLicenciamiento": "Licenciada",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Arequipa",
        "provinciaDistrito": "Cercado (Arequipa)",
        "carreras": [
          "Administración",
          "Marketing",
          "Banca y Seguros",
          "Gestión",
          "Contabilidad",
          "Finanzas",
          "Economía",
          "Derecho",
          "Trabajo Social",
          "Antropología",
          "Turismo y Hotelería",
          "Sociología",
          "Historia",
          "Psicología",
          "Relaciones Industriales",
          "Ciencias de la Comunicación",
          "Filosofía",
          "Literatura y Lingüística",
          "Artes (Especialidad de Artes Plásticas; Especialidad de Música)",
          "Educación (Especialidad Ciencias Naturales; Especialidad Ciencias Sociales; Especialidad Informática Educativa; Especialidad Educación Física; Especialidad Educación Inicial; Especialidad Educación Primaria; Especialidad Físico Matemática; Especialidad Lengua, Literatura, Filosofía y Psicología; Especialidad Idiomas: Inglés - Francés)",
          "Física",
          "Matemática",
          "Química",
          "Biología",
          "Ciencias de la Nutrición",
          "Ingeniería Pesquera",
          "Medicina",
          "Enfermería",
          "Agronomía",
          "Ingeniería Civil",
          "Ingeniería Sanitaria",
          "Ingeniería Geológica",
          "Ingeniería Geofísica",
          "Ingeniería de Minas",
          "Ingeniería Química",
          "Ingeniería Ambiental",
          "Ingeniería de Materiales",
          "Ingeniería Metalúrgica",
          "Ingeniería de Industrias Alimentarias",
          "Ingeniería de Sistemas",
          "Ingeniería Eléctrica",
          "Ingeniería Electrónica",
          "Ingeniería Mecánica",
          "Ingeniería Industrial",
          "Ciencia de la Computación",
          "Ingeniería en Telecomunicaciones",
          "Arquitectura"
        ]
      }
    ]
  },
  {
    "id": 6,
    "nombre": "Universidad Nacional Autónoma de Huanta",
    "tipo": "Pública",
    "regionPrincipal": "Ayacucho",
    "direccionSedeCentral": "Jr. Manco Cápac N.° 497, Huanta",
    "telefono": "(066) 797-724",
    "sitioWeb": "http://www.unah.edu.pe/",
    "estadoLicenciamiento": "Licenciada",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Ayacucho",
        "provinciaDistrito": "Huanta",
        "carreras": [
          "Administración de Turismo Sostenible y Hotelería",
          "Ingeniería Ambiental",
          "Ingeniería de Negocios Agronómicos y Forestales"
        ]
      }
    ]
  },
  {
    "id": 7,
    "nombre": "Universidad Nacional de San Cristóbal de Huamanga",
    "tipo": "Pública",
    "regionPrincipal": "Ayacucho",
    "direccionSedeCentral": "Portal Independencia N.° 57, Huamanga",
    "telefono": "(066) 312-230",
    "sitioWeb": "http://www.gob.pe/unsch/",
    "estadoLicenciamiento": "Licenciada",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Ayacucho",
        "provinciaDistrito": "Huamanga",
        "carreras": [
          "Administración de Empresas",
          "Contabilidad y Auditoría",
          "Economía",
          "Agronomía",
          "Ingeniería Agrícola",
          "Ingeniería Agroforestal",
          "Medicina Veterinaria",
          "Biología (Microbiología; Biotecnología; Ecología y Recursos Naturales)",
          "Química",
          "Ingeniería en Industrias Alimentarias",
          "Ingeniería Agroindustrial",
          "Ingeniería Ambiental",
          "Ingeniería de Minas",
          "Ingeniería Civil",
          "Arquitectura",
          "Ingeniería de Sistemas",
          "Ciencias Físico-Matemáticas (Física, Matemática, Estadística)",
          "Medicina Humana",
          "Enfermería",
          "Obstetricia",
          "Farmacia y Bioquímica",
          "Psicología",
          "Derecho",
          "Antropología Social",
          "Arqueología e Historia (Arqueología; Historia)",
          "Trabajo Social",
          "Ciencias de la Comunicación",
          "Educación Inicial",
          "Educación Primaria",
          "Educación Física",
          "Educación Secundaria (Lengua Española y Literatura; Matemática, Física e Informática; Idioma Inglés; Ciencias Sociales y Filosofía / Ciencias Naturales)"
        ]
      }
    ]
  },
  {
    "id": 8,
    "nombre": "Universidad Nacional Autónoma de Chota",
    "tipo": "Pública",
    "regionPrincipal": "Cajamarca",
    "direccionSedeCentral": "Comunidad de Colpa Matara Km. 3, Chota",
    "telefono": "(076) 351-144",
    "sitioWeb": "https://www.unach.edu.pe",
    "estadoLicenciamiento": "Licenciada",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Cajamarca",
        "provinciaDistrito": "Chota",
        "carreras": [
          "Contabilidad",
          "Enfermería",
          "Ingeniería Agroindustrial",
          "Ingeniería Civil",
          "Ingeniería Forestal y Ambiental"
        ]
      }
    ]
  },
  {
    "id": 9,
    "nombre": "Universidad Nacional de Cajamarca",
    "tipo": "Pública",
    "regionPrincipal": "Cajamarca",
    "direccionSedeCentral": "Av. Atahualpa N.° 1050, Cajamarca",
    "telefono": "(076) 610-001",
    "sitioWeb": "https://www.unc.edu.pe/",
    "estadoLicenciamiento": "Licenciada",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Cajamarca",
        "provinciaDistrito": "Cajamarca",
        "carreras": [
          "Administración",
          "Contabilidad",
          "Economía",
          "Agronomía",
          "Ingeniería en Agronegocios",
          "Ingeniería Forestal",
          "Ingeniería Ambiental (Celendín)",
          "Ingeniería en Industrias Alimentarias (Cajamarca y Cajabamba)",
          "Zootecnia",
          "Medicina Veterinaria",
          "Ingeniería Civil (Cajamarca y Jaén)",
          "Ingeniería de Sistemas",
          "Ingeniería Geológica",
          "Ingeniería Hidráulica",
          "Ingeniería de Minas",
          "Ingeniería Sanitaria (Celendín)",
          "Medicina Humana",
          "Enfermería (Cajamarca, Chota y Jaén)",
          "Obstetricia",
          "Biología y Biotecnología",
          "Derecho",
          "Sociología",
          "Turismo y Hotelería",
          "Educación"
        ]
      }
    ]
  },
  {
    "id": 10,
    "nombre": "Universidad Nacional del Callao",
    "tipo": "Pública",
    "regionPrincipal": "Callao",
    "direccionSedeCentral": "Av. Juan Pablo II N.° 306, Bellavista",
    "telefono": "(01) 429-1600",
    "sitioWeb": "https://www.unac.edu.pe/",
    "estadoLicenciamiento": "Licenciada",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Callao",
        "provinciaDistrito": "Bellavista",
        "carreras": [
          "Administración",
          "Contabilidad",
          "Economía",
          "Enfermería",
          "Educación Física",
          "Física",
          "Matemática",
          "Ingeniería de Alimentos",
          "Ingeniería Pesquera",
          "Ingeniería en Energía",
          "Ingeniería Mecánica",
          "Ingeniería Industrial",
          "Ingeniería de Sistemas",
          "Ingeniería Eléctrica",
          "Ingeniería Electrónica",
          "Ingeniería Ambiental y de Recursos Naturales",
          "Ingeniería Química"
        ]
      }
    ]
  },
  {
    "id": 11,
    "nombre": "Universidad Nacional Intercultural de Quillabamba",
    "tipo": "Pública",
    "regionPrincipal": "Cusco",
    "direccionSedeCentral": "Calle El Arenal s/n, Quillabamba",
    "telefono": "(084) 282-728",
    "sitioWeb": "https://www.uniq.edu.pe",
    "estadoLicenciamiento": "Licenciada",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Cusco",
        "provinciaDistrito": "Quillabamba",
        "carreras": [
          "Ingeniería Agronómica Tropical",
          "Ingeniería de Alimentos",
          "Ingeniería Civil",
          "Ecoturismo",
          "Economía",
          "Contabilidad"
        ]
      }
    ]
  },
  {
    "id": 12,
    "nombre": "Universidad Nacional de San Antonio Abad del Cusco",
    "tipo": "Pública",
    "regionPrincipal": "Cusco",
    "direccionSedeCentral": "Av. La Cultura N.° 737, Cusco",
    "telefono": "(084) 222-271",
    "sitioWeb": "http://www.unsaac.edu.pe/",
    "estadoLicenciamiento": "Licenciada",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Cusco",
        "provinciaDistrito": "Cusco",
        "carreras": [
          "Administración",
          "Contabilidad",
          "Economía",
          "Agronomía",
          "Ingeniería Agropecuaria (Santo Tomás)",
          "Ingeniería Agroindustrial",
          "Ingeniería Forestal",
          "Ingeniería Tropical",
          "Ingeniería Civil",
          "Arquitectura",
          "Ingeniería Eléctrica",
          "Ingeniería Electrónica",
          "Ingeniería Mecánica",
          "Ingeniería Geológica",
          "Ingeniería de Minas",
          "Ingeniería Metalúrgica",
          "Ingeniería Química",
          "Ingeniería Informática y de Sistemas",
          "Biología",
          "Física",
          "Matemática",
          "Química",
          "Medicina Humana",
          "Enfermería",
          "Farmacia y Bioquímica",
          "Odontología",
          "Medicina Veterinaria",
          "Derecho",
          "Ciencias de la Comunicación",
          "Antropología",
          "Arqueología",
          "Historia",
          "Psicología",
          "Educación Inicial",
          "Educación Primaria",
          "Educación Secundaria (Ciencias Naturales y Educación Ambiental; Ciencias Sociales; Educación Física; Educación Intercultural Bilingüe; Lengua y Literatura; Matemática y Física)"
        ]
      },
      {
        "sede": "Filial Canas",
        "region": "Cusco",
        "provinciaDistrito": "Canas",
        "carreras": [
          "Educación"
        ]
      },
      {
        "sede": "Filial Espinar",
        "region": "Cusco",
        "provinciaDistrito": "Espinar",
        "carreras": [
          "Educación"
        ]
      }
    ]
  },
  {
    "id": 13,
    "nombre": "Universidad Nacional Autónoma de Tayacaja Daniel Hernández Morillo",
    "tipo": "Pública",
    "regionPrincipal": "Huancavelica",
    "direccionSedeCentral": "Jr. Bolognesi N.° 416-418, Pampas",
    "telefono": "990-847-026",
    "sitioWeb": "https://www.unat.edu.pe/",
    "estadoLicenciamiento": "Licenciada",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Huancavelica",
        "provinciaDistrito": "Pampas",
        "carreras": [
          "Enfermería",
          "Ingeniería Civil",
          "Ingeniería de Industrias Alimentarias",
          "Ingeniería Forestal y Ambiental"
        ]
      }
    ]
  },
  {
    "id": 14,
    "nombre": "Universidad Nacional de Huancavelica",
    "tipo": "Pública",
    "regionPrincipal": "Huancavelica",
    "direccionSedeCentral": "Jr. Victoria Garma N.° 330 y Jr. Hipólito Unánue N.° 209, Huancavelica",
    "telefono": "(067) 451-551",
    "sitioWeb": "https://www.unh.edu.pe/",
    "estadoLicenciamiento": "Licenciada",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Huancavelica",
        "provinciaDistrito": "Huancavelica",
        "carreras": [
          "Administración",
          "Contabilidad",
          "Economía",
          "Derecho y Ciencias Políticas",
          "Agronomía",
          "Ingeniería Agroindustrial",
          "Ingeniería Ambiental y Sanitaria",
          "Ingeniería Civil (Huancavelica / Lircay)",
          "Ingeniería de Minas (Lircay)",
          "Ingeniería Electrónica",
          "Ingeniería de Sistemas",
          "Zootecnia",
          "Enfermería",
          "Medicina Humana",
          "Obstetricia",
          "Educación Inicial e Intercultural Bilingüe",
          "Educación Primaria e Intercultural Bilingüe",
          "Educación Especial",
          "Educación Secundaria: Matemática",
          "Computación e Informática",
          "Educación Secundaria: Ciencias Sociales y Desarrollo Rural"
        ]
      }
    ]
  },
  {
    "id": 15,
    "nombre": "Universidad Nacional Agraria de la Selva",
    "tipo": "Pública",
    "regionPrincipal": "Huánuco",
    "direccionSedeCentral": "Carretera Central km 1.21, Tingo María",
    "telefono": "994-411-862",
    "sitioWeb": "https://portal.unas.edu.pe/",
    "estadoLicenciamiento": "Licenciada",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Huánuco",
        "provinciaDistrito": "Tingo María",
        "carreras": [
          "Agronomía",
          "Zootecnia",
          "Ingeniería en Industrias Alimentarias",
          "Ingeniería Forestal",
          "Ingeniería en Conservación de Suelos y Agua",
          "Ingeniería en Recursos Naturales Renovables",
          "Ingeniería Ambiental",
          "Administración de Empresas",
          "Economía",
          "Contabilidad",
          "Ingeniería en Informática y Sistemas",
          "Ingeniería en Mecánica Eléctrica"
        ]
      }
    ]
  },
  {
    "id": 16,
    "nombre": "Universidad Nacional Hermilio Valdizán",
    "tipo": "Pública",
    "regionPrincipal": "Huánuco",
    "direccionSedeCentral": "Av. Universitaria N.° 601-607, Pillco Marca",
    "telefono": "(062) 519-594",
    "sitioWeb": "https://www.unheval.edu.pe/",
    "estadoLicenciamiento": "Licenciada",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Huánuco",
        "provinciaDistrito": "Pillco Marca",
        "carreras": [
          "Ciencias Administrativas",
          "Turismo y Hotelería",
          "Ciencias Contables y Financieras",
          "Economía",
          "Ingeniería Agronómica",
          "Ingeniería Agroindustrial",
          "Medicina Veterinaria",
          "Arquitectura",
          "Ingeniería Civil",
          "Ingeniería de Sistemas",
          "Ingeniería Industrial",
          "Ingeniería Mecatrónica",
          "Medicina Humana",
          "Odontología",
          "Enfermería",
          "Obstetricia",
          "Psicología",
          "Derecho y Ciencias Políticas",
          "Ciencias de la Comunicación Social",
          "Sociología",
          "Educación Inicial",
          "Educación Primaria",
          "Educación Física",
          "Educación: Biología",
          "Química y Ciencias del Ambiente",
          "Educación: Ciencias Histórico Sociales y Geográficas",
          "Educación: Filosofía",
          "Psicología y Ciencias Sociales",
          "Educación: Lengua y Literatura",
          "Educación: Matemática y Física"
        ]
      }
    ]
  },
  {
    "id": 17,
    "nombre": "Universidad Nacional San Luis Gonzaga",
    "tipo": "Pública",
    "regionPrincipal": "Ica",
    "direccionSedeCentral": "Prolongación Ayabaca C-9, Ica",
    "telefono": "(056) 217-405",
    "sitioWeb": "https://www.unica.edu.pe",
    "estadoLicenciamiento": "Licenciada",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Ica",
        "provinciaDistrito": "Ica",
        "carreras": [
          "Administración",
          "Agronomía",
          "Arqueología",
          "Arquitectura",
          "Biología",
          "Ciencias de la Comunicación",
          "Ciencias de la Educación en Ciencias Biológicas y Química",
          "Ciencias de la Educación en Educación Artística",
          "Ciencias de la Educación en Educación Física",
          "Ciencias de la Educación en Educación Inicial",
          "Ciencias de la Educación en Educación Primaria",
          "Ciencias de la Educación en Filosofía",
          "Psicología y Ciencias Sociales",
          "Ciencias de la Educación en Historia y Geografía",
          "Ciencias de la Educación en Lengua y Literatura",
          "Ciencias de la Educación en Matemática e Informática",
          "Contabilidad",
          "Derecho",
          "Economía",
          "Enfermería",
          "Estadística",
          "Farmacia y Bioquímica",
          "Física",
          "Ingeniería Ambiental y Sanitaria",
          "Ingeniería Civil",
          "Ingeniería de Alimentos",
          "Ingeniería de Minas",
          "Ingeniería de Sistemas",
          "Ingeniería Electrónica",
          "Ingeniería Mecánica Eléctrica",
          "Ingeniería Metalúrgica",
          "Ingeniería Pesquera",
          "Ingeniería Química",
          "Matemática e Informática",
          "Medicina Humana",
          "Medicina Veterinaria y Zootecnia",
          "Negocios Internacionales",
          "Obstetricia",
          "Odontología",
          "Psicología",
          "Turismo"
        ]
      }
    ]
  },
  {
    "id": 18,
    "nombre": "Universidad Nacional Autónoma Altoandina de Tarma",
    "tipo": "Pública",
    "regionPrincipal": "Junín",
    "direccionSedeCentral": "Jr. Huaraz N.° 431, Tarma",
    "telefono": "(064) 317-091",
    "sitioWeb": "https://www.unaat.edu.pe/web/",
    "estadoLicenciamiento": "Licenciada",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Junín",
        "provinciaDistrito": "Tarma",
        "carreras": [
          "Administración (Administración de Negocios)",
          "Enfermería",
          "Ingeniería Agroindustrial",
          "Medicina Humana"
        ]
      }
    ]
  },
  {
    "id": 19,
    "nombre": "Universidad Nacional Intercultural de la Selva Central Juan Santos Atahualpa",
    "tipo": "Pública",
    "regionPrincipal": "Junín",
    "direccionSedeCentral": "Jr. Los Cedros N.° 141, Chanchamayo",
    "telefono": "(064) 531-023",
    "sitioWeb": "https://uniscjsa.edu.pe",
    "estadoLicenciamiento": "Licenciada",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Junín",
        "provinciaDistrito": "Chanchamayo",
        "carreras": [
          "Administración de Negocios Internacionales",
          "Educación Intercultural Bilingüe: Nivel Inicial y Nivel Primaria",
          "Ingeniería Ambiental",
          "Ingeniería Civil"
        ]
      }
    ]
  },
  {
    "id": 20,
    "nombre": "Universidad Nacional del Centro del Perú",
    "tipo": "Pública",
    "regionPrincipal": "Junín",
    "direccionSedeCentral": "Av. Mariscal Castilla N.° 3909, Huancayo",
    "telefono": "(064) 481-062",
    "sitioWeb": "https://uncp.edu.pe/",
    "estadoLicenciamiento": "Licenciada",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Junín",
        "provinciaDistrito": "Huancayo",
        "carreras": [
          "Administración de Empresas",
          "Administración de Negocios (Tarma)",
          "Administración Hotelera y Turismo (Tarma)",
          "Contabilidad",
          "Economía",
          "Medicina Humana",
          "Enfermería",
          "Arquitectura",
          "Ingeniería Civil",
          "Ingeniería de Minas",
          "Ingeniería de Sistemas",
          "Ingeniería Eléctrica y Electrónica",
          "Ingeniería Mecánica",
          "Ingeniería Metalúrgica y de Materiales",
          "Ingeniería Química",
          "Ingeniería Química Ambiental",
          "Ingeniería Química Industrial",
          "Ingeniería Química del Gas Natural y Energía",
          "Agronomía",
          "Ingeniería Forestal y Ambiental",
          "Ingeniería en Industrias Alimentarias",
          "Zootecnia",
          "Ingeniería Agroindustrial (Tarma / Junín)",
          "Agronomía Tropical (Satipo)",
          "Ingeniería Forestal Tropical (Satipo)",
          "Ingeniería en Industrias Alimentarias Tropical (Satipo)",
          "Zootecnia Tropical (Satipo)",
          "Antropología",
          "Ciencias de la Comunicación",
          "Derecho y Ciencias Políticas",
          "Sociología",
          "Trabajo Social",
          "Educación Inicial",
          "Educación Primaria",
          "Educación Física y Psicomotricidad",
          "Educación Ciencias Matemáticas e Informática",
          "Educación Ciencias Naturales y Ambientales",
          "Educación Lengua",
          "Literatura y Comunicación",
          "Educación Filosofía",
          "Ciencias Sociales y Relaciones Humanas"
        ]
      },
      {
        "sede": "Filial Tarma",
        "region": "Junín",
        "provinciaDistrito": "Tarma",
        "carreras": [
          "Administración"
        ]
      }
    ]
  },
  {
    "id": 21,
    "nombre": "Universidad Nacional Ciro Alegría",
    "tipo": "Pública",
    "regionPrincipal": "La Libertad",
    "direccionSedeCentral": "Jr. Miguel Grau N° 459-469, Trujillo",
    "telefono": "(044) 365-463",
    "sitioWeb": "https://www.unca.edu.pe/",
    "estadoLicenciamiento": "Licenciada",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "La Libertad",
        "provinciaDistrito": "Trujillo",
        "carreras": [
          "Ingeniería Agrícola y Forestal",
          "Ingeniería Civil y Diseño Arquitectónico",
          "Gestión Turística",
          "Hotelería y Gastronomía"
        ]
      }
    ]
  },
  {
    "id": 22,
    "nombre": "Universidad Nacional de Trujillo",
    "tipo": "Pública",
    "regionPrincipal": "La Libertad",
    "direccionSedeCentral": "Av. Juan Pablo II s/n, Trujillo",
    "telefono": "(044) 205-513",
    "sitioWeb": "https://www.unitru.edu.pe/",
    "estadoLicenciamiento": "Licenciada",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "La Libertad",
        "provinciaDistrito": "Trujillo",
        "carreras": [
          "Administración",
          "Contabilidad y Finanzas",
          "Economía",
          "Ciencias Biológicas",
          "Biología Pesquera",
          "Microbiología y Parasitología",
          "Física",
          "Matemáticas",
          "Estadística",
          "Ingeniería Informática",
          "Ingeniería de Sistemas",
          "Ingeniería Civil",
          "Ingeniería Industrial",
          "Ingeniería Mecánica",
          "Ingeniería Mecatrónica",
          "Ingeniería Metalúrgica",
          "Ingeniería de Minas",
          "Ingeniería de Materiales",
          "Arquitectura y Urbanismo",
          "Ingeniería Química",
          "Ingeniería Ambiental",
          "Ingeniería Agroindustrial",
          "Ingeniería Agrícola",
          "Ingeniería Agronómica",
          "Ingeniería Zootecnista",
          "Medicina",
          "Enfermería",
          "Estomatología",
          "Farmacia y Bioquímica",
          "Derecho",
          "Ciencia Política y Gobernabilidad",
          "Antropología",
          "Arqueología",
          "Historia",
          "Trabajo Social",
          "Turismo",
          "Ciencias de la Comunicación",
          "Educación Inicial",
          "Educación Primaria",
          "Educación Secundaria: Idiomas",
          "Educación Secundaria: Ciencias Matemáticas",
          "Educación Secundaria: Lengua y Literatura",
          "Educación Secundaria: Ciencias Naturales",
          "Educación Secundaria: Filosofía",
          "Psicología y Ciencias Sociales"
        ]
      },
      {
        "sede": "Filial Valle Jequetepeque",
        "region": "La Libertad",
        "provinciaDistrito": "Valle Jequetepeque",
        "carreras": [
          "Enfermería",
          "Ingeniería Agroindustrial",
          "Ingeniería Industrial",
          "Ingeniería Mecánica",
          "Ingeniería de Sistemas",
          "Ingeniería Informática",
          "Trabajo Social",
          "Administración",
          "Contabilidad"
        ]
      },
      {
        "sede": "Filial Huamachuco",
        "region": "La Libertad",
        "provinciaDistrito": "Huamachuco",
        "carreras": [
          "Enfermería",
          "Ingeniería de Minas",
          "Administración"
        ]
      },
      {
        "sede": "Filial Santiago de Chuco",
        "region": "La Libertad",
        "provinciaDistrito": "Santiago de Chuco",
        "carreras": [
          "Ingeniería Ambiental"
        ]
      }
    ]
  },
  {
    "id": 23,
    "nombre": "Universidad Nacional Pedro Ruiz Gallo",
    "tipo": "Pública",
    "regionPrincipal": "Lambayeque",
    "direccionSedeCentral": "Calle Juan XXIII N.° 391, Lambayeque",
    "telefono": "(074) 283-146",
    "sitioWeb": "http://www.unprg.edu.pe/",
    "estadoLicenciamiento": "Licenciada",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Lambayeque",
        "provinciaDistrito": "Lambayeque",
        "carreras": [
          "Administración",
          "Comercio y Negocios Internacionales",
          "Contabilidad",
          "Economía",
          "Agronomía",
          "Ingeniería Agrícola",
          "Ingeniería Zootecnia",
          "Arquitectura",
          "Ingeniería Civil",
          "Ingeniería de Sistemas",
          "Ingeniería Mecánica y Eléctrica",
          "Ingeniería Química",
          "Ingeniería en Industrias Alimentarias",
          "Ingeniería en Computación e Informática",
          "Ingeniería Electrónica",
          "Estadística",
          "Física",
          "Matemáticas",
          "Ciencias Biológicas (Biología, Botánica, Microbiología y Parasitología, Pesquería)",
          "Enfermería",
          "Medicina Humana",
          "Medicina Veterinaria",
          "Derecho",
          "Ciencia Política",
          "Arqueología",
          "Ciencias de la Comunicación",
          "Psicología",
          "Sociología",
          "Arte (Artes Plásticas, Teatro, Pedagogía Artística, Música, Danzas)",
          "Educación (Educación Inicial, Educación Primaria, Ciencias Naturales, Ciencias Histórico Sociales y Filosofía, Lengua y Literatura, Idiomas Extranjeros, Matemática y Computación, Educación Física)"
        ]
      }
    ]
  },
  {
    "id": 24,
    "nombre": "Universidad Nacional Agraria La Molina",
    "tipo": "Pública",
    "regionPrincipal": "Lima",
    "direccionSedeCentral": "Av. La Molina s/n, La Molina",
    "telefono": "(01) 614-7800",
    "sitioWeb": "http://www.lamolina.edu.pe/",
    "estadoLicenciamiento": "Licenciada",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Lima",
        "provinciaDistrito": "La Molina",
        "carreras": [
          "Agronomía",
          "Biología",
          "Ingeniería Ambiental",
          "Ingeniería Meteorológica y Gestión del Riesgo Climático",
          "Ingeniería Forestal",
          "Economía",
          "Estadística e Informática",
          "Ingeniería en Gestión Empresarial",
          "Industrias Alimentarias",
          "Ingeniería Agrícola",
          "Pesquería",
          "Zootecnia"
        ]
      }
    ]
  },
  {
    "id": 25,
    "nombre": "Universidad Nacional Federico Villarreal",
    "tipo": "Pública",
    "regionPrincipal": "Lima",
    "direccionSedeCentral": "Calle Carlos Gonzales N.° 285, San Miguel",
    "telefono": "(01) 748-0888",
    "sitioWeb": "https://www.unfv.edu.pe/",
    "estadoLicenciamiento": "Licenciada",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Filial distrital Magdalena del Mar",
        "region": "Lima",
        "provinciaDistrito": "Magdalena del Mar",
        "carreras": [
          "Facultad de Ingeniería Electrónica e Informática"
        ]
      },
      {
        "sede": "Filial distrital Pueblo Libre / Jesús María",
        "region": "Lima",
        "provinciaDistrito": "Pueblo Libre / Jesús María",
        "carreras": [
          "Facultad de Ingeniería Ambiental y Ecoturismo",
          "Facultad de Ingeniería Civil"
        ]
      },
      {
        "sede": "Filial distrital El Agustino",
        "region": "Lima",
        "provinciaDistrito": "El Agustino",
        "carreras": [
          "Facultad de Medicina \"Hipólito Unanue\"",
          "Facultad de Psicología"
        ]
      },
      {
        "sede": "Filial distrital Cercado de Lima",
        "region": "Lima",
        "provinciaDistrito": "Cercado de Lima",
        "carreras": [
          "Facultad de Ingeniería Industrial y de Sistemas",
          "Facultad de Arquitectura y Urbanismo",
          "Facultad de Educación",
          "Facultad de Derecho y Ciencia Política"
        ]
      },
      {
        "sede": "Filial distrital San Miguel",
        "region": "Lima",
        "provinciaDistrito": "San Miguel",
        "carreras": [
          "Facultad de Administración",
          "Facultad de Ciencias Económicas",
          "Facultad de Ciencias Financieras y Contables"
        ]
      }
    ]
  },
  {
    "id": 26,
    "nombre": "Universidad Nacional José Faustino Sánchez Carrión",
    "tipo": "Pública",
    "regionPrincipal": "Lima",
    "direccionSedeCentral": "Av. Mercedes Indacochea N.° 609, Huacho",
    "telefono": "(01) 232-6097",
    "sitioWeb": "https://unjfsc.edu.pe/",
    "estadoLicenciamiento": "Licenciada",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Lima",
        "provinciaDistrito": "Huacho",
        "carreras": [
          "Administración",
          "Gestión en Hotelería y Turismo",
          "Negocios Internacionales",
          "Ciencias Contables y Financieras",
          "Economía y Finanzas",
          "Ingeniería Civil",
          "Ingeniería Agronómica",
          "Ingeniería Ambiental",
          "Ingeniería de Industrias Alimentarias",
          "Ingeniería Zootécnica",
          "Ingeniería Industrial",
          "Ingeniería de Sistemas",
          "Ingeniería Informática",
          "Ingeniería Electrónica",
          "Ingeniería Pesquera",
          "Ingeniería Acuícola",
          "Ingeniería Química",
          "Ingeniería Metalúrgica",
          "Estadística e Informática",
          "Física",
          "Matemática Aplicada",
          "Biología con mención en Biotecnología",
          "Bromatología y Nutrición",
          "Enfermería",
          "Medicina Humana",
          "Ciencias de la Comunicación",
          "Sociología",
          "Trabajo Social",
          "Derecho y Ciencias Políticas",
          "Educación Física y Deportes",
          "Educación Inicial y Arte",
          "Educación Primaria y Problemas de Aprendizaje",
          "Educación Secundaria especialidad en Biología",
          "Química y Tecnología de los Alimentos",
          "Educación Secundaria especialidad en Ciencias Sociales y Turismo",
          "Educación Secundaria especialidad en Lengua",
          "Comunicación e Idioma Inglés",
          "Educación Secundaria en Matemática",
          "Física e Informática",
          "Educación Secundaria especialidad en Construcciones Metálicas",
          "Educación Tecnológica especialidad en Electrónica"
        ]
      }
    ]
  },
  {
    "id": 27,
    "nombre": "Universidad Nacional Mayor de San Marcos",
    "tipo": "Pública",
    "regionPrincipal": "Lima",
    "direccionSedeCentral": "Calle Germán Amézaga N.° 375, Cercado de Lima",
    "telefono": "(01) 619-7000",
    "sitioWeb": "https://unmsm.edu.pe/",
    "estadoLicenciamiento": "Licenciada",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Lima",
        "provinciaDistrito": "Cercado de Lima",
        "carreras": [
          "Administración",
          "Administración de Turismo",
          "Administración de Negocios Internacionales",
          "Administración Marítima y Portuaria",
          "Administración de la Gastronomía",
          "Marketing",
          "Contabilidad",
          "Gestión Tributaria",
          "Auditoría Empresarial y del Sector Público",
          "Presupuesto y Finanzas Públicas",
          "Economía",
          "Economía Pública",
          "Economía Internacional",
          "Medicina Humana",
          "Obstetricia",
          "Enfermería",
          "Tecnología Médica",
          "Nutrición",
          "Farmacia y Bioquímica",
          "Ciencia de los Alimentos",
          "Toxicología",
          "Odontología",
          "Medicina Veterinaria",
          "Psicología",
          "Psicología Organizacional y de la Gestión Humana",
          "Ciencias Biológicas",
          "Genética y Biotecnología",
          "Microbiología y Parasitología",
          "Física",
          "Ingeniería Mecánica de Fluidos",
          "Matemática",
          "Estadística",
          "Investigación Operativa",
          "Computación Científica",
          "Ingeniería Geológica",
          "Ingeniería Geográfica",
          "Ingeniería de Minas",
          "Ingeniería Metalúrgica",
          "Ingeniería Civil",
          "Ingeniería Ambiental",
          "Ingeniería Industrial",
          "Ingeniería Textil y Confecciones",
          "Ingeniería de Seguridad y Salud en el Trabajo",
          "Ingeniería Logística y Cadena de Suministro Digital",
          "Ingeniería de Transportes y Sistemas Ferroviarios",
          "Ingeniería Electrónica",
          "Ingeniería Eléctrica",
          "Ingeniería de Telecomunicaciones",
          "Ingeniería Biomédica",
          "Ingeniería de Sistemas",
          "Ingeniería de Software",
          "Ciencias de la Computación",
          "Química",
          "Ingeniería Química",
          "Ingeniería Agroindustrial",
          "Ingeniería del Agua y Tecnologías de Tratamientos",
          "Literatura",
          "Filosofía",
          "Lingüística",
          "Comunicación Social",
          "Arte",
          "Conservación y Restauración",
          "Bibliotecología y Ciencias de la Información",
          "Danza",
          "Lenguas",
          "Traducción e Interpretación",
          "Educación",
          "Educación Física",
          "Derecho",
          "Ciencia Política",
          "Historia",
          "Sociología",
          "Antropología",
          "Arqueología",
          "Trabajo Social",
          "Geografía"
        ]
      },
      {
        "sede": "Filial Distrital San Juan de Lurigancho",
        "region": "Lima",
        "provinciaDistrito": "Distrito de San Juan de Lurigancho",
        "carreras": [
          "Administración",
          "Negocios Internacionales",
          "Contabilidad",
          "Ingeniería Industrial",
          "Ingeniería de Sistemas",
          "Ingeniería Ambiental",
          "Ingeniería Eléctrica",
          "Ingeniería Electrónica",
          "Psicología"
        ]
      },
      {
        "sede": "Filial Huaral",
        "region": "Lima",
        "provinciaDistrito": "Provincia de Huaral",
        "carreras": [
          "Administración",
          "Negocios Internacionales"
        ]
      },
      {
        "sede": "Filial Chilca",
        "region": "Lima",
        "provinciaDistrito": "Provincia de Cañete — Distrito de Chilca",
        "carreras": [
          "Ingeniería Eléctrica",
          "Ingeniería Electrónica"
        ]
      },
      {
        "sede": "Filial Oyón",
        "region": "Lima",
        "provinciaDistrito": "Provincia de Oyón",
        "carreras": [
          "Ingeniería de Minas",
          "Ingeniería Civil"
        ]
      },
      {
        "sede": "Filial Villa Rica",
        "region": "Pasco",
        "provinciaDistrito": "Provincia de Oxapampa — Distrito de Villa Rica",
        "carreras": [
          "Negocios Internacionales"
        ]
      },
      {
        "sede": "Filial Huarmey",
        "region": "Áncash",
        "provinciaDistrito": "Provincia de Huarmey",
        "carreras": [
          "Contabilidad"
        ]
      }
    ]
  },
  {
    "id": 28,
    "nombre": "Universidad Nacional Tecnológica de Lima Sur",
    "tipo": "Pública",
    "regionPrincipal": "Lima",
    "direccionSedeCentral": "Av. Bolivar s/n, sector 3, grupo 1, Mz. A, sublote 3, Villa El Salvador",
    "telefono": "(01) 715-8878",
    "sitioWeb": "http://www.untels.edu.pe/",
    "estadoLicenciamiento": "Licenciada",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Lima",
        "provinciaDistrito": "Villa El Salvador",
        "carreras": [
          "Administración de Empresas",
          "Marketing y Negocios Internacionales",
          "Ingeniería Ambiental",
          "Ingeniería Industrial",
          "Ingeniería de Sistemas",
          "Ingeniería de Software",
          "Ingeniería de Ciencia de Datos e Inteligencia Artificial",
          "Ingeniería Electrónica y Telecomunicaciones",
          "Ingeniería Mecánica y Eléctrica",
          "Ingeniería Mecatrónica"
        ]
      }
    ]
  },
  {
    "id": 29,
    "nombre": "Universidad Nacional de Barranca",
    "tipo": "Pública",
    "regionPrincipal": "Lima",
    "direccionSedeCentral": "Av. Toribio Luzuraga N.° 376, Barranca",
    "telefono": "(01) 235-5815",
    "sitioWeb": "https://www.unab.edu.pe",
    "estadoLicenciamiento": "Licenciada",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Lima",
        "provinciaDistrito": "Barranca",
        "carreras": [
          "Administración",
          "Contabilidad",
          "Derecho y Corporativo",
          "Ingeniería Civil",
          "Ingeniería de Sistemas",
          "Ingeniería en Industrias Alimentarias",
          "Ingeniería Gastronómica",
          "Enfermería",
          "Obstetricia"
        ]
      }
    ]
  },
  {
    "id": 30,
    "nombre": "Universidad Nacional de Cañete",
    "tipo": "Pública",
    "regionPrincipal": "Lima",
    "direccionSedeCentral": "Jr. San Agustín N.° 124, Cañete",
    "telefono": "(01) 589-2038",
    "sitioWeb": "https://www.undc.edu.pe",
    "estadoLicenciamiento": "Licenciada",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Lima",
        "provinciaDistrito": "Cañete",
        "carreras": [
          "Administración",
          "Administración de Turismo y Hotelería",
          "Contabilidad",
          "Derecho y Ciencias Políticas",
          "Ingeniería de Sistemas",
          "Agronomía"
        ]
      }
    ]
  },
  {
    "id": 31,
    "nombre": "Universidad Nacional de Educación Enrique Guzmán y Valle",
    "tipo": "Pública",
    "regionPrincipal": "Lima",
    "direccionSedeCentral": "Av. Enrique Guzmán y Valle N.° 951, Chosica",
    "telefono": "(01) 313-3700",
    "sitioWeb": "https://www.une.edu.pe/",
    "estadoLicenciamiento": "Licenciada",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Lima",
        "provinciaDistrito": "Chosica",
        "carreras": [
          "Nutrición Humana",
          "Administración de Empresas",
          "Administración de Negocios Internacionales",
          "Gastronomía",
          "Turismo y Hotelería",
          "Educación Inicial (Niñez Temprana; Discapacidad Intelectual)",
          "Educación Primaria",
          "Educación Básica Alternativa",
          "Educación Física",
          "Educación con especialidad en Matemática",
          "Educación con especialidad en Informática",
          "Educación con especialidad en Matemática e Informática",
          "Educación con especialidad en Biología - Ciencias Naturales",
          "Educación con especialidad en Biología - Informática",
          "Educación con especialidad en Física-Matemática",
          "Educación con especialidad en Química - Ciencias Naturales",
          "Educación con especialidad en Química",
          "Física y Biología",
          "Educación con especialidad en Literatura",
          "Educación con especialidad en Lengua Española",
          "Educación con especialidad en Lengua Española - Inglés",
          "Educación con especialidad en Educación Intercultural Bilingüe - Lengua Española",
          "Educación con especialidad en Inglés - Alemán",
          "Educación con especialidad en Inglés - Español como Lengua Extranjera",
          "Educación con especialidad en Inglés - Francés",
          "Educación con especialidad en Inglés - Italiano",
          "Educación con especialidad en Ciencias Sociales - Historia",
          "Educación con especialidad en Ciencias Sociales - Geografía",
          "Educación con especialidad en Ciencias Sociales - Filosofía",
          "Educación con especialidad en Ciencias Sociales - Psicología",
          "Educación con especialidad en Educación Artística - Artes Plásticas",
          "Educación con especialidad en Educación Artística - Música",
          "Educación con especialidad en Educación Artística - Teatro",
          "Educación con especialidad en Agropecuaria",
          "Educación con especialidad en Desarrollo Ambiental",
          "Educación con especialidad en Industria Alimentaria y Nutrición",
          "Educación con especialidad en Artes Industriales",
          "Educación con especialidad en Automatización Industrial",
          "Educación con especialidad en Construcción Civil",
          "Educación con especialidad en Construcciones Metálicas",
          "Educación con especialidad en Diseño Industrial y Arquitectónico",
          "Educación con especialidad en Ebanistería y Decoración",
          "Educación con especialidad en Electricidad",
          "Educación con especialidad en Electrónica e Informática",
          "Educación con especialidad en Fuerza Motriz",
          "Educación con especialidad en Mecánica de Producción",
          "Educación con especialidad en Metalurgia - Joyería",
          "Educación con especialidad en Telecomunicaciones e Informática",
          "Educación con especialidad en Tecnología del Vestido",
          "Educación con especialidad en Tecnología Textil"
        ]
      }
    ]
  },
  {
    "id": 32,
    "nombre": "Universidad Nacional de Ingeniería",
    "tipo": "Pública",
    "regionPrincipal": "Lima",
    "direccionSedeCentral": "Av. Túpac Amaru N.° 210, Rímac",
    "telefono": "(01) 481-1035",
    "sitioWeb": "https://www.uni.edu.pe",
    "estadoLicenciamiento": "Licenciada",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Lima",
        "provinciaDistrito": "Rímac",
        "carreras": [
          "Arquitectura",
          "Urbanismo",
          "Ingeniería Civil",
          "Ingeniería Económica",
          "Ingeniería Estadística",
          "Ingeniería Geológica",
          "Ingeniería Metalúrgica",
          "Ingeniería de Minas",
          "Ingeniería Industrial",
          "Ingeniería de Sistemas",
          "Ingeniería de Software",
          "Ingeniería de Inteligencia Artificial",
          "Ingeniería Eléctrica",
          "Ingeniería Electrónica",
          "Ingeniería de Telecomunicaciones",
          "Ingeniería de Ciberseguridad",
          "Ingeniería Biomédica",
          "Ingeniería Mecánica",
          "Ingeniería Mecánica y Eléctrica",
          "Ingeniería Naval",
          "Ingeniería Mecatrónica",
          "Ingeniería Aeroespacial",
          "Física",
          "Matemáticas",
          "Química",
          "Ingeniería Física",
          "Ciencia de la Computación",
          "Ingeniería Petroquímica",
          "Ingeniería de Petróleo y Gas Natural",
          "Ingeniería Química",
          "Ingeniería Textil",
          "Ingeniería Sanitaria",
          "Ingeniería de Higiene y Seguridad Industrial",
          "Ingeniería Ambiental"
        ]
      }
    ]
  },
  {
    "id": 33,
    "nombre": "Universidad Nacional de Música",
    "tipo": "Pública",
    "regionPrincipal": "Lima",
    "direccionSedeCentral": "Jr. Carabaya N.° 421, Cercado de Lima",
    "telefono": "(01) 652-9377",
    "sitioWeb": "https://www.unm.edu.pe/",
    "estadoLicenciamiento": "Pendiente de licenciamiento (según PDF)",
    "licenciada": false,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Lima",
        "provinciaDistrito": "Cercado de Lima",
        "carreras": [
          "Educación (bajo la denominación de Educación Musical)"
        ]
      }
    ]
  },
  {
    "id": 34,
    "nombre": "Universidad Nacional Autónoma de Alto Amazonas",
    "tipo": "Pública",
    "regionPrincipal": "Loreto",
    "direccionSedeCentral": "Prolongación Libertad N.° 1220-1228, Yurimaguas",
    "telefono": "(042) 633-543",
    "sitioWeb": "http://www.unaaa.edu.pe",
    "estadoLicenciamiento": "Licenciada",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Loreto",
        "provinciaDistrito": "Yurimaguas",
        "carreras": [
          "Contabilidad",
          "Negocios Internacionales y Turismo",
          "Agronomía",
          "Zootecnia",
          "Ciencias Biológicas y Acuicultura"
        ]
      }
    ]
  },
  {
    "id": 35,
    "nombre": "Universidad Nacional de la Amazonía Peruana",
    "tipo": "Pública",
    "regionPrincipal": "Loreto",
    "direccionSedeCentral": "Av. Almirante Grau N.° 1072, Iquitos",
    "telefono": "(065) 232-186",
    "sitioWeb": "https://www.gob.pe/unapiquitos",
    "estadoLicenciamiento": "Licenciada",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Loreto",
        "provinciaDistrito": "Iquitos",
        "carreras": [
          "Administración",
          "Contabilidad",
          "Economía",
          "Negocios Internacionales y Turismo",
          "Agronomía",
          "Ingeniería en Gestión Ambiental",
          "Acuicultura",
          "Ciencias Biológicas",
          "Ingeniería Forestal",
          "Ingeniería en Ecología de Bosques Tropicales",
          "Arquitectura",
          "Ingeniería Civil",
          "Ingeniería en Industrias Alimentarias",
          "Bromatología y Nutrición Humana",
          "Ingeniería de Sistemas e Informática",
          "Ingeniería Química",
          "Zootecnia",
          "Derecho y Ciencias Políticas",
          "Enfermería",
          "Farmacia y Bioquímica",
          "Medicina Humana",
          "Odontología",
          "Antropología Social",
          "Educación Física",
          "Educación Inicial",
          "Educación Primaria",
          "Educación Secundaria (Ciencias Naturales; Ciencias Sociales; Filosofía y Psicopedagogía; Idiomas Extranjeros: Inglés-Alemán, Inglés-Francés, Inglés-Portugués; Lengua y Literatura; Matemática e Informática)"
        ]
      }
    ]
  },
  {
    "id": 36,
    "nombre": "Universidad Nacional Amazónica de Madre de Dios",
    "tipo": "Pública",
    "regionPrincipal": "Madre de Dios",
    "direccionSedeCentral": "Av. Jorge Chávez N.° 1160, Tambopata",
    "telefono": "978-400-517",
    "sitioWeb": "https://www.gob.pe/unamad/",
    "estadoLicenciamiento": "Licenciada",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Madre de Dios",
        "provinciaDistrito": "Tambopata",
        "carreras": [
          "Administración y Negocios Internacionales",
          "Contabilidad y Finanzas",
          "Economía",
          "Ecoturismo",
          "Ingeniería Agroindustrial",
          "Ingeniería de Sistemas e Informática",
          "Ingeniería Forestal y Medio Ambiente",
          "Biología",
          "Enfermería",
          "Medicina Humana",
          "Medicina Veterinaria y Zootecnia",
          "Derecho y Ciencias Políticas",
          "Educación Especialidad Inicial y Especial",
          "Educación Especialidad Matemática y Computación",
          "Educación Especialidad Primaria e Informática"
        ]
      }
    ]
  },
  {
    "id": 37,
    "nombre": "Universidad Nacional de Moquegua",
    "tipo": "Pública",
    "regionPrincipal": "Moquegua",
    "direccionSedeCentral": "Prolongación Calle Áncash s/n, Cercado, Moquegua",
    "telefono": "(053) 670-168",
    "sitioWeb": "http://unam.edu.pe/",
    "estadoLicenciamiento": "Licenciada",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Moquegua",
        "provinciaDistrito": "Cercado (Moquegua)",
        "carreras": [
          "Administración",
          "Contabilidad",
          "Derecho",
          "Gestión Pública y Desarrollo Social",
          "Ingeniería Agroindustrial",
          "Ingeniería Ambiental",
          "Ingeniería Civil",
          "Ingeniería de Minas",
          "Ingeniería de Sistemas e Informática",
          "Ingeniería Pesquera",
          "Medicina Humana"
        ]
      }
    ]
  },
  {
    "id": 38,
    "nombre": "Universidad Nacional Daniel Alcides Carrión",
    "tipo": "Pública",
    "regionPrincipal": "Pasco",
    "direccionSedeCentral": "Pasaje 28 de julio N.° 4, Cerro de Pasco",
    "telefono": "(063) 422-197",
    "sitioWeb": "https://www.undac.edu.pe",
    "estadoLicenciamiento": "Licenciada",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Pasco",
        "provinciaDistrito": "Cerro de Pasco",
        "carreras": [
          "Administración",
          "Contabilidad",
          "Economía",
          "Agronomía",
          "Industrias Alimentarias",
          "Zootecnia",
          "Ingeniería Ambiental",
          "Ingeniería Civil",
          "Ingeniería de Minas",
          "Ingeniería de Sistemas y Computación",
          "Ingeniería Geológica",
          "Ingeniería Metalúrgica",
          "Ciencias de la Comunicación",
          "Derecho y Ciencias Políticas",
          "Educación Inicial",
          "Educación Primaria",
          "Educación Secundaria: Biología y Química",
          "Educación Secundaria: Ciencias Sociales",
          "Filosofía y Psicología Educativa",
          "Educación Secundaria: Comunicación y Literatura",
          "Educación Secundaria: Historia",
          "Ciencias Sociales y Turismo",
          "Educación Secundaria: Lenguas Extranjeras: Inglés y Francés",
          "Educación Secundaria: Matemática y Física",
          "Educación Secundaria: Tecnología Informática y Telecomunicaciones",
          "Enfermería",
          "Obstetricia",
          "Odontología",
          "Medicina Humana"
        ]
      }
    ]
  },
  {
    "id": 39,
    "nombre": "Universidad Nacional de Frontera",
    "tipo": "Pública",
    "regionPrincipal": "Piura",
    "direccionSedeCentral": "Av. San Hilarión N.° 101, Sullana",
    "telefono": "(073) 215-861",
    "sitioWeb": "https://www.unf.edu.pe",
    "estadoLicenciamiento": "Licenciada",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Piura",
        "provinciaDistrito": "Sullana",
        "carreras": [
          "Administración",
          "Administración Hotelera y de Turismo",
          "Contabilidad",
          "Derecho",
          "Educación Inicial",
          "Educación Primaria",
          "Ingeniería Ambiental",
          "Ingeniería de Industrias Alimentarias",
          "Ingeniería Económica",
          "Ingeniería en Biotecnología",
          "Ingeniería Forestal"
        ]
      }
    ]
  },
  {
    "id": 40,
    "nombre": "Universidad Nacional de Piura",
    "tipo": "Pública",
    "regionPrincipal": "Piura",
    "direccionSedeCentral": "Urb. Miraflores s/n, Castilla, Piura",
    "telefono": "(073) 284-700",
    "sitioWeb": "http://www.unp.edu.pe/",
    "estadoLicenciamiento": "Licenciada",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Piura",
        "provinciaDistrito": "Piura",
        "carreras": [
          "Ciencias Administrativas",
          "Ciencias Contables y Financieras",
          "Economía",
          "Agronomía",
          "Ingeniería Agrícola",
          "Ingeniería Zootecnia",
          "Medicina Veterinaria",
          "Ingeniería Pesquera",
          "Ingeniería de Minas",
          "Ingeniería Geológica",
          "Ingeniería de Petróleo",
          "Ingeniería Química",
          "Ingeniería Ambiental y Seguridad Industrial",
          "Ingeniería Industrial",
          "Ingeniería Informática",
          "Ingeniería Agroindustrial e Industrias Alimentarias",
          "Ingeniería Mecatrónica",
          "Ingeniería Civil",
          "Arquitectura y Urbanismo",
          "Ciencias Biológicas",
          "Estadística",
          "Física",
          "Ingeniería Electrónica y Telecomunicaciones",
          "Matemática",
          "Derecho y Ciencias Políticas",
          "Ciencia Política y Gobernabilidad",
          "Ciencias de la Comunicación",
          "Educación Inicial",
          "Educación Primaria",
          "Historia y Geografía",
          "Lengua y Literatura",
          "Enfermería",
          "Estomatología",
          "Medicina Humana",
          "Obstetricia",
          "Psicología"
        ]
      }
    ]
  },
  {
    "id": 41,
    "nombre": "Universidad Nacional de Juliaca",
    "tipo": "Pública",
    "regionPrincipal": "Puno",
    "direccionSedeCentral": "Av. Nueva Zelandia N.° 631, Juliaca",
    "telefono": "(051) 323-200",
    "sitioWeb": "https://unaj.edu.pe/",
    "estadoLicenciamiento": "Licenciada",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Puno",
        "provinciaDistrito": "Juliaca",
        "carreras": [
          "Administración y Emprendimiento Empresarial",
          "Economía",
          "Gestión Pública y Desarrollo Social",
          "Ingeniería Ambiental y Forestal",
          "Ingeniería de Industrias Alimentarias",
          "Ingeniería de Software y Sistemas",
          "Ingeniería en Energías Renovables",
          "Ingeniería Industrial",
          "Ingeniería Mecatrónica",
          "Ingeniería Textil y Confecciones"
        ]
      }
    ]
  },
  {
    "id": 42,
    "nombre": "Universidad Nacional del Altiplano",
    "tipo": "Pública",
    "regionPrincipal": "Puno",
    "direccionSedeCentral": "Av. Floral N.° 1153, Barrio Bellavista, Puno",
    "telefono": "(051) 352-206",
    "sitioWeb": "https://www.gob.pe/unap",
    "estadoLicenciamiento": "Licenciada",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Puno",
        "provinciaDistrito": "Puno",
        "carreras": [
          "Medicina Humana",
          "Derecho",
          "Educación",
          "Administración",
          "Contabilidad",
          "Economía",
          "Enfermería",
          "Medicina Veterinaria y Zootecnia",
          "Ingeniería Civil",
          "Ingeniería de Sistemas",
          "Ingeniería Agronómica",
          "Ingeniería Geológica",
          "Ingeniería Económica",
          "Ingeniería de Minas",
          "Ingeniería Estadística e Informática"
        ]
      }
    ]
  },
  {
    "id": 43,
    "nombre": "Universidad Nacional de San Martín",
    "tipo": "Pública",
    "regionPrincipal": "San Martín",
    "direccionSedeCentral": "Jr. Maynas N.° 177, Tarapoto",
    "telefono": "(042) 524-253",
    "sitioWeb": "https://unsm.edu.pe/",
    "estadoLicenciamiento": "Licenciada",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "San Martín",
        "provinciaDistrito": "Morales / Tarapoto (provincia de San Martín)",
        "carreras": [
          "Administración",
          "Contabilidad",
          "Economía",
          "Administración en Turismo",
          "Derecho",
          "Arquitectura",
          "Ingeniería Civil",
          "Ingeniería de Sistemas e Informática",
          "Agronomía",
          "Medicina Veterinaria",
          "Ingeniería Agroindustrial",
          "Enfermería",
          "Obstetricia",
          "Medicina Humana",
          "Idiomas"
        ]
      },
      {
        "sede": "Filial Moyobamba",
        "region": "San Martín",
        "provinciaDistrito": "Moyobamba (provincia de Moyobamba)",
        "carreras": [
          "Ingeniería Ambiental",
          "Ingeniería Sanitaria"
        ]
      },
      {
        "sede": "Filial Rioja",
        "region": "San Martín",
        "provinciaDistrito": "Rioja (provincia de Rioja)",
        "carreras": [
          "Contabilidad",
          "Educación Inicial",
          "Educación Primaria",
          "Educación Secundaria"
        ]
      },
      {
        "sede": "Filial Lamas",
        "region": "San Martín",
        "provinciaDistrito": "Lamas (provincia de Lamas)",
        "carreras": [
          "Turismo"
        ]
      }
    ]
  },
  {
    "id": 44,
    "nombre": "Universidad Nacional Jorge Basadre Grohmann",
    "tipo": "Pública",
    "regionPrincipal": "Tacna",
    "direccionSedeCentral": "Av. Miraflores s/n con calle Arica, Cercado, Tacna",
    "telefono": "(052) 583-000",
    "sitioWeb": "http://www.unjbg.edu.pe/portal/",
    "estadoLicenciamiento": "Licenciada",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Tacna",
        "provinciaDistrito": "Cercado (Tacna)",
        "carreras": [
          "Administración",
          "Ciencias Contables",
          "Ingeniería Económica",
          "Ingeniería Agronómica",
          "Ingeniería Agroindustrial",
          "Ingeniería Topográfica y Agrimensura",
          "Ingeniería Agrícola",
          "Arquitectura y Urbanismo",
          "Ingeniería Civil",
          "Ciencias Físico-Matemáticas (Física / Matemáticas)",
          "Ingeniería Estadística e Informática",
          "Ingeniería Geológica",
          "Ingeniería Metalúrgica",
          "Ingeniería de Minas",
          "Ingeniería Química",
          "Ingeniería Mecánica Eléctrica",
          "Ingeniería Electrónica",
          "Ingeniería de Sistemas",
          "Ciencias Biológicas (incluyendo Microbiología y Laboratorio Clínico, Pesquería y Ecología)",
          "Enfermería",
          "Medicina Humana",
          "Medicina Veterinaria y Zootecnia",
          "Nutrición Humana",
          "Odontología",
          "Derecho",
          "Trabajo Social",
          "Antropología",
          "Arte (Artes Plásticas, Danza, Música, Teatro)",
          "Ciencias de la Comunicación Social",
          "Sociología",
          "Turismo",
          "Educación Inicial",
          "Educación Primaria",
          "Educación Física",
          "Educación Secundaria (Ciencia, Tecnología y Ambiente; Ciencias Sociales; Lengua, Literatura, Psicología y Filosofía; Matemática, Física, Computación e Informática)"
        ]
      }
    ]
  },
  {
    "id": 45,
    "nombre": "Universidad Nacional de Tumbes",
    "tipo": "Pública",
    "regionPrincipal": "Tumbes",
    "direccionSedeCentral": "Av. Ciudad Universitaria s/n, Pampa Grande, Tumbes",
    "telefono": "922-130-266",
    "sitioWeb": "https://www.untumbes.edu.pe/",
    "estadoLicenciamiento": "Licenciada",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Tumbes",
        "provinciaDistrito": "Tumbes",
        "carreras": [
          "Administración",
          "Contabilidad",
          "Economía",
          "Turismo",
          "Ingeniería Agrónoma",
          "Ingeniería Forestal y Medio Ambiente",
          "Ingeniería Agroindustrial",
          "Ingeniería Agrícola",
          "Ingeniería Civil",
          "Medicina Veterinaria y Zootecnia",
          "Ingeniería Pesquera Acuícola",
          "Ingeniería Industrial Pesquera",
          "Ciencias de la Comunicación",
          "Derecho",
          "Educación Inicial",
          "Educación Primaria",
          "Psicología",
          "Enfermería",
          "Medicina Humana",
          "Nutrición y Dietética",
          "Obstetricia"
        ]
      }
    ]
  },
  {
    "id": 46,
    "nombre": "Universidad Nacional Intercultural de la Amazonía",
    "tipo": "Pública",
    "regionPrincipal": "Ucayali",
    "direccionSedeCentral": "Carretera San José km 0.63, Yarinacocha",
    "telefono": "(061) 596-438",
    "sitioWeb": "https://www.unia.edu.pe",
    "estadoLicenciamiento": "Licenciada",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Ucayali",
        "provinciaDistrito": "Yarinacocha",
        "carreras": [
          "Ingeniería Agroforestal Acuícola",
          "Ingeniería Agroindustrial",
          "Educación Inicial Bilingüe",
          "Educación Primaria Bilingüe"
        ]
      }
    ]
  },
  {
    "id": 47,
    "nombre": "Universidad Nacional de Ucayali",
    "tipo": "Pública",
    "regionPrincipal": "Ucayali",
    "direccionSedeCentral": "Carretera Federico Basadre s/n, km 6.6, Pucallpa",
    "telefono": "(061) 579-962",
    "sitioWeb": "https://www.unu.edu.pe",
    "estadoLicenciamiento": "Licenciada",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Ucayali",
        "provinciaDistrito": "Pucallpa",
        "carreras": [
          "Administración",
          "Contabilidad",
          "Economía y Negocios Internacionales",
          "Agronomía",
          "Ingeniería Agroindustrial",
          "Ingeniería Ambiental",
          "Ingeniería Civil",
          "Ingeniería de Sistemas",
          "Ingeniería Forestal",
          "Ciencias de la Comunicación",
          "Derecho y Ciencias Políticas",
          "Educación Inicial",
          "Educación Primaria",
          "Educación Secundaria Especialidad Ciencias Naturales y Medio Ambiente",
          "Educación Secundaria Especialidad Ciencias Sociales y Educación Intercultural",
          "Educación Secundaria Especialidad Idioma Inglés",
          "Educación Secundaria Especialidad Lengua y Literatura",
          "Educación Secundaria Especialidad Matemática",
          "Física e Informática",
          "Enfermería",
          "Medicina Humana",
          "Psicología"
        ]
      }
    ]
  },
  {
    "id": 48,
    "nombre": "Universidad Nacional Santiago Antúnez de Mayolo",
    "tipo": "Pública",
    "regionPrincipal": "Áncash",
    "direccionSedeCentral": "Av. Centenario N.° 200, Huaraz",
    "telefono": "(043) 640-020",
    "sitioWeb": "https://www.unasam.edu.pe/",
    "estadoLicenciamiento": "Licenciada",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Áncash",
        "provinciaDistrito": "Huaraz",
        "carreras": [
          "Administración",
          "Contabilidad",
          "Economía",
          "Turismo",
          "Arquitectura y Urbanismo",
          "Ingeniería Agrícola",
          "Ingeniería Agronómica",
          "Ingeniería Ambiental",
          "Ingeniería Civil",
          "Ingeniería de Industrias Alimentarias",
          "Ingeniería de Minas",
          "Ingeniería de Sistemas e Informática",
          "Ingeniería Industrial",
          "Ingeniería Sanitaria",
          "Estadística e Informática",
          "Matemática",
          "Arqueología",
          "Ciencias de la Comunicación",
          "Comunicación",
          "Lingüística y Literatura",
          "Derecho y Ciencias Políticas",
          "Lengua Extranjera: Inglés",
          "Matemática e Informática",
          "Primaria y Educación Bilingüe Intercultural",
          "Enfermería",
          "Medicina Humana",
          "Obstetricia"
        ]
      }
    ]
  },
  {
    "id": 49,
    "nombre": "Universidad Nacional del Santa",
    "tipo": "Pública",
    "regionPrincipal": "Áncash",
    "direccionSedeCentral": "Av. Pacífico N.° 508, Nuevo Chimbote",
    "telefono": "(043) 310-445",
    "sitioWeb": "https://www.uns.edu.pe",
    "estadoLicenciamiento": "Licenciada",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Áncash",
        "provinciaDistrito": "Nuevo Chimbote",
        "carreras": [
          "Ingeniería Agroindustrial",
          "Ingeniería Agrónoma",
          "Ingeniería Civil",
          "Ingeniería de Sistemas e Informática",
          "Ingeniería en Energía",
          "Ingeniería Mecánica",
          "Biología en Acuicultura",
          "Biotecnología",
          "Enfermería",
          "Medicina Humana",
          "Comunicación Social",
          "Derecho y Ciencias Políticas",
          "Educación Inicial",
          "Educación Primaria",
          "Educación Secundaria: Biología",
          "Química y Física",
          "Educación Secundaria: Filosofía",
          "Psicología y Ciencias Sociales",
          "Educación Secundaria: Historia",
          "Geografía y Ciencias Sociales",
          "Educación Secundaria: Idiomas: Inglés – Francés",
          "Educación Secundaria: Lengua y Literatura",
          "Educación Secundaria: Matemática",
          "Computación y Física"
        ]
      }
    ]
  },
  {
    "id": 50,
    "nombre": "Universidad Tecnológica de los Andes",
    "tipo": "Privada",
    "regionPrincipal": "Apurímac",
    "direccionSedeCentral": "Av. Perú N.° 700, Abancay",
    "telefono": "(083) 321-599",
    "sitioWeb": "https://utea.edu.pe/",
    "estadoLicenciamiento": "Licenciada (Licencia Institucional)",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Apurímac",
        "provinciaDistrito": "Abancay",
        "carreras": [
          "Agronomía",
          "Ingeniería Ambiental y Recursos Naturales",
          "Ingeniería Civil",
          "Ingeniería de Sistemas e Informática",
          "Contabilidad",
          "Derecho",
          "Educación",
          "Turismo",
          "Hotelería y Gastronomía",
          "Enfermería",
          "Estomatología"
        ]
      }
    ]
  },
  {
    "id": 51,
    "nombre": "Universidad Católica San Pablo",
    "tipo": "Privada",
    "regionPrincipal": "Arequipa",
    "direccionSedeCentral": "Urb. Campiña Paisajista s/n, Quinta Vivanco, Arequipa",
    "telefono": "(054) 605-630",
    "sitioWeb": "https://ucsp.edu.pe/",
    "estadoLicenciamiento": "Licenciada (Licencia Institucional)",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Arequipa",
        "provinciaDistrito": "Arequipa",
        "carreras": [
          "Administración de Negocios",
          "Contabilidad",
          "Arquitectura y Urbanismo",
          "Ciencia de la Computación",
          "Ciencia de Datos",
          "Inteligencia Artificial",
          "Ingeniería Ambiental",
          "Ingeniería Civil",
          "Ingeniería Electrónica y de Telecomunicaciones",
          "Ingeniería Industrial",
          "Ingeniería Mecatrónica",
          "Derecho",
          "Ciencia Política",
          "Educación",
          "Educación Secundaria",
          "Psicología",
          "Medicina Humana"
        ]
      }
    ]
  },
  {
    "id": 52,
    "nombre": "Universidad Católica de Santa María",
    "tipo": "Privada",
    "regionPrincipal": "Arequipa",
    "direccionSedeCentral": "Urb. San José s/n, Umacollo, Arequipa",
    "telefono": "(054) 382-038",
    "sitioWeb": "https://www.ucsm.edu.pe/",
    "estadoLicenciamiento": "Licenciada (Licencia Institucional)",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Arequipa",
        "provinciaDistrito": "Arequipa",
        "carreras": [
          "Administración de Empresas",
          "Contabilidad",
          "Ingeniería Comercial",
          "Turismo y Hotelería",
          "Arquitectura",
          "Ingeniería Agronómica y Agrícola",
          "Ingeniería Ambiental",
          "Ingeniería Biotecnológica",
          "Ingeniería Civil",
          "Ingeniería de Industria Alimentaria",
          "Ingeniería de Minas",
          "Ingeniería de Sistemas",
          "Ingeniería Electrónica",
          "Ingeniería Industrial",
          "Ingeniería Mecánica",
          "Ingeniería Mecánica Eléctrica",
          "Ingeniería Mecatrónica",
          "Ciencia Política y Gobierno",
          "Comunicación Social",
          "Publicidad y Multimedia",
          "Derecho",
          "Educación Inicial",
          "Educación Primaria",
          "Educación Secundaria",
          "Trabajo Social",
          "Teología",
          "Enfermería",
          "Farmacia y Bioquímica",
          "Medicina Humana",
          "Medicina Veterinaria y Zootecnia",
          "Obstetricia y Puericultura",
          "Odontología",
          "Psicología",
          "Tecnología Médica"
        ]
      }
    ]
  },
  {
    "id": 53,
    "nombre": "Universidad La Salle",
    "tipo": "Privada",
    "regionPrincipal": "Arequipa",
    "direccionSedeCentral": "Av. Alfonso Ugarte N.° 517, Cercado, Arequipa",
    "telefono": "(054) 606-500",
    "sitioWeb": "https://www.ulasalle.edu.pe/",
    "estadoLicenciamiento": "Licenciada (Licencia Institucional)",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Arequipa",
        "provinciaDistrito": "Cercado (Arequipa)",
        "carreras": [
          "Administración y Negocios Internacionales",
          "Ingeniería Comercial",
          "Arquitectura y Urbanismo",
          "Ingeniería de Software",
          "Ingeniería Industrial",
          "Ciencias de la Comunicación",
          "Derecho",
          "Psicología"
        ]
      }
    ]
  },
  {
    "id": 54,
    "nombre": "Universidad Andina del Cusco",
    "tipo": "Privada",
    "regionPrincipal": "Cusco",
    "direccionSedeCentral": "Urb. Ingeniería Larapa Grande A-5, San Jerónimo, Cusco",
    "telefono": "(084) 605-000",
    "sitioWeb": "https://www.uandina.edu.pe/",
    "estadoLicenciamiento": "Licenciada (Licencia Institucional)",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Cusco",
        "provinciaDistrito": "Cusco",
        "carreras": [
          "Administración",
          "Administración de Negocios Internacionales",
          "Contabilidad",
          "Economía",
          "Finanzas",
          "Marketing",
          "Turismo",
          "Arquitectura",
          "Ingeniería Ambiental",
          "Ingeniería Civil",
          "Ingeniería de Sistemas",
          "Ingeniería Industrial",
          "Derecho",
          "Educación",
          "Enfermería",
          "Estomatología",
          "Medicina Humana",
          "Obstetricia",
          "Psicología",
          "Tecnología Médica"
        ]
      }
    ]
  },
  {
    "id": 55,
    "nombre": "Universidad para el Desarrollo Andino",
    "tipo": "Privada",
    "regionPrincipal": "Huancavelica",
    "direccionSedeCentral": "Av. Ricardo Fernández N.° 103, Lircay",
    "telefono": "(067) 458-288",
    "sitioWeb": "https://udea.edu.pe/",
    "estadoLicenciamiento": "Licenciada (Licencia Institucional)",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Huancavelica",
        "provinciaDistrito": "Lircay",
        "carreras": [
          "Ciencias Agrarias",
          "Ingeniería Informática",
          "Educación Inicial y Bilingüe",
          "Educación Primaria y Bilingüe",
          "Educación Secundaria y Bilingüe"
        ]
      }
    ]
  },
  {
    "id": 56,
    "nombre": "Universidad de Huánuco",
    "tipo": "Privada",
    "regionPrincipal": "Huánuco",
    "direccionSedeCentral": "Jr. Hermilio Valdizan N.° 871, Huánuco",
    "telefono": "(062) 519-773",
    "sitioWeb": "http://www.udh.edu.pe/",
    "estadoLicenciamiento": "Licenciada (Licencia Institucional)",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Huánuco",
        "provinciaDistrito": "Huánuco",
        "carreras": [
          "Administración de Empresas",
          "Contabilidad y Finanzas",
          "Marketing y Negocios Internacionales",
          "Turismo",
          "Hotelería y Gastronomía",
          "Arquitectura",
          "Ingeniería Ambiental",
          "Ingeniería Civil",
          "Ingeniería de Sistemas e Informática",
          "Derecho y Ciencias Políticas",
          "Educación Básica: Inicial y Primaria",
          "Educación: Especialidad Idioma Extranjero Inglés",
          "Enfermería",
          "Obstetricia",
          "Odontología",
          "Psicología"
        ]
      }
    ]
  },
  {
    "id": 57,
    "nombre": "Universidad Autónoma de Ica",
    "tipo": "Privada",
    "regionPrincipal": "Ica",
    "direccionSedeCentral": "Av. Abelardo Alva Maúrtua N.° 489-499, Chincha",
    "telefono": "(056) 269-176",
    "sitioWeb": "https://autonomadeica.edu.pe/",
    "estadoLicenciamiento": "Licenciada (Licencia Institucional)",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Ica",
        "provinciaDistrito": "Chincha",
        "carreras": [
          "Administración y Finanzas",
          "Administración y Negocios Internacionales",
          "Contabilidad",
          "Ingeniería Industrial",
          "Ingeniería de Sistemas",
          "Derecho",
          "Psicología",
          "Enfermería",
          "Obstetricia",
          "Tecnología Médica en Laboratorio Clínico y Anatomía Patológica",
          "Tecnología Médica en Terapia Física y Rehabilitación"
        ]
      }
    ]
  },
  {
    "id": 58,
    "nombre": "Universidad Continental",
    "tipo": "Privada",
    "regionPrincipal": "Junín",
    "direccionSedeCentral": "Av. San Carlos N.° 1980, Huancayo",
    "telefono": "(064) 481-430",
    "sitioWeb": "https://ucontinental.edu.pe/",
    "estadoLicenciamiento": "Licenciada (Licencia Institucional)",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Junín",
        "provinciaDistrito": "Huancayo",
        "carreras": [
          "Administración",
          "Administración y Finanzas",
          "Administración y Gestión del Talento Humano",
          "Administración y Marketing",
          "Administración y Negocios Digitales",
          "Administración y Negocios Internacionales",
          "Arquitectura",
          "Arquitectura y Diseño de Interiores",
          "Ciencias de la Comunicación",
          "Contabilidad y Finanzas",
          "Derecho",
          "Economía",
          "Enfermería",
          "Farmacia y Bioquímica",
          "Ingeniería Ambiental",
          "Ingeniería Civil",
          "Ingeniería de Minas",
          "Ingeniería de Sistemas e Informática",
          "Ingeniería Eléctrica",
          "Ingeniería Empresarial",
          "Ingeniería Industrial",
          "Ingeniería Mecánica",
          "Ingeniería Mecatrónica",
          "Medicina Humana",
          "Odontología",
          "Psicología",
          "Tecnología Médica – Especialidad en Terapia Física y Rehabilitación",
          "Tecnología Médica – Laboratorio Clínico y Anatomía Patológica",
          "Tecnología Médica – Radiología",
          "Ciencia de la Computación",
          "Educación con especialidad en innovación y aprendizaje digital"
        ],
        "modalidades": [
          "A distancia",
          "Presencial",
          "Semipresencial",
          "Semipresencial / a distancia"
        ],
        "carrerasDistancia": [
          "Administración",
          "Administración y Finanzas",
          "Administración y Gestión del Talento Humano",
          "Administración y Marketing",
          "Administración y Negocios Digitales",
          "Administración y Negocios Internacionales",
          "Contabilidad y Finanzas",
          "Derecho",
          "Ingeniería Ambiental",
          "Ingeniería de Sistemas e Informática",
          "Ingeniería Empresarial",
          "Ingeniería Industrial",
          "Psicología",
          "Ciencia de la Computación",
          "Educación con especialidad en innovación y aprendizaje digital"
        ]
      },
      {
        "sede": "Filial Lima (Los Olivos)",
        "region": "Lima",
        "provinciaDistrito": "Distrito de Los Olivos",
        "carreras": [
          "Administración",
          "Marketing",
          "Negocios Internacionales",
          "Contabilidad",
          "Economía",
          "Arquitectura",
          "Ingeniería Ambiental",
          "Ingeniería Civil",
          "Ingeniería de Minas",
          "Ingeniería de Sistemas",
          "Ingeniería Eléctrica",
          "Ingeniería Electrónica",
          "Ingeniería Industrial",
          "Ingeniería Mecánica",
          "Derecho",
          "Psicología",
          "Ciencias de la Comunicación",
          "Enfermería",
          "Medicina Humana"
        ]
      },
      {
        "sede": "Filial Lima (Miraflores)",
        "region": "Lima",
        "provinciaDistrito": "Distrito de Miraflores",
        "carreras": [
          "Administración",
          "Marketing",
          "Negocios Internacionales",
          "Contabilidad",
          "Economía",
          "Derecho",
          "Psicología",
          "Ciencias de la Comunicación",
          "Ingeniería de Sistemas",
          "Ingeniería Industrial"
        ]
      },
      {
        "sede": "Filial Arequipa",
        "region": "Arequipa",
        "provinciaDistrito": "Provincia de Arequipa — Distrito de José Luis Bustamante y Rivero",
        "carreras": [
          "Administración",
          "Marketing",
          "Negocios Internacionales",
          "Contabilidad",
          "Economía",
          "Arquitectura",
          "Ingeniería Ambiental",
          "Ingeniería Civil",
          "Ingeniería de Minas",
          "Ingeniería de Sistemas",
          "Ingeniería Eléctrica",
          "Ingeniería Electrónica",
          "Ingeniería Industrial",
          "Ingeniería Mecánica",
          "Derecho",
          "Psicología",
          "Ciencias de la Comunicación",
          "Enfermería",
          "Medicina Humana"
        ]
      },
      {
        "sede": "Filial Cusco",
        "region": "Cusco",
        "provinciaDistrito": "Provincia del Cusco — Distrito de San Jerónimo",
        "carreras": [
          "Administración",
          "Marketing",
          "Negocios Internacionales",
          "Contabilidad",
          "Economía",
          "Arquitectura",
          "Ingeniería Ambiental",
          "Ingeniería Civil",
          "Ingeniería de Minas",
          "Ingeniería de Sistemas",
          "Ingeniería Industrial",
          "Derecho",
          "Psicología",
          "Ciencias de la Comunicación",
          "Enfermería"
        ]
      },
      {
        "sede": "Filial Ica",
        "region": "Ica",
        "provinciaDistrito": "Provincia de Ica — Distrito de Subtanjalla",
        "carreras": [
          "Administración",
          "Marketing",
          "Negocios Internacionales",
          "Contabilidad",
          "Arquitectura",
          "Ingeniería Ambiental",
          "Ingeniería Civil",
          "Ingeniería de Sistemas",
          "Ingeniería Industrial",
          "Derecho",
          "Psicología",
          "Enfermería"
        ]
      }
    ]
  },
  {
    "id": 59,
    "nombre": "Universidad Peruana Los Andes",
    "tipo": "Privada",
    "regionPrincipal": "Junín",
    "direccionSedeCentral": "Av. Giráldez N.° 230, Huancayo",
    "telefono": "(064) 224-479",
    "sitioWeb": "https://upla.edu.pe/",
    "estadoLicenciamiento": "Licenciada (Licencia Institucional)",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Junín",
        "provinciaDistrito": "Huancayo",
        "carreras": [
          "Administración",
          "Administración e Inteligencia de Negocios",
          "Administración y Gestión del Talento Humano",
          "Administración y Negocios Globales",
          "Administración y Sistemas",
          "Contabilidad y Finanzas",
          "Arquitectura",
          "Ingeniería Ambiental",
          "Ingeniería Civil",
          "Ingeniería de Sistemas y Computación",
          "Ingeniería Industrial",
          "Derecho",
          "Educación Inicial",
          "Educación Primaria",
          "Enfermería",
          "Farmacia y Bioquímica",
          "Medicina Humana",
          "Medicina Veterinaria y Zootecnia",
          "Nutrición Humana",
          "Obstetricia",
          "Odontología",
          "Psicología",
          "Tecnología Médica en Laboratorio Clínico y Anatomía Patológica",
          "Tecnología Médica en Optometría",
          "Tecnología Médica en Radiología",
          "Tecnología Médica en Terapia Física y Rehabilitación"
        ]
      },
      {
        "sede": "Filial Chanchamayo",
        "region": "Junín",
        "provinciaDistrito": "Provincia de Chanchamayo — Distrito de Chanchamayo / La Merced",
        "carreras": [
          "Administración",
          "Contabilidad",
          "Derecho",
          "Ingeniería Civil",
          "Ingeniería de Sistemas y Computación",
          "Educación Inicial",
          "Educación Primaria",
          "Psicología"
        ]
      }
    ]
  },
  {
    "id": 60,
    "nombre": "Universidad Peruana del Centro",
    "tipo": "Privada",
    "regionPrincipal": "Junín",
    "direccionSedeCentral": "Jr. Moquegua N.° 474-478, Huancayo",
    "telefono": "(064) 202-005",
    "sitioWeb": "https://www.upecen.edu.pe/",
    "estadoLicenciamiento": "Licenciada (Licencia Institucional)",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Junín",
        "provinciaDistrito": "Huancayo",
        "carreras": [
          "Administración de Empresas",
          "Contabilidad y Finanzas",
          "Economía",
          "Ingeniería Civil",
          "Derecho y Ciencia Política",
          "Educación Inicial",
          "Educación Primaria",
          "Educación con mención en Matemática e Informática",
          "Educación Física",
          "Recreación y Deporte",
          "Educación con mención en Idiomas Extranjeros",
          "Educación con mención en Ciencias Sociales",
          "Educación con mención en Ciencia y Tecnología",
          "Educación con mención en Comunicación",
          "Enfermería",
          "Obstetricia",
          "Psicología"
        ]
      }
    ]
  },
  {
    "id": 61,
    "nombre": "Universidad Privada de Huancayo Franklin Roosevelt",
    "tipo": "Privada",
    "regionPrincipal": "Junín",
    "direccionSedeCentral": "Av. Giráldez N.° 542, Huancayo",
    "telefono": "(064) 219-604",
    "sitioWeb": "https://uroosevelt.edu.pe/",
    "estadoLicenciamiento": "Licenciada (Licencia Institucional)",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Junín",
        "provinciaDistrito": "Huancayo",
        "carreras": [
          "Administración de Empresas",
          "Administración y Negocios Internacionales",
          "Ciencias Farmacéuticas y Bioquímica",
          "Derecho",
          "Enfermería",
          "Estomatología",
          "Medicina Humana",
          "Obstetricia",
          "Psicología"
        ]
      }
    ]
  },
  {
    "id": 62,
    "nombre": "Universidad Católica de Trujillo Benedicto XVI",
    "tipo": "Privada",
    "regionPrincipal": "La Libertad",
    "direccionSedeCentral": "Panamericana Norte km 555, Moche",
    "telefono": "(044) 607-430",
    "sitioWeb": "https://www.uct.edu.pe/",
    "estadoLicenciamiento": "Licenciada (Licencia Institucional)",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "La Libertad",
        "provinciaDistrito": "Moche",
        "carreras": [
          "Administración",
          "Administración Turística",
          "Contabilidad",
          "Gastronomía y Gestión Empresarial",
          "Arquitectura",
          "Ingeniería Ambiental",
          "Ingeniería Civil",
          "Ingeniería de Minas",
          "Ingeniería Industrial",
          "Ingeniería Informática",
          "Ingeniería Mecánico Eléctrica",
          "Ciencias de la Comunicación",
          "Derecho",
          "Educación Especial",
          "Educación Física",
          "Recreación y Deportes",
          "Educación Inicial",
          "Educación Primaria",
          "Educación Secundaria con mención en Ciencias Sociales",
          "Educación Secundaria con mención en Computación e Informática",
          "Educación Secundaria con mención en Filosofía",
          "Psicología y Religión",
          "Educación Secundaria con mención en Lengua y Literatura",
          "Educación Secundaria con mención en Matemática y Física",
          "Enfermería",
          "Farmacia y Bioquímica",
          "Nutrición Humana y Dietética",
          "Psicología",
          "Tecnología Médica en la especialidad de Terapia Física y Rehabilitación",
          "Teología"
        ]
      }
    ]
  },
  {
    "id": 63,
    "nombre": "Universidad Privada Antenor Orrego",
    "tipo": "Privada",
    "regionPrincipal": "La Libertad",
    "direccionSedeCentral": "Av. América Sur N.° 3145, Trujillo",
    "telefono": "(044) 604-444",
    "sitioWeb": "https://upao.edu.pe/",
    "estadoLicenciamiento": "Licenciada (Licencia Institucional)",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "La Libertad",
        "provinciaDistrito": "Trujillo",
        "carreras": [
          "Administración",
          "Administración y Marketing",
          "Contabilidad",
          "Contabilidad y Finanzas",
          "Economía",
          "Economía y Negocios Internacionales",
          "Arquitectura",
          "Ingeniería Agrónoma",
          "Ingeniería Agrónoma y Agroexportación",
          "Ingeniería Biomédica",
          "Ingeniería Civil",
          "Ingeniería de Computación y Sistemas",
          "Ingeniería de Sistemas e Inteligencia Artificial",
          "Ingeniería Electrónica",
          "Ingeniería Electrónica y Mecatrónica",
          "Ingeniería en Industrias Alimentarias",
          "Ingeniería Industrial",
          "Ciencias de la Comunicación",
          "Comunicación y Medios Digitales",
          "Derecho",
          "Educación Inicial",
          "Educación Primaria",
          "Enfermería",
          "Estomatología",
          "Medicina Humana",
          "Medicina Veterinaria y Zootecnia",
          "Obstetricia",
          "Psicología"
        ]
      },
      {
        "sede": "Filial Piura",
        "region": "Piura",
        "provinciaDistrito": "Provincia de Piura — Distrito de Piura",
        "carreras": [
          "Administración",
          "Contabilidad",
          "Economía",
          "Derecho",
          "Ciencias de la Comunicación",
          "Arquitectura",
          "Ingeniería Civil",
          "Ingeniería de Sistemas",
          "Ingeniería Electrónica",
          "Ingeniería Industrial",
          "Enfermería",
          "Medicina Humana",
          "Obstetricia",
          "Psicología"
        ]
      }
    ]
  },
  {
    "id": 64,
    "nombre": "Universidad Privada del Norte",
    "tipo": "Privada",
    "regionPrincipal": "La Libertad",
    "direccionSedeCentral": "Av. El Ejercito N.° 990, Trujillo",
    "telefono": "(044) 606-200",
    "sitioWeb": "https://www.upn.edu.pe/",
    "estadoLicenciamiento": "Licenciada (Licencia Institucional)",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "La Libertad",
        "provinciaDistrito": "Trujillo — Sede El Molino (Urb. El Molino, Av. del Ejército 920)",
        "carreras": [
          "Administración",
          "Administración Bancaria y Financiera",
          "Administración y Marketing",
          "Administración y Negocios Internacionales",
          "Administración y Servicios Turísticos",
          "Contabilidad y Finanzas",
          "Economía",
          "Economía y Negocios Internacionales",
          "Gastronomía y Gestión de Restaurantes",
          "Derecho",
          "Ingeniería de Sistemas Computacionales",
          "Ingeniería Industrial",
          "Ingeniería en Ciberseguridad",
          "Comunicación",
          "Comunicación y Diseño Gráfico",
          "Comunicación y Marketing Digital",
          "Enfermería",
          "Nutrición y Dietética",
          "Psicología",
          "Arquitectura y Diseño de Interiores"
        ]
      },
      {
        "sede": "Sede central",
        "region": "La Libertad",
        "provinciaDistrito": "Trujillo — Sede San Isidro (Urb. San Isidro 2da Etapa, Calle 31)",
        "carreras": [
          "Ingeniería Civil",
          "Ingeniería Industrial",
          "Ingeniería Ambiental",
          "Ingeniería de Minas",
          "Ingeniería Agroindustrial",
          "Ingeniería de Sistemas Computacionales",
          "Ingeniería de Software",
          "Ingeniería Mecatrónica",
          "Arquitectura y Diseño de Interiores",
          "Arquitectura y Urbanismo",
          "Comunicación y Marketing Digital",
          "Educación Inicial",
          "Educación Primaria"
        ]
      },
      {
        "sede": "Filial Cajamarca",
        "region": "Cajamarca",
        "provinciaDistrito": "Provincia de Cajamarca — Distrito de Cajamarca",
        "carreras": [
          "Administración",
          "Administración y Marketing",
          "Administración y Negocios Internacionales",
          "Contabilidad y Finanzas",
          "Economía",
          "Derecho",
          "Comunicación",
          "Arquitectura y Urbanismo",
          "Ingeniería Ambiental",
          "Ingeniería Civil",
          "Ingeniería de Minas",
          "Ingeniería de Sistemas Computacionales",
          "Ingeniería Electrónica",
          "Ingeniería Industrial",
          "Enfermería",
          "Nutrición y Dietética",
          "Psicología"
        ]
      },
      {
        "sede": "Filial Lima Norte (Los Olivos)",
        "region": "Lima",
        "provinciaDistrito": "Distrito de Los Olivos",
        "carreras": [
          "Administración",
          "Administración y Marketing",
          "Administración y Negocios Internacionales",
          "Contabilidad y Finanzas",
          "Economía",
          "Derecho",
          "Comunicación",
          "Diseño Gráfico",
          "Arquitectura y Urbanismo",
          "Ingeniería Ambiental",
          "Ingeniería Civil",
          "Ingeniería de Minas",
          "Ingeniería de Sistemas Computacionales",
          "Ingeniería Electrónica",
          "Ingeniería Industrial",
          "Enfermería",
          "Medicina Humana",
          "Nutrición y Dietética",
          "Psicología"
        ]
      },
      {
        "sede": "Filial Lima Centro (Breña)",
        "region": "Lima",
        "provinciaDistrito": "Distrito de Breña",
        "carreras": [
          "Administración",
          "Administración y Marketing",
          "Administración y Negocios Internacionales",
          "Contabilidad y Finanzas",
          "Economía",
          "Derecho",
          "Comunicación",
          "Diseño Gráfico",
          "Arquitectura y Urbanismo",
          "Ingeniería Ambiental",
          "Ingeniería Civil",
          "Ingeniería de Sistemas Computacionales",
          "Ingeniería Electrónica",
          "Ingeniería Industrial",
          "Enfermería",
          "Nutrición y Dietética",
          "Psicología"
        ]
      },
      {
        "sede": "Filial San Juan de Lurigancho",
        "region": "Lima",
        "provinciaDistrito": "Distrito de San Juan de Lurigancho",
        "carreras": [
          "Administración",
          "Administración y Marketing",
          "Administración y Negocios Internacionales",
          "Contabilidad y Finanzas",
          "Derecho",
          "Comunicación",
          "Diseño Gráfico",
          "Arquitectura y Urbanismo",
          "Ingeniería Ambiental",
          "Ingeniería Civil",
          "Ingeniería de Sistemas Computacionales",
          "Ingeniería Electrónica",
          "Ingeniería Industrial",
          "Enfermería",
          "Nutrición y Dietética",
          "Psicología"
        ]
      },
      {
        "sede": "Filial Comas",
        "region": "Lima",
        "provinciaDistrito": "Distrito de Comas",
        "carreras": [
          "Administración",
          "Administración y Marketing",
          "Administración y Negocios Internacionales",
          "Contabilidad y Finanzas",
          "Derecho",
          "Comunicación",
          "Diseño Gráfico",
          "Arquitectura y Urbanismo",
          "Ingeniería Ambiental",
          "Ingeniería Civil",
          "Ingeniería de Sistemas Computacionales",
          "Ingeniería Industrial",
          "Enfermería",
          "Nutrición y Dietética",
          "Psicología"
        ]
      },
      {
        "sede": "Filial Chorrillos",
        "region": "Lima",
        "provinciaDistrito": "Distrito de Chorrillos",
        "carreras": [
          "Administración",
          "Administración y Marketing",
          "Administración y Negocios Internacionales",
          "Contabilidad y Finanzas",
          "Derecho",
          "Comunicación",
          "Diseño Gráfico",
          "Arquitectura y Urbanismo",
          "Ingeniería Ambiental",
          "Ingeniería Civil",
          "Ingeniería de Sistemas Computacionales",
          "Ingeniería Industrial",
          "Enfermería",
          "Nutrición y Dietética",
          "Psicología"
        ]
      },
      {
        "sede": "Filial Ate",
        "region": "Lima",
        "provinciaDistrito": "Distrito de Ate",
        "carreras": [
          "Administración",
          "Administración y Marketing",
          "Administración y Negocios Internacionales",
          "Contabilidad y Finanzas",
          "Derecho",
          "Comunicación",
          "Arquitectura y Urbanismo",
          "Ingeniería Ambiental",
          "Ingeniería Civil",
          "Ingeniería de Sistemas Computacionales",
          "Ingeniería Industrial",
          "Enfermería",
          "Nutrición y Dietética",
          "Psicología"
        ]
      }
    ]
  },
  {
    "id": 65,
    "nombre": "Universidad Católica Santo Toribio de Mogrovejo",
    "tipo": "Privada",
    "regionPrincipal": "Lambayeque",
    "direccionSedeCentral": "Av. San Josemaría Escrivá de Balaguer N.° 855, Chiclayo",
    "telefono": "(074) 606-200",
    "sitioWeb": "http://www.usat.edu.pe/",
    "estadoLicenciamiento": "Licenciada (Licencia Institucional)",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Lambayeque",
        "provinciaDistrito": "Chiclayo",
        "carreras": [
          "Administración de Empresas",
          "Administración Hotelera y de Servicios Turísticos",
          "Contabilidad",
          "Economía",
          "Arquitectura",
          "Ingeniería Civil Ambiental",
          "Ingeniería de Sistemas y Computación",
          "Ingeniería Industrial",
          "Ingeniería Mecánica Eléctrica",
          "Comunicación",
          "Derecho",
          "Educación Inicial",
          "Educación Primaria",
          "Educación Secundaria: Filosofía y Teología",
          "Educación Secundaria: Historia",
          "Geografía y Turismo",
          "Educación Secundaria: Lengua y Literatura",
          "Educación Secundaria: Matemática e Informática",
          "Enfermería",
          "Medicina Humana",
          "Odontología",
          "Psicología"
        ]
      }
    ]
  },
  {
    "id": 66,
    "nombre": "Universidad Señor de Sipán",
    "tipo": "Privada",
    "regionPrincipal": "Lambayeque",
    "direccionSedeCentral": "Carretera Pimentel km 5, Chiclayo",
    "telefono": "(074) 481-612",
    "sitioWeb": "https://www.uss.edu.pe/",
    "estadoLicenciamiento": "Licenciada (Licencia Institucional)",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Lambayeque",
        "provinciaDistrito": "Chiclayo",
        "carreras": [
          "Administración",
          "Administración de Negocios Internacionales",
          "Administración y Marketing",
          "Contabilidad",
          "Contabilidad y Finanzas",
          "Arquitectura",
          "Artes & Diseño Gráfico Empresarial",
          "Ingeniería Civil",
          "Ingeniería Industrial",
          "Ingeniería de Sistemas e Informática",
          "Ciencias de la Comunicación",
          "Derecho",
          "Enfermería",
          "Psicología"
        ]
      }
    ]
  },
  {
    "id": 67,
    "nombre": "Facultad de Teología Pontificia y Civil de Lima",
    "tipo": "Privada",
    "regionPrincipal": "Lima",
    "direccionSedeCentral": "Calle Carlos Bondy N.° 700, Pueblo Libre",
    "telefono": "(01) 461-0013",
    "sitioWeb": "https://www.ftpcl.edu.pe/",
    "estadoLicenciamiento": "Licenciada (Licencia Institucional)",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Lima",
        "provinciaDistrito": "Pueblo Libre",
        "carreras": [
          "Educación",
          "Programa académico de Educación con mención en CCSS, Filosofía y Religión",
          "Programa académico de Educación con mención en Educación Religiosa"
        ]
      }
    ]
  },
  {
    "id": 68,
    "nombre": "Pontificia Universidad Católica del Perú",
    "tipo": "Privada",
    "regionPrincipal": "Lima",
    "direccionSedeCentral": "Av. Universitaria N.° 1801, San Miguel",
    "telefono": "(01) 626-2000",
    "sitioWeb": "https://www.pucp.edu.pe/",
    "estadoLicenciamiento": "Licenciada (Licencia Institucional)",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Lima",
        "provinciaDistrito": "San Miguel",
        "carreras": [
          "Gestión",
          "Contabilidad",
          "Economía",
          "Finanzas",
          "Arquitectura",
          "Diseño Gráfico",
          "Ingeniería Ambiental y Sostenible",
          "Ingeniería Civil",
          "Ingeniería de las Telecomunicaciones",
          "Ingeniería Industrial",
          "Ingeniería Mecánica",
          "Ingeniería Informática",
          "Comunicación Audiovisual",
          "Comunicación para el Desarrollo",
          "Publicidad",
          "Periodismo",
          "Derecho",
          "Psicología",
          "Educación"
        ]
      }
    ]
  },
  {
    "id": 69,
    "nombre": "Universidad Antonio Ruiz de Montoya",
    "tipo": "Privada",
    "regionPrincipal": "Lima",
    "direccionSedeCentral": "Av. Paso de los Andes N.° 970, Pueblo Libre",
    "telefono": "(01) 719-5990",
    "sitioWeb": "https://www.uarm.edu.pe/",
    "estadoLicenciamiento": "Licenciada (Licencia Institucional)",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Lima",
        "provinciaDistrito": "Pueblo Libre",
        "carreras": [
          "Administración",
          "Negocios Internacionales y Logística",
          "Contabilidad y Auditoría",
          "Economía y Gestión Ambiental",
          "Ingeniería Industrial",
          "Periodismo",
          "Derecho",
          "Psicología",
          "Educación",
          "Pedagogía e Innovación Educativa"
        ]
      }
    ]
  },
  {
    "id": 70,
    "nombre": "Universidad Autónoma del Perú",
    "tipo": "Privada",
    "regionPrincipal": "Lima",
    "direccionSedeCentral": "Carretera Panamericana Sur km 16.3, Villa El Salvador",
    "telefono": "(01) 715-3333",
    "sitioWeb": "https://www.autonoma.pe/",
    "estadoLicenciamiento": "Licenciada (Licencia Institucional)",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Lima",
        "provinciaDistrito": "Villa El Salvador",
        "carreras": [
          "Administración de Empresas",
          "Administración y Marketing",
          "Administración y Negocios Internacionales",
          "Contabilidad",
          "Arquitectura",
          "Ingeniería Ambiental",
          "Ingeniería Civil",
          "Ingeniería Industrial",
          "Ingeniería de Sistemas",
          "Ingeniería de Software",
          "Ciencias de la Comunicación",
          "Derecho",
          "Psicología",
          "Enfermería",
          "Medicina Humana",
          "Nutrición y Dietética"
        ]
      }
    ]
  },
  {
    "id": 71,
    "nombre": "Universidad Catolica Sedes Sapientiae",
    "tipo": "Privada",
    "regionPrincipal": "Lima",
    "direccionSedeCentral": "Esquina Constelaciones y Sol de Oro s/n, Los Olivos",
    "telefono": "(01) 533-0008",
    "sitioWeb": "https://www.ucss.edu.pe/",
    "estadoLicenciamiento": "Licenciada (Licencia Institucional)",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Lima",
        "provinciaDistrito": "Los Olivos",
        "carreras": [
          "Administración",
          "Administración y Negocios Internacionales",
          "Contabilidad",
          "Contabilidad y Finanzas",
          "Economía",
          "Gestión de Operaciones y Logística Internacional",
          "Derecho",
          "Enfermería",
          "Psicología",
          "Nutrición y Dietética",
          "Tecnología Médica – Terapia Física y Rehabilitación",
          "Ingeniería Civil",
          "Ingeniería Industrial",
          "Ingeniería de Sistemas",
          "Ingeniería Informática",
          "Ingeniería Ambiental",
          "Ingeniería Agraria con mención Forestal",
          "Ingeniería Agroindustrial y de Biocomercio",
          "Educación Inicial",
          "Educación Primaria",
          "Educación Especial",
          "Educación Secundaria (Filosofía y Religión",
          "Lengua Inglesa)",
          "Archivística y Gestión Documental",
          "Turismo y Patrimonio Cultural"
        ]
      },
      {
        "sede": "Filial Huaura (Vegueta / Huacho)",
        "region": "Lima",
        "provinciaDistrito": "Provincia de Huaura — Distrito de Végueta",
        "carreras": [
          "Administración",
          "Administración y Negocios Internacionales",
          "Contabilidad y Finanzas",
          "Economía",
          "Derecho",
          "Educación",
          "Ingeniería Civil",
          "Ingeniería Industrial",
          "Ingeniería Informática",
          "Enfermería",
          "Nutrición y Dietética",
          "Psicología"
        ]
      },
      {
        "sede": "Filial Nueva Cajamarca",
        "region": "San Martín",
        "provinciaDistrito": "Provincia de Rioja — Distrito de Nueva Cajamarca",
        "carreras": [
          "Administración",
          "Administración y Negocios Internacionales",
          "Contabilidad y Finanzas",
          "Derecho",
          "Educación",
          "Ingeniería Civil",
          "Ingeniería Ambiental",
          "Ingeniería Informática",
          "Enfermería",
          "Psicología"
        ]
      },
      {
        "sede": "Filial Tarma",
        "region": "Junín",
        "provinciaDistrito": "Provincia de Tarma — Distrito de Tarma",
        "carreras": [
          "Administración",
          "Administración y Negocios Internacionales",
          "Contabilidad y Finanzas",
          "Derecho",
          "Educación",
          "Ingeniería Civil",
          "Ingeniería Ambiental",
          "Enfermería",
          "Psicología"
        ]
      },
      {
        "sede": "Filial Chulucanas",
        "region": "Piura",
        "provinciaDistrito": "Provincia de Morropón — Distrito de Chulucanas",
        "carreras": [
          "Administración",
          "Administración y Negocios Internacionales",
          "Contabilidad y Finanzas",
          "Derecho",
          "Educación",
          "Ingeniería Civil",
          "Ingeniería Informática",
          "Enfermería",
          "Psicología"
        ]
      },
      {
        "sede": "Filial Atalaya",
        "region": "Ucayali",
        "provinciaDistrito": "Provincia de Atalaya — Distrito de Raymondi",
        "carreras": [
          "Administración",
          "Contabilidad y Finanzas",
          "Derecho",
          "Educación",
          "Ingeniería Ambiental",
          "Enfermería"
        ]
      }
    ]
  },
  {
    "id": 72,
    "nombre": "Universidad Científica del Sur",
    "tipo": "Privada",
    "regionPrincipal": "Lima",
    "direccionSedeCentral": "Carretera Panamericana Sur km 19, Lote B, Chorrillos",
    "telefono": "(01) 610-6400",
    "sitioWeb": "https://www.cientifica.edu.pe/",
    "estadoLicenciamiento": "Licenciada (Licencia Institucional)",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Filial Lima Norte (Los Olivos)",
        "region": "Lima",
        "provinciaDistrito": "Distrito de Los Olivos",
        "carreras": [
          "Administración",
          "Administración de Negocios Internacionales",
          "Marketing y Administración",
          "Contabilidad y Finanzas",
          "Derecho",
          "Comunicación y Publicidad",
          "Arquitectura y Urbanismo Ambiental",
          "Ingeniería Ambiental",
          "Ingeniería Civil",
          "Ingeniería de Sistemas Empresariales",
          "Ingeniería Industrial",
          "Enfermería",
          "Estomatología",
          "Medicina Humana",
          "Nutrición y Dietética",
          "Psicología"
        ]
      },
      {
        "sede": "Filial Ate",
        "region": "Lima",
        "provinciaDistrito": "Distrito de Ate",
        "carreras": [
          "Administración",
          "Administración de Negocios Internacionales",
          "Marketing y Administración",
          "Contabilidad y Finanzas",
          "Derecho",
          "Comunicación y Publicidad",
          "Arquitectura y Urbanismo Ambiental",
          "Ingeniería Ambiental",
          "Ingeniería Civil",
          "Ingeniería de Sistemas Empresariales",
          "Ingeniería Industrial",
          "Enfermería",
          "Estomatología",
          "Medicina Humana",
          "Nutrición y Dietética",
          "Psicología"
        ]
      },
      {
        "sede": "Filial Miraflores",
        "region": "Lima",
        "provinciaDistrito": "Distrito de Miraflores",
        "carreras": [
          "Administración",
          "Administración de Negocios Internacionales",
          "Marketing y Administración",
          "Contabilidad y Finanzas",
          "Derecho",
          "Comunicación y Publicidad",
          "Psicología"
        ]
      },
      {
        "sede": "Filial Aramburú (San Isidro / Surquillo)",
        "region": "Lima",
        "provinciaDistrito": "Distrito de San Isidro",
        "carreras": [
          "Administración",
          "Administración de Negocios Internacionales",
          "Marketing y Administración",
          "Contabilidad y Finanzas",
          "Derecho",
          "Comunicación y Publicidad",
          "Psicología"
        ]
      }
    ]
  },
  {
    "id": 73,
    "nombre": "Universidad Esan",
    "tipo": "Privada",
    "regionPrincipal": "Lima",
    "direccionSedeCentral": "Jr. Alonso de Molina N.° 1652, Santiago de Surco",
    "telefono": "(01) 317-7200",
    "sitioWeb": "https://www.ue.edu.pe/",
    "estadoLicenciamiento": "Licenciada (Licencia Institucional)",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Lima",
        "provinciaDistrito": "Santiago de Surco",
        "carreras": [
          "Administración",
          "Administración con mención en Dirección de Empresas",
          "Administración y Finanzas",
          "Administración y Marketing",
          "Administración y Negocios Internacionales",
          "Contabilidad y Finanzas",
          "Economía",
          "Economía y Finanzas",
          "Economía y Negocios Internacionales",
          "Marketing y Dirección Comercial",
          "Negocios Internacionales",
          "Ingeniería Industrial",
          "Ingeniería Industrial y Comercial",
          "Ingeniería de Sistemas",
          "Ingeniería de Software",
          "Comunicación Empresarial y Marketing Digital",
          "Derecho",
          "Derecho Corporativo",
          "Psicología"
        ]
      }
    ]
  },
  {
    "id": 74,
    "nombre": "Universidad Femenina del Sagrado Corazón",
    "tipo": "Privada",
    "regionPrincipal": "Lima",
    "direccionSedeCentral": "Av. Los Frutales N.° 954, La Molina",
    "telefono": "(01) 436-4641",
    "sitioWeb": "https://www.unife.edu.pe/",
    "estadoLicenciamiento": "Licenciada (Licencia Institucional)",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Lima",
        "provinciaDistrito": "La Molina",
        "carreras": [
          "Administración de Negocios Internacionales",
          "Arquitectura",
          "Diseño Gráfico Digital",
          "Ciencias de la Comunicación",
          "Derecho",
          "Educación Especial",
          "Educación Inicial",
          "Educación Primaria",
          "Educación Secundaria",
          "Nutrición y Dietética",
          "Psicología"
        ]
      }
    ]
  },
  {
    "id": 75,
    "nombre": "Universidad Jaime Bausate y Meza",
    "tipo": "Privada",
    "regionPrincipal": "Lima",
    "direccionSedeCentral": "Jr. Río de Janeiro N.° 560, Jesús María",
    "telefono": "(084) 262-062",
    "sitioWeb": "https://www.bausate.edu.pe/",
    "estadoLicenciamiento": "Licenciada (Licencia Institucional)",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Lima",
        "provinciaDistrito": "Jesús María",
        "carreras": [
          "Periodismo",
          "Comunicación Audiovisual",
          "Gestión de la Comunicación"
        ]
      }
    ]
  },
  {
    "id": 76,
    "nombre": "Universidad Le Cordon Bleu",
    "tipo": "Privada",
    "regionPrincipal": "Lima",
    "direccionSedeCentral": "Av. Salaverry N.° 3180, Magdalena del Mar",
    "telefono": "(01) 617-8310",
    "sitioWeb": "https://www.ulcb.edu.pe/",
    "estadoLicenciamiento": "Licenciada (Licencia Institucional)",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Lima",
        "provinciaDistrito": "Magdalena del Mar",
        "carreras": [
          "Administración de Negocios Hoteleros y Turísticos",
          "Marketing y Gestión Comercial",
          "Nutrición y Técnicas Alimentarias"
        ]
      }
    ]
  },
  {
    "id": 77,
    "nombre": "Universidad Marcelino Champagnat",
    "tipo": "Privada",
    "regionPrincipal": "Lima",
    "direccionSedeCentral": "Av. Mariscal Ramón Castilla N.° 1270, Santiago de Surco",
    "telefono": "(01) 449-0449",
    "sitioWeb": "https://umch.edu.pe/",
    "estadoLicenciamiento": "Licenciada (Licencia Institucional)",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Lima",
        "provinciaDistrito": "Santiago de Surco",
        "carreras": [
          "Administración",
          "Contabilidad",
          "Educación Inicial",
          "Educación Primaria",
          "Educación Secundaria",
          "Psicología"
        ]
      }
    ]
  },
  {
    "id": 78,
    "nombre": "Universidad María Auxiliadora",
    "tipo": "Privada",
    "regionPrincipal": "Lima",
    "direccionSedeCentral": "Av. Canto Bello N.° 431, San Juan de Lurigancho",
    "telefono": "(01) 389-1212",
    "sitioWeb": "https://uma.edu.pe/",
    "estadoLicenciamiento": "Licenciada (Licencia Institucional)",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Lima",
        "provinciaDistrito": "San Juan de Lurigancho",
        "carreras": [
          "Administración de Empresas",
          "Administración y Marketing",
          "Administración y Negocios Internacionales",
          "Contabilidad y Finanzas",
          "Ingeniería de Sistemas e Informática",
          "Ingeniería Industrial",
          "Derecho",
          "Enfermería",
          "Medicina Humana",
          "Nutrición y Dietética",
          "Psicología"
        ]
      }
    ]
  },
  {
    "id": 79,
    "nombre": "Universidad Norbert Wiener",
    "tipo": "Privada",
    "regionPrincipal": "Lima",
    "direccionSedeCentral": "Av. Arequipa N.° 440, Cercado de Lima",
    "telefono": "(01) 706-5555",
    "sitioWeb": "https://www.uwiener.edu.pe/",
    "estadoLicenciamiento": "Licenciada (Licencia Institucional)",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Lima",
        "provinciaDistrito": "Cercado de Lima",
        "carreras": [
          "Administración y Dirección de Empresas",
          "Administración y Negocios Digitales",
          "Administración y Marketing",
          "Contabilidad y Auditoría",
          "Administración de Negocios Internacionales",
          "Arquitectura",
          "Ingeniería Industrial y de Gestión Empresarial",
          "Ingeniería de Sistemas e Informática",
          "Ingeniería de Software",
          "Ingeniería en Ciberseguridad",
          "Ingeniería en Ciencia de Datos",
          "Derecho y Ciencia Política",
          "Educación",
          "Educación Inicial",
          "Educación Primaria",
          "Enfermería",
          "Medicina Humana",
          "Nutrición y Dietética",
          "Psicología"
        ]
      }
    ]
  },
  {
    "id": 80,
    "nombre": "Universidad Peruana Cayetano Heredia",
    "tipo": "Privada",
    "regionPrincipal": "Lima",
    "direccionSedeCentral": "Av. Honorio Delgado N.° 430, San Martín de Porres",
    "telefono": "(01) 319-0000",
    "sitioWeb": "https://www.cayetano.edu.pe/",
    "estadoLicenciamiento": "Licenciada (Licencia Institucional)",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Lima",
        "provinciaDistrito": "San Martín de Porres",
        "carreras": [
          "Administración",
          "Ingeniería Ambiental",
          "Ingeniería Industrial",
          "Ingeniería Informática",
          "Nutrición",
          "Psicología",
          "Psicología PGE",
          "Educación",
          "Educación Inicial",
          "Educación Primaria",
          "Educación PGE",
          "Enfermería",
          "Enfermería PGE",
          "Medicina"
        ]
      }
    ]
  },
  {
    "id": 81,
    "nombre": "Universidad Peruana Unión",
    "tipo": "Privada",
    "regionPrincipal": "Lima",
    "direccionSedeCentral": "Carretera Central km 19.5, Chosica",
    "telefono": "(01) 618-3000",
    "sitioWeb": "https://upeu.edu.pe/",
    "estadoLicenciamiento": "Licenciada (Licencia Institucional)",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Lima",
        "provinciaDistrito": "Lurigancho-Chosica (Ñaña)",
        "carreras": [
          "Administración",
          "Contabilidad",
          "Gestión Tributaria y Aduanera",
          "Marketing y Negocios Internacionales",
          "Negocios Internacionales y Gestión Portuaria",
          "Arquitectura y Urbanismo",
          "Ingeniería Ambiental",
          "Ingeniería Civil",
          "Ingeniería de Ciberseguridad",
          "Ingeniería de Industrias Alimentarias",
          "Ingeniería de Sistemas",
          "Ingeniería de Software",
          "Ingeniería en Ciencia de Datos e Inteligencia Artificial",
          "Ingeniería Industrial",
          "Medicina",
          "Enfermería",
          "Nutrición Humana",
          "Psicología",
          "Tecnología Médica – Especialidad de Laboratorio Clínico y Anatomía Patológica",
          "Tecnología Médica – Especialidad de Terapia Física y Rehabilitación",
          "Derecho",
          "Ciencias de la Comunicación / Comunicación Audiovisual y Medios Interactivos",
          "Comunicación Organizacional",
          "Comunicación y Periodismo",
          "Comunicación y Publicidad",
          "Educación Inicial y Puericultura",
          "Educación Primaria y Pedagogía Terapéutica",
          "Educación (Especialidades en Ciencias Naturales y Tecnología",
          "Educación Física, Recreación y Deporte",
          "Inglés y Español",
          "Matemática, Análisis de Datos y Computación",
          "Música y Artes Visuales)",
          "Teología",
          "Educación – Especialidad Lingüística e Inglés"
        ],
        "modalidades": [
          "A distancia (100% virtual)",
          "Presencial",
          "Semipresencial",
          "Semipresencial / a distancia"
        ],
        "carrerasDistancia": [
          "Administración",
          "Contabilidad",
          "Gestión Tributaria y Aduanera",
          "Educación Inicial y Puericultura",
          "Educación Primaria y Pedagogía Terapéutica",
          "Educación – Especialidad Lingüística e Inglés"
        ]
      },
      {
        "sede": "Filial Juliaca",
        "region": "Puno",
        "provinciaDistrito": "Provincia de San Román — Distrito de Juliaca / Chullunquiani",
        "carreras": [
          "Administración",
          "Administración y Negocios Internacionales",
          "Contabilidad",
          "Gestión Tributaria y Aduanera",
          "Arquitectura y Urbanismo",
          "Ingeniería Civil",
          "Ingeniería de Sistemas",
          "Educación",
          "Enfermería",
          "Nutrición Humana",
          "Psicología"
        ]
      },
      {
        "sede": "Filial Tarapoto",
        "region": "San Martín",
        "provinciaDistrito": "Provincia de San Martín — Distrito de Morales / Tarapoto",
        "carreras": [
          "Administración",
          "Marketing y Negocios Internacionales",
          "Contabilidad",
          "Gestión Tributaria y Aduanera",
          "Arquitectura y Urbanismo",
          "Ingeniería Ambiental",
          "Ingeniería Civil",
          "Ingeniería de Sistemas",
          "Educación",
          "Enfermería",
          "Psicología"
        ]
      }
    ]
  },
  {
    "id": 82,
    "nombre": "Universidad Peruana de Ciencias Aplicadas",
    "tipo": "Privada",
    "regionPrincipal": "Lima",
    "direccionSedeCentral": "Av. Primavera N.° 2390, Santiago de Surco",
    "telefono": "(01) 313-3333",
    "sitioWeb": "https://www.upc.edu.pe/",
    "estadoLicenciamiento": "Licenciada (Licencia Institucional)",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Filial Distrital Monterrico",
        "region": "Lima",
        "provinciaDistrito": "Distrito de Santiago de Surco",
        "carreras": [
          "Administración",
          "Administración y Marketing",
          "Administración y Negocios Internacionales",
          "Contabilidad y Finanzas",
          "Economía",
          "Arquitectura",
          "Diseño Profesional Gráfico",
          "Ingeniería Ambiental",
          "Ingeniería Civil",
          "Ingeniería de Gestión Minera",
          "Ingeniería Electrónica",
          "Ingeniería Industrial",
          "Ingeniería de Sistemas",
          "Ingeniería de Software",
          "Ingeniería de Ciberseguridad",
          "Psicología",
          "Derecho"
        ]
      },
      {
        "sede": "Filial Distrital San Isidro",
        "region": "Lima",
        "provinciaDistrito": "Distrito de San Isidro",
        "carreras": [
          "Administración",
          "Administración y Marketing",
          "Administración y Negocios Internacionales",
          "Contabilidad y Finanzas",
          "Economía",
          "Educación y Gestión del Aprendizaje",
          "Enfermería"
        ]
      },
      {
        "sede": "Filial Distrital Villa",
        "region": "Lima",
        "provinciaDistrito": "Distrito de Chorrillos",
        "carreras": [
          "Administración",
          "Administración y Negocios Internacionales",
          "Contabilidad y Finanzas",
          "Ingeniería Civil",
          "Ingeniería Industrial",
          "Ingeniería de Sistemas",
          "Medicina Humana",
          "Nutrición y Dietética",
          "Psicología",
          "Derecho"
        ]
      },
      {
        "sede": "Filial Distrital San Miguel",
        "region": "Lima",
        "provinciaDistrito": "Distrito de San Miguel",
        "carreras": [
          "Administración",
          "Administración y Marketing",
          "Administración y Negocios Internacionales",
          "Contabilidad y Finanzas",
          "Economía",
          "Arquitectura",
          "Diseño Profesional Gráfico",
          "Ingeniería Ambiental",
          "Ingeniería Civil",
          "Ingeniería Electrónica",
          "Ingeniería Industrial",
          "Ingeniería de Sistemas de Información",
          "Ingeniería de Software",
          "Ingeniería de Ciberseguridad",
          "Nutrición y Dietética",
          "Psicología",
          "Comunicación Audiovisual y Medios Interactivos",
          "Comunicación y Publicidad",
          "Comunicación y Periodismo",
          "Derecho"
        ]
      }
    ]
  },
  {
    "id": 83,
    "nombre": "Universidad Privada San Juan Bautista",
    "tipo": "Privada",
    "regionPrincipal": "Lima",
    "direccionSedeCentral": "Av. José Antonio Lavalle N.° 302-304, Chorrillos",
    "telefono": "(01) 709-5999",
    "sitioWeb": "https://www.upsjb.edu.pe/",
    "estadoLicenciamiento": "Licenciada (Licencia Institucional)",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Lima",
        "provinciaDistrito": "Chorrillos",
        "carreras": [
          "Administración de Empresas",
          "Administración y Marketing",
          "Administración y Negocios Internacionales",
          "Contabilidad",
          "Derecho",
          "Turismo, Hotelería y Gastronomía",
          "Ingeniería Agroindustrial",
          "Ingeniería Civil",
          "Ingeniería de Sistemas",
          "Ingeniería en Enología y Viticultura",
          "Medicina Humana",
          "Enfermería",
          "Estomatología",
          "Medicina Veterinaria y Zootecnia",
          "Psicología",
          "Tecnología Médica – Laboratorio Clínico y Anatomía Patológica",
          "Tecnología Médica – Terapia Física y Rehabilitación"
        ]
      },
      {
        "sede": "Filial Ica",
        "region": "Ica",
        "provinciaDistrito": "Provincia de Ica — Distrito de Ica",
        "carreras": [
          "Administración",
          "Administración y Marketing",
          "Administración y Negocios Internacionales",
          "Contabilidad",
          "Derecho",
          "Ciencias de la Comunicación",
          "Ingeniería Civil",
          "Ingeniería de Sistemas",
          "Enfermería",
          "Medicina Humana",
          "Psicología"
        ]
      },
      {
        "sede": "Filial Chincha",
        "region": "Ica",
        "provinciaDistrito": "Provincia de Chincha — Distrito de Sunampe",
        "carreras": [
          "Administración",
          "Contabilidad",
          "Derecho",
          "Ingeniería de Sistemas",
          "Enfermería",
          "Medicina Humana",
          "Psicología"
        ]
      }
    ]
  },
  {
    "id": 84,
    "nombre": "Universidad Ricardo Palma",
    "tipo": "Privada",
    "regionPrincipal": "Lima",
    "direccionSedeCentral": "Av. Benavides N.° 5440, Santiago de Surco",
    "telefono": "(01) 708-0000",
    "sitioWeb": "https://www.urp.edu.pe/",
    "estadoLicenciamiento": "Licenciada (Licencia Institucional)",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Lima",
        "provinciaDistrito": "Santiago de Surco",
        "carreras": [
          "Administración y Gerencia",
          "Administración de Negocios Globales",
          "Contabilidad y Finanzas",
          "Economía",
          "Marketing Global y Administración Comercial",
          "Arquitectura",
          "Ingeniería Civil",
          "Ingeniería Electrónica",
          "Ingeniería Industrial",
          "Ingeniería Informática",
          "Derecho y Ciencia Política",
          "Psicología",
          "Medicina Humana"
        ]
      }
    ]
  },
  {
    "id": 85,
    "nombre": "Universidad San Ignacio de Loyola",
    "tipo": "Privada",
    "regionPrincipal": "Lima",
    "direccionSedeCentral": "Av. La Fontana N.° 550, La Molina",
    "telefono": "(01) 317-1000",
    "sitioWeb": "https://usil.edu.pe/",
    "estadoLicenciamiento": "Licenciada (Licencia Institucional)",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Lima",
        "provinciaDistrito": "La Molina",
        "carreras": [
          "Administración",
          "Administración de Empresas",
          "Administración y Finanzas",
          "Administración y Finanzas Corporativas",
          "Contabilidad",
          "Digital Business Management",
          "Economía",
          "Economía y Finanzas",
          "Economía y Negocios Internacionales",
          "International Business",
          "Marketing",
          "Marketing y Gestión Comercial",
          "Negocios Internacionales",
          "Arquitectura",
          "Urbanismo y Territorio",
          "Arte y Diseño Empresarial",
          "Ingeniería Ambiental",
          "Ingeniería Civil",
          "Ingeniería Industrial",
          "Ingeniería Industrial y Comercial",
          "Ingeniería de Sistemas de Información",
          "Ingeniería de Software",
          "Ingeniería en Ciberseguridad",
          "Ciencia de Datos",
          "Comunicaciones",
          "Comunicación y Publicidad",
          "Derecho",
          "Derecho y Ciencias Políticas",
          "Educación Inicial",
          "Educación Secundaria con especialidad en Inglés",
          "Enfermería",
          "Medicina Humana",
          "Nutrición y Dietética",
          "Psicología",
          "Psicología Humana"
        ]
      }
    ]
  },
  {
    "id": 86,
    "nombre": "Universidad Tecnológica del Perú",
    "tipo": "Privada",
    "regionPrincipal": "Lima",
    "direccionSedeCentral": "Av. Petit Thouars N.° 116, Cercado de Lima",
    "telefono": "(01) 315-9600",
    "sitioWeb": "https://www.utp.edu.pe/",
    "estadoLicenciamiento": "Licenciada (Licencia Institucional)",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Lima",
        "provinciaDistrito": "Cercado de Lima",
        "carreras": [
          "Administración de Empresas",
          "Administración, Banca y Finanzas",
          "Administración y Marketing",
          "Administración y Negocios Internacionales",
          "Administración Hotelera y de Turismo",
          "Contabilidad",
          "Economía",
          "Derecho",
          "Psicología",
          "Ciencias de la Comunicación",
          "Comunicación y Publicidad",
          "Diseño Digital Publicitario",
          "Diseño Gráfico Profesional",
          "Educación Inicial",
          "Educación Primaria",
          "Enfermería",
          "Nutrición y Dietética",
          "Obstetricia",
          "Tecnología Médica (Terapia Física y Rehabilitación",
          "Laboratorio Clínico y Anatomía Patológica)",
          "Medicina",
          "Farmacia y Bioquímica",
          "Odontología",
          "Arquitectura",
          "Ingeniería Aeronáutica",
          "Ingeniería Automotriz",
          "Ingeniería Biomédica",
          "Ingeniería Civil",
          "Ingeniería de Ciberseguridad",
          "Ingeniería de Minas",
          "Ingeniería de Redes y Comunicaciones",
          "Ingeniería de Seguridad y Auditoría Informática",
          "Ingeniería de Seguridad Industrial y Minera",
          "Ingeniería de Sistemas e Informática",
          "Ingeniería de Software",
          "Ingeniería de Telecomunicaciones",
          "Ingeniería Eléctrica y de Potencia",
          "Ingeniería Electromecánica",
          "Ingeniería Electrónica",
          "Ingeniería Empresarial",
          "Ingeniería Industrial",
          "Ingeniería Marítima (Puente / Máquinas)",
          "Ingeniería Mecánica",
          "Ingeniería Mecatrónica",
          "Ingeniería Textil y de Confecciones"
        ]
      },
      {
        "sede": "Filial Lima Norte (Los Olivos)",
        "region": "Lima",
        "provinciaDistrito": "Distrito de Los Olivos",
        "carreras": [
          "Administración",
          "Administración y Marketing",
          "Administración de Negocios Internacionales",
          "Contabilidad",
          "Economía",
          "Arquitectura",
          "Diseño Profesional Gráfico",
          "Ingeniería Ambiental",
          "Ingeniería Civil",
          "Ingeniería de Minas",
          "Ingeniería Electrónica",
          "Ingeniería Industrial",
          "Ingeniería Mecánica",
          "Ingeniería de Sistemas e Informática",
          "Ingeniería de Software",
          "Ingeniería en Ciberseguridad",
          "Ciencia de Datos para Negocios",
          "Ciencias de la Comunicación",
          "Derecho",
          "Psicología",
          "Enfermería",
          "Nutrición y Dietética"
        ]
      },
      {
        "sede": "Filial Lima Sur (Villa El Salvador)",
        "region": "Lima",
        "provinciaDistrito": "Distrito de Villa El Salvador",
        "carreras": [
          "Administración",
          "Administración y Marketing",
          "Administración de Negocios Internacionales",
          "Contabilidad",
          "Economía",
          "Arquitectura",
          "Diseño Profesional Gráfico",
          "Ingeniería Ambiental",
          "Ingeniería Civil",
          "Ingeniería Electrónica",
          "Ingeniería Industrial",
          "Ingeniería Mecánica",
          "Ingeniería de Sistemas e Informática",
          "Ingeniería de Software",
          "Ingeniería en Ciberseguridad",
          "Ciencias de la Comunicación",
          "Derecho",
          "Psicología",
          "Enfermería",
          "Nutrición y Dietética"
        ]
      },
      {
        "sede": "Filial San Juan de Lurigancho",
        "region": "Lima",
        "provinciaDistrito": "Distrito de San Juan de Lurigancho",
        "carreras": [
          "Administración",
          "Administración y Marketing",
          "Administración de Negocios Internacionales",
          "Contabilidad",
          "Economía",
          "Arquitectura",
          "Diseño Profesional Gráfico",
          "Ingeniería Ambiental",
          "Ingeniería Civil",
          "Ingeniería Electrónica",
          "Ingeniería Industrial",
          "Ingeniería Mecánica",
          "Ingeniería de Sistemas e Informática",
          "Ingeniería de Software",
          "Ingeniería en Ciberseguridad",
          "Ciencias de la Comunicación",
          "Derecho",
          "Psicología",
          "Enfermería"
        ]
      },
      {
        "sede": "Filial Ate",
        "region": "Lima",
        "provinciaDistrito": "Distrito de Ate",
        "carreras": [
          "Administración",
          "Administración y Marketing",
          "Administración de Negocios Internacionales",
          "Contabilidad",
          "Economía",
          "Arquitectura",
          "Diseño Profesional Gráfico",
          "Ingeniería Ambiental",
          "Ingeniería Civil",
          "Ingeniería Electrónica",
          "Ingeniería Industrial",
          "Ingeniería Mecánica",
          "Ingeniería de Sistemas e Informática",
          "Ingeniería de Software",
          "Ingeniería en Ciberseguridad",
          "Ciencias de la Comunicación",
          "Derecho",
          "Psicología",
          "Enfermería"
        ]
      },
      {
        "sede": "Filial Arequipa",
        "region": "Arequipa",
        "provinciaDistrito": "Provincia de Arequipa — Distrito de Arequipa",
        "carreras": [
          "Administración",
          "Administración y Marketing",
          "Administración de Negocios Internacionales",
          "Contabilidad",
          "Economía",
          "Arquitectura",
          "Diseño Profesional Gráfico",
          "Ingeniería Ambiental",
          "Ingeniería Civil",
          "Ingeniería de Minas",
          "Ingeniería Electrónica",
          "Ingeniería Industrial",
          "Ingeniería Mecánica",
          "Ingeniería de Sistemas e Informática",
          "Ingeniería de Software",
          "Ciencias de la Comunicación",
          "Derecho",
          "Psicología",
          "Enfermería",
          "Nutrición y Dietética"
        ]
      },
      {
        "sede": "Filial Chiclayo",
        "region": "Lambayeque",
        "provinciaDistrito": "Provincia de Chiclayo — Distrito de Chiclayo",
        "carreras": [
          "Administración",
          "Administración y Marketing",
          "Administración de Negocios Internacionales",
          "Contabilidad",
          "Arquitectura",
          "Diseño Profesional Gráfico",
          "Ingeniería Ambiental",
          "Ingeniería Civil",
          "Ingeniería Electrónica",
          "Ingeniería Industrial",
          "Ingeniería Mecánica",
          "Ingeniería de Sistemas e Informática",
          "Ingeniería de Software",
          "Ciencias de la Comunicación",
          "Derecho",
          "Psicología",
          "Enfermería"
        ]
      },
      {
        "sede": "Filial Chimbote",
        "region": "Áncash",
        "provinciaDistrito": "Provincia del Santa — Distrito de Nuevo Chimbote",
        "carreras": [
          "Administración",
          "Administración y Marketing",
          "Administración de Negocios Internacionales",
          "Contabilidad",
          "Arquitectura",
          "Ingeniería Civil",
          "Ingeniería Electrónica",
          "Ingeniería Industrial",
          "Ingeniería Mecánica",
          "Ingeniería de Sistemas e Informática",
          "Ingeniería de Software",
          "Derecho",
          "Psicología",
          "Enfermería"
        ]
      },
      {
        "sede": "Filial Huancayo",
        "region": "Junín",
        "provinciaDistrito": "Provincia de Huancayo — Distrito de El Tambo",
        "carreras": [
          "Administración",
          "Administración y Marketing",
          "Administración de Negocios Internacionales",
          "Contabilidad",
          "Arquitectura",
          "Ingeniería Ambiental",
          "Ingeniería Civil",
          "Ingeniería de Minas",
          "Ingeniería Electrónica",
          "Ingeniería Industrial",
          "Ingeniería Mecánica",
          "Ingeniería de Sistemas e Informática",
          "Ingeniería de Software",
          "Derecho",
          "Psicología",
          "Enfermería"
        ]
      },
      {
        "sede": "Filial Ica",
        "region": "Ica",
        "provinciaDistrito": "Provincia de Ica — Distrito de Ica",
        "carreras": [
          "Administración",
          "Administración y Marketing",
          "Administración de Negocios Internacionales",
          "Contabilidad",
          "Arquitectura",
          "Ingeniería Civil",
          "Ingeniería Electrónica",
          "Ingeniería Industrial",
          "Ingeniería Mecánica",
          "Ingeniería de Sistemas e Informática",
          "Ingeniería de Software",
          "Derecho",
          "Psicología",
          "Enfermería"
        ]
      },
      {
        "sede": "Filial Piura",
        "region": "Piura",
        "provinciaDistrito": "Provincia de Piura — Distrito de Piura",
        "carreras": [
          "Administración",
          "Administración y Marketing",
          "Administración de Negocios Internacionales",
          "Contabilidad",
          "Arquitectura",
          "Diseño Profesional Gráfico",
          "Ingeniería Ambiental",
          "Ingeniería Civil",
          "Ingeniería Electrónica",
          "Ingeniería Industrial",
          "Ingeniería Mecánica",
          "Ingeniería de Sistemas e Informática",
          "Ingeniería de Software",
          "Ciencias de la Comunicación",
          "Derecho",
          "Psicología",
          "Enfermería"
        ]
      },
      {
        "sede": "Filial Trujillo",
        "region": "La Libertad",
        "provinciaDistrito": "Provincia de Trujillo — Distrito de Trujillo",
        "carreras": [
          "Administración",
          "Administración y Marketing",
          "Administración de Negocios Internacionales",
          "Contabilidad",
          "Arquitectura",
          "Diseño Profesional Gráfico",
          "Ingeniería Ambiental",
          "Ingeniería Civil",
          "Ingeniería de Minas",
          "Ingeniería Electrónica",
          "Ingeniería Industrial",
          "Ingeniería Mecánica",
          "Ingeniería de Sistemas e Informática",
          "Ingeniería de Software",
          "Ciencias de la Comunicación",
          "Derecho",
          "Psicología",
          "Enfermería"
        ]
      }
    ]
  },
  {
    "id": 87,
    "nombre": "Universidad de Ciencias y Humanidades",
    "tipo": "Privada",
    "regionPrincipal": "Lima",
    "direccionSedeCentral": "Av. Universitaria N.° 5175, Los Olivos",
    "telefono": "(01) 715-1533",
    "sitioWeb": "https://www.uch.edu.pe/",
    "estadoLicenciamiento": "Licenciada (Licencia Institucional)",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Lima",
        "provinciaDistrito": "Los Olivos",
        "carreras": [
          "Administración",
          "Contabilidad con mención en Finanzas",
          "Marketing y Negocios Internacionales",
          "Ingeniería Ambiental",
          "Ingeniería Industrial",
          "Ingeniería de Sistemas e Informática",
          "Ingeniería Electrónica con mención en Telecomunicaciones",
          "Comunicación y Medios Digitales",
          "Derecho",
          "Educación Inicial",
          "Educación Primaria e Interculturalidad",
          "Enfermería",
          "Medicina Humana",
          "Nutrición y Dietética",
          "Psicología"
        ]
      }
    ]
  },
  {
    "id": 88,
    "nombre": "Universidad de Ingeniería y Tecnología",
    "tipo": "Privada",
    "regionPrincipal": "Lima",
    "direccionSedeCentral": "Jr. Medrano Silva N.° 165, Barranco",
    "telefono": "(01) 230-5020",
    "sitioWeb": "https://utec.edu.pe/",
    "estadoLicenciamiento": "Licenciada (Licencia Institucional)",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Lima",
        "provinciaDistrito": "Barranco",
        "carreras": [
          "Administración y Negocios Digitales",
          "Ingeniería Ambiental",
          "Ingeniería Civil",
          "Ingeniería Electrónica",
          "Ingeniería Industrial",
          "Ingeniería Mecánica",
          "Sistemas de la Información",
          "Ciberseguridad",
          "Ciencia de Datos e Inteligencia Artificial"
        ]
      }
    ]
  },
  {
    "id": 89,
    "nombre": "Universidad de Lima",
    "tipo": "Privada",
    "regionPrincipal": "Lima",
    "direccionSedeCentral": "Av. Javier Prado Este N.° 4600, Santiago de Surco",
    "telefono": "(01) 435-1689",
    "sitioWeb": "https://www.ulima.edu.pe/",
    "estadoLicenciamiento": "Licenciada (Licencia Institucional)",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Lima",
        "provinciaDistrito": "Santiago de Surco",
        "carreras": [
          "Administración",
          "Contabilidad",
          "Economía",
          "Marketing",
          "Negocios Internacionales",
          "Arquitectura",
          "Ingeniería Industrial",
          "Ingeniería de Sistemas",
          "Comunicación",
          "Derecho",
          "Psicología"
        ]
      }
    ]
  },
  {
    "id": 90,
    "nombre": "Universidad de San Martín de Porres",
    "tipo": "Privada",
    "regionPrincipal": "Lima",
    "direccionSedeCentral": "Av. Las Calandrias N.° 151-291, Santa Anita",
    "telefono": "(01) 313-0333",
    "sitioWeb": "https://usmp.edu.pe/",
    "estadoLicenciamiento": "Licenciada (Licencia Institucional)",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Lima",
        "provinciaDistrito": "Santa Anita",
        "carreras": [
          "Administración",
          "Administración de Negocios Internacionales",
          "Marketing",
          "Contabilidad y Finanzas",
          "Economía",
          "Arquitectura",
          "Ingeniería Civil",
          "Ingeniería de Computación y Sistemas",
          "Ingeniería Industrial",
          "Ingeniería en Ciberseguridad y Análisis Forense Digital",
          "Ingeniería en Ciencias de Datos",
          "Ciencias de la Comunicación",
          "Derecho",
          "Educación Mención en Ciencias Sociales y Comunicación",
          "Educación Mención en Inicial",
          "Educación Mención en Matemática e Informática",
          "Enfermería",
          "Medicina Humana",
          "Odontología",
          "Psicología"
        ]
      },
      {
        "sede": "Filial Chiclayo (Filial Norte)",
        "region": "Lambayeque",
        "provinciaDistrito": "Provincia de Chiclayo — Distrito de Pimentel",
        "carreras": [
          "Administración",
          "Administración de Negocios Internacionales",
          "Contabilidad y Finanzas",
          "Economía",
          "Arquitectura",
          "Ingeniería Civil",
          "Ingeniería de Computación y Sistemas",
          "Ingeniería Industrial",
          "Ciencias de la Comunicación",
          "Derecho",
          "Psicología",
          "Enfermería",
          "Medicina Humana",
          "Odontología"
        ]
      },
      {
        "sede": "Filial Arequipa (Filial Sur)",
        "region": "Arequipa",
        "provinciaDistrito": "Provincia de Arequipa — Distrito de Arequipa / Cercado",
        "carreras": [
          "Administración",
          "Administración de Negocios Internacionales",
          "Contabilidad y Finanzas",
          "Economía",
          "Arquitectura",
          "Ingeniería Civil",
          "Ingeniería de Computación y Sistemas",
          "Ingeniería Industrial",
          "Ciencias de la Comunicación",
          "Derecho",
          "Psicología",
          "Medicina Humana"
        ]
      }
    ]
  },
  {
    "id": 91,
    "nombre": "Universidad del Pacífico",
    "tipo": "Privada",
    "regionPrincipal": "Lima",
    "direccionSedeCentral": "Jr. Sánchez Cerro N.° 2141, Jesús María",
    "telefono": "(01) 219-0100",
    "sitioWeb": "https://www.up.edu.pe/",
    "estadoLicenciamiento": "Licenciada (Licencia Institucional)",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Lima",
        "provinciaDistrito": "Jesús María",
        "carreras": [
          "Administración",
          "Contabilidad",
          "Economía",
          "Marketing",
          "Negocios Internacionales",
          "Ingeniería de la Información",
          "Derecho"
        ]
      }
    ]
  },
  {
    "id": 92,
    "nombre": "Universidad de Piura",
    "tipo": "Privada",
    "regionPrincipal": "Piura",
    "direccionSedeCentral": "Av. Ramón Mujica N.° 131, Urb. San Eduardo, Piura",
    "telefono": "(073) 284-500",
    "sitioWeb": "https://www.udep.edu.pe/",
    "estadoLicenciamiento": "Licenciada (Licencia Institucional)",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Piura",
        "provinciaDistrito": "Piura",
        "carreras": [
          "Administración de Empresas",
          "Administración y Marketing",
          "Administración y Negocios Internacionales",
          "Contabilidad y Auditoría",
          "Economía",
          "Economía Financiera",
          "Economía y Relaciones Internacionales",
          "Arquitectura",
          "Ingeniería Civil",
          "Ingeniería Industrial y de Sistemas",
          "Ingeniería Mecánico-Eléctrica",
          "Comunicación",
          "Comunicaciones de Marketing",
          "Periodismo",
          "Derecho",
          "Educación",
          "Medicina Humana",
          "Psicología"
        ]
      },
      {
        "sede": "Filial Lima (Miraflores)",
        "region": "Lima",
        "provinciaDistrito": "Distrito de Miraflores",
        "carreras": [
          "Administración de Empresas",
          "Economía",
          "Ingeniería Industrial y de Sistemas",
          "Ingeniería Mecánico-Eléctrica",
          "Derecho",
          "Psicología",
          "Medicina Humana"
        ]
      }
    ]
  },
  {
    "id": 93,
    "nombre": "Universidad Privada de Tacna",
    "tipo": "Privada",
    "regionPrincipal": "Tacna",
    "direccionSedeCentral": "Av. Bolognesi N.° 1177, Cercado, Tacna",
    "telefono": "(052) 427-212",
    "sitioWeb": "https://www.upt.edu.pe/",
    "estadoLicenciamiento": "Licenciada (Licencia Institucional)",
    "licenciada": true,
    "sedes": [
      {
        "sede": "Sede central",
        "region": "Tacna",
        "provinciaDistrito": "Cercado (Tacna)",
        "carreras": [
          "Administración de Empresas",
          "Administración de Negocios Internacionales",
          "Ciencias Contables y Financieras",
          "Economía y Microfinanzas",
          "Arquitectura",
          "Ingeniería Ambiental",
          "Ingeniería Civil",
          "Ingeniería Electrónica",
          "Ingeniería Industrial",
          "Ingeniería de Sistemas",
          "Ciencias de la Comunicación",
          "Derecho",
          "Educación Inicial",
          "Educación Primaria",
          "Educación Física y Deportes",
          "Medicina Humana",
          "Odontología",
          "Psicología"
        ]
      }
    ]
  }
];
