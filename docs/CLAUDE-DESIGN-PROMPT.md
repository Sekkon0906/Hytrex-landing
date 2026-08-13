# Prompt para Claude Design

Este archivo contiene el prompt listo para pegar. Debajo del prompt hay
variantes cortas para pedir piezas sueltas sin arrastrar todo el contexto.

Cómo usarlo: copia el bloque entre las dos líneas `═══` y pégalo tal cual.
Está escrito para producir una pieza autocontenida (un solo HTML con el CSS y
el JS dentro), que es lo que mejor funciona para revisar movimiento.

---

## Prompt principal — la página completa

═══════════════════════════════════════════════════════════════════

Diseña la landing page de **Hytrex**, un estudio de ingeniería digital
colombiano. Entrégala como un único archivo HTML autocontenido, con el CSS y
el JavaScript en línea, sin dependencias externas.

### Identidad

- Fondo negro absoluto (`#000000`). Superficies escalonadas: `#050505`,
  `#0a0a0a`, `#111111`.
- Rojo de marca `#E10600`. Variantes: `#FF2A1F` (brillo), `#8F0400` (profundo).
- Grises: `#333333`, `#666666`, `#999999`, `#CCCCCC`, blanco `#FFFFFF`.
- Tipografía **Raleway** (300–800). Titulares en mayúsculas, muy apretados
  (`letter-spacing: -0.02em`). Antetítulos en rojo, 11 px, `letter-spacing:
  0.28em`, mayúsculas.
- El rojo es acento, no fondo: aparece en una palabra del titular, en filos de
  1 px, en iconos y en el bloque final de llamada a la acción. Si una pantalla
  tiene más de un 10 % de superficie roja, sobra rojo.
- Lema: **CLARITY. PURPOSE. IMPACT.**

### Curvas y tiempos (obligatorio, es lo que da coherencia)

- `--ease-out: cubic-bezier(0.16, 1, 0.3, 1)` → entradas, reveals, hover.
- `--ease-in-out: cubic-bezier(0.65, 0, 0.35, 1)` → bucles.
- `--ease-step: cubic-bezier(0.34, 1.32, 0.64, 1)` → **sólo** el paso al frente
  del equipo. Se pasa de largo y vuelve.
- Duraciones: 180 ms (color, subrayado), 420 ms (por defecto), 620 ms (gesto
  del equipo), 900 ms (bloques grandes).
- Escalonado en listas: 70–100 ms entre elementos.
- Nada de `linear`, salvo rotaciones y recorridos infinitos.

### Pieza 1 — El símbolo animado (es lo más importante)

Un anillo grueso construido a pincel, que **gira sobre su propio eje** mientras
colores rojos, blancos y grises **fluyen siguiendo el mismo camino circular**,
sin salirse jamás del anillo.

Constrúyelo así, en SVG:

1. **Máscara de anillo.** Un `<mask>` con un `<circle>` `r=140`,
   `stroke-width=52`, blanco sobre negro. Todo el color va dentro.
2. **El fluido.** Entre 6 y 9 `<circle>` **con el mismo `cx`, `cy` y `r`** —
   comparten el path, ese es el truco. Varía sólo color, `stroke-width`,
   `stroke-dasharray` y velocidad. Anima `stroke-dashoffset` con
   `animation: flow Ns linear infinite`, con duraciones entre 7 s y 31 s y
   `animation-delay` negativos para desfasarlas.
   - **El periodo de cada `stroke-dasharray` (guion + hueco) debe sumar 880, y
     la animación debe avanzar exactamente −880px.** 880 ≈ 2·π·140, la
     circunferencia: así el patrón tesela el círculo y el bucle no salta.
   - Incluye 2 o 3 capas **negras** entre las últimas: recortan la masa de color
     y crean los huecos oscuros del pincel. Sin ellas el anillo queda plano.
3. **Fusión.** Envuelve el fluido en un `<g>` con
   `filter: <feGaussianBlur stdDeviation="5"/>` para que los colores se fundan
   como líquido.
4. **Confinamiento.** Aplica la máscara al grupo. En SVG el filtro se compone
   *antes* que la máscara, así que el desenfoque se recorta limpio en el borde
   y el color no se derrama. **No uses `filter: blur()` de CSS aquí**: se
   aplicaría después y se saldría.
5. **Cerdas.** Encima, 8 `<circle>` de radios 112–166 con `stroke-dasharray`
   irregular (`"3 9 22 5 40 14 7 30"`) en blancos, grises y rojos, cada uno en
   su propio `<g>` girando entre 26 s y 58 s, **alternando sentido**. Esto es lo
   que hace que el conjunto se lea como un objeto que rota, con textura.
6. **Halo.** Fuera de la máscara, un resplandor rojo desenfocado que respira
   (opacidad 0,55 → 0,9, escala 1 → 1,045, 7 s).

Para los giros usa `transform-box: view-box` y
`transform-origin: 200px 200px`, o el giro se descentrará.

### Pieza 2 — La sección de equipo

Cinco personas en un pasillo oscuro, **encuadradas de medio cuerpo para
arriba**, con tubos de luz verticales entre ellas y luz cenital. **Bajo cada
figura va únicamente el nombre**, en mayúsculas con `letter-spacing: 0.22em`.
Ningún cargo, ninguna descripción.

Al pasar el cursor sobre una persona, en 620 ms con `--ease-step`:

1. **Da un paso al frente**: escala a 1,055 con origen en la base del encuadre.
   La curva se pasa de largo y vuelve: eso es lo que lo convierte en un paso y
   no en un zoom.
2. **Cruza los brazos**, a la vez y en el mismo tiempo.
3. El haz cenital se enrojece, los tubos laterales pasan de blanco a rojo con
   halo, la sombra del suelo se alarga y el nombre pasa a rojo con un subrayado
   que se abre desde el centro.

Al salir, todo revierte con la misma curva.

Como todavía no hay fotografías, dibuja cada persona como una **silueta SVG
articulada** que ejecute el gesto de verdad: cabeza, sudadera con capucha y
emblema circular en el pecho, y dos brazos donde cada uno es un grupo que gira
sobre el hombro y contiene un antebrazo que gira sobre el codo.

Ángulos exactos (en SVG el giro positivo es horario, porque el eje Y baja):

| | Hombro | Antebrazo | Neto |
|---|---|---|---|
| Brazo izquierdo del espectador | −22° | −46° | −68° |
| Brazo derecho | +22° | +78° | +100° |

Los ~32° de diferencia entre los dos antebrazos son imprescindibles: hacen que
se lean como una **X**. Con menos de 20° se fusionan en una sola barra. Dibuja
ambos brazos **después del torso** para que al cruzarse queden por delante del
pecho, y da al antebrazo delantero un filo de luz de 2 px desplazado
perpendicularmente para despegarlo del de atrás.

Deja el encuadre preparado para sustituir la silueta por una foto o un vídeo
sin rehacer el diseño.

### Pieza 3 — Secciones

En este orden:

1. **Portada** — símbolo grande a la izquierda; a la derecha
   «INGENIERÍA DIGITAL CON **PROPÓSITO.**» (la última palabra en rojo), párrafo
   y dos botones. Cada línea del titular sube desde detrás de una máscara
   (`overflow: hidden`, `translateY(110%) → 0`), 0,95 s, 0,11 s entre líneas.
   Malla de puntos rojos ondulando en la esquina inferior izquierda.
2. **Principios** — seis columnas que deletrean **H-Y-T-R-E-X**: Horizon,
   Yield, Technology, Research, Engineering, Execution. Iconos de línea fina
   con un único acento rojo cada uno. Al pasar el cursor, la inicial gigante
   emerge detrás al 4 % de opacidad y un filo rojo se abre en el borde superior.
3. **Nosotros** — «Más que código, construimos **futuro.**», tres cifras que
   cuentan desde cero al entrar en pantalla (10+, 98 %, 24/7) y el símbolo
   entre niebla roja.
4. **Servicios** — cinco tarjetas. Al pasar el cursor se elevan 6 px, el borde
   se vuelve rojo y se despliega una lista de capacidades con
   `grid-template-rows: 0fr → 1fr`.
5. **Equipo** — la pieza 2.
6. **Proyectos** — «Ideas que se convierten en **resultados reales.**» con seis
   casillas vacías marcadas «logo pendiente». **Deja los logotipos de clientes
   sin rellenar**: falta la autorización de cada empresa para usar su marca.
7. **Llamada a la acción** — banda roja a todo el ancho con «¿Tienes un proyecto
   en mente?» y una banda de luz inclinada que la cruza en 1,1 s al pasar el
   cursor.
8. **Pie** — símbolo, lema, cuatro columnas de enlaces y redes sociales.

### Reglas no negociables

- **Movimiento reducido**: con `@media (prefers-reduced-motion: reduce)` todo se
  detiene y la página sigue **completa y legible**. Ningún contenido puede
  depender de una animación para verse. Los bucles saltan a su estado final, no
  se aceleran.
- **Teclado**: el gesto del equipo responde también a `:focus-visible`. Foco
  visible en rojo, `outline-offset: 3px`.
- Anima **`transform` y `opacity`** siempre que puedas.
- Textos en español de Colombia.
- Elementos decorativos con `aria-hidden`.

═══════════════════════════════════════════════════════════════════

---

## Variantes cortas

### Sólo el símbolo

> Diseña en SVG un anillo de pincel que gire sobre su propio eje mientras
> colores rojos (`#E10600`), blancos y grises fluyen por su circunferencia sin
> salirse nunca del anillo. Fondo negro.
>
> Método: 8 `<circle>` **con el mismo centro y radio** (r=140), variando sólo
> color, grosor, `stroke-dasharray` y velocidad; anima `stroke-dashoffset` de 7 s
> a 31 s con retardos negativos. **Cada `stroke-dasharray` debe sumar 880 y la
> animación avanzar −880px** (880 ≈ 2·π·140), para que el bucle no salte.
> Incluye 2 capas negras al final: recortan el color y crean los huecos del
> pincel. Envuelve el grupo en un `feGaussianBlur stdDeviation=5` y recórtalo
> con una `<mask>` de anillo — en SVG el filtro se aplica antes que la máscara,
> así que el desenfoque no se derrama. Encima, 8 arcos de `stroke-dasharray`
> irregular girando entre 26 s y 58 s en sentidos alternos.
>
> Usa `transform-box: view-box` y `transform-origin: 200px 200px`.

### Sólo el gesto del equipo

> Diseña una fila de cinco siluetas SVG encuadradas de medio cuerpo para
> arriba, en un pasillo negro con tubos de luz verticales. Bajo cada una,
> **sólo el nombre** en mayúsculas espaciadas.
>
> Al pasar el cursor, en 620 ms con `cubic-bezier(0.34, 1.32, 0.64, 1)`: la
> persona da un paso al frente (escala 1,055 con origen en la base del
> encuadre) y cruza los brazos.
>
> Cada brazo es un grupo que gira sobre el hombro y contiene un antebrazo que
> gira sobre el codo. Izquierdo del espectador: hombro −22°, antebrazo −46°.
> Derecho: +22° y +78°. Los ~32° de diferencia entre los antebrazos hacen que
> se lean como una X en vez de una sola barra. Dibuja ambos brazos después del
> torso y da al delantero un filo de luz de 2 px.
>
> Debe responder también a `:focus-visible` y detenerse con
> `prefers-reduced-motion`.

### Sólo la portada

> Portada sobre negro: a la izquierda un anillo rojo de pincel girando; a la
> derecha «INGENIERÍA DIGITAL CON **PROPÓSITO.**» en Raleway extrabold
> mayúsculas, con la última palabra en `#E10600`. Cada línea sube desde detrás
> de una máscara (`overflow: hidden`, `translateY(110%) → 0`, 0,95 s,
> `cubic-bezier(0.16, 1, 0.3, 1)`, 0,11 s entre líneas). Debajo, un párrafo y
> dos botones. En la esquina inferior izquierda, una malla de puntos rojos que
> ondula en canvas.
