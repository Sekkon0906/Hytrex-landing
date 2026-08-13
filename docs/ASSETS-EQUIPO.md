# Guía de captura — fotos y animaciones del equipo

Qué hay que grabar y cómo conectarlo. Mientras no existan estos archivos, la
página dibuja una silueta articulada que ya ejecuta el gesto completo, así que
la maqueta se puede revisar y aprobar antes de la sesión.

---

## 1. El plano

**Encuadre: de medio cuerpo para arriba.** Desde la cintura, con aire sobre la
cabeza. Nadie debe quedar cortado por los codos al cruzar los brazos.

| Parámetro | Valor |
|---|---|
| Proporción | **3:4 vertical** |
| Resolución mínima | 1200 × 1600 px |
| Altura de cámara | A la altura de los ojos |
| Distancia focal | 50–85 mm equivalente (evita deformar el rostro) |
| Fondo | Negro, **mínimo 3 m detrás** para que no rebote luz |
| Vestuario | Sudadera negra Hytrex, misma prenda para todo el equipo |

## 2. La luz

La maqueta imita un pasillo con tubos verticales. Para que las fotos encajen:

- **Dos luces de recorte** (tiras LED o softbox en tira), una a cada lado y
  ligeramente detrás, dibujando el contorno de hombros y brazos. Es lo que
  separa a la persona del fondo negro.
- **Un cenital suave** por delante, apenas para levantar el rostro.
- **Sin luz frontal plana.** La clave del look es que la cara quede en
  penumbra y el borde brille.
- Un tenue rebote rojo (gelatina `#E10600`) detrás refuerza la marca, pero es
  opcional: la página ya añade su propia estela roja.

## 3. El gesto

Exactamente el mismo para las cinco personas:

1. **Reposo** — de frente, brazos relajados a los costados, mirada a cámara.
   Mantener 1 segundo quieto.
2. **Paso** — un paso corto al frente con la pierna dominante. Corto: la cabeza
   sube y baja unos pocos centímetros, no debe salirse del encuadre.
3. **Cruce** — cruzar los brazos sobre el pecho, cada mano bajo el bíceps
   contrario.
4. **Reposo final** — quieto 1 segundo, con la postura cruzada.

Duración total: **entre 0,8 y 1,2 segundos.** Más lento se siente pesado; más
rápido no se lee.

Graba **a 60 fps** aunque la entrega sea a 30: da margen para ajustar el ritmo
en montaje.

Consejo: pide tres tomas por persona y quédate con la del paso más contenido.
La tentación es exagerar el movimiento, y en pantalla pequeña se lee mal.

## 4. Entrega

Tres archivos por persona, en `public/team/`:

```
public/team/
├── julian-r-poster.webp      foto fija, primer fotograma (reposo)
├── julian-r.webm             el gesto, VP9
├── julian-r.mp4              el mismo gesto, H.264 (respaldo Safari antiguo)
└── …
```

Requisitos del vídeo:

- **Sin audio** (la página lo reproduce en silencio; el audio sólo pesa).
- Recortado exacto: primer fotograma = reposo, último = brazos cruzados.
  La página **rebobina el clip** al retirar el cursor, así que el vídeo sólo
  contiene la ida. No grabes la vuelta.
- Fondo negro puro para fundir con la página.
- Objetivo de peso: **menos de 400 KB** por clip. A 1,2 s y fondo negro es
  holgado.

Comandos de referencia:

```bash
# WebM (VP9) — el que servirá a la mayoría
ffmpeg -i toma.mov -an -c:v libvpx-vp9 -crf 34 -b:v 0 \
  -vf "scale=900:1200:force_original_aspect_ratio=increase,crop=900:1200" \
  julian-r.webm

# MP4 (H.264) — respaldo
ffmpeg -i toma.mov -an -c:v libx264 -crf 24 -pix_fmt yuv420p \
  -vf "scale=900:1200:force_original_aspect_ratio=increase,crop=900:1200" \
  julian-r.mp4

# Póster: primer fotograma
ffmpeg -i toma.mov -vframes 1 -q:v 2 julian-r-poster.webp
```

## 5. Conectarlo

Sólo se edita `src/data/team.ts`. Ningún componente cambia.

```ts
{
  id: "julian-r",
  name: "Julián R.",
  role: "Full Stack Engineer",
  media: {
    poster: "/team/julian-r-poster.webp",
    clip: "/team/julian-r.webm",
  },
},
```

Con eso, `MemberFigure` deja de dibujar la silueta y pasa a reproducir el clip:
avanza al entrar el cursor y retrocede al salir.

## 6. Alternativa sin vídeo — hoja de sprites

Si el vídeo pesa demasiado o hay problemas de reproducción en algún móvil,
sirve una hoja de sprites: **12 fotogramas en una sola fila horizontal**, todos
del mismo ancho.

```ts
media: {
  sprite: {
    src: "/team/julian-r-sprite.webp",
    frames: 12,
    durationMs: 620,
  },
},
```

```bash
# 12 fotogramas repartidos en un clip de 1 s, en una fila
ffmpeg -i toma.mov -vf "fps=12,scale=300:400,tile=12x1" julian-r-sprite.webp
```

La animación usa `steps()`, así que los fotogramas se ven limpios, sin fundido
entre uno y otro. A cambio, el movimiento es menos fluido que el vídeo: 12
fotogramas es el mínimo aceptable, 16 va mejor.

## 7. Sólo foto, sin animación

Si de alguien no hay clip, basta con `poster`. Esa persona hará el empuje de
profundidad al pasar el cursor, pero no cruzará los brazos. La página no se
rompe y el resto del equipo conserva su gesto.

## 8. Comprobaciones antes de dar por buena la sesión

- [ ] Las cinco personas al mismo tamaño dentro del encuadre (compara la altura
      de la cabeza entre tomas).
- [ ] Mismo vestuario y misma luz en todas.
- [ ] El paso no saca la cabeza del encuadre.
- [ ] Los codos no se salen por los lados al cruzar los brazos.
- [ ] Primer fotograma = reposo, último = brazos cruzados.
- [ ] Sin pista de audio.
- [ ] Menos de 400 KB por clip.
