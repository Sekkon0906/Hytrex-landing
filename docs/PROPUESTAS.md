# Propuestas — información, animación y siguientes pasos

Análisis de lo que ya está construido y qué añadiría valor a continuación.
Cada propuesta indica esfuerzo aproximado y por qué merece la pena, para poder
priorizar sin tener que investigar.

Lo que está **implementado** aparece marcado; el resto son propuestas
pendientes de decisión.

---

## A. Contenido — huecos que hoy tiene la página

### A1. Caso de estudio de Gestek · esfuerzo medio · **alto valor**

Es el activo más fuerte y hoy sólo ocupa una tarjeta. Hay material para una
página propia: SaaS marca blanca, boletas con QR firmado (JWT), asistente con
más de 50 acciones reales, failover entre tres proveedores de IA, pagos con
webhooks HMAC idempotentes, y **una certificación formal de Develovers Group
S.A.S.** que acredita la participación.

Estructura sugerida: el problema → la arquitectura → tres decisiones técnicas
difíciles y por qué se tomaron → resultados. Un caso así convence más que la
sección de servicios entera, porque demuestra en lugar de afirmar.

### A2. La certificación, visible · esfuerzo bajo · **alto valor**

Una empresa con NIT certifica por escrito la experiencia técnica. Es prueba
verificable y hoy sólo aparece como una línea en la formación. Merece un bloque
propio con el sello, el periodo (marzo–julio de 2026) y el alcance.

### A3. Proceso de trabajo · esfuerzo bajo

Los principios explican la **filosofía**, pero no cómo se trabaja. Una tira de
cinco pasos —Descubrimiento → Arquitectura → Diseño → Construcción → Entrega y
soporte— con duración estimada de cada uno responde la pregunta que todo
cliente hace en la primera reunión.

### A4. Sectores atendidos · esfuerzo bajo

El portafolio cubre eventos, alimentación para mascotas, educación, ecuestre,
cafetero y salud estética. Esa diversidad es un argumento: se adapta a
industrias muy distintas. Hoy queda escondida dentro de las tarjetas.

### A5. Precios orientativos o modelos de contratación · esfuerzo bajo

Ni siquiera cifras: tres modelos —proyecto cerrado, equipo dedicado, producto
propio con licencia— filtran solicitudes y ahorran reuniones que no van a
ningún sitio.

### A6. Formulario de contacto real · esfuerzo medio · **alto valor**

Hoy el CTA lleva a WhatsApp. Un formulario con Resend o Supabase (ambos ya en
el repertorio técnico) y Cloudflare Turnstile contra el spam captura a quien
no quiere escribir por WhatsApp, que en clientes corporativos es la mayoría.

### A7. Blog · esfuerzo medio

El enlace ya está en la navegación y hoy no lleva a ninguna parte. Conviene
resolverlo en una de dos direcciones: publicar tres o cuatro artículos
técnicos, o retirar el enlace hasta que los haya. Un enlace roto en el menú
principal cuesta más credibilidad de lo que aporta el hueco.

---

## B. Animación — propuestas nuevas

### B1. El símbolo reacciona al scroll · esfuerzo bajo · **efecto alto**

El anillo ya gira solo. Que además **acelere con la velocidad del scroll** lo
convierte en un objeto que responde al usuario en lugar de un bucle decorativo.
Se implementa con `useScroll` + `useVelocity` de `motion`, modulando la
`animationDuration` del grupo.

### B2. El símbolo como transición entre páginas · esfuerzo medio

Al pulsar el perfil de alguien, el anillo del navbar crece, cubre la pantalla y
se contrae en la página siguiente. Con la View Transitions API son unas veinte
líneas, y da la sensación de aplicación en lugar de sitio web.

### B3. Cursor magnético en los botones · esfuerzo bajo

El botón se desplaza unos píxeles hacia el cursor cuando entra en su radio.
Gesto pequeño, muy característico de estudios de diseño, y refuerza el
posicionamiento sin ocupar espacio.

### B4. El titular se compone por letras · esfuerzo bajo

Hoy el titular sube por líneas. Alternativa: cada letra entra con 12 ms de
diferencia y un desenfoque que se resuelve. Encaja con el concepto de
*clarity*: el texto pasa literalmente de borroso a nítido.

### B5. Reflejo de las figuras en el suelo · esfuerzo medio

En el pasillo del equipo, un reflejo invertido, difuminado y al 15 % de
opacidad bajo cada persona. Es lo que separa un fondo negro de un **espacio**
negro. Se hace con `scaleY(-1)` y una máscara de degradado.

### B6. El equipo reacciona en conjunto · esfuerzo bajo

Al pasar el cursor sobre una persona, las otras cuatro se atenúan al 55 % y
retroceden un 2 %. Refuerza el paso al frente por contraste, y cuesta muy poco.

### B7. Contador de latencia del pasillo · esfuerzo bajo

Los tubos de luz podrían parpadear muy sutilmente y de forma desacompasada,
como un fluorescente real. Detalle mínimo que aporta mucha atmósfera.

### B8. Barras de habilidad con marca de referencia · esfuerzo bajo

Además de crecer, una marca vertical señalando «nivel profesional» da contexto:
un 70 % deja de ser un número arbitrario.

### B9. Vista previa en vivo de los proyectos · esfuerzo medio

Los que están en producción (Gestek, SorteosCCM) podrían mostrar un `<iframe>`
en miniatura que se anima al pasar el cursor, en lugar de un degradado. Más
convincente que cualquier captura.

### B10. Cambio de tema claro · esfuerzo medio

La marca es intensamente negra, pero un tema claro para la ficha individual la
hace imprimible y más cómoda de leer en pantallas muy brillantes. Los tokens ya
están centralizados, así que el coste es bajo.

---

## C. Técnica

### C1. Datos en Supabase · esfuerzo medio

`src/data/*.ts` funciona perfectamente para cinco personas y siete proyectos.
Cuando el equipo o el portafolio crezcan, conviene moverlo a Supabase —ya está
en el repertorio— con un panel mínimo para editar sin desplegar.

### C2. Metadatos por proyecto e imágenes Open Graph · esfuerzo bajo

Cada caso de estudio con su `generateMetadata` y su imagen generada con
`ImageResponse`. Cambia por completo cómo se ve un enlace compartido en
WhatsApp o LinkedIn, que es por donde va a circular.

### C3. Datos estructurados · esfuerzo bajo

`Organization` para Hytrex y `Person` para cada ficha. Es lo que permite que
Google muestre el resultado enriquecido.

### C4. Analítica · esfuerzo bajo

Vercel Analytics o Plausible. Sin medición no hay forma de saber si el pasillo
del equipo se usa o si nadie llega hasta ahí.

### C5. Presupuestos de rendimiento en CI · esfuerzo bajo

Lighthouse CI con un umbral. La página anima bastante; conviene detectar la
regresión el día que aparece, no tres meses después.

### C6. Pruebas visuales del gesto · esfuerzo medio

Playwright ya está en uso para revisar. Fijarlo como prueba de regresión visual
del estado en reposo y del gesto cruzado evita que un ajuste de CSS rompa la
pose sin que nadie se dé cuenta.

---

## D. Lo que está deliberadamente pendiente

### D1. Logotipos de clientes — **bloqueado a propósito**

La sección de proyectos reserva seis casillas marcadas «logo pendiente». No se
rellenan hasta tener autorización escrita de cada empresa para usar su marca.
El marco definitivo ya está montado: incorporarlos será sustituir el contenido
de cada celda.

Empresas a las que habría que pedir autorización, según el portafolio:
Gestek, New Blood Premium BARF, SorteosCCM (Caballos Colombianos de Paso),
Consultorio Estético Dra. Juliet Medina, Universidad de Ibagué y Develovers
Group S.A.S.

### D2. Fotografías del equipo

Los cinco huecos están reservados y la silueta ejecuta ya el gesto completo.
Especificaciones de captura en [`ASSETS-EQUIPO.md`](./ASSETS-EQUIPO.md).

### D3. Fichas del resto del equipo

Sólo Juan Medina tiene ficha desarrollada, como se pidió. La estructura es
reutilizable: crear las demás es añadir un archivo de datos por persona y una
ruta dinámica.

### D4. Datos por confirmar

Algunos datos de la maqueta no aparecen en la hoja de vida y se han mantenido
como estaban, pero conviene verificarlos antes de publicar:

- **«10+ proyectos lanzados»** — la hoja de vida documenta 7, con 5 en
  producción. La cifra de la maqueta puede incluir trabajo no listado.
- **«98 % de clientes satisfechos»** — sin fuente. O se respalda con
  testimonios, o es preferible sustituirla por un dato verificable.
- **Los cuatro compañeros de equipo** (Julián R., María P., Carlos V.,
  Laura G.) provienen de la maqueta. Hay que confirmar nombres reales y cargos.
- **LinkedIn, Instagram y X** apuntan a `#` porque no constan en la hoja de
  vida.

---

## E. Orden sugerido

Si hubiera que elegir sólo cinco cosas, en este orden:

1. **A6 · Formulario de contacto** — hoy la conversión depende enteramente de
   WhatsApp.
2. **A1 · Caso de estudio de Gestek** — el activo más fuerte, infrautilizado.
3. **D2 · Fotografías del equipo** — es lo único que separa la sección de
   equipo de estar terminada.
4. **B1 + B6 · El símbolo reacciona al scroll y el equipo al cursor** — mucho
   efecto por muy poco código.
5. **A2 · La certificación visible** — prueba verificable, esfuerzo mínimo.
