# Separación de HTML y CSS — inventario inicial

Fecha: 2026-12-02. Rol: IA técnica y pedagógica. Base: cae50197e9eac00d32e36cf75bd0f2d0dfd3d434. CI 46835680301: success.

Decisión del propietario: separar HTML y CSS en cursos independientes, con Git como referencia y Resources compartido. Mantener Estándar Maestro V1.0. No modificar Node ni reabrir Git.

## Inventario

222 archivos. Clasificación preliminar por carpeta, no aprobación de traslado. Revisar individualmente dependencias, contenido mixto, proyectos autónomos, recursos binarios, catálogo, rutas y progreso antes de mover. Mantener rutas originales hasta validar sustituciones. Los apuntes y proyectos mixtos requieren división pedagógica, no copia indiscriminada.

| Ruta relativa a HTML y CSS | Destino preliminar | Blob SHA abreviado |
|---|---|---|
| 01. HTML BASICO/01. Titulos y Parrafos/Titulos y parrafos.html | HTML | e488658a08ec |
| 01. HTML BASICO/02. Listas/listas.html | HTML | 23330c575242 |
| 01. HTML BASICO/03. Enlaces/enlaces.html | HTML | 6952a6656cb4 |
| 01. HTML BASICO/04. Imagenes/img.html | HTML | 8d568c936e6f |
| 01. HTML BASICO/05. Formularios/formularios.html | HTML | 944f68a5cf6f |
| 01. HTML BASICO/index.html | HTML | 9670aef77dc6 |
| 02. HTML avanzado/01. HTML Semantico/HTML semantico.html | HTML | 1b1e409e275a |
| 02. HTML avanzado/02. Accesibilidad/accesibilidad.html | HTML | 308cb52c8036 |
| 02. HTML avanzado/03. Tablas/tablas.html | HTML | 8b54f7d63920 |
| 02. HTML avanzado/04. audio y video/.gitattributes | HTML | 50eace625b8f |
| 02. HTML avanzado/04. audio y video/audio y video.html | HTML | 836485032fad |
| 02. HTML avanzado/04. audio y video/captions.vtt | HTML | 78694201238a |
| 02. HTML avanzado/04. audio y video/video.mp4 | HTML | 810dfc76542f |
| 02. HTML avanzado/05. Lazy load/img/img1.jpg | HTML | a9531f26d251 |
| 02. HTML avanzado/05. Lazy load/lazy.html | HTML | 998e07b735a3 |
| 02. HTML avanzado/06. Select Datalist y Option/selec,datalist y option.html | HTML | 0bacfd2bb28c |
| 02. HTML avanzado/07. Fieldset y Legend/fieldset y legend.html | HTML | 3fe0b7196170 |
| 02. HTML avanzado/08. Textarea y Labels/text-area y labels.html | HTML | aa020e8edd28 |
| 02. HTML avanzado/09. Details y Summary/details y summary.html | HTML | f14df8df9073 |
| 02. HTML avanzado/10. Enlaces avanzados/enlaces avanzado.html | HTML | 63b649df4090 |
| 02. HTML avanzado/10. Enlaces avanzados/terms.html | HTML | 6703e8c0b46e |
| 02. HTML avanzado/11. Comentarios Metatags Iconos/comentarios-metatags-iconos.html | HTML | 6b0fedb1e1e8 |
| 02. HTML avanzado/12. Emmet/emmet.html | HTML | a6e2bea13384 |
| 02. HTML avanzado/13. HTML Obsoleto/HTML obsoleto.html | HTML | 3d7974a58ec2 |
| 02. HTML avanzado/index.html | HTML | e4c7509baad3 |
| 03. CSS BASICO/01. Inicio/index.html | CSS | 904ee58be2ba |
| 03. CSS BASICO/01. Inicio/style.css | CSS | 9037418bdc39 |
| 03. CSS BASICO/02. Colores/index.html | CSS | acaaacb32dc1 |
| 03. CSS BASICO/02. Colores/style.css | CSS | 8bf47579ef69 |
| 03. CSS BASICO/03. medidas/index.html | CSS | 9ffab1c8e32a |
| 03. CSS BASICO/03. medidas/style.css | CSS | 91ad75351e3f |
| 03. CSS BASICO/04. width y heigth/index.html | CSS | aedfd57d013e |
| 03. CSS BASICO/04. width y heigth/style.css | CSS | 40736abe93dc |
| 03. CSS BASICO/05. padding y margin/index.html | CSS | eb528f291064 |
| 03. CSS BASICO/05. padding y margin/style.css | CSS | 1a9b5f33e581 |
| 03. CSS BASICO/06. Box Sizing/index.html | CSS | c8cf6a41762f |
| 03. CSS BASICO/06. Box Sizing/style.css | CSS | 906a0b1123d5 |
| 03. CSS BASICO/07. Bordes/index.html | CSS | 16e3104852cf |
| 03. CSS BASICO/07. Bordes/style.css | CSS | a279230764b0 |
| 03. CSS BASICO/08. Fondo y gradiente/index.html | CSS | 417b67d58349 |
| 03. CSS BASICO/08. Fondo y gradiente/style.css | CSS | 82c3ebae2797 |
| 03. CSS BASICO/09. Propiedades de texto/fonts.css | CSS | 16641a9fd6c6 |
| 03. CSS BASICO/09. Propiedades de texto/fonts/Montserrat-ExtraBold.ttf | CSS | 476ec30b6d18 |
| 03. CSS BASICO/09. Propiedades de texto/fonts/Montserrat-ExtraLight.ttf | CSS | efaeab0672fe |
| 03. CSS BASICO/09. Propiedades de texto/fonts/Montserrat-Regular.ttf | CSS | 895e220a1799 |
| 03. CSS BASICO/09. Propiedades de texto/index.html | CSS | d15efc552a16 |
| 03. CSS BASICO/09. Propiedades de texto/style.css | CSS | 5a947559febd |
| 03. CSS BASICO/10. sombras/index.html | CSS | 019f4afb63e3 |
| 03. CSS BASICO/10. sombras/style.css | CSS | 2c86442c904a |
| 03. CSS BASICO/11. Ejercicios/Tarjeta de presentacion/index.html | CSS | a042b3861384 |
| 03. CSS BASICO/11. Ejercicios/Tarjeta de presentacion/style.css | CSS | 63120fbfbddd |
| 03. CSS BASICO/index.html | CSS | 86c1e8b04f99 |
| 04. CSS avanzado/01. selectores/selectores.html | CSS | 1c2a686a1118 |
| 04. CSS avanzado/01. selectores/style.css | CSS | 50fe9757c33b |
| 04. CSS avanzado/02. Herencia/herencia.html | CSS | 4b7c44cc18a5 |
| 04. CSS avanzado/03. Display/display.html | CSS | dd327024b9a0 |
| 04. CSS avanzado/03. Display/style.css | CSS | 846539bae961 |
| 04. CSS avanzado/04. Position/position_css/main.js | CSS | 909365c461f8 |
| 04. CSS avanzado/04. Position/position_html/position-absolute.html | CSS | aaee7b4f13f6 |
| 04. CSS avanzado/04. Position/position_html/position-fixed.html | CSS | 29f3a9eaffe0 |
| 04. CSS avanzado/04. Position/position_html/position-relative.html | CSS | 6e8209c616ff |
| 04. CSS avanzado/04. Position/position_html/position-sticky.html | CSS | 5fa368e6b13d |
| 04. CSS avanzado/05. Pseudoclases/pseudoclases.html | CSS | 3b1a8ebf4deb |
| 04. CSS avanzado/06. Pseudoelementos/pseudoelementos.html | CSS | 8be23a7c61a9 |
| 04. CSS avanzado/07. BEM/bem.html | CSS | 54a6089d8bfb |
| 04. CSS avanzado/08. Object Fit_Position/fit_position.html | CSS | aded3b8a70b7 |
| 04. CSS avanzado/09. Overflow/overflow.html | CSS | e438424aaf12 |
| 04. CSS avanzado/10. Outline/outline.html | CSS | e34b44db5200 |
| 04. CSS avanzado/11. Control_flujo_texto/control_texto.html | CSS | cb9cd86c0b5f |
| 04. CSS avanzado/12. Transition/transition.html | CSS | 76e08bb4ae4e |
| 04. CSS avanzado/13. Especificidad y Casacada/especificidad.html | CSS | 51eb4604d37a |
| 04. CSS avanzado/14. Ejercicios/Ventana Modal/modal.html | CSS | 866ec06614a6 |
| 04. CSS avanzado/index.html | CSS | 319f04412328 |
| 05. Formularios/index.html | HTML (revisar estilos) | 0c0a44289ff2 |
| 06. Flexbox/01. Flex_Direction/direction.html | CSS | 152ad56689a2 |
| 06. Flexbox/02. Alineacion/alineacion.html | CSS | d5944af40c73 |
| 06. Flexbox/03. Wrap y Flow/wrap_flow.html | CSS | 4a1b29d0e60d |
| 06. Flexbox/04. Grow,Shrink y Basis/grow.html | CSS | a56046f653a9 |
| 06. Flexbox/05. Order/order.html | CSS | 5ae1168e7f19 |
| 06. Flexbox/06. Align Self/align.html | CSS | 3deb071e8a33 |
| 06. Flexbox/07. Layout/img/20260130_092442.JPG | CSS | 98c2f25e3316 |
| 06. Flexbox/07. Layout/img/img.jpg | CSS | a32df5ebd323 |
| 06. Flexbox/07. Layout/img/logo.png | CSS | a1abae1d96b5 |
| 06. Flexbox/07. Layout/layout.html | CSS | b110dad44cd8 |
| 06. Flexbox/07. Layout/style.css | CSS | b5d8fbcafbbe |
| 06. Flexbox/index.html | CSS | 3a804b1a2eab |
| 07. Grid/01. Principios/grid.html | CSS | 5101171c6967 |
| 07. Grid/02. Auto y FR/auto.html | CSS | a7659120242a |
| 07. Grid/03. Repeat/repeat.html | CSS | 11b9c776c192 |
| 07. Grid/04. Gap/gap.html | CSS | 7d88e34a15eb |
| 07. Grid/05. Row-Column/img-1.jpg | CSS | 0cf8b41b9602 |
| 07. Grid/05. Row-Column/row-column.html | CSS | 2d76a1acb4f0 |
| 07. Grid/06. Area/area.html | CSS | 11cf29278ed3 |
| 07. Grid/07. Alineacion/alineacion.html | CSS | 6f0a97165607 |
| 07. Grid/08. Grid Explicito e Implicito/exp-imp.html | CSS | c4f629b16abd |
| 07. Grid/09. Dense/dense.html | CSS | eb72c3378978 |
| 07. Grid/10. Dinamico(Responsive)/dinamico.html | CSS | 07851112ed8c |
| 07. Grid/11. Subgrid/subgrid.html | CSS | d80798ec5342 |
| 07. Grid/index.html | CSS | e10df10482c4 |
| 08. Animaciones/01. Animaciones/animaciones.html | CSS | f8d25593d4cc |
| 08. Animaciones/02. Botones Animados/botones.html | CSS | 2d8365e6fa54 |
| 08. Animaciones/03. Texto/texto.html | CSS | 401ecb384377 |
| 08. Animaciones/04. Transiciones (Repaso)/transiciones.html | CSS | 81896098e99b |
| 08. Animaciones/05. Scroll/Scroll Container/scroll.html | CSS | 75c0739a4c95 |
| 08. Animaciones/05. Scroll/View/view.html | CSS | 1b0586752bcb |
| 08. Animaciones/index.html | CSS | e6df9ed44541 |
| 09. Funciones Avanzadas/01. Variables/variables.html | CSS | b551f8c2ab6f |
| 09. Funciones Avanzadas/02. Calc/calc.html | CSS | 321c3a4bc5b7 |
| 09. Funciones Avanzadas/03. Max Min Clamp/max-min.html | CSS | dedb34bbba61 |
| 09. Funciones Avanzadas/04. Unidades del Viewport/unidades.html | CSS | 6ee1df9e69e8 |
| 09. Funciones Avanzadas/05. Color MIx/color.html | CSS | 378a95afb77d |
| 09. Funciones Avanzadas/06. Filter y Backdrop/filter.html | CSS | 870802df3c79 |
| 09. Funciones Avanzadas/07. Clip Path/clip.html | CSS | ed23d98b6342 |
| 09. Funciones Avanzadas/08. Transform/transform.html | CSS | d7ef6bbdf34d |
| 09. Funciones Avanzadas/09. Initial Letter/initial.html | CSS | 6b5d50452f79 |
| 09. Funciones Avanzadas/10. Scroll/scroll.html | CSS | 878c7bd87909 |
| 09. Funciones Avanzadas/index.html | CSS | cf8482bdbe21 |
| 10. Responsive Design/01. Mobile Design/mobile.html | CSS | 98e04443af06 |
| 10. Responsive Design/02. Media Queries/mediaq.html | CSS | 8befe0f42362 |
| 10. Responsive Design/03. Container Queries/container.html | CSS | f623e272a539 |
| 10. Responsive Design/04. Feature Queries/features.html | CSS | 016cb9f349be |
| 10. Responsive Design/05. Bloques Flexibles/bloques_flexibles.html | CSS | 570bb2e4bf18 |
| 10. Responsive Design/06. Multimedia Flexible/.gitattributes | CSS | edc959fc7d2b |
| 10. Responsive Design/06. Multimedia Flexible/multimedia.html | CSS | 441314aeae17 |
| 10. Responsive Design/07. Picture,Source,Media/fredy-medium.jpg | CSS | 443ec1302d07 |
| 10. Responsive Design/07. Picture,Source,Media/fredy-small.jpg | CSS | 07ccec438f15 |
| 10. Responsive Design/07. Picture,Source,Media/fredy.jpg | CSS | a9531f26d251 |
| 10. Responsive Design/07. Picture,Source,Media/fredy.webp | CSS | c43e9905e758 |
| 10. Responsive Design/07. Picture,Source,Media/picture.html | CSS | 37566e423b63 |
| 10. Responsive Design/08. Srcset y Sizes/fredy-medium.jpg | CSS | 443ec1302d07 |
| 10. Responsive Design/08. Srcset y Sizes/fredy-small.jpg | CSS | 07ccec438f15 |
| 10. Responsive Design/08. Srcset y Sizes/fredy.jpg | CSS | a9531f26d251 |
| 10. Responsive Design/08. Srcset y Sizes/src-szs.html | CSS | 79c010392164 |
| 10. Responsive Design/09. Holi Grail/holigrail.html | CSS | 34f816aa27ce |
| 10. Responsive Design/index.html | CSS | 57aab1d5aeb1 |
| Documentacion/apuntes/01-introduccion-al-desarrollo-web.md | Revisión individual | 09cb2dfe7fd6 |
| Documentacion/apuntes/ANIMACIONES.md | Revisión individual | 20ee532d7ac3 |
| Documentacion/apuntes/CSS.md | Revisión individual | 77f18717fd56 |
| Documentacion/apuntes/FLEXBOX.md | Revisión individual | 91ac0a1be4db |
| Documentacion/apuntes/FORMULARIOS.md | Revisión individual | 2352362a1b6a |
| Documentacion/apuntes/FUNCIONES_AVANZADAS.md | Revisión individual | b079ce15506e |
| Documentacion/apuntes/GRID.md | Revisión individual | a1131ae2e040 |
| Documentacion/apuntes/HOSTING.md | Revisión individual | a46db5008bb9 |
| Documentacion/apuntes/HTML.md | Revisión individual | a355de19fe5e |
| Documentacion/apuntes/RESPONSIVE.md | Revisión individual | f30f0bc1c0f7 |
| Documentacion/docs-data.js | Revisión individual | 72dbced67d13 |
| Documentacion/index.html | Revisión individual | b9ae1df2232f |
| Ejercicios/01. Reto Flexbox y Grid/index.html | Revisión individual | 6a186a510b85 |
| Ejercicios/02. Formulario Semantico y Validacion/index.html | Revisión individual | 5e69ad955691 |
| Ejercicios/03. HTML Semantico y Accesibilidad/index.html | Revisión individual | 62a59b3ae400 |
| Ejercicios/04. Box Model y Especificidad CSS/index.html | Revisión individual | a7e3376a9bfb |
| Ejercicios/05. Position y Z-Index/index.html | Revisión individual | ad6c8fa45db9 |
| Ejercicios/06. Variables CSS y Modo Oscuro/index.html | Revisión individual | d4434cb132e4 |
| Ejercicios/07. Transiciones y Keyframes/index.html | Revisión individual | 53776fafc5c7 |
| Ejercicios/08. Responsive Media y Clamp/index.html | Revisión individual | 8d3c30d6c6b4 |
| Ejercicios/09. Container Queries y Selector Has/index.html | Revisión individual | 8d7b53bff248 |
| Ejercicios/Fundamentos/01-introduccion-web/index.html | Revisión individual | d70a64f61db5 |
| Ejercicios/Fundamentos/02-url-http-y-devtools/index.html | Revisión individual | df53dafc3524 |
| Ejercicios/Fundamentos/m01-ejercicios.js | Revisión individual | c46310bd2aea |
| Ejercicios/html-ejercicios-hud.css | Revisión individual | 44844b1c7a6e |
| Ejercicios/html-ejercicios-hud.js | Revisión individual | 421b03e13928 |
| Ejercicios/index.html | Revisión individual | f53560dfc09f |
| Evaluaciones/evaluaciones.js | HTML | 13ccc2830181 |
| Evaluaciones/fundamentos.html | HTML | 31d874fe5c92 |
| Evaluaciones/index.html | HTML | d066282b9002 |
| Fundamentos/01-introduccion-al-desarrollo-web/actividad.js | HTML | 874ab78c2fdd |
| Fundamentos/01-introduccion-al-desarrollo-web/estilos.css | HTML | fd94857cb648 |
| Fundamentos/01-introduccion-al-desarrollo-web/index.html | HTML | 9610c06db38a |
| Laboratorios/actividad.js | HTML | 6641c4cb7692 |
| Laboratorios/index.html | HTML | 41c26112ed97 |
| PROYECTOS/ACCORDION MENU/DIVS/index.html | Revisión individual | f3621a279e1c |
| PROYECTOS/ACCORDION MENU/DIVS/style.css | Revisión individual | ac53df050e56 |
| PROYECTOS/ACCORDION MENU/SUMMARY-DETAILS/index.html | Revisión individual | 36e0862ba9f3 |
| PROYECTOS/ACCORDION MENU/SUMMARY-DETAILS/style.css | Revisión individual | 686549322493 |
| PROYECTOS/ADMIN DASHBOARD/documentacion/01-GUIA-CONSTRUCCION.md | Revisión individual | eff658e7cc57 |
| PROYECTOS/ADMIN DASHBOARD/index.html | Revisión individual | 8f0b44b4aa19 |
| PROYECTOS/ADMIN DASHBOARD/style.css | Revisión individual | 48fa9707a571 |
| PROYECTOS/CHATBOX/img/ada.png | Revisión individual | f0686fd3dca1 |
| PROYECTOS/CHATBOX/index.html | Revisión individual | f2b1c93ad822 |
| PROYECTOS/CHATBOX/style.css | Revisión individual | 89e5928c1536 |
| PROYECTOS/DESIGN SYSTEM STUDIO/documentacion/01-GUIA-CONSTRUCCION.md | Revisión individual | 051483d49ad6 |
| PROYECTOS/DESIGN SYSTEM STUDIO/index.html | Revisión individual | ede624337170 |
| PROYECTOS/DESIGN SYSTEM STUDIO/rubrica.json | Revisión individual | cca0a35df716 |
| PROYECTOS/DESIGN SYSTEM STUDIO/style.css | Revisión individual | 9b3abbb439ce |
| PROYECTOS/FLIPPER CARD/index.html | Revisión individual | 4949ac9a132f |
| PROYECTOS/FLIPPER CARD/style.css | Revisión individual | ca8211aec79e |
| PROYECTOS/Fundamentos/01-portafolio-entorno-inicial/documentacion/01-guia-construccion.md | Revisión individual | 401a114ad785 |
| PROYECTOS/Fundamentos/01-portafolio-entorno-inicial/index.html | Revisión individual | f2e1e1e7d47e |
| PROYECTOS/Fundamentos/01-portafolio-entorno-inicial/rubrica.json | Revisión individual | 761432b6e66a |
| PROYECTOS/MAGAZINE EDITORIAL/index.html | Revisión individual | 8104675c3b1c |
| PROYECTOS/MAGAZINE EDITORIAL/style.css | Revisión individual | 79229804592b |
| PROYECTOS/ONE VIEW PAGE/img/fondo.gif | Revisión individual | 5d331fc478ff |
| PROYECTOS/ONE VIEW PAGE/img/world.png | Revisión individual | 83faaeedb74e |
| PROYECTOS/ONE VIEW PAGE/index.html | Revisión individual | f687cd8a824c |
| PROYECTOS/ONE VIEW PAGE/style.css | Revisión individual | 08b708d71b0c |
| PROYECTOS/PRICING CARDS/index.html | Revisión individual | fba9688b8083 |
| PROYECTOS/PRICING CARDS/style.css | Revisión individual | 68a83ffbe84b |
| PROYECTOS/SIDEBAR MENU/img/ada.png | Revisión individual | f0686fd3dca1 |
| PROYECTOS/SIDEBAR MENU/index.html | Revisión individual | 02bcd64f6980 |
| PROYECTOS/SIDEBAR MENU/style.css | Revisión individual | f406d047c8ec |
| PROYECTOS/WEB PAGE ANIMATIONS/fonts.css | Revisión individual | 6262e1f5f87a |
| PROYECTOS/WEB PAGE ANIMATIONS/fonts/Montserrat-ExtraBold.ttf | Revisión individual | 476ec30b6d18 |
| PROYECTOS/WEB PAGE ANIMATIONS/fonts/Montserrat-ExtraLight.ttf | Revisión individual | efaeab0672fe |
| PROYECTOS/WEB PAGE ANIMATIONS/fonts/Montserrat-Regular.ttf | Revisión individual | 895e220a1799 |
| PROYECTOS/WEB PAGE ANIMATIONS/img/fondo.jpg | Revisión individual | a259b2b35f4e |
| PROYECTOS/WEB PAGE ANIMATIONS/img/logo.png | Revisión individual | ec48b005bccd |
| PROYECTOS/WEB PAGE ANIMATIONS/img/profile.jpg | Revisión individual | 7b10a1452af2 |
| PROYECTOS/WEB PAGE ANIMATIONS/index.html | Revisión individual | 6320014e1020 |
| PROYECTOS/WEB PAGE ANIMATIONS/style.css | Revisión individual | ff2fb3b93266 |
| PROYECTOS/WEB PAGE/fonts.css | Revisión individual | 6838ee9c9eef |
| PROYECTOS/WEB PAGE/fonts/Montserrat-ExtraBold.ttf | Revisión individual | 476ec30b6d18 |
| PROYECTOS/WEB PAGE/fonts/Montserrat-ExtraLight.ttf | Revisión individual | efaeab0672fe |
| PROYECTOS/WEB PAGE/fonts/Montserrat-Regular.ttf | Revisión individual | 895e220a1799 |
| PROYECTOS/WEB PAGE/img/fondo.jpg | Revisión individual | a259b2b35f4e |
| PROYECTOS/WEB PAGE/img/logo.png | Revisión individual | ec48b005bccd |
| PROYECTOS/WEB PAGE/img/profile.jpg | Revisión individual | 7b10a1452af2 |
| PROYECTOS/WEB PAGE/index.html | Revisión individual | e49c838d5de0 |
| PROYECTOS/WEB PAGE/style.css | Revisión individual | bc98479593b2 |
| PROYECTOS/ejercicios-hud.css | Revisión individual | d025b534cdee |
| PROYECTOS/ejercicios-hud.js | Revisión individual | 3cbb1ffa4f33 |
| PROYECTOS/index.html | Revisión individual | 0e0f21519d05 |
| index.html | Revisión individual | 7aeeb92cca74 |

## Secuencia

1. Verificar arquitectura común y hallazgos ARQ-01–08 pendientes de comprobación individual.
2. Aprobar matrices independientes HTML y CSS, con prerrequisitos y mapa de migración.
3. Migrar HTML primero, conservar compatibilidad de rutas y progreso; después CSS.
4. Actualizar catálogo, portal, pruebas y gestión; comprobar CI del SHA exacto.
5. Cerrar HTML antes de perfeccionar CSS.

No se han movido ni eliminado archivos de curso en esta fase. La CI citada corresponde exclusivamente a la línea base. Los movimientos binarios requieren una herramienta que preserve sus bytes; no sustituir por texto ni borrar originales.
