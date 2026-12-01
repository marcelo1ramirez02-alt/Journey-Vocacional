export type ScholarshipCareerKind = 'universitaria' | 'tecnica';

export interface AnnualScholarship {
  id: string;
  programa: string;
  institucion: string;
  tipoCarreraLabel: string;
  tiposCarrera: ScholarshipCareerKind[];
  requisitos: string;
  epocaConvocatoria: string;
  /** Meses referenciales del calendario anual (1 = Enero, 12 = Diciembre) */
  mesesReferenciales: number[];
  enlaceOficial: string;
  enlaceLabel: string;
  /** Áreas técnicas donde encaja especialmente bien (opcional, p. ej. Tecsup) */
  areasAfines?: string[];
  restricciones: {
    soloCOAR?: boolean;
    soloColegioPublico?: boolean;
    soloQuintoSecundaria?: boolean;
    estudioExtranjero?: boolean;
    requiereIngles?: boolean;
    promedioMin15?: boolean;
    proyectoImpacto?: boolean;
    necesidadEconomica?: boolean;
    sinSisfoh?: boolean;
    sinTercioSuperior?: boolean;
    permiteCuartoSecundaria?: boolean;
    permiteEgresado?: boolean;
  };
}

export const ANNUAL_SCHOLARSHIPS: AnnualScholarship[] = [
  {
    id: 'beca-18',
    programa: 'Beca 18',
    institucion: 'Pronabec (Estado)',
    tipoCarreraLabel: 'Universitaria y Técnica',
    tiposCarrera: ['universitaria', 'tecnica'],
    requisitos:
      'Estar en 5.º de secundaria (o egresado), alto rendimiento y pobreza, pobreza extrema o modalidad especial.',
    epocaConvocatoria: 'Septiembre – Noviembre',
    mesesReferenciales: [9, 10, 11],
    enlaceOficial: 'https://www.pronabec.gob.pe/beca-18/',
    enlaceLabel: 'Portal oficial de Beca 18 (Pronabec)',
    restricciones: {
      necesidadEconomica: true,
      permiteEgresado: true
    }
  },
  {
    id: 'becas-coar',
    programa: 'Becas COAR (Convenios)',
    institucion: 'PUCP, UDEP, USIL, UTP, entre otras',
    tipoCarreraLabel: 'Universitaria',
    tiposCarrera: ['universitaria'],
    requisitos:
      'Cursar 5.º de secundaria en un COAR y mantener excelencia académica en 3.º y 4.º año.',
    epocaConvocatoria: 'Septiembre – Octubre',
    mesesReferenciales: [9, 10],
    enlaceOficial:
      'https://admision.pucp.edu.pe/becas-y-pensiones/becas/beca-colegios-de-alto-rendimiento-coar',
    enlaceLabel: 'Referencia oficial Beca COAR (PUCP)',
    restricciones: {
      soloCOAR: true
    }
  },
  {
    id: 'becas-bcp',
    programa: 'Becas BCP',
    institucion: 'Patronato BCP',
    tipoCarreraLabel: 'Universitaria y Técnica (aliadas)',
    tiposCarrera: ['universitaria', 'tecnica'],
    requisitos:
      'Estar en 5.º de secundaria (o recién egresado), alto rendimiento y necesidad económica comprobada.',
    epocaConvocatoria: 'Octubre – Enero',
    mesesReferenciales: [10, 11, 12, 1],
    enlaceOficial: 'https://www.viabcp.com/becasbcp',
    enlaceLabel: 'Portal oficial de Becas BCP',
    restricciones: {
      necesidadEconomica: true,
      permiteEgresado: true
    }
  },
  {
    id: 'beca-cometa',
    programa: 'Beca Cometa',
    institucion: 'Intercorp',
    tipoCarreraLabel: 'Universitaria (en el extranjero)',
    tiposCarrera: ['universitaria'],
    requisitos:
      'Estar en 4.º o 5.º de secundaria, promedio mínimo de 15 e inglés intermedio/fluido.',
    epocaConvocatoria: 'Primer semestre del año',
    mesesReferenciales: [1, 2, 3, 4, 5, 6],
    enlaceOficial: 'https://www.becacometa.com/',
    enlaceLabel: 'Portal oficial de Beca Cometa',
    restricciones: {
      estudioExtranjero: true,
      requiereIngles: true,
      promedioMin15: true,
      permiteCuartoSecundaria: true
    }
  },
  {
    id: 'beca-laureate-transforma',
    programa: 'Beca Laureate Transforma',
    institucion: 'UPC',
    tipoCarreraLabel: 'Universitaria',
    tiposCarrera: ['universitaria'],
    requisitos:
      'Cursar 5.º de secundaria (público o privado), tercio superior (3.º a 5.º) y proyecto de impacto.',
    epocaConvocatoria: 'Agosto – Octubre',
    mesesReferenciales: [8, 9, 10],
    enlaceOficial:
      'https://www.upc.edu.pe/nosotros/pilares-estrategicos/beca-laureate-transforma/',
    enlaceLabel: 'Portal oficial Beca Laureate Transforma (UPC)',
    restricciones: {
      proyectoImpacto: true
    }
  },
  {
    id: 'becas-tecsup',
    programa: 'Becas Tecsup',
    institucion: 'Tecsup',
    tipoCarreraLabel: 'Técnica Profesional',
    tiposCarrera: ['tecnica'],
    requisitos:
      'Cursar 5.º de secundaria con buen rendimiento académico y necesidad económica (Beca Talento).',
    epocaConvocatoria: 'Segundo semestre del año',
    mesesReferenciales: [7, 8, 9, 10, 11, 12],
    enlaceOficial: 'https://admision.tecsup.edu.pe/becas',
    enlaceLabel: 'Portal oficial de Becas Tecsup',
    areasAfines: ['Tecnología', 'Ingeniería', 'Industria'],
    restricciones: {
      necesidadEconomica: true
    }
  },
  {
    id: 'beca-peru',
    programa: 'Beca Perú',
    institucion: 'Pronabec (Estado)',
    tipoCarreraLabel: 'Universitaria y Técnica',
    tiposCarrera: ['universitaria', 'tecnica'],
    requisitos:
      'Haber concluido el colegio e ingresado a una institución elegible. Sin límite de edad ni SISFOH obligatorio.',
    epocaConvocatoria: 'Abril – Julio',
    mesesReferenciales: [4, 5, 6, 7],
    enlaceOficial: 'https://www.pronabec.gob.pe/beca-peru/',
    enlaceLabel: 'Portal oficial de Beca Perú (Pronabec)',
    restricciones: {
      soloQuintoSecundaria: true,
      sinSisfoh: true,
      permiteEgresado: true
    }
  },
  {
    id: 'beca-ulima-ilse-wisotzki',
    programa: 'Beca Ulima Ilse Wisotzki',
    institucion: 'Universidad de Lima',
    tipoCarreraLabel: 'Universitaria',
    tiposCarrera: ['universitaria'],
    requisitos:
      'Haber cursado toda la primaria y secundaria en colegios públicos, tercio superior e ingresar por examen.',
    epocaConvocatoria: 'Enero – Febrero',
    mesesReferenciales: [1, 2],
    enlaceOficial: 'https://www.ulima.edu.pe/admision/beca-ulima-ilse-wisotzki',
    enlaceLabel: 'Portal oficial Beca Ilse Wisotzki (Ulima)',
    restricciones: {
      soloQuintoSecundaria: true,
      soloColegioPublico: true,
      permiteEgresado: true
    }
  },
  {
    id: 'beca-tec',
    programa: 'Beca Tec',
    institucion: 'Pronabec (Estado)',
    tipoCarreraLabel: 'Técnica y Profesional Técnica',
    tiposCarrera: ['tecnica'],
    requisitos:
      'Tener secundaria completa (17 a 39 años) e ingreso a un instituto elegible. Sin requisito de pobreza ni tercio superior.',
    epocaConvocatoria: 'Julio – Septiembre',
    mesesReferenciales: [7, 8, 9],
    enlaceOficial: 'https://www.pronabec.gob.pe/beca-tec/',
    enlaceLabel: 'Portal oficial de Beca Tec (Pronabec)',
    restricciones: {
      soloQuintoSecundaria: true,
      sinSisfoh: true,
      sinTercioSuperior: true,
      permiteEgresado: true
    }
  }
];
