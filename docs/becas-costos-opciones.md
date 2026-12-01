# Implementación de becas anuales, base de datos y análisis de opciones por camino

**Fecha:** 2026-11-29  
**Archivos creados y modificados:**
- `src/data/scholarships.ts` (catálogo local de 8 becas anuales con enlaces oficiales)
- `src/lib/scholarshipMatcher.ts` (motor de evaluación de accesibilidad e idoneidad por camino)
- `src/lib/supabaseClient.ts` (`fetchScholarshipsFromSupabase` con fusión segura sobre respaldo local)
- `src/components/VocationalDecisionTable.tsx` (opciones por camino + sección desplegable de becas)
- `supabase/vocational_schema.sql` (tabla `public.vocational_scholarships`, políticas RLS y seed de las 8 becas)
- `supabase/migrations/20261129_vocational_scholarships.sql` (migración SQL independiente lista para ejecutar en Supabase)

---

## Plan de implementación aplicado
1. **Catálogo estructurado de 8 becas anuales (`src/data/scholarships.ts`):** registrar los programas solicitados con institución, tipo de carrera, requisitos principales, época de convocatoria referencial, meses de temporada activa, criterios de elegibilidad (`sinSisfoh`, `soloColegioPublico`, `soloCOAR`, etc.) y enlaces oficiales verificados.
2. **Esquema y migración en base de datos (`supabase/vocational_schema.sql` y `supabase/migrations/20261129_vocational_scholarships.sql`):** crear la tabla `public.vocational_scholarships` con RLS de lectura pública e inserción idempotente (`ON CONFLICT (id) DO UPDATE`) de las 8 becas, conectada desde `fetchScholarshipsFromSupabase()` en `src/lib/supabaseClient.ts`.
3. **Motor de evaluación por camino (`src/lib/scholarshipMatcher.ts`):** cruzar cada uno de los 3 caminos vocacionales con el perfil del estudiante (presupuesto mensual familiar, grado escolar, fortalezas/inglés, área y modalidad de carrera) para seleccionar dos alternativas complementarias:
   - **Opción 1 · Más accesible:** menor barrera económica y de requisitos (p. ej. universidad/instituto público con pensión S/ 0, institución privada dentro del presupuesto o becas sin SISFOH como Beca Perú).
   - **Opción 2 · Mejor para ti:** mejor ajuste integral entre alivio financiero, afinidad del perfil y programas de becas anuales compatibles.
4. **Interfaz en `VocationalDecisionTable.tsx`:**
   - Dentro de **"Costos y opciones para evaluar juntos"**: bloque **Detalles** + tarjetas **Opción 1 · Más accesible** y **Opción 2 · Mejor para ti** con enlace directo y nota de vigencia.
   - Debajo: bloque desplegable `<details>` **"Más opciones de accesibilidad a estudios superiores"** (cerrado por defecto) que despliega las 8 tarjetas individuales (`V`), cada una con institución, requisitos, época referencial, caminos compatibles, aviso de verificación de vigencia y enlace oficial.

---

## Registro completo de becas (9 programas)

| Programa / Beca | Institución | Tipo de Carrera | Época Referencial | Enlace Oficial |
|---|---|---|---|---|
| **Beca 18** | Pronabec (Estado) | Universitaria y Técnica | Septiembre – Noviembre | https://www.pronabec.gob.pe/beca-18/ |
| **Becas COAR (Convenios)** | PUCP, UDEP, USIL, UTP, entre otras | Universitaria | Septiembre – Octubre | https://admision.pucp.edu.pe/becas-y-pensiones/becas/beca-colegios-de-alto-rendimiento-coar |
| **Becas BCP** | Patronato BCP | Universitaria y Técnica (aliadas) | Octubre – Enero | https://www.viabcp.com/becasbcp |
| **Beca Cometa** | Intercorp | Universitaria (en el extranjero) | Primer semestre del año | https://www.becacometa.com/ |
| **Beca Laureate Transforma** | UPC | Universitaria | Agosto – Octubre | https://www.upc.edu.pe/nosotros/pilares-estrategicos/beca-laureate-transforma/ |
| **Becas Tecsup** | Tecsup | Técnica Profesional | Segundo semestre del año | https://admision.tecsup.edu.pe/becas |
| **Beca Perú** *(solo 5.º sec.)* | Pronabec (Estado) | Universitaria y Técnica | Abril – Julio | https://www.pronabec.gob.pe/beca-peru/ |
| **Beca Ulima Ilse Wisotzki** *(solo 5.º sec.)* | Universidad de Lima | Universitaria | Enero – Febrero | https://www.ulima.edu.pe/admision/beca-ulima-ilse-wisotzki |
| **Beca Tec** *(solo 5.º sec.)* | Pronabec (Estado) | Técnica y Profesional Técnica | Julio – Septiembre | https://www.pronabec.gob.pe/beca-tec/ |

---

## Filtro de visibilidad por grado escolar (`soloQuintoSecundaria`)
- **Estudiantes de 5.º de secundaria:** visualizan y evalúan las **9 becas** completas (incluyendo **Beca Tec**, **Beca Perú** y **Beca Ulima Ilse Wisotzki**, cuyas convocatorias exigen haber concluido secundaria).
- **Estudiantes de 4.º de secundaria:** visualizan y evalúan únicamente las **6 becas** aplicables a su etapa escolar; `filterScholarshipsForStudent()` oculta automáticamente esas 3 becas tanto del desplegable inferior como de las recomendaciones **Opción 1 / Opción 2** de cada camino.
