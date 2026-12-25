# Órbita de Lanzamientos — qué subir

Sube a la raíz del repo `keiri-blest` solo estos dos archivos, sustituyendo el que ya existe:

- `index.html` (sustituye el actual; el único cambio es que carga `orbit.js` en vez de `stack.js`)
- `orbit.js` (archivo nuevo)

No borres nada más. `stack.js` se queda en el repo como respaldo, sin usarse.
No hay que tocar `cdplayer.js`, las portadas ni ningún otro archivo.

## Qué cambia

Solo la sección Lanzamientos: panel negro con las portadas en órbita 3D
arrastrable, título fantasma, color ambiente según la portada frontal,
flechas e índice de títulos. En móvil se ven 3 portadas separadas, sin
superponerse; en escritorio, 5. Tocar una lateral la trae al frente;
tocar la frontal la abre con vuelo hacia tu caja 3D de siempre, que no
se ha tocado. El resto de la página queda igual.

## Qué probar tras subir

1. En el iPhone: que las portadas no se tapen entre sí, arrastrar la
   órbita a izquierda y derecha y que el scroll vertical siga funcionando.
2. Tocar una portada lateral (debe girar al frente) y luego la frontal
   (debe abrir su ficha con la caja 3D, Preview, Reproducir, Letra y Créditos).
3. Cerrar la ficha y comprobar que la portada vuelve a su sitio.
4. Flechas e índice de títulos bajo la órbita.
5. Que Historia, Escuchar, Perfiles y el inicio se vean como antes.

Si algo falla, para volver atrás basta cambiar en `index.html`
`orbit.js` por `stack.js`.
