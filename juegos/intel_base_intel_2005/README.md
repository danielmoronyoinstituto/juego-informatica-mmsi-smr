# Intel CC820 / VC820 / D845PESV / D845GLVA — versión web

Conversión a HTML + CSS + JavaScript de la aplicación Flash `P2b_intel.swf` (Repare su PC).
Arrastra cada bola numerada al componente correcto de las 4 tarjetas madre Intel y obtén tu puntuación.

## Uso
Abre `index.html` en cualquier navegador (funciona también con doble clic, sin servidor). Sin dependencias.

## Archivos
- `index.html`, `style.css`, `app.js`: aplicación (datos de las tarjetas en `BOARDS`).
- `assets/`: gráficos SVG extraídos del SWF y `ding.mp3` (sonido de acierto).

## Diferencias con el original
- Escala al tamaño de la ventana (original 640×480); funciona con ratón y táctil.
- El enlace del logo (mailto) se sustituye por www.reparesupc.com; el pie enlaza al mismo sitio.
- Fuentes del sistema equivalentes (Arial, Verdana).

## Novedades (diciembre 2026)
- **Seguridad:** el clic derecho (menú contextual) está bloqueado en toda la página.
- **Un clic:** haz clic en una bola (queda resaltada) y después pulsa su destino. Arrastrar sigue funcionando igual.
- **Niveles de tiempo:** en la pantalla inicial eliges 20 s, 1 min o sin tiempo por etiqueta. La cuenta atrás se reinicia cada vez que colocas una etiqueta nueva; si llega a 0 se corrige la pantalla y se pasa a la siguiente.
- **Vídeo:** `como-se-juega.mp4` muestra cómo se juega; se abre también con el botón «▶ Cómo se juega».
- **Idiomas:** 25 idiomas: español, valenciano, inglés y el resto de lenguas oficiales de la UE (búlgaro, checo, danés, alemán, griego, estonio, finés, francés, irlandés, croata, húngaro, italiano, lituano, letón, maltés, neerlandés, polaco, portugués, rumano, eslovaco, esloveno y sueco), en un desplegable. El idioma elegido se recuerda y se comparte con el portal y el resto de juegos; también se puede abrir con `index.html?lang=va` o `?lang=en`.
