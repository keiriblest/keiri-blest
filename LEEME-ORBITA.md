# Órbita de Lanzamientos v4 — qué subir

Sube a la raíz del repo `keiri-blest`, sin borrar nada más:

- `index.html` (sustituye el actual; ya carga `orbit.js` desde la v1)
- `orbit.js` (sustituye el de la v3)

`cdplayer.js` no cambia. Historia, Escuchar, Perfiles, pie, datos y
plataformas quedan como están.

## Qué cambia

- Nombre grande de encima limpio en PC e iPhone: fuera el contorno y el
  degradado recortado en el texto, que en PC dejaban bordes de más en
  letras como R, S y O. Ahora es relleno sólido del tema con brillo
  ambiental de la portada, misma presencia y sin bordes dobles.
- Caja 3D prácticamente instantánea al tocar un lanzamiento, manteniendo
  su estética y brillo tal cual (misma geometría, materiales y luces):
  - La caja se construye una sola vez y se reutiliza. Antes, cada
    apertura creaba un contexto WebGL, escena, entorno, geometrías,
    materiales y controles nuevos, y al cerrar se destruía todo.
  - Se precalienta en segundo plano cuando te acercas a Lanzamientos:
    shaders compilados, primer fotograma renderizado y textura de la
    canción del frente (y vecinas) lista antes de tocarla.
  - Las portadas se preparan a 1024px para el disco en vez de subir a
    la GPU el original de 3000px; se ven igual y pesan mucho menos.
  - Al cerrar solo se pausa el bucle; al reabrir, solo cambia la textura
    del disco y se resetea la pose/tapa.
  - Si el aparato no sostiene el ritmo al girar, baja un punto la
    resolución interna y vuelve a subir cuando sobra fluidez.
  - La letra ya no bloquea la construcción de Lanzamientos al cargar.
- La órbita sigue como en la v3: centrada, sin nombre detrás, fondo
  integrado, sin texto de ayuda y vuelo fluido a la caja.

## Qué probar

1. Recarga keiriblest.com, baja a Lanzamientos y mira el nombre de
   encima en PC: sin bordes de más en R, S y O. En iPhone igual de bien.
2. Toca la portada frontal: la caja debe estar ahí al aterrizar el
   vuelo, sin espera ni hueco. Gira la caja rápido y toca para abrir
   la tapa: debe ir fluido.
3. Cierra, gira la órbita a otra canción y abre: igual de instantáneo.
   Repite con varias, también MOTA y 214.
4. Preview, Reproducir, Letra y Créditos como siempre.
5. Modo claro y oscuro.

Volver atrás: sube `index.html` y `orbit.js` de la v3/v1, o cambia en
`index.html` la referencia `orbit.js` por `stack.js`.
