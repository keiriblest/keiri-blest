# Órbita de Lanzamientos v2 — qué subir

Sube a la raíz del repo `keiri-blest`, sin borrar nada más:

- `orbit.js` (sustituye el de la v1)

`index.html` no cambia en esta v2: ya carga `orbit.js` desde la v1.
Si por lo que sea tu `index.html` aún cargara `stack.js`, cambia esa
referencia a `orbit.js` (es la única línea).

## Qué corrige

- Al avanzar con las flechas ya no se descentraliza ni se recorta la
  información de abajo (pasaba desde DRAGON FREESTYLE 2 y en MOTA):
  el índice de títulos ahora se desplaza solo por dentro y nunca
  mueve la página.
- La órbita ya no es un recuadro negro aparte: se integra con el
  fondo claro/oscuro de la página y el color ambiente de la portada
  se funde con los bordes.
- Fuera el texto de ayuda «Arrastra para girar…».
- El nombre de la canción va grande encima de las portadas, legible
  en iPhone y en PC; debajo, título y subtítulo centrados y completos
  entre las dos flechas.
- Las portadas siguen sin superponerse.

## Qué probar

1. Recarga keiriblest.com y baja a Lanzamientos.
2. Avanza con la flecha hasta MOTA y vuelve a ZorRiTA: la info de
   abajo debe verse centrada y completa todo el camino (revisa
   DRAGON FREESTYLE 2, 214 y MOTA).
3. Arrastra la órbita, toca una portada lateral y luego la frontal:
   debe abrir tu caja 3D como siempre, y al cerrar volver a su sitio.
4. Prueba en modo claro y oscuro.

Volver atrás: sube el `orbit.js` de la v1, o cambia en `index.html`
la referencia `orbit.js` por `stack.js`.
