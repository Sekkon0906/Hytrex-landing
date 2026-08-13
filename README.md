# Hytrex — Landing page

Landing del estudio de ingeniería digital **Hytrex**, con la sección de equipo
animada y la ficha completa de Juan Medina.

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · motion

---

## Arranque

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # compilación de producción
npm start
```

## Estructura

```
src/
├── app/
│   ├── page.tsx                     portada
│   ├── equipo/juan-medina/page.tsx  ficha individual
│   ├── layout.tsx                   fuente Raleway y metadatos
│   └── globals.css                  tokens de marca y keyframes
├── components/
│   ├── brand/HytrexOrb.tsx          el símbolo animado
│   ├── team/                        el pasillo del equipo y el gesto
│   ├── profile/                     piezas de la ficha individual
│   ├── sections/                    secciones de la portada
│   ├── layout/                      navegación y pie
│   └── ui/                          primitivas compartidas
├── data/                            todo el contenido editable
└── lib/                             sistema de movimiento y utilidades
```

**Todo el contenido vive en `src/data/`.** Cambiar textos, servicios,
principios, integrantes o proyectos no requiere tocar componentes.

## Documentación

| Documento | Contenido |
|---|---|
| [`docs/ANIMACIONES.md`](docs/ANIMACIONES.md) | Especificación completa del movimiento: curvas, tiempos, cómo funciona el símbolo y la geometría exacta del gesto del equipo. |
| [`docs/CLAUDE-DESIGN-PROMPT.md`](docs/CLAUDE-DESIGN-PROMPT.md) | Prompt listo para pegar en Claude Design, más variantes para piezas sueltas. |
| [`docs/ASSETS-EQUIPO.md`](docs/ASSETS-EQUIPO.md) | Cómo fotografiar y grabar al equipo, y cómo conectar los archivos. |
| [`docs/PROPUESTAS.md`](docs/PROPUESTAS.md) | Propuestas de contenido, animación y técnica, priorizadas. |

## Las dos piezas que definen la página

### El símbolo

Anillo de pincel que gira sobre su propio eje mientras nueve capas de color
recorren **el mismo camino circular** a distintas velocidades. Una máscara de
anillo confina el fluido: el color nunca se sale del margen del círculo.

Es SVG y CSS puro — se renderiza en el servidor y anima sin JavaScript.
El detalle que lo hace funcionar está explicado en
[`docs/ANIMACIONES.md`](docs/ANIMACIONES.md#2-el-símbolo--srccomponentsbrandhytrexorbtsx).

### El gesto del equipo

Cinco integrantes encuadrados de medio cuerpo para arriba; bajo cada uno,
**sólo el nombre**. Al pasar el cursor —o al llegar con el tabulador— la
persona da un paso al frente y cruza los brazos en 620 ms.

Cada hueco admite foto, clip de vídeo o hoja de sprites. Mientras no existan
los archivos, una silueta articulada ejecuta el gesto completo, de modo que la
interacción se puede aprobar antes de la sesión de fotos.

## Estado

- ✅ Portada completa, fiel a la maqueta
- ✅ Símbolo animado
- ✅ Pasillo del equipo con el gesto y los huecos de media reservados
- ✅ Ficha completa de Juan Medina, con datos reales de su hoja de vida
- ⏸️ **Logotipos de clientes** — casillas reservadas, a la espera de la
  autorización de cada empresa para usar su marca
- ⏸️ Fotografías y clips del equipo — ver [`docs/ASSETS-EQUIPO.md`](docs/ASSETS-EQUIPO.md)
- ⏸️ Fichas del resto del equipo — la estructura es reutilizable

## Accesibilidad

- El gesto del equipo responde a `hover` y a `focus-visible`.
- Con `prefers-reduced-motion` los bucles saltan a su estado final y la página
  permanece completa: ningún contenido depende de una animación para verse.
- Foco visible en rojo sobre fondo negro.
