NUESTRO LUGAR SECRETO - PÁGINA ROMÁNTICA PARA PAULA

Archivos principales:
- index.html: estructura de la página.
- styles.css: diseño visual.
- script.js: contraseña, contador, música, cartas, quiz e interacciones.
- assets/fotos/: carpeta para poner fotos.
- assets/audio/: carpeta para poner la canción.

Cómo abrirla:
1. Descomprime la carpeta.
2. Abre index.html en el navegador.
3. Ingresa la contraseña: Tangamandapio

Contraseñas aceptadas por ahora:
- Tangamandapio
- 27/07/2025
- 27072025
- 27-07-2025

Nota importante:
Esta contraseña es simbólica. Sirve para el efecto romántico, pero si subes la página a internet, una persona con conocimientos técnicos podría ver la contraseña en el código. No subas fotos demasiado privadas sin una protección real de servidor.

Cómo cambiar textos:
- Abre script.js.
- En la parte superior puedes cambiar nombres, contraseñas y mensaje de bienvenida.
- Más abajo están las tarjetas de “Cosas que amo de ti”, las cartas y el quiz.

Cómo agregar fotos:
Opción sencilla:
1. Guarda tus fotos en assets/fotos/ con nombres como foto1.jpg, foto2.jpg...
2. En index.html busca la sección “photo-grid”.
3. Reemplaza cada bloque <div class="photo-placeholder">...</div> por algo como:

<div class="photo-placeholder" style="background-image: linear-gradient(to top, rgba(0,0,0,.65), transparent), url('assets/fotos/foto1.jpg'); background-size: cover; background-position: center;">
  <span>Foto 1</span>
  <p>El día que me gustaste más</p>
</div>

Recomendación:
Optimiza las fotos antes de subirlas para que la página cargue rápido en celular.

Cómo publicar gratis:
- GitHub Pages
- Netlify
- Vercel

Recomendación estética:
Usarla principalmente en celular. La página ya está diseñada de forma responsive.


Música de fondo:
- La página incluye un botón para reproducir The Reason en volumen bajo.
- Para que funcione, coloca el archivo de audio en: assets/audio/the-reason.mp3
- Cuando la canción termina, la música se detiene por completo y vuelve al inicio.
- Usa un archivo que tengas derecho a utilizar. No incluí la canción dentro del ZIP.

Contador:
- El contador está configurado desde el 27 de julio de 2025 a las 2:00 p.m. hora Colombia.
- Puedes cambiar esa fecha en script.js, variable relationshipStart.
