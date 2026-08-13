# Media del equipo

Aquí van las fotos y los clips de cada integrante.

Mientras esta carpeta esté vacía, la página dibuja una silueta articulada que
ya ejecuta el gesto completo (paso al frente + brazos cruzados), de modo que la
maqueta se puede revisar antes de la sesión de fotos.

Nomenclatura esperada, usando el `id` de `src/data/team.ts`:

```
<id>-poster.webp    foto fija de medio cuerpo (reposo)
<id>.webm           clip del gesto (VP9)
<id>.mp4            el mismo clip (H.264, respaldo)
<id>-sprite.webp    alternativa: 12 fotogramas en una fila
```

Especificaciones de captura, luz, encuadre y compresión:
[`docs/ASSETS-EQUIPO.md`](../../docs/ASSETS-EQUIPO.md).

Para conectarlos basta con rellenar `media` en `src/data/team.ts`; no hay que
tocar ningún componente.
