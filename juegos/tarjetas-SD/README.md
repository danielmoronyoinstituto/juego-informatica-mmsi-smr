# Tarjetas SD — Test Interactivo de Componentes

Aplicación web interactiva (HTML5 + CSS3 + JavaScript vanilla sin dependencias externas) para aprender a leer las inscripciones de una tarjeta SD. Disponible en **castellano, català y English** (botones ES · CA · EN).

## Tarjetas
1. **SanDisk Extreme PRO 128 GB** (ejemplo resuelto): SDXC · UHS-II · U3 · C10 · 300 MB/s. Muestra cada parte numerada con su explicación y permite practicar sin puntuar.
2. **Lexar Professional 1800x 64 GB**: SDXC · UHS-II · U3 · V60 · C10 · 270 MB/s.
3. **Lexar Professional SILVER PLUS 128 GB**: SDXC · UHS-I · U3 · V30 · C10 · 205 MB/s.
4. **SanDisk Extreme PLUS 64 GB**: SDXC · UHS-I · U3 · V30 · C10 · 170 MB/s.

## Partes evaluadas (8 por tarjeta)
1. Marca y modelo
2. Interfaz del bus (I = UHS-I hasta 104 MB/s · II = UHS-II hasta 312 MB/s)
3. Clase de velocidad (C10: mínimo 10 MB/s, Full HD 1080p)
4. Clase de velocidad UHS (U3: escritura secuencial mínima de 30 MB/s, 4K)
5. Pestaña de bloqueo (protege contra escritura y borrado)
6. Velocidad máxima
7. Capacidad
8. Código de capacidad (SDHC ≤ 32 GB · SDXC 32 GB–2 TB · SDUC ≤ 128 TB)

Las tarjetas 2, 3 y 4 puntúan 100 puntos cada una; al final se calcula el promedio y el nivel.

## Uso
Abre `index.html` en cualquier navegador moderno (doble clic o GitHub Pages).

## Características
- Tarjetas dibujadas en SVG vectorial.
- Compatible con ratón y pantallas táctiles (Pointer Events).
- Sonido de acierto con Web Audio API.
- Escenario de 640 × 480 escalado automáticamente a cualquier pantalla.
- Idioma recordado entre visitas.

## Novedades (diciembre 2026)
- **Seguridad:** el clic derecho (menú contextual) está bloqueado en toda la página.
- **Un clic:** haz clic en una etiqueta (queda resaltada) y después pulsa su destino. Arrastrar sigue funcionando igual.
- **Niveles de tiempo:** en la pantalla inicial eliges 20 s, 1 min o sin tiempo por etiqueta. La cuenta atrás se reinicia cada vez que colocas una etiqueta nueva; si llega a 0 se corrige la pantalla y se pasa a la siguiente.
- **Vídeo:** `como-se-juega.mp4` muestra cómo se juega; se abre también con el botón «▶ Cómo se juega».
- **Idiomas:** 25 idiomas: español, valenciano, inglés y el resto de lenguas oficiales de la UE (búlgaro, checo, danés, alemán, griego, estonio, finés, francés, irlandés, croata, húngaro, italiano, lituano, letón, maltés, neerlandés, polaco, portugués, rumano, eslovaco, esloveno y sueco), en un desplegable. El idioma elegido se recuerda y se comparte con el portal y el resto de juegos; también se puede abrir con `index.html?lang=va` o `?lang=en`.
