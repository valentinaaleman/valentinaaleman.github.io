# VALEN — Presencia Digital | entrega de implementación
2 diciembre 2026

## Estado de los archivos
La referencia aprobada de 2048 × 1351 px es la única fuente gráfica disponible en esta entrega. Los PNG son recortes de sus píxeles originales, con fondos incluidos; no son SVG maestros ni PNG transparentes ni exportaciones Retina. No se han regenerado los collages. Usar los recortes para montaje preliminar y como guía exacta de composición. Las cabeceras 04 y 05 incluyen parte de la barra superior de referencia: no duplicar esa barra ni incorporar una X estática; para producción usar los originales limpios. Los recortes de collages son parciales, no sustituyen los masters. Faltan los dos banners aprobados y los masters limpios de las cabeceras y los stickers bilingües. No publicar recortes si la resolución o el fondo no son adecuados.

## Montaje
Mantener la referencia de 01_Referencia como criterio visual. Las capturas de 05_Capturas_actuales documentan el antes. Proporciones orientativas extraídas de la referencia (no medidas originales de Figma): modal de entrada 724 × 520 unidades; cabecera ~690 × 212; tarjetas ~330 × 249, separación ~12. Modal cuestionario 724 × 435 en la referencia con dos respuestas; adaptar a las tres respuestas actuales sin eliminarlas. Modal proyecto 729 × 970, cabecera ~698 × 219, filas ~676 × 75. El proyecto en vivo es más alto: scroll interno permitido si necesario.

Colores muestreados aproximados de la imagen: fondo #F9F6EE, tarjeta #EEEBE3, amarillo de referencia #E6FC47 (varía con la textura). Usar el token de amarillo oficial confirmado por Valentina, no asumir que la muestra es el token definitivo. Tipografía base Inter, según el sistema aprobado. Los stickers son negros, pesados, inclinados sobre fondo crema, con rotaciones pequeñas (aprox. -3° a -5°); la fuente exacta y los valores originales no son recuperables del raster. Preferir arte editable para los stickers; si se maquetan, usar Inter Black italic como aproximación sujeta a comparación visual. No rediseñar.

### 1. Entrada
Cabecera: collage de perfiles y texto aprobado. Dos tarjetas iguales; diagnóstico amarillo, proyecto neutro. Botones negros con flecha en la misma línea y misma altura, alineados al borde inferior. Usar una grilla de dos columnas en escritorio, una en móvil. El título gráfico puede ser un SVG por idioma; descripción y CTA en HTML. La barra superior, X y los dos botones son componentes reales. No colocar una captura de pantalla completa como interfaz.

### 2. Cuestionario — recorrido secuencial obligatorio
Una sola cabecera por idioma, reutilizada en las cinco preguntas. Mantener las preguntas, opciones y recomendaciones actuales, incluidas las tres respuestas de la primera pregunta. Mostrar una sola pregunta activa a la vez, con el enunciado y todas sus opciones legibles. El desplazamiento vertical dentro del modal es parte natural de la experiencia en escritorio y móvil; no imponer un diseño sin scroll ni comprimir el contenido para encajarlo en una altura fija. El panel de pregunta se superpone ligeramente a la cabecera según la referencia. Los botones Anterior y Siguiente deben estar alineados abajo, en una misma fila cuando el ancho lo permita, con posición relativa consistente. Siguiente permanece deshabilitado hasta elegir una respuesta válida; solo entonces puede avanzarse a la próxima pregunta. Al avanzar, llevar el foco y la vista al inicio de la nueva pregunta sin ocultar el enunciado. Anterior conserva las respuestas. Progreso sincronizado. Mostrar resultados solo tras completar las cinco preguntas. Radios reales, etiquetas clicables, foco visible y navegación por teclado. No recortar preguntas, respuestas ni botones. No convertir los componentes interactivos en imágenes.

### 3. Proyecto en vivo
Cabecera editorial y siete filas compactas con icono a la izquierda, título/descripción en el centro y estado a la derecha. Mantener textos como HTML y los iconos como imágenes. Orden y copy vigentes. En móvil el estado puede pasar debajo del título. No forzar las siete filas en un viewport pequeño: scroll interno con navegación final accesible. Verificar los estados reales antes de publicar.

### 4. Resultados, formulario, confirmación
Sin collages adicionales. Mismo fondo, tipografía, botones, márgenes y acento. Resultados separados del formulario. CTA único PUT OUR BRAINS ON IT. abre formulario independiente. Mantener consentimiento y validaciones actuales. Confirmación únicamente después de envío exitoso. Volver a Presencia Digital regresa a las dos opciones; X cierra y recupera foco del banner. Escape cierra; bloquear scroll de la página subyacente; gestionar foco del modal.

### 5. Bilingüe y accesibilidad
Cada arte con texto necesita versión ES y EN; proporcionar texto equivalente accesible en HTML (evitar lectura duplicada). No traducir PUT OUR BRAINS ON IT. ni PUT MY BRAIN ON IT. Mantener idioma al navegar. Probar escritorio y móvil en ES/EN, incluidas preguntas largas, errores y correos. No usar texto dentro de imagen como único contenido accesible. Usar responsive sin deformar artes; imágenes con ancho máximo 100%, altura automática.

## Copy de cabeceras y tarjetas (fuente: instrucciones del 25 de noviembre)
| Componente | ES | EN |
|---|---|---|
| Cabecera | PRESENCIA DIGITAL | DIGITAL PRESENCE |
| Introducción | Explora lo que podemos construir y cómo lo construimos. | Explore what we can build and how we build it. |
| Sticker 1 | Cinco preguntas para descubrir tu potencial digital | Five questions to discover your digital potential |
| Descripción 1 | Un diagnóstico rápido y claro para identificar oportunidades de mejora en tu negocio. | A quick, clear assessment to identify opportunities for improvement in your business. |
| CTA 1 | DESCÚBRELO EN 2 MINUTOS → | DISCOVER IT IN 2 MINUTES → |
| Sticker 2 | Chequea nuestro proyecto en vivo | Check out our live project |
| Descripción 2 | Explora cómo aplicamos estrategia, creatividad y tecnología en nuestra propia web. | Explore how we apply strategy, creativity and technology to our own website. |
| CTA 2 | EXPLORA EL PROYECTO → | EXPLORE THE PROJECT → |
| Cuestionario | Descubre tu potencial digital | Discover your digital potential |
| Subtítulo | Cinco preguntas para identificar oportunidades de mejora. | Five questions to identify opportunities for improvement. |
| Proyecto | Proyecto en vivo | Live Project |
| Introducción | ¿Qué pasa cuando una estratega creativa y un desarrollador unen sus mentes? | What happens when a creative strategist and a developer put their minds together? |
| CTA proyecto | DESCUBRE TU POTENCIAL → | DISCOVER YOUR POTENTIAL → |
| Volver | ← VOLVER A PRESENCIA DIGITAL | ← BACK TO DIGITAL PRESENCE |

## Correos y cierre general
Configurar hello@valentinaaleman.com, remitente de correos automáticos, firma general editable y probar envío y recepción. Correo al usuario en su idioma sin prometer 24–48 horas. Correo interno con nombre, empresa, email, comentario, cinco respuestas, oportunidades y fecha. Revisar el enlace «Desarrollo y tecnología» del footer, alineación de textos pequeños, idioma completo, dominio definitivo y revisión visual final. No modificar hero, paleta, claims ni casos aprobados sin instrucción explícita.
