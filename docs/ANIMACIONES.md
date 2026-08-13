# Sistema de animación Hytrex

Especificación completa del movimiento de la landing. Sirve para tres cosas:
mantener coherencia al añadir secciones nuevas, dar a un diseñador el criterio
exacto de cada gesto, y alimentar el prompt de `CLAUDE-DESIGN-PROMPT.md`.

Todo lo descrito aquí está implementado. Cada apartado indica el archivo donde
vive, para poder contrastar la especificación con el código.

---

## 1. Fundamentos

### 1.1 Curvas

Sólo se usan tres. Están en `src/app/globals.css` como tokens y en
`src/lib/motion.ts` como arrays para `motion`.

| Token | Valor | Cuándo |
|---|---|---|
| `--ease-hx-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | Entradas, reveals, hover. Arranca rápido y frena largo: la sensación es de precisión, no de rebote. |
| `--ease-hx-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` | Bucles y movimientos continuos (respiración del halo, indicador de scroll). Simétrica, para que el bucle no tenga un lado más brusco. |
| `--ease-hx-step` | `cubic-bezier(0.34, 1.32, 0.64, 1)` | Sólo el paso al frente del equipo. Se pasa un 32 % y vuelve: es lo que hace que el movimiento se lea como un paso y no como un zoom. |

**Nunca** usar `linear` salvo en rotaciones y recorridos infinitos, donde
cualquier otra curva produce un tirón visible en cada vuelta.

### 1.2 Duraciones

| Token | Valor | Uso |
|---|---|---|
| `--duration-hx-fast` | 180 ms | Cambios de color, subrayados, estados de foco. |
| `--duration-hx-base` | 420 ms | Transición por defecto. |
| `--duration-hx-slow` | 900 ms | Entradas de bloques grandes, titulares. |
| — | 620 ms | Gesto del equipo (paso + brazos). Fijo, no es token porque es único. |

Regla práctica: si el elemento se mueve más de 40 px o cambia de escala, no
baja de 400 ms. Por debajo se percibe como un parpadeo.

### 1.3 Escalonado

Las listas aparecen con `RevealGroup` (`src/components/ui/Reveal.tsx`),
0,07–0,10 s entre hijos. Más de 0,12 s hace que el último elemento llegue
tarde y el usuario ya ha pasado de largo.

### 1.4 Disparo por scroll

`viewport = { once: true, amount: 0.25, margin: "0px 0px -80px 0px" }`
(`src/lib/motion.ts`). Se dispara una sola vez: reanimar al volver a subir
resulta cansino y delata el truco.

### 1.5 Movimiento reducido

Dos capas, y ambas son necesarias:

1. **CSS** — el bloque `@media (prefers-reduced-motion: reduce)` de
   `globals.css` anula duraciones globalmente.
2. **JavaScript** — `usePrefersReducedMotion()` (`src/lib/useReducedMotion.ts`)
   permite sustituir un bucle por su **estado final**, no por una versión
   acelerada. Lo usan `ParticleField` (dibuja un fotograma y para), `Counter`
   (salta a la cifra final) y `MemberFigure` (no reproduce el clip).

Criterio: con movimiento reducido la página debe seguir estando **completa**.
Ningún contenido puede depender de una animación para ser visible.

---

## 2. El símbolo — `src/components/brand/HytrexOrb.tsx`

El elemento con más carga de marca. Cuatro capas concéntricas.

### 2.1 Anatomía

```
HALO            resplandor rojo exterior que respira      (fuera de la máscara)
├── MÁSCARA     anillo r=140, banda 52 → recorta lo de dentro
│   ├── FONDO   #0a0a0a, evita que el desenfoque se vea translúcido
│   ├── FLUIDO  9 círculos, mismo path, distinta velocidad     (desenfocado)
│   └── BRILLO  barrido especular que gira con el conjunto
└── CERDAS      8 arcos con dasharray irregular, giran a distintos ritmos
```

### 2.2 El fluido — cómo los colores «fluyen» por el mismo camino

Las nueve capas son **el mismo círculo** (`cx=200 cy=200 r=140`). Lo único
que cambia es color, grosor, patrón de corte y velocidad.

El movimiento es `stroke-dashoffset`: al desplazar el patrón de guiones a lo
largo del trazo, los segmentos de color recorren la circunferencia. Como todas
las capas comparten el path, **todas siguen exactamente el mismo camino**; al
ir a velocidades distintas (7 s a 31 s por vuelta) se adelantan y se solapan
entre sí, y el desenfoque las funde. De ahí la sensación de líquido.

**El detalle que hace que el bucle no salte:** el periodo de cada
`stroke-dasharray` (guion + hueco) suma **exactamente 880**, y la animación
avanza esos mismos 880 px:

```css
@keyframes hx-flow {
  from { stroke-dashoffset: 0; }
  to   { stroke-dashoffset: var(--hx-flow-distance, -880px); }
}
```

880 ≈ 2·π·140 = 879,6, la circunferencia real. El patrón tesela el círculo y
el reinicio es invisible. **Si se añade una capa, su dasharray debe sumar 880.**

Las tres últimas capas son negras. No son un error: recortan la masa de color
y crean los huecos oscuros del logotipo. Sin ellas el anillo queda relleno y
plano, y pierde el carácter de pincel.

### 2.3 Por qué el color no se sale del círculo

El grupo del fluido lleva `mask="url(#…-ring)"`, un anillo blanco sobre negro.
En SVG el orden de composición es **filtro → recorte → máscara**, así que el
desenfoque se aplica *antes* de recortar: por muy difuso que sea, la máscara lo
corta limpiamente en el borde. El color nunca invade el interior ni el exterior
del anillo.

Es la razón de no usar `filter: blur()` de CSS aquí: se aplicaría después y el
color se derramaría fuera del anillo.

### 2.4 Rotación sobre su propio eje

Las cerdas son ocho grupos con `hx-spin` / `hx-spin-reverse`, de 26 s a 58 s
por vuelta, alternando sentido. Al girar a ritmos distintos el conjunto se lee
como un objeto que rota sobre sí mismo, con textura, en lugar de una imagen
girando en bloque.

Requisito técnico: `transform-box: view-box` + `transform-origin: 200px 200px`.
Sin ello el navegador toma la caja del elemento y el giro se descentra.

### 2.5 Variantes

| Variante | Capas | Uso |
|---|---|---|
| `hero` | Todas + halo | Portada y sección «Somos Hytrex». |
| `ambient` | Todas | Fondos. |
| `mark` | 4 de color + 1 vacío, sin halo | Navbar y footer, a 32–56 px. |

A tamaño pequeño el detalle se convierte en ruido: `mark` existe para eso.

---

## 3. El equipo — el gesto

Tres archivos: `TeamMemberCard.tsx` (escenografía y estado),
`MemberFigure.tsx` (elige el medio) y `FigurePlaceholder.tsx` (silueta).

### 3.1 El gesto, fotograma a fotograma

Al entrar el cursor **o el foco de teclado**, en 620 ms:

1. **Paso al frente** — el conjunto escala a 1,055 desde la base del encuadre
   (`transform-origin: 150px 420px`). Con `--ease-hx-step` se pasa de largo y
   vuelve: eso es lo que se lee como un paso, y no como un zoom.
2. **Cruce de brazos** — simultáneo, misma duración. Cada brazo es un grupo que
   gira sobre el hombro y contiene un antebrazo que gira sobre el codo.
3. **Reacción del entorno** — el haz cenital se enrojece, los tubos de luz
   laterales pasan de blanco a rojo con halo, la sombra del suelo se alarga y
   el nombre pasa a rojo con un subrayado que se abre desde el centro.

Al salir, todo revierte con la misma curva. No hay estado intermedio: es
reversible en cualquier punto.

### 3.2 La geometría del cruce

Los ángulos no son decorativos, están calculados para que cada mano acabe
junto al codo contrario:

| | Hombro | Antebrazo | Neto |
|---|---|---|---|
| Brazo izquierdo (del espectador) | −22° | −46° | **−68°** |
| Brazo derecho | +22° | +78° | **+100°** |

En SVG el giro positivo es horario porque el eje Y baja. De ahí que un brazo
lleve signo negativo y el otro positivo.

Resultado verificado sobre las coordenadas reales:

```
codo izq (111, 291) → mano (185, 316)   mano izq a 26 px del codo derecho
codo der (189, 291) → mano (113, 273)   mano der a 18 px del codo izquierdo
```

Los 32° de diferencia entre ambos antebrazos son lo que hace que se lean como
una **X** y no como una única barra horizontal. Con menos de 20° se fusionan
visualmente. El antebrazo delantero lleva además un filo de luz de 2 px
desplazado perpendicularmente, que lo despega del que queda detrás.

### 3.3 Los tres modos de media

`MemberFigure` elige, por orden, lo primero que exista en `media`:

| Modo | Campo | Comportamiento |
|---|---|---|
| Vídeo | `clip` | Avanza al entrar. **Al salir rebobina**: `playbackRate` negativo no existe en los navegadores, así que se retrocede `currentTime` con `requestAnimationFrame` a 1,35×. La persona vuelve a su postura en lugar de cortar de golpe. |
| Sprite | `sprite` | `background-position-x` de 0 % a 100 % con `steps(n-1)`. `steps` es obligatorio: sin él el navegador interpola y los fotogramas se ven fundidos. |
| Foto | `poster` | Sólo el empuje de profundidad. |
| — | vacío | Silueta articulada. |

Pasar de un modo a otro es rellenar `src/data/team.ts`. No hay que tocar
componentes.

### 3.4 Por qué la silueta hace el gesto completo

Podría haber sido un rectángulo gris. Hace el gesto entero a propósito: permite
**aprobar la interacción antes de la sesión de fotos**. Lo que se valida hoy
sobre la silueta es exactamente lo que hará la foto real mañana.

---

## 4. Catálogo por sección

| Sección | Gesto | Detalle |
|---|---|---|
| **Portada** | Titular por líneas | Cada línea sube desde detrás de una máscara (`overflow: hidden` + `y: 110% → 0`), 0,95 s, 0,11 s entre líneas. Es más limpio que animar palabra a palabra. |
| | Símbolo | Entra con `scale 0.86 → 1` en 1,2 s. |
| | Malla de puntos | Canvas, dos senos desfasados. Se apaga con `prefers-reduced-motion` dibujando un solo fotograma. |
| | Indicador de scroll | Trazo rojo que recorre una guía vertical, bucle de 2,1 s. |
| **Principios** | Inicial fantasma | La letra H-Y-T-R-E-X emerge al 4 % de opacidad detrás de la tarjeta, 700 ms. |
| | Filo superior | Línea roja que se abre desde el centro (`scale-x: 0 → 1`). |
| **Nosotros** | Contadores | 0 → valor en 1,6 s con `--ease-hx-out`. Salta al final con movimiento reducido. |
| **Servicios** | Capacidades | Se despliegan con `grid-template-rows: 0fr → 1fr`. Es la única forma de animar a altura automática sin medir en JavaScript. |
| | Elevación | −6 px y borde rojo, 500 ms. |
| **Equipo** | Ver apartado 3 | |
| **Proyectos** | Casillas reservadas | Sin animación propia: son marcos a la espera de logotipos. |
| **CTA** | Barrido de luz | Banda inclinada que cruza el bloque en 1,1 s al pasar el cursor. |
| **Ficha de Juan** | Barras de nivel | `scaleX: 0 → nivel`, 1,1 s, 0,06 s de escalonado. |
| | Línea de tiempo | Los puntos crecen y se rellenan al pasar el cursor. |
| | Indicador «en producción» | Punto con `hx-ping` cada 2 s. |

---

## 5. Rendimiento

- Se anima **`transform` y `opacity`** siempre que se puede: son las dos
  propiedades que el navegador resuelve en la GPU sin recalcular el diseño.
- `stroke-dashoffset` (el fluido) no es acelerable, pero son nueve elementos en
  un único SVG. Aceptable. **No replicar el patrón en listas largas.**
- Un solo `<canvas>` en toda la página, y con `ResizeObserver` en vez de
  escuchar `resize` de la ventana.
- Los `IntersectionObserver` se desconectan al desmontar; el bucle del canvas
  cancela su `requestAnimationFrame`.
- El símbolo es SVG + CSS puro: se renderiza en el servidor y anima sin
  JavaScript. No aparece ni bloquea nada durante la hidratación.

## 6. Accesibilidad

- El gesto del equipo responde a `focus` además de a `hover`: quien navega con
  tabulador ve lo mismo.
- Los símbolos decorativos llevan `aria-hidden`; el de la portada lleva `label`
  porque sustituye a un logotipo.
- Foco visible en rojo con `outline-offset: 3px` sobre fondo negro.
- Ninguna información existe sólo dentro de una animación.
