# Ejemplo Intel D845WN — versión web

Conversión a HTML + CSS + JavaScript de `P2_Exemple_Intel_845wn.swf`.
Pasa el ratón (o toca) sobre los componentes de la tarjeta madre para ver su etiqueta; haz clic para leer su descripción.

## Uso
Abre `index.html` en cualquier navegador (también con doble clic). Sin dependencias.

## Archivos
- `index.html`, `style.css`, `app.js`: aplicación (botones y textos en `BUTTONS` y `TEXTS`).
- `assets/scene.svg`, `assets/over/*.svg`: gráficos extraídos del SWF.

## Diferencias con el original
- Barra de desplazamiento propia para el panel de descripción (reproduce el estilo original).
- En pantallas táctiles la etiqueta se muestra 1,6 s al tocar.
- Los elementos son accesibles con teclado (Tab/Enter).
- Fuente Bauhaus con alternativas del sistema si no está instalada.
- Escala al tamaño de la ventana (640×450).

## Novedades (diciembre 2026)
- **Seguridad:** el clic derecho (menú contextual) está bloqueado en toda la página.
- **Corrección:** las zonas activas de la placa ya no se ven como cajas naranjas; vuelven a ser invisibles, como en el original.
- **Modo Reto con niveles de tiempo:** en la barra inferior pulsa «Reto»; el panel pide un componente y hay que pulsarlo en la placa con 20 s, 1 min o sin tiempo por componente. Si fallas, se muestra la solución. «Explorar» vuelve al visor.
- **Vídeo:** `como-se-juega.mp4` muestra cómo se juega; se abre también con el botón «▶ Cómo se juega».
- **Idiomas:** 25 idiomas: español, valenciano, inglés y el resto de lenguas oficiales de la UE (búlgaro, checo, danés, alemán, griego, estonio, finés, francés, irlandés, croata, húngaro, italiano, lituano, letón, maltés, neerlandés, polaco, portugués, rumano, eslovaco, esloveno y sueco), en un desplegable. El idioma elegido se recuerda y se comparte con el portal y el resto de juegos; también se puede abrir con `index.html?lang=va` o `?lang=en`.
