# Fluidez v5 — qué subir

Sube a la raíz del repo, sustituyendo los actuales:
- `index.html`
- `cdplayer.js`

No borres nada más. `stack.js` sigue como respaldo sin usar.

## Qué cambia
- La página ya no depende de Three.js/unpkg/WebGL para pintar: contenido y órbita cargan siempre.
- La caja CD ahora es CSS 3D (DOM): portada, cristal con brillo, tapa con bisagra al tocar, disco dentro y arrastre para girar con inercia y autorrotación suave.
- El reproductor Preview mantiene su idea: la tapa se abre, el disco sale volando y entra en la ranura del reproductor, gira mientras suena y vuelve a la caja al salir. Ya no congela las animaciones de la página.
- Si letras/iTunes tardan o fallan, la ficha y los controles siguen visibles y usables.

## Qué probar
1. Entra varias veces seguidas (también con la página en oscuro): nunca debe quedarse negra.
2. Baja a Lanzamientos, gira la órbita hasta MOTA y vuelve a ZorRiTA.
3. Toca una canción: la portada vuela a la caja; toca la caja para abrir/cerrar la tapa y arrástrala para girarla.
4. Preview en una canción con letra sincronizada: disco a la ranura, pausa/reanuda, Salir y que el disco vuelva a la caja.
5. Cierra la ficha y abre otra canción varias veces seguidas.

## Volver atrás
Restaura `index.html` y `cdplayer.js` de la v4.
