# Órbita de Lanzamientos v3 — qué subir

Sube a la raíz del repo `keiri-blest`, sin borrar nada más:

- `orbit.js` (sustituye el de la v2)

`index.html` no cambia en esta v3: ya carga `orbit.js` desde la v1.
Tus objetos 3D y el resto de la página quedan como están.

## Qué corrige

- En PC, el nombre de abajo y la línea «Single · año» ya respiran:
  había solo 4 px entre líneas y una línea divisoria que en pantallas
  grandes caía justo dentro de esa información. Ahora hay aire claro
  y la divisoria ya no existe. En el teléfono se mantiene como estaba.
- Eliminado por completo el nombre antiguo detrás de las portadas.
- El nombre grande de encima hereda el estilo de aquel: mayúsculas,
  peso y brillo/contorno luminoso, pero con relleno degradado para
  leerse bien en PC e iPhone, en claro y en oscuro. Los títulos
  largos (DRAGON FREESTYLE 2, No Understand U) bajan un punto de
  tamaño para caber sin recorte.
- Transición nueva al tocar la portada frontal: vuela de forma
  continua hasta tu caja 3D, aterriza sobre ella y se funde con el
  objeto real mientras la ficha entra en fundido; al cerrar, vuelve
  volando a su sitio en la órbita. Sin doble portada ni saltos.
  (La animación anterior peleaba con la View Transition de la ficha,
  que partía de la tarjeta oculta.)

## Qué probar

1. Recarga keiriblest.com y baja a Lanzamientos, en PC y en iPhone.
2. Mira el nombre de encima: con brillo, sin nombre detrás de las
   portadas, y abajo el título separado de «Single · año».
3. Avanza con las flechas hasta MOTA y vuelve a ZorRiTA.
4. Toca la portada frontal: debe volar fluida hasta la caja 3D;
   cierra con Volver y debe regresar a su sitio igual de fluida.
5. Prueba en modo claro y oscuro.

Volver atrás: sube el `orbit.js` de la v2, o cambia en `index.html`
la referencia `orbit.js` por `stack.js`.
