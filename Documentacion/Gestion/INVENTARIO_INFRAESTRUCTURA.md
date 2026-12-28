# Inventario de infraestructura — línea base inmutable

## Clasificación puntual proyectos JS 01/02 · 2026-12-28

Base `f5b30e67039adb01af5a869a2b5e00d280c23079`. Se incorporan `JAVASCRIPT/Proyectos/Calculator Pro/app.js` y `JAVASCRIPT/Proyectos/Object-Oriented RPG/app.js`: controladores didácticos propios (extraídos del HTML histórico y corregidos), activos, separados de logic.js que conserva exportación dual y reglas de dominio. HTML, ruta de catálogo, identidad y claves de progreso se conservan; reglas de presentación específicas dentro de academy.css compartido. Sin nuevos módulos, dependencias ni eliminación de archivos históricos. La línea base inmutable queda intacta.

## Clasificación puntual proyecto 16 PWA · 2026-12-28

Base exacta `b427182b8c8230a5e41aee0a83e50c35e1c89acc`. Se añaden `JAVASCRIPT/Proyectos/Offline Productivity PWA/app.js` (controlador didáctico nativo extraído del HTML histórico y corregido), `assets/icon-192.png` y `assets/icon-512.png` (derivados por exportación del icono JavaScript local `RESOURCES COURSE/assets/icons/js.svg`, usados por el manifest); activos y propios de la actividad existente, no nuevos módulos o nuevas dependencias externas. El mismo HTML mantiene identidad/ruta y dependencias centralizadas. No se modifican filas de inventario histórico; reutilización de código y recursos de plantilla. Lab 12 conserva sus rutas y actualiza precarga; versiones anteriores exactas identificadas en SW y controlador.

## Clasificación puntual Lab 12 JavaScript · 2026-12-27

Base exacta `576e6868d7cb81c2fc72ecfe9d503cc838dc520d`. Se incorporan `JAVASCRIPT/Laboratorios/Avanzado/12-indexeddb-cache-sw/lab12.js` (controlador didáctico nativo solicitado por el laboratorio) y `sw.js` (worker local de la misma práctica). Ambos son activos, no históricos ni nuevos recursos de catálogo; el HTML conserva su ruta y dependencias visuales centralizadas. No alteran los registros de la línea base del inventario. Las pruebas verifican aislamiento de alcance y caché.

## Clasificación puntual M48 Canvas · 2026-12-27

Base exacta `8c779008105bdbc871f7d956d396bfd443dc0b46`. `JAVASCRIPT/Avanzado/15. Canvas/app.js` (blob 9846d57777de5e2eb2fb4c9e9174135d7df62687) se conserva como histórico no cargado por su presentación; contiene controlador antiguo de Screen y navegación. La vista activa usa `main.js` más el motor central. La búsqueda de la ruta textual exacta recuperó el inventario histórico; no prueba inexistencia de consumidores indirectos. No eliminar sin análisis de dependencias autorizado. No alterar las filas históricas del inventario.

Base: `4c290e5c659ee9ce03fdccc65be0dfbd4e37cb6f`. Árbol: `c04c2752089b30f040f124ece8816010e1621283`. Fuente: árbol Git recursivo, sin truncamiento. 1124 archivos versionados. No equivale a revisión de contenido ni a autorización para eliminar archivos. Los 492 HTML incluyen ejemplos, rutas históricas y plantillas, además de las 339 rutas auditadas.

Clasificación por extensión: HTML 492; CSS 49; JS/CJS/MJS 220. Otros 363. Cada ruta se conserva hasta resolver su función y dependencias. El inventario reproducible de contenido se ejecuta con `node scripts/audit-infrastructure.cjs`.

## Árbol completo (ruta | SHA de blob | tamaño en bytes)

```text
.gitattributes | f8ff2b5de18419593b5a1b49c877160bf34c5408 | 42
.github/workflows/checks.yml | 145c6f53fe2b52c5c2c1c9841dc93e2bb60e3b58 | 4263
.github/workflows/pages.yml | 659205367f87171439a7929ea4a2531b2b4cf0b8 | 1889
.gitignore | 9bf6ad9dcef761e4b2015f48383540beaadc64ff | 161
AGENTS.md | 9410ffb2beafd3ff4762fed3f42553936a163265 | 12255
CSS/Avanzado/01. Animaciones/animaciones.html | 0c2a36ea0c98129d8be2a941b00d1e189695f2f1 | 14323
CSS/Avanzado/01. Variables/variables.html | 45cd4c7bb0f1c12a3ec15ef5c438576818c65acf | 14548
CSS/Avanzado/02. Botones Animados/botones.html | 6ab05811d768db85dc4029c7c146f2090dc830f4 | 14484
CSS/Avanzado/02. Calc/calc.html | a7a3ff7f1cda05d6c7a1d08f98d5b1d3a3058cfa | 14388
CSS/Avanzado/03. Max Min Clamp/max-min.html | f0683ab91af1e24ca7f02a7834896429438250c3 | 14489
CSS/Avanzado/03. Texto/texto.html | 975d3e5b9047697b069dcb97078d9a01b16d0034 | 14434
CSS/Avanzado/04. Transiciones (Repaso)/transiciones.html | b0c61afd9a98bcd1df12faa57e4664107ef7c434 | 14460
CSS/Avanzado/04. Unidades del Viewport/unidades.html | c80eb9b3f08fcb4b161d78ecc0702df22fdc4c18 | 14538
CSS/Avanzado/05. Color MIx/color.html | 4b263f0e0b10c70db4ad3e2ac0de7db7af98d580 | 14839
CSS/Avanzado/05. Scroll/Scroll Container/scroll.html | b102008e0b1d60484d3d8fca2f4ce6b86faa291c | 15098
CSS/Avanzado/05. Scroll/View/view.html | a2349d43c23f5749c050396dac127cbc697af558 | 14845
CSS/Avanzado/06. Filter y Backdrop/filter.html | 2e07c47be4b2fe4c1abd712e3e012cbadf5229a9 | 14731
CSS/Avanzado/07. Clip Path/clip.html | 737b12a334b8f3abebb95a0f753fd67b7ce4ba32 | 14342
CSS/Avanzado/08. Transform/transform.html | ecb7086910edb32b230e8abfc3714e6169a09035 | 14503
CSS/Avanzado/09. Initial Letter/initial.html | b4b027a264134ae350dd62052e41896651f4a198 | 14381
CSS/Avanzado/10. Scroll/scroll.html | 0bbd6e634ecdf105840f59f9a6c896978a662e43 | 14821
CSS/Avanzado/15-variables-y-funciones-css/index.html | fe0346abeedea28fb7a8128befb5a03a30ed5c08 | 8673
CSS/Avanzado/16-transformaciones/index.html | b3a73886964c94d7b56e04325c53917dfe36c606 | 8327
CSS/Avanzado/17-transiciones-y-animaciones/index.html | d3e03d511f4c988fb3725341ada41b939edd84d8 | 9515
CSS/Avanzado/18-filtros-mascaras-y-efectos/index.html | a8f46a59bfe5c8be7ea4b4122ae2734ab4f80e38 | 8500
CSS/Avanzado/19-container-queries/index.html | b8f7dfe26995a55b5287e0a37ef2d573e84547f8 | 8767
CSS/Avanzado/20-css-moderno/index.html | 1c8f4791701c6733b5f869b98b6270ce489ab32c | 9133
CSS/Avanzado/21-arquitectura-css/index.html | 785ad2d8cd8de27e7c5e7a0ae4824b04107e7a0d | 11989
CSS/Avanzado/22-design-systems/index.html | e22845cc38de6b57f3c6e0d29b1a848c44e48a95 | 8492
CSS/Avanzado/23-rendimiento-y-calidad/index.html | 14808ae9cfb3f44c3160254664c7ddeab1901c64 | 8548
CSS/Avanzado/24-publicacion-web/index.html | 430ec2f454bc6ec4986fe1aed152c304d9f1b6c8 | 8413
CSS/Avanzado/index.html | 8b1362071f68bd6d27bb8f4704dc6d3a372aed3b | 30928
CSS/Documentacion/apuntes/01-introduccion-css.md | 44005a07bffc720d75f6f12c6c5bc8b9417fd728 | 5891
CSS/Documentacion/apuntes/02-selectores-y-combinadores.md | 22c00cfc601adf4c24f7d898efdd991a30c9be2f | 5531
CSS/Documentacion/apuntes/03-cascada-especificidad-herencia.md | b0850c8a15a909a4f176593a214cff477de3e7d8 | 7272
CSS/Documentacion/apuntes/04-colores-y-unidades.md | 6595403c14d575bd0d0de5c55704690c1ab88008 | 6886
CSS/Documentacion/apuntes/05-modelo-de-caja.md | 40b3b6f0491da87a906e49c2d186f2555d61367d | 6134
CSS/Documentacion/apuntes/06-tipografia.md | ebbd55fe8ce0152aa7c10669a1ddb7e0ff5e238e | 6058
CSS/Documentacion/apuntes/07-fondos-bordes-y-sombras.md | d2e65794802f3c9909d4b8ae0a1ed9f708034865 | 6545
CSS/Documentacion/apuntes/08-flujo-y-display.md | 75363b619da196c8e2b4822c5dee42f53d7bd107 | 2826
CSS/Documentacion/apuntes/09-posicionamiento.md | 0a887d4479569c891c9d159baa177b7af9df7093 | 2972
CSS/Documentacion/apuntes/10-pseudoclases-y-pseudoelementos.md | 9674cb4ee994164642afd558c1b4eeeb858679b4 | 3041
CSS/Documentacion/apuntes/11-flexbox.md | 72891f2bcb50523820dbab02017611ba0dc8a045 | 7757
CSS/Documentacion/apuntes/12-grid.md | 2e34c58fd2ebe53dea1ef05e70b715be942789ac | 7313
CSS/Documentacion/apuntes/13-estilos-de-formularios.md | 623e24d52ec73704b29e693251acffdb4b64ce7c | 3586
CSS/Documentacion/apuntes/14-responsive-design.md | 3993312e809d064d83da7b1403ff51e687c1cbef | 3387
CSS/Documentacion/apuntes/15-variables-y-funciones-css.md | ce47a9266e0c03d9ee24aaeff979f8b0cbeb2cb3 | 2511
CSS/Documentacion/apuntes/16-transformaciones.md | a3dd1d6ddf088dad499338bb874b617024ba5615 | 2455
CSS/Documentacion/apuntes/17-transiciones-y-animaciones.md | 0c67832657abf9550db6a178a288bd11ff6d34ff | 2714
CSS/Documentacion/apuntes/18-filtros-mascaras-y-efectos.md | a4db8f63fd9210db7d9ba55a9f57bc04cbf7b907 | 2462
CSS/Documentacion/apuntes/19-container-queries.md | a0ff882a3449ada1229fa6666cc91765c103c954 | 2637
CSS/Documentacion/apuntes/20-css-moderno.md | 1ccb845a9f284af36674fa2a9b9fcceddac8d88a | 3480
CSS/Documentacion/apuntes/21-arquitectura-css.md | a18b0537e5f68580aec27c0229965e6bdbe5cdef | 4858
CSS/Documentacion/apuntes/22-design-systems.md | 3b7066c92a12d77f9958c1440a1f3de7ccf1a6d8 | 2533
CSS/Documentacion/apuntes/23-rendimiento-y-calidad.md | 5763a163b7b899c5b020a62e4f31f2a5fbc69498 | 2623
CSS/Documentacion/apuntes/24-publicacion-web.md | b0a92d7df86df0556019b187d712304f241f75eb | 2429
CSS/Documentacion/apuntes/ANIMACIONES.md | 20ee532d7ac33e7bf91979500062617c866043fe | 10189
CSS/Documentacion/apuntes/CSS.md | 77f18717fd565d21e337a11a78f7fcf8bc34e019 | 27700
CSS/Documentacion/apuntes/FLEXBOX.md | 91ac0a1be4db63244bd0d03fe24dcf0d59c21964 | 10246
CSS/Documentacion/apuntes/FUNCIONES_AVANZADAS.md | b079ce15506e63dca12447c91d9a23627600c69d | 9289
CSS/Documentacion/apuntes/GRID.md | a1131ae2e040d80dbcab87c768f5fcf0d54639e6 | 9670
CSS/Documentacion/apuntes/HOSTING.md | a46db5008bb9e6d597d56b42b1deef166840b15f | 9120
CSS/Documentacion/apuntes/RESPONSIVE.md | f30f0bc1c0f77b7352f4c30870893bebf331bd11 | 20182
CSS/Documentacion/docs-data.js | faf2eb39b66d496858b2b8f88bb58c4d1c126a90 | 206729
CSS/Documentacion/docs-manifest.json | afb94ed0624a79e4b26aa3e733ae180f0d78f040 | 4631
CSS/Documentacion/index.html | ccce883dd0d1f6c17167bc32a4fe541915c8cd77 | 3425
CSS/Ejercicios/Avanzado/06. Variables CSS y Modo Oscuro/index.html | d949b6736b2391be40ea30ad48b7a929c6c9ca03 | 3373
CSS/Ejercicios/Avanzado/07. Transiciones y Keyframes/index.html | 5986ea62e13fa92c68e9053974f9a54ecbea6489 | 3182
CSS/Ejercicios/Avanzado/09. Container Queries y Selector Has/index.html | 3ec7a2fb59913340e0d7cd223553616b8c964c4f | 6948
CSS/Ejercicios/Fundamentos/01-primera-hoja-de-estilos/index.html | 07a75f9550f9ce529dfb8c20a6fb5184834a9b51 | 4600
CSS/Ejercicios/Fundamentos/02-selectores-y-combinadores/index.html | 4f454aae3048183e8703ce90e7bf7d5fe01b420d | 5616
CSS/Ejercicios/Fundamentos/03-cascada-y-herencia/index.html | b59698302792e7ab61787e39ee46c945d296a4d6 | 5055
CSS/Ejercicios/Fundamentos/04. Box Model y Especificidad CSS/index.html | d52fe147bca27b6c56a8d84bf6611d63109e4e3f | 6000
CSS/Ejercicios/Intermedio/01. Reto Flexbox y Grid/index.html | 72ac25e1fa61c369d39be54778d627957e75f7dd | 6602
CSS/Ejercicios/Intermedio/05. Position y Z-Index/index.html | 68b0d5cc5148a1679742fd6c701951c9030cb5df | 4421
CSS/Ejercicios/Intermedio/08. Responsive Media y Clamp/index.html | 030909c1d0db3ae151d5729e3b47d3cf567679fb | 3649
CSS/Ejercicios/index.html | 8af98a09cf9c645a2b3290b514af459f0c9c2026 | 9917
CSS/Evaluaciones/avanzado.html | 207e06c09627c7eafadb6db06f949a0c6e2aa4af | 16729
CSS/Evaluaciones/fundamentos.html | a51cc4179ed0bbc843a5d67d1f5d29b80a4cb723 | 11091
CSS/Evaluaciones/index.html | be76f15ab968db6e665e25dae2d2d71a905f7942 | 6782
CSS/Evaluaciones/intermedio.html | 479e113e44887a1df20a58df9018ffa7b904cdac | 13294
CSS/Fundamentos/01. Inicio/index.html | 3ea357907257a7bdd8b48e2108fda8137492a74a | 20629
CSS/Fundamentos/01. Inicio/style.css | 9037418bdc394eec093021a3763fb03a8d7cf44d | 1117
CSS/Fundamentos/02-selectores-y-combinadores/index.html | 937ed96e3f9e1183197799cb16589d9cc15866a7 | 17625
CSS/Fundamentos/02. Colores/index.html | 8f82a851d2626d27b4f04446c48197193bb95ac4 | 8042
CSS/Fundamentos/02. Colores/style.css | 8bf47579ef69fc25143ffca0ca726008ecff1255 | 703
CSS/Fundamentos/03-cascada-especificidad-herencia/index.html | 47e7c8bb5211f001a21963931a7656fbdc1db33f | 18527
CSS/Fundamentos/03. medidas/index.html | 0530a5c6c37bc249e183bd73a6c06ed66f1c6f57 | 7871
CSS/Fundamentos/03. medidas/style.css | 91ad75351e3f09997371b632419a76f51c005537 | 1498
CSS/Fundamentos/04-colores-y-unidades/index.html | ea1b3d67544d0634b8753409c8df16d504496003 | 7967
CSS/Fundamentos/04. width y heigth/index.html | ca558a7839c361a76b2c78e9592f5b1a4c7a840c | 7955
CSS/Fundamentos/04. width y heigth/style.css | 40736abe93dc683531f0715c2be15cab89cb2182 | 3085
CSS/Fundamentos/05-modelo-de-caja/index.html | 3a78238f0aa3920f92979b3bc7ac55f715f810d8 | 8195
CSS/Fundamentos/05. padding y margin/index.html | 9bfd5c0ab8908a6731101124fb108e3399254597 | 7975
CSS/Fundamentos/05. padding y margin/style.css | 1a9b5f33e581189954935160e1c6ebdc775ea017 | 1842
CSS/Fundamentos/06-tipografia/index.html | 1b856215b9e9dfdab9f1c638a95a41462c478096 | 8317
CSS/Fundamentos/06. Box Sizing/index.html | 0533387bbbdb0d07a5577d5c04b02500b78be466 | 7815
CSS/Fundamentos/06. Box Sizing/style.css | 906a0b1123d5bfaeea276b90c70d2940cbbfa339 | 1539
CSS/Fundamentos/07-fondos-bordes-y-sombras/index.html | 7e58cef98a9b9dd9c852703ea731453373f101c7 | 8964
CSS/Fundamentos/07. Bordes/index.html | 5e502a9a65d4b987c44561a148383e033b4fef6f | 8177
CSS/Fundamentos/07. Bordes/style.css | a279230764b022a1124878812599026c709ac051 | 2021
CSS/Fundamentos/08. Fondo y gradiente/index.html | 7effb54f7e8767486a61ca1dcb83b0cf3c3f1f33 | 7911
CSS/Fundamentos/08. Fondo y gradiente/style.css | 82c3ebae2797b6e42c7b771917cb91cb753b33d3 | 3340
CSS/Fundamentos/09. Propiedades de texto/fonts.css | 16641a9fd6c6f755b7f2256247195cba06faf457 | 1432
CSS/Fundamentos/09. Propiedades de texto/fonts/Montserrat-ExtraBold.ttf | 476ec30b6d18f02d4c124b38857885e3aece7701 | 344052
CSS/Fundamentos/09. Propiedades de texto/fonts/Montserrat-ExtraLight.ttf | efaeab0672fea891c7e8b5ef69c23626d52c5160 | 330488
CSS/Fundamentos/09. Propiedades de texto/fonts/Montserrat-Regular.ttf | 895e220a1799765801905b9d5837e89669a9939e | 330948
CSS/Fundamentos/09. Propiedades de texto/index.html | f01686bfae79376a88307b2b3024634912e37047 | 8183
CSS/Fundamentos/09. Propiedades de texto/style.css | 5a947559febd5111ee5f41fa568b3ac9628effd1 | 1198
CSS/Fundamentos/10. sombras/index.html | bb2b4c0cb798408d48f26461a1095f677f489588 | 7949
CSS/Fundamentos/10. sombras/style.css | 2c86442c904aee855ff30fd03d98ecc2285131b0 | 4137
CSS/Fundamentos/11. Ejercicios/Tarjeta de presentacion/documentacion/01-guia-construccion.md | 1aad38d0cc969c544a7b3e62a526281307e6ea1b | 949
CSS/Fundamentos/11. Ejercicios/Tarjeta de presentacion/index.html | cff1d9b24ab6476d586eccacbd04d396bb066ecb | 6806
CSS/Fundamentos/11. Ejercicios/Tarjeta de presentacion/rubrica.json | de18861351021dc018fdcb89a89a018aec14a40e | 759
CSS/Fundamentos/11. Ejercicios/Tarjeta de presentacion/style.css | 1c64f8e48b26f98f2b4cb89e6da117d53619a4cb | 2476
CSS/Fundamentos/index.html | b81d8b322af24db8935e60bd195dc3796590e78a | 37061
CSS/Intermedio/01. selectores/selectores.html | 01d9269c162c1fd64d47ffa1372e29e2201db09d | 16332
CSS/Intermedio/01. selectores/style.css | 50fe9757c33baf04b201f8dd4a705b4848594e08 | 2138
CSS/Intermedio/02. Herencia/herencia.html | 6e5082f40dcb920d0828361daac2ee416fc101dc | 15800
CSS/Intermedio/03. Display/display.html | 0fd971940317fff970f11219e137ba34d608424a | 16792
CSS/Intermedio/03. Display/style.css | 846539bae961f5852bffae22d36d0db206679df5 | 3933
CSS/Intermedio/04. Position/position_css/main.js | 909365c461f876bd495198ae00cfde1fa25e6081 | 1322
CSS/Intermedio/04. Position/position_html/position-absolute.html | 2b0788b02e2cac5b7227c2e1edf5dc7bd9a9098b | 16567
CSS/Intermedio/04. Position/position_html/position-fixed.html | 28142d87dba2aa20f8fe439842688acda6a35792 | 16369
CSS/Intermedio/04. Position/position_html/position-relative.html | 93257dbf545118cfd5303752863d42da5a334d49 | 16485
CSS/Intermedio/04. Position/position_html/position-sticky.html | fa58a984e832dc429888483d78cf557287f2c01b | 16574
CSS/Intermedio/05. Pseudoclases/pseudoclases.html | 8a9e86a16a9a83935144c0c7ce2cd377389f5a0a | 16258
CSS/Intermedio/06. Flexbox/01. Flex_Direction/direction.html | f30b4e264f6d013ae5b176e82499279ce3873240 | 15306
CSS/Intermedio/06. Flexbox/02. Alineacion/alineacion.html | 18eb39d43e8f9c25cc1ae9a7d8f9dd9f6cac75de | 15143
CSS/Intermedio/06. Flexbox/03. Wrap y Flow/wrap_flow.html | acab7d2588eb61f544f3ccea0862abe77582f49c | 14810
CSS/Intermedio/06. Flexbox/04. Grow,Shrink y Basis/grow.html | 2006fde6e2bd4dbc47cdadb3c46624e43627f4db | 15063
CSS/Intermedio/06. Flexbox/05. Order/order.html | 1e5a9d435f20505f3eeb722c4bc89279cae2beef | 14854
CSS/Intermedio/06. Flexbox/06. Align Self/align.html | d320216abb84df58a4097c20f26f39cd73e23059 | 14590
CSS/Intermedio/06. Flexbox/07. Layout/img/20260130_092442.JPG | 98c2f25e3316855ed6bde1eb60e147f0b6d9cd29 | 90385
CSS/Intermedio/06. Flexbox/07. Layout/img/img.jpg | a32df5ebd323c9476675d90e2feba56ccad941fa | 10234
CSS/Intermedio/06. Flexbox/07. Layout/img/logo.png | a1abae1d96b520fa5130aa44237a97c6b70b9ff9 | 2422
CSS/Intermedio/06. Flexbox/07. Layout/layout.html | 1bb7ff512d8961885974387743bc67980e2cdab0 | 15262
CSS/Intermedio/06. Flexbox/07. Layout/style.css | b5d8fbcafbbeaa2e58545965a4c45df3809cfda5 | 7256
CSS/Intermedio/06. Flexbox/index.html | 59f3316d5585e0c576e3137c9edc426eb12fbb00 | 36542
CSS/Intermedio/06. Pseudoelementos/pseudoelementos.html | 1ae1bc7f7bda0834d3c6df58a43ab848097105ad | 16320
CSS/Intermedio/07. BEM/bem.html | 3155aeac85601a2dba26a6d68daf2ea29f74e84e | 17107
CSS/Intermedio/07. Grid/01. Principios/grid.html | 3f9374f4ca17580497deb2ce3db80f5d0112abc9 | 14670
CSS/Intermedio/07. Grid/02. Auto y FR/auto.html | 72793f067ad54ddd33c7ddbfde219b25de9ebc47 | 14611
CSS/Intermedio/07. Grid/03. Repeat/repeat.html | 80c16552170f0dd20fa5ede9c78b7dead585238e | 14400
CSS/Intermedio/07. Grid/04. Gap/gap.html | 842db0d412818704a5a70dd514c24a094fda89d3 | 14554
CSS/Intermedio/07. Grid/05. Row-Column/img-1.jpg | 0cf8b41b960277636b46befbf36a76f6638d1d7b | 20468
CSS/Intermedio/07. Grid/05. Row-Column/row-column.html | 8fdb8bde929ff0b335edc5edb3bcfcdb0ee9ef7e | 14625
CSS/Intermedio/07. Grid/06. Area/area.html | 5bea577e1fa820ba107192ea844633cdaa562e8e | 14945
CSS/Intermedio/07. Grid/07. Alineacion/alineacion.html | b223b6fed0079f9daf37dc707b8e1dda91418c01 | 14345
CSS/Intermedio/07. Grid/08. Grid Explicito e Implicito/exp-imp.html | 9239c068823378d7c7d1953e2db6c27175532326 | 14815
CSS/Intermedio/07. Grid/09. Dense/dense.html | 7327a093a66e8497f0a7cf82011e083afa01718f | 14826
CSS/Intermedio/07. Grid/10. Dinamico(Responsive)/dinamico.html | a03200dc7aa523b32688fc09f2971cef3920494f | 14853
CSS/Intermedio/07. Grid/11. Subgrid/subgrid.html | bc16fe2add8b1478b07a378ccd74ac5ee1fb577e | 15356
CSS/Intermedio/07. Grid/index.html | f9422674fdb8e5301075134b5981db5a692266b6 | 29771
CSS/Intermedio/08-flujo-y-display/index.html | b9cdd63617c36331f41ec50f3b8a387c6c0ead02 | 8737
CSS/Intermedio/08. Object Fit_Position/fit_position.html | d3ffc6a01076dbd15e8ec9cc0621436d6d3d1461 | 17238
CSS/Intermedio/09-posicionamiento/index.html | 3bf2d2cf2aaf4d6243b59f3b1b0988c9c0a7e4b5 | 9221
CSS/Intermedio/09. Overflow/overflow.html | 09f15b2b26e72950e452af24a20f75ce3b09c78c | 16189
CSS/Intermedio/10-pseudoclases-y-pseudoelementos/index.html | f1e2e9cf7288281da4e5b93816113b7ec51e25cf | 9062
CSS/Intermedio/10. Outline/outline.html | a92bcf59a8d43dab754a1e5d56e2febd149240cb | 15857
CSS/Intermedio/10. Responsive Design/01. Mobile Design/mobile.html | 8a657a3797ff047252cd5cef0af0be184c27e94a | 14840
CSS/Intermedio/10. Responsive Design/02. Media Queries/mediaq.html | 41b01c199c5932fc46609c5084fb7b098fe1d67a | 14634
CSS/Intermedio/10. Responsive Design/03. Container Queries/container.html | cee3269c00e4fe7e6b9ae06806aa12332764fbe9 | 15223
CSS/Intermedio/10. Responsive Design/04. Feature Queries/features.html | 28fd5c38af877019cd459807634ffef85d0c888c | 14563
CSS/Intermedio/10. Responsive Design/05. Bloques Flexibles/bloques_flexibles.html | af7f4facec68f7b4e1abcb7d0e1192c8f36e3279 | 14233
CSS/Intermedio/10. Responsive Design/06. Multimedia Flexible/.gitattributes | edc959fc7d2b3b8b5315091619ae371d3dae64b9 | 84
CSS/Intermedio/10. Responsive Design/06. Multimedia Flexible/multimedia.html | 02fa9dae6e227412f297a8226c22a2092c835dd9 | 14319
CSS/Intermedio/10. Responsive Design/07. Picture,Source,Media/fredy-medium.jpg | 443ec1302d071dc8aba509899e2249b1e7c5de05 | 120958
CSS/Intermedio/10. Responsive Design/07. Picture,Source,Media/fredy-small.jpg | 07ccec438f15a4252531c624424fc513fbfcefda | 82626
CSS/Intermedio/10. Responsive Design/07. Picture,Source,Media/fredy.jpg | a9531f26d251a2215099b1030f18f89c44d8c45b | 204564
CSS/Intermedio/10. Responsive Design/07. Picture,Source,Media/fredy.webp | c43e9905e75896fb12117b8631a8d7a47bf36375 | 156782
CSS/Intermedio/10. Responsive Design/07. Picture,Source,Media/picture.html | 2a7b3767f70ec9497a1915c950fbeaa8b92766d9 | 15425
CSS/Intermedio/10. Responsive Design/08. Srcset y Sizes/fredy-medium.jpg | 443ec1302d071dc8aba509899e2249b1e7c5de05 | 120958
CSS/Intermedio/10. Responsive Design/08. Srcset y Sizes/fredy-small.jpg | 07ccec438f15a4252531c624424fc513fbfcefda | 82626
CSS/Intermedio/10. Responsive Design/08. Srcset y Sizes/fredy.jpg | a9531f26d251a2215099b1030f18f89c44d8c45b | 204564
CSS/Intermedio/10. Responsive Design/08. Srcset y Sizes/src-szs.html | 29f59874a39c343e5701cbe7a3d2dd3cb789211b | 14129
CSS/Intermedio/10. Responsive Design/09. Holi Grail/documentacion/01-guia-construccion.md | 43f2d5c2199028c75ceff90fc22d747c5c26ac04 | 1026
CSS/Intermedio/10. Responsive Design/09. Holi Grail/holigrail.html | 9b892e4947d8a83a6c436660fb4c35e90a4f1649 | 11841
CSS/Intermedio/10. Responsive Design/09. Holi Grail/rubrica.json | 56f6e8ad8cd42f994174f25b677a189749806265 | 801
CSS/Intermedio/10. Responsive Design/index.html | aa11040546c1073deea8abbce11170ae252769ca | 33607
CSS/Intermedio/11-flexbox/index.html | ed332f1dbf36eab93357dbe7a11a142902dbedb8 | 10399
CSS/Intermedio/11. Control_flujo_texto/control_texto.html | 6ce82e84b614149fe21297af0606f02204b66b89 | 16011
CSS/Intermedio/12-grid/index.html | 156bb3d2ecac86f03b5a797248df65c2d068616c | 10240
CSS/Intermedio/12. Transition/transition.html | 0e46053c0f9dc7307e04ddd8b861080a5596e72f | 15950
CSS/Intermedio/13-estilos-de-formularios/index.html | 249d6b877259603f1ed2c89537199b52278263a4 | 9908
CSS/Intermedio/13. Especificidad y Casacada/especificidad.html | b31517fef588d0ba2f3b58e7a67b55403425cb96 | 18317
CSS/Intermedio/14-responsive-design/index.html | 68e224814d48a2286ca4da4166cfafb670e55657 | 10720
CSS/Intermedio/14. Ejercicios/Ventana Modal/modal.html | a847226c42aeeff9a83e918511491c16d572b6b1 | 10321
CSS/Intermedio/index.html | 9372cf0ba772453a7aebf74373c82e57004151dc | 38622
CSS/Laboratorios/Fundamentos/01-lab-css-externo-y-devtools/index.html | 5138d2148ca3f2f9412eaa74410b6e7f5ad12293 | 5197
CSS/Laboratorios/Fundamentos/02-lab-selectores-y-dom/index.html | 74815b53fdd785c035d8dbd2cc8a545cb0b60ca9 | 5836
CSS/Laboratorios/Fundamentos/03-lab-cascada-y-devtools/index.html | ec7f27e566d3846fc63f8bb21f2b40bb65253ab2 | 5625
CSS/Laboratorios/actividad.js | d9b3a655dc329e99eff3b4b650669289c54ba2b5 | 3599
CSS/Laboratorios/index.html | e5f4e95a473b911c9f2984319082600bdeea6635 | 6588
CSS/Proyectos/ACCORDION MENU/DIVS/documentacion/01-guia-construccion.md | 3919bb3081083f5618bfab79a548f7cf6daec9aa | 1002
CSS/Proyectos/ACCORDION MENU/DIVS/index.html | dd431d26211af92d7c4fb94cb27aff3de1e8d8f4 | 9344
CSS/Proyectos/ACCORDION MENU/DIVS/rubrica.json | 976d09508dc564f2f9e60e65b4ae21a8aee11fa5 | 782
CSS/Proyectos/ACCORDION MENU/DIVS/style.css | c362f51352800069c421bfb88a2056ec2caa9f75 | 3568
CSS/Proyectos/ACCORDION MENU/SUMMARY-DETAILS/documentacion/01-guia-construccion.md | 0a6a0979a6df092a9e3db16964a632710bf2cc30 | 962
CSS/Proyectos/ACCORDION MENU/SUMMARY-DETAILS/index.html | 460e96384be38dda293990d800130a6be7921b60 | 9858
CSS/Proyectos/ACCORDION MENU/SUMMARY-DETAILS/rubrica.json | 1d5fc9519b17beabbd5611fc17ba85b0eeecf1a9 | 767
CSS/Proyectos/ACCORDION MENU/SUMMARY-DETAILS/style.css | 799923eb67c9e81917c278cfea805fd3f45fd7b8 | 3251
CSS/Proyectos/ADMIN DASHBOARD/documentacion/01-GUIA-CONSTRUCCION.md | eff658e7cc57fa128c8f5c850a5648b56855536e | 747
CSS/Proyectos/ADMIN DASHBOARD/index.html | 15f3e36205c5a9e55beee55e14ce9454c8068f43 | 4132
CSS/Proyectos/ADMIN DASHBOARD/rubrica.json | 612647286f0046a1fff254d13c855e0ffbea92b2 | 744
CSS/Proyectos/ADMIN DASHBOARD/style.css | a1ee1641be45c1bbf46df8832a46baa8387f55b9 | 3130
CSS/Proyectos/CHATBOX/documentacion/01-guia-construccion.md | 0551476095f08a405986f05a18d8526c87588296 | 1012
CSS/Proyectos/CHATBOX/img/ada.png | f0686fd3dca1902f688ec57d7b8c97f42e1c9b3a | 3651
CSS/Proyectos/CHATBOX/index.html | 6faad4c78b39b788a5b5b4ffdf239ccc43055e83 | 7923
CSS/Proyectos/CHATBOX/rubrica.json | e7b50ed3f0b6e6f1c7a0338f85cb9e230e7cdb54 | 776
CSS/Proyectos/CHATBOX/style.css | 46211dda837a00b3abb8c8184baa000e3ddaf967 | 8203
CSS/Proyectos/DESIGN SYSTEM STUDIO/documentacion/01-GUIA-CONSTRUCCION.md | 051483d49ad6bc4dac2891f5298e46ee2b00bf19 | 985
CSS/Proyectos/DESIGN SYSTEM STUDIO/index.html | 24c2a7c81dfa41d6552a29c75a31d5c9592ca939 | 5777
CSS/Proyectos/DESIGN SYSTEM STUDIO/rubrica.json | cca0a35df716bb20bac797fb02c3eb360c177f08 | 599
CSS/Proyectos/DESIGN SYSTEM STUDIO/style.css | 4a72be3e1ce7ee0ccd8a4790224510a7208b6c3f | 4011
CSS/Proyectos/FLIPPER CARD/documentacion/01-guia-construccion.md | e67f81c1744cf819b35daf484841f825d8553e51 | 966
CSS/Proyectos/FLIPPER CARD/index.html | a1ea05496062ff63733d34f2d68437900cd1c1fe | 6183
CSS/Proyectos/FLIPPER CARD/rubrica.json | 368a840c821c454f6ab6641d88b59e5f5727434e | 760
CSS/Proyectos/FLIPPER CARD/style.css | 22f33d4216327db3a23f6e9a23a410fb5e37da7f | 2515
CSS/Proyectos/MAGAZINE EDITORIAL/documentacion/01-guia-construccion.md | ebf1edb18db6bbae546f78aea96c3d81fd831579 | 936
CSS/Proyectos/MAGAZINE EDITORIAL/index.html | a91d66dea77a7af1ae9ae85f883ee2cb2d70116b | 4257
CSS/Proyectos/MAGAZINE EDITORIAL/rubrica.json | 2e5b37da28a8909f3eb6c660def9adf1a88f1b89 | 741
CSS/Proyectos/MAGAZINE EDITORIAL/style.css | 10c154b2d11e2c7a95f59cf31714268734da75ed | 2735
CSS/Proyectos/ONE VIEW PAGE/documentacion/01-guia-construccion.md | b48d2bc960e1c7309c749cb6e545b9c0c1ff8062 | 1046
CSS/Proyectos/ONE VIEW PAGE/img/fondo.gif | 5d331fc478ffbfa6e0c73986ad56d0d8f43041dd | 14203375
CSS/Proyectos/ONE VIEW PAGE/img/world.png | 83faaeedb74efd81bc711e40bf118794a1931a5c | 1956627
CSS/Proyectos/ONE VIEW PAGE/index.html | e1b9b90e4c3c65856fa86e0e396bf80dd22caf98 | 5598
CSS/Proyectos/ONE VIEW PAGE/rubrica.json | 32ebe813363943a66bec5d94b15c94715b330edf | 787
CSS/Proyectos/ONE VIEW PAGE/style.css | bc3de3813b3592936d466828173459f42a15298e | 3822
CSS/Proyectos/PRICING CARDS/documentacion/01-guia-construccion.md | e40f6fe5162595f0295e9c51294e36f3456ca4d4 | 998
CSS/Proyectos/PRICING CARDS/index.html | f2e9f4ce3ad7b968c67f80dbdc38d6abcd20ef68 | 8359
CSS/Proyectos/PRICING CARDS/rubrica.json | 68fb35fb30f942f585dba6b6366fdcfb78fa1b12 | 774
CSS/Proyectos/PRICING CARDS/style.css | b4ba828f55c4dc28982bd81131bcabfb2e6db0f0 | 10036
CSS/Proyectos/SIDEBAR MENU/documentacion/01-guia-construccion.md | 5a527c8b43e05dea0173d909db0aee915763f310 | 1004
CSS/Proyectos/SIDEBAR MENU/img/ada.png | f0686fd3dca1902f688ec57d7b8c97f42e1c9b3a | 3651
CSS/Proyectos/SIDEBAR MENU/index.html | cd95083106e99d3048d0c7433cd28f82d2100b08 | 5805
CSS/Proyectos/SIDEBAR MENU/rubrica.json | c22bc52c7ff7565edcfa3ff55b159ffd514a96c7 | 773
CSS/Proyectos/SIDEBAR MENU/style.css | 07cb29ed3ae8e30a8b1d2592bf8d291077ce536b | 3517
CSS/Proyectos/WEB PAGE ANIMATIONS/documentacion/01-guia-construccion.md | fd6bdb266fa97b5f23bbdbda3404f6fd380290ff | 1111
CSS/Proyectos/WEB PAGE ANIMATIONS/fonts.css | 6262e1f5f87a8f5398b14b235c24a50c5e48ccd1 | 1243
CSS/Proyectos/WEB PAGE ANIMATIONS/fonts/Montserrat-ExtraBold.ttf | 476ec30b6d18f02d4c124b38857885e3aece7701 | 344052
CSS/Proyectos/WEB PAGE ANIMATIONS/fonts/Montserrat-ExtraLight.ttf | efaeab0672fea891c7e8b5ef69c23626d52c5160 | 330488
CSS/Proyectos/WEB PAGE ANIMATIONS/fonts/Montserrat-Regular.ttf | 895e220a1799765801905b9d5837e89669a9939e | 330948
CSS/Proyectos/WEB PAGE ANIMATIONS/img/fondo.jpg | a259b2b35f4e704114cae14753265d2799adf168 | 4223
CSS/Proyectos/WEB PAGE ANIMATIONS/img/logo.png | ec48b005bccdeb641a85a9e310ecfdf611c90006 | 23642
CSS/Proyectos/WEB PAGE ANIMATIONS/img/profile.jpg | 7b10a1452af29a84eeadf6ab41fc2a32ba2fa5b7 | 38714
CSS/Proyectos/WEB PAGE ANIMATIONS/index.html | f19b72e4b3c80a7e78ad3ecd5f2339971870c754 | 10495
CSS/Proyectos/WEB PAGE ANIMATIONS/rubrica.json | 1499f1d8072517a08a460b3f9f3c45dcaf078ba5 | 743
CSS/Proyectos/WEB PAGE ANIMATIONS/style.css | 927b55c0c352d21d5d2aba274841cee2c8ce488c | 28137
CSS/Proyectos/WEB PAGE/documentacion/01-guia-construccion.md | ee31670d317fe40129819992527038792aa961e1 | 1127
CSS/Proyectos/WEB PAGE/fonts.css | 6838ee9c9eefe76d4aadff2e5b4cecd7259fc17f | 1221
CSS/Proyectos/WEB PAGE/fonts/Montserrat-ExtraBold.ttf | 476ec30b6d18f02d4c124b38857885e3aece7701 | 344052
CSS/Proyectos/WEB PAGE/fonts/Montserrat-ExtraLight.ttf | efaeab0672fea891c7e8b5ef69c23626d52c5160 | 330488
CSS/Proyectos/WEB PAGE/fonts/Montserrat-Regular.ttf | 895e220a1799765801905b9d5837e89669a9939e | 330948
CSS/Proyectos/WEB PAGE/img/fondo.jpg | a259b2b35f4e704114cae14753265d2799adf168 | 4223
CSS/Proyectos/WEB PAGE/img/logo.png | ec48b005bccdeb641a85a9e310ecfdf611c90006 | 23642
CSS/Proyectos/WEB PAGE/img/profile.jpg | 7b10a1452af29a84eeadf6ab41fc2a32ba2fa5b7 | 38714
CSS/Proyectos/WEB PAGE/index.html | b03460ea70b4dbfcb0c5ca098962df25912283b3 | 9600
CSS/Proyectos/WEB PAGE/rubrica.json | df0f43ff90f660a696c6efb97e2a5b187c4f66bd | 753
CSS/Proyectos/WEB PAGE/style.css | a4ededcc8551606e4916b981c26d12d68540c233 | 15130
CSS/Proyectos/index.html | 6f426a05589e47fcbcbfca6feceabfc6de83fcb0 | 10286
CSS/index.html | eb76791a1ec514c30f318e3612eb0aee1b1859e4 | 30130
Documentacion/Gestion/AUDITORIAS.md | d7b17c943c64dbd13e97abb09055701234d707f3 | 305630
Documentacion/Gestion/DECISIONES.md | fece6bd8e808f14e5d1ee8cf677b53f12a4e5221 | 25179
Documentacion/Gestion/DIAGNOSTICO_PEDAGOGICO_GIT.md | bca21ebf9d3b91a115fb4f0a74e45147c1fd48df | 13110
Documentacion/Gestion/ESTADO.md | 3a98429b4512742b8f6ebcd1006b054ae5c159a1 | 97707
Documentacion/Gestion/ESTANDARES.md | 22b9d36dde032a78fc543088582aaf47d4cee217 | 15424
Documentacion/Gestion/EVIDENCIAS_LABS_GIT.md | fe70e2e04d86ff66d4a44084a2b409f6604bdb4e | 33035
Documentacion/Gestion/INFRAESTRUCTURA_UNIVERSAL.md | 0b06962c3ae133302317af80c16d1fc7dd15451d | 9593
Documentacion/Gestion/INVENTARIO_GIT.md | 9360980be426a1f0fa13f183cbb4ee28f82a587e | 131895
Documentacion/Gestion/MATRIZ_PEDAGOGICA_CSS.md | 952ce4405f6b35186bfc8777ac3c02e8ba011969 | 5339
Documentacion/Gestion/MATRIZ_PEDAGOGICA_GIT.md | b01f33decde33bae8947da000c784ef070b8a658 | 66879
Documentacion/Gestion/MATRIZ_PEDAGOGICA_HTML.md | 488957ccaf98f6541e4dc8ef3644fdaf49b311fe | 17345
Documentacion/Gestion/MATRIZ_PEDAGOGICA_HTML_CSS.md | 5e5d376e2473bac0210333b7dc1893adba7a73fb | 12849
Documentacion/Gestion/PLAN_MIGRACION_PYTHON.md | 268163739f9a172e3a4d873bf159704921384ef2 | 13479
Documentacion/Gestion/SEPARACION_HTML_CSS.md | ac2125eca2e3a065424261082130fa68630986ea | 18464
Documentacion/Gestion/TAREAS.md | 759a2411537c7abb6237cf59291fce642b0ee73b | 91702
Documentacion/Gestion/VALIDACION_MODULOS_GIT.md | e2d6a81f11545709a7647a979427807386cfe749 | 9692
GIT y GITHUB/Avanzado/10-git-avanzado/index.html | d3d1829a5f6e9f1c1c9d7c3ae28d99e641fafd35 | 26947
GIT y GITHUB/Avanzado/11-seguridad-y-buenas-practicas/index.html | b5796232453d919e6bb29d48c72ff756d322d315 | 25634
GIT y GITHUB/Avanzado/12-github-actions-y-ci/index.html | b80c56bf6667c1a2d173c34d35d9cf3342dd9098 | 25634
GIT y GITHUB/Avanzado/13-funcionamiento-interno/index.html | 658a3cc1ae20ae78619d426b492c9c5575164ed0 | 25430
GIT y GITHUB/Documentacion/apuntes/DESHACER Y STASH.md | 1893a73e0d2231ff351bac85c3833652faa376cb | 11793
GIT y GITHUB/Documentacion/apuntes/FLUJOS Y VERSIONADO.md | 4fa1eb4f3a6f44f8768578eb646e54195ebbb293 | 11100
GIT y GITHUB/Documentacion/apuntes/FUNCIONAMIENTO INTERNO.md | 38accfe553a09d1635e91bd3a14dbf82f45387bf | 14466
GIT y GITHUB/Documentacion/apuntes/GIT AVANZADO.md | 396bcc840afbd6ea1e7025f0c35e5355ac6b00e7 | 14599
GIT y GITHUB/Documentacion/apuntes/GITHUB ACTIONS Y CI.md | 41153a07dc5df559492570b58a45b16e52ea8139 | 12722
GIT y GITHUB/Documentacion/apuntes/INTRODUCCION Y CONFIGURACION.md | 0e1eb65bedd7232595bce103a7bbb3a7179ad6e1 | 27626
GIT y GITHUB/Documentacion/apuntes/PRIMER REPOSITORIO.md | 5a4452c22eeb799999c85fcac041f2043167f9ff | 21791
GIT y GITHUB/Documentacion/apuntes/PULL REQUESTS.md | c51d8a1d7ca47dcff49253c9cbae265c18a641ba | 11702
GIT y GITHUB/Documentacion/apuntes/RAMAS Y MERGE.md | 33670a4620c6756303ed31eab918bbfa2f33a8bd | 14513
GIT y GITHUB/Documentacion/apuntes/REBASE E HISTORIAL.md | aba0425f457c9ea3e56a561a3d6ac83429ce28ed | 10762
GIT y GITHUB/Documentacion/apuntes/REMOTOS Y GITHUB.md | b6e1734a0f7190b82b8b6fcb8641a9d381096dc9 | 19893
GIT y GITHUB/Documentacion/apuntes/RESOLUCION DE CONFLICTOS.md | 2bf72e3e40f26a56511f6701480ab7018e47c168 | 10831
GIT y GITHUB/Documentacion/apuntes/SEGURIDAD Y BUENAS PRACTICAS.md | c7f632852d0b13c0d36eb0abcff42c7ae2709a57 | 12625
GIT y GITHUB/Documentacion/docs-data.js | 908b8358727235b4081a77aaad36aa6f5612b05b | 201471
GIT y GITHUB/Documentacion/index.html | 016743bd45bb32f03ae111d0553ccfcdd6fe6295 | 5397
GIT y GITHUB/Ejercicios/Avanzado/14-investigacion-con-blame-y-grep/index.html | bfe5497a067722c8b51506060c6e2ccb8cca318c | 5264
GIT y GITHUB/Ejercicios/Avanzado/15-cherry-pick-y-git-bisect/actividad.js | f6bf28b039146486bba4766fac4873bd218a7a7c | 8492
GIT y GITHUB/Ejercicios/Avanzado/15-cherry-pick-y-git-bisect/cherry-pick.js | bc5e550760cd96a83cfafe3172010cb42fd6c2d2 | 5742
GIT y GITHUB/Ejercicios/Avanzado/15-cherry-pick-y-git-bisect/index.html | 2167eacf2cfc047d1b9140480a913c28c76e5c81 | 9279
GIT y GITHUB/Ejercicios/Avanzado/16-proteccion-de-secretos/index.html | cb157af03691198d15144e513e434dc2a59cdd45 | 5241
GIT y GITHUB/Ejercicios/Avanzado/17-diagnostico-de-github-actions/index.html | d8ed254cb4c10bbc78babb64c9a3d3e62236c3cb | 5292
GIT y GITHUB/Ejercicios/Avanzado/18-objetos-internos-de-git/index.html | 61273ef06de36d71f42921af620f39b804a7eb7d | 5057
GIT y GITHUB/Ejercicios/Avanzado/19-diagnostico-de-staging-remoto-y-worktree/actividad.js | d2ff40edd25590fccd472615f7f501cb56c5ae6b | 9817
GIT y GITHUB/Ejercicios/Avanzado/19-diagnostico-de-staging-remoto-y-worktree/index.html | d5a96e626b1e214bb6c663153e9bb64424853c18 | 5582
GIT y GITHUB/Ejercicios/Avanzado/22-investigacion-de-regresiones-no-clasificables/index.html | 4f35276650219cabcecdd6c3ad58db00e8311bed | 5734
GIT y GITHUB/Ejercicios/Fundamentos/01-configuracion-de-git/index.html | 60220152bd7c2bae6cf1b3f972b63d75ed307387 | 8082
GIT y GITHUB/Ejercicios/Fundamentos/02-dominio-del-staging-area/index.html | bc7b66fe834772a4c5255b07b8149c5d5331502d | 6464
GIT y GITHUB/Ejercicios/Fundamentos/03-simulador-terminal-git/actividad.js | b408e7d62736f24b9ea3f63a61139228d8503d9d | 20850
GIT y GITHUB/Ejercicios/Fundamentos/03-simulador-terminal-git/index.html | 2b9cc0139868ceefed446e38b212f9cc6cb6b06a | 10687
GIT y GITHUB/Ejercicios/Fundamentos/04-archivos-ignorados-y-rastreados/index.html | d2758f12b8749e0d9b286465d638d5271329a88b | 5985
GIT y GITHUB/Ejercicios/Fundamentos/05-fetch-pull-y-push/index.html | 83a252a7f37f5293348fe18f3df9732007abadcb | 5655
GIT y GITHUB/Ejercicios/Fundamentos/06-comparacion-de-versiones/index.html | 3f65988e4510b3598f60cd356dcf5cf70f3fa2fa | 5338
GIT y GITHUB/Ejercicios/Fundamentos/20-seleccion-de-fragmentos/index.html | bed92550964b205d7977de8dfeb74a0b7b23bf9b | 6365
GIT y GITHUB/Ejercicios/Fundamentos/23-interpretacion-de-estados/index.html | d424b3fcc8edba16a332bca4e67faad8ecbb83db | 4135
GIT y GITHUB/Ejercicios/Fundamentos/24-commits-atomicos/index.html | 27bd98168c71feaac94bff326356da2d888dea85 | 4132
GIT y GITHUB/Ejercicios/Fundamentos/25-inspeccion-de-instantaneas/index.html | 4e096fd30578f12ca50b979c112d515e84af67b2 | 4030
GIT y GITHUB/Ejercicios/Fundamentos/26-repositorio-desordenado/index.html | 25551063ff40e57fc2f61fbb6718ec51d28d8978 | 4216
GIT y GITHUB/Ejercicios/Fundamentos/27-auditoria-de-rastreo/index.html | f2d5641a5a7478c69f84182a12c39135998cbc29 | 4252
GIT y GITHUB/Ejercicios/Fundamentos/28-configuracion-de-remotos/index.html | 3cb13fc02621a72b27ed1fd8f411632ff06bd4d4 | 3044
GIT y GITHUB/Ejercicios/Fundamentos/29-clonacion-y-seguimiento/index.html | e41d060009991eb48a705f6bd88bb38263d18341 | 3079
GIT y GITHUB/Ejercicios/Fundamentos/30-inspector-de-sincronizacion/index.html | a1cd5b5599122b57c124a1f834ba20f3acd10ca5 | 2984
GIT y GITHUB/Ejercicios/Fundamentos/31-diagnostico-de-push-rechazado/index.html | 1181f1b66fe97c8a5b807e89f6adca9e6e423660 | 2957
GIT y GITHUB/Ejercicios/Fundamentos/32-autenticacion-y-publicacion-segura/index.html | b2758e10e35d0ac53199354e95df017f4a6dd8cb | 3140
GIT y GITHUB/Ejercicios/Fundamentos/33-administracion-de-ramas/index.html | 8cd069fd13755eba5fb6854cf8f63af86cdff2c5 | 3415
GIT y GITHUB/Ejercicios/Fundamentos/34-inspector-de-head/index.html | a7b9664bbcb63eb680727bd2f62452bbcf17df54 | 3403
GIT y GITHUB/Ejercicios/Fundamentos/35-prediccion-de-grafos/index.html | 2d4700f94a91d482e343e2876e6949a5ce173af7 | 3363
GIT y GITHUB/Ejercicios/Fundamentos/36-integracion-fast-forward/index.html | 819e0e76d41688954eb9adf983da3c0537dfc39c | 3372
GIT y GITHUB/Ejercicios/Fundamentos/37-integracion-divergente/index.html | a66883b99bd6333daaed6443ca7e567b77cfc96c | 3597
GIT y GITHUB/Ejercicios/Fundamentos/38-eliminacion-segura-de-ramas/index.html | 555a57ee267ab60281af8859cfccb861a214878e | 3491
GIT y GITHUB/Ejercicios/Intermedio/07-estrategias-de-merge/index.html | 7595be78f31bdfa974d21f51dd35239fd22b570a | 5104
GIT y GITHUB/Ejercicios/Intermedio/08-ramas-divergentes/index.html | cb321ecf24b78702078147db15bd4819f33b5148 | 5077
GIT y GITHUB/Ejercicios/Intermedio/09-resolucion-de-conflictos/actividad.js | dc7d8dac8e7836da24086a6512fb1f10c646b3fb | 12070
GIT y GITHUB/Ejercicios/Intermedio/09-resolucion-de-conflictos/index.html | 312bec16b709855058738483440ce8829a20e27c | 7973
GIT y GITHUB/Ejercicios/Intermedio/10-rechazo-de-push/index.html | cb5e0695591ed5e47410d98b20167c5d41e87b43 | 5032
GIT y GITHUB/Ejercicios/Intermedio/11-recuperacion-con-stash-reset-y-reflog/actividad.js | 5a5adf41523a77841ee32aa52d4cc1d17d14231a | 8408
GIT y GITHUB/Ejercicios/Intermedio/11-recuperacion-con-stash-reset-y-reflog/index.html | 5743a0d176849953854a28910cf996636e222f70 | 8299
GIT y GITHUB/Ejercicios/Intermedio/11-recuperacion-con-stash-reset-y-reflog/rescate-modelo.js | ae007e260a93b9e3f33ba0e35187cf5e04172f76 | 7635
GIT y GITHUB/Ejercicios/Intermedio/12-rebase-y-preparacion-de-pull-requests/actividad.js | 418ae1e16d11109d01dad88cfe0e988975bc4fd9 | 9308
GIT y GITHUB/Ejercicios/Intermedio/12-rebase-y-preparacion-de-pull-requests/index.html | 9e6ca1442337d4369140425fbb18fd82ffd1d30f | 8965
GIT y GITHUB/Ejercicios/Intermedio/13-conventional-commits-y-semver/index.html | 8f94c004f8bc423987dbd46269262ea8d5d638f8 | 5136
GIT y GITHUB/Ejercicios/Intermedio/21-revision-de-pull-request/index.html | 506cd47b8de5bf42ad04546f040b5be61fb3f22b | 5879
GIT y GITHUB/Ejercicios/index.html | 1f00ef54656155b9ff00350ae0b6365d30e13c5f | 34457
GIT y GITHUB/Evaluaciones/avanzado.html | 43663afd78388f84c2c625e1b8d8b1be8c82c5c8 | 7355
GIT y GITHUB/Evaluaciones/fundamentos.html | cbffda5ecbb359e11d199677984af673169be0d3 | 10788
GIT y GITHUB/Evaluaciones/index.html | 697e002bc1590298edf5973b15de22384d42bcec | 6565
GIT y GITHUB/Evaluaciones/intermedio.html | 8630151ef472365c39cb66ef81658cbe9703e316 | 6811
GIT y GITHUB/Fundamentos/01-introduccion-y-configuracion/actividad.js | a66fb90fdaec2fbe983f3d4df01ea8c391f81424 | 17321
GIT y GITHUB/Fundamentos/01-introduccion-y-configuracion/index.html | 64828d81d150924b3cc1767dab870d15ef8f714d | 33018
GIT y GITHUB/Fundamentos/02-primer-repositorio-y-commits/index.html | 2f45e20538b2ab6187099ceae665d695aac673b1 | 27744
GIT y GITHUB/Fundamentos/03-repositorios-remotos-y-github/index.html | 4136ba2f1ead2509f1ce000d3fc1e1ecb2b933cb | 26791
GIT y GITHUB/Fundamentos/04-ramas-y-merge/index.html | aa176d0964b87b4c5f781995b16da84f2b22a690 | 25531
GIT y GITHUB/Intermedio/05-resolucion-de-conflictos/index.html | 1c1cbe306545e60e1e0609a1963882201bf93ca5 | 25960
GIT y GITHUB/Intermedio/06-deshacer-cambios-y-stash/index.html | 8b1bd3cc40e0861755dbf9e79504fc93d9672121 | 24500
GIT y GITHUB/Intermedio/07-rebase-e-historial-limpio/index.html | b33f6e58f05ebb2c618da83fbbbda7b1aa5c8745 | 23522
GIT y GITHUB/Intermedio/08-pull-requests-y-colaboracion/actividad.js | 7d0c03f3fa46e0d62b8f4630dcd34de96422cd3f | 3413
GIT y GITHUB/Intermedio/08-pull-requests-y-colaboracion/index.html | 107166550f961d6ea65024578888766ba8d1b1d7 | 24459
GIT y GITHUB/Intermedio/09-flujos-de-trabajo-y-versionado/actividad.js | 043b850644a488b355eb14ffc83b0b83bccf8a8e | 4047
GIT y GITHUB/Intermedio/09-flujos-de-trabajo-y-versionado/index.html | 78b03c8631b8d39a14392869a582d00d5aa038a3 | 24430
GIT y GITHUB/Laboratorios/Avanzado/09-lab-seguridad/index.html | e3a27a1bf355c858bf64f8756127234203e3d772 | 6058
GIT y GITHUB/Laboratorios/Avanzado/10-lab-automatizacion/index.html | 19575811fccb7ca2a041497e12a3ad4429dab754 | 5994
GIT y GITHUB/Laboratorios/Avanzado/11-lab-internos/index.html | eb89b299dbe172ae304f78ffdcebeacb1d9b5ccb | 6169
GIT y GITHUB/Laboratorios/Avanzado/12-lab-entrega/index.html | c26bbfa55a36d8ff605b112c97299b016cde49a3 | 5983
GIT y GITHUB/Laboratorios/Fundamentos/01-lab-fundamentos/index.html | f4197ac34f465a84be06e71bc3648470849956d1 | 6285
GIT y GITHUB/Laboratorios/Fundamentos/02-lab-configuracion/index.html | 1cc1506901a23d568831484a0ef7f56ab16a4b19 | 7612
GIT y GITHUB/Laboratorios/Fundamentos/03-lab-historial/index.html | 87d893a30de7e85f941aaabcc8b0c6386d82cef4 | 5668
GIT y GITHUB/Laboratorios/Fundamentos/04-lab-remotos/index.html | 7247f90538b69bd74f0e34c7c1be2241b3806453 | 9169
GIT y GITHUB/Laboratorios/Fundamentos/05-lab-ramas/index.html | 04764031781fd5d6ca065bcf28ae5f4953de80a5 | 7472
GIT y GITHUB/Laboratorios/Intermedio/05-lab-ramas/index.html | e25edf840dfe2c7f9074595972da7cd2f7b9ee65 | 346
GIT y GITHUB/Laboratorios/Intermedio/06-lab-conflictos/index.html | 195115b0a0e6e9dee470cd24461b30eb2a9bc352 | 8075
GIT y GITHUB/Laboratorios/Intermedio/07-lab-recuperacion/index.html | daf716c3525811428a7d791c1ef802b1868d9c33 | 6352
GIT y GITHUB/Laboratorios/Intermedio/08-lab-colaboracion/index.html | 4ab1eda89cf8c7439f433524023386882d73497e | 8695
GIT y GITHUB/Laboratorios/actividad.js | ef4204cfff18411fd014a9c8018b02ce257a3996 | 5880
GIT y GITHUB/Laboratorios/documentacion/01-guia-construccion.md | f5cd3bdb32e7b6bf3c889e9f36a75ed00d6d9266 | 9898
GIT y GITHUB/Laboratorios/index.html | 375fc81c635becdcc3d043571a3796f9dfb84d2c | 42321
GIT y GITHUB/Laboratorios/rubrica.json | f2a463586c04a98d498d30cc48580a9d7b59fb20 | 980
GIT y GITHUB/Proyectos/Avanzado/05-git-rescue-center/documentacion/01-guia-construccion.md | fb6486c2a473eaa463f8d033e9b0e8567ae68881 | 7593
GIT y GITHUB/Proyectos/Avanzado/05-git-rescue-center/index.html | 4b0f6bf46fa547e8529c2dcc410a273c2e92a929 | 10024
GIT y GITHUB/Proyectos/Avanzado/05-git-rescue-center/rubrica.json | ff17b0a6c5f0bc53255317a7a8208837013303e9 | 902
GIT y GITHUB/Proyectos/Avanzado/06-flujo-github-completo/actividad.js | aae1f230eac6ad4eb8a3563cbd3738d8b6a7dd2b | 5173
GIT y GITHUB/Proyectos/Avanzado/06-flujo-github-completo/documentacion/01-guia-construccion.md | b238f8dd8c90e3f07acc253d5dc629a96fe88013 | 8638
GIT y GITHUB/Proyectos/Avanzado/06-flujo-github-completo/index.html | 5126dcc311fe144307180d49a6eed3995ff6394b | 10316
GIT y GITHUB/Proyectos/Avanzado/06-flujo-github-completo/rubrica.json | 7df75e2f09f65311d2da7f542e73cf819e1d3909 | 1119
GIT y GITHUB/Proyectos/Avanzado/07-auditoria-de-integracion-continua/documentacion/01-guia-construccion.md | 633d12a49a2f0da129e2758cea28060f12b77189 | 5025
GIT y GITHUB/Proyectos/Avanzado/07-auditoria-de-integracion-continua/index.html | 5f87f5fa38a8eb6aeddab369dd362dffbe6dce9d | 6429
GIT y GITHUB/Proyectos/Avanzado/07-auditoria-de-integracion-continua/rubrica.json | 5dafc2d0fec504f9026754abea0248c07cf99918 | 808
GIT y GITHUB/Proyectos/Avanzado/08-mantenimiento-de-multiples-versiones/documentacion/01-guia-construccion.md | a853eb5313a9b7b5950834d964a10d76a67e26d7 | 5928
GIT y GITHUB/Proyectos/Avanzado/08-mantenimiento-de-multiples-versiones/index.html | d22fd4b68ae1d2e4e087a0189c6f096ffa2e2e1c | 6884
GIT y GITHUB/Proyectos/Avanzado/08-mantenimiento-de-multiples-versiones/rubrica.json | cab9b42ca2532691f0edd0da44cc4f03d9c875ae | 848
GIT y GITHUB/Proyectos/Fundamentos/01-repositorio-personal/documentacion/01-guia-construccion.md | 6f667a04c5fcb273c38ff50b2f092f0172d73358 | 10819
GIT y GITHUB/Proyectos/Fundamentos/01-repositorio-personal/index.html | b700f79204c48c5b3a83781e9904665cdfeeda7a | 10801
GIT y GITHUB/Proyectos/Fundamentos/01-repositorio-personal/rubrica.json | 55edd517c301bf3427c260f93d1f81ea3ccda2bc | 1138
GIT y GITHUB/Proyectos/Fundamentos/09-documentacion-versionada/documentacion/01-guia-construccion.md | 1b3a424a44995c0f0e4af44654b6d7cd476b8cde | 3372
GIT y GITHUB/Proyectos/Fundamentos/09-documentacion-versionada/index.html | 7563c92126a55a8e29f43200691080408e9d80b3 | 4827
GIT y GITHUB/Proyectos/Fundamentos/09-documentacion-versionada/rubrica.json | 80116931aeede3a09c35eded1ae2b4cb8c84153c | 1021
GIT y GITHUB/Proyectos/Fundamentos/10-auditoria-repositorio-local/documentacion/01-guia-construccion.md | 9ac70e93ec948a6ca90f95834b44e4343c01809c | 3773
GIT y GITHUB/Proyectos/Fundamentos/10-auditoria-repositorio-local/index.html | 2b371810379806f1a565c54f5c3127b4ae6286eb | 5234
GIT y GITHUB/Proyectos/Fundamentos/10-auditoria-repositorio-local/rubrica.json | 28d977725db229b3b3b271447714e8e31168871c | 1083
GIT y GITHUB/Proyectos/Fundamentos/11-sincronizacion-colaboradores/documentacion/01-guia-construccion.md | 5345550793fa1e3a6165d941a572081dd0514330 | 2685
GIT y GITHUB/Proyectos/Fundamentos/11-sincronizacion-colaboradores/index.html | 4d9e76515ff7ed56bcbe2bdb889e44dcc6192045 | 3982
GIT y GITHUB/Proyectos/Fundamentos/11-sincronizacion-colaboradores/rubrica.json | 270bb6f8ee05ab7db18adf725b752f4e75857b08 | 1157
GIT y GITHUB/Proyectos/Fundamentos/12-diagnostico-de-remotos/documentacion/01-guia-construccion.md | 96d75a5a527d8f7ba9aab372d4c105f82e02a19f | 3119
GIT y GITHUB/Proyectos/Fundamentos/12-diagnostico-de-remotos/index.html | fe9b6a2fb96a478891b27d816edbf46085f50117 | 4260
GIT y GITHUB/Proyectos/Fundamentos/12-diagnostico-de-remotos/rubrica.json | f5de99fb9e1b43487c1cdfcd72901abb2b7062e3 | 1213
GIT y GITHUB/Proyectos/Fundamentos/13-gestor-de-ramas/documentacion/01-guia-construccion.md | 0c246381ddb5c552ec8f3a57d12e44f9fe19ecf2 | 2350
GIT y GITHUB/Proyectos/Fundamentos/13-gestor-de-ramas/index.html | 8c718a5f6bc6e0be2fba6d8393818d64b3a648c7 | 4062
GIT y GITHUB/Proyectos/Fundamentos/13-gestor-de-ramas/rubrica.json | 82e44e664613e1af9e90e4ddfb5becb4d6cb6a19 | 974
GIT y GITHUB/Proyectos/Fundamentos/14-integracion-de-versiones/documentacion/01-guia-construccion.md | efaac0c8d6b6c1ef1e4b7cc97b3186af4faf0932 | 2348
GIT y GITHUB/Proyectos/Fundamentos/14-integracion-de-versiones/index.html | fbc02cb4a4a855b6fe1177906f6c7c03ae257783 | 4065
GIT y GITHUB/Proyectos/Fundamentos/14-integracion-de-versiones/rubrica.json | 4219087b310f96558fdcb6f7a3f71e28623c8216 | 989
GIT y GITHUB/Proyectos/Intermedio/02-inspector-de-gitignore-y-conventional-commits/actividad.js | c7a8593e16cce3d15df4e202d34b47be3d1d1f38 | 9696
GIT y GITHUB/Proyectos/Intermedio/02-inspector-de-gitignore-y-conventional-commits/documentacion/01-guia-construccion.md | 5480a13224192dc90d700ab61ff7cb592a1db14b | 8982
GIT y GITHUB/Proyectos/Intermedio/02-inspector-de-gitignore-y-conventional-commits/index.html | 2844f03eed1ab3bdbda48c0c9a64cb71cdb57987 | 9739
GIT y GITHUB/Proyectos/Intermedio/02-inspector-de-gitignore-y-conventional-commits/rubrica.json | 81b2ceee369e46a3f56a4c9fd68e022a14d52d62 | 957
GIT y GITHUB/Proyectos/Intermedio/03-simulador-de-git-flow/actividad.js | d0ee7829a264ea4f516b35c9094ea4e4359f1845 | 12577
GIT y GITHUB/Proyectos/Intermedio/03-simulador-de-git-flow/documentacion/01-guia-construccion.md | 1e069ede9eb971b79e24d6d274efd4ec1881614a | 8055
GIT y GITHUB/Proyectos/Intermedio/03-simulador-de-git-flow/index.html | 68853db9be01fc559560e0d4b93c3964f1e2a195 | 9091
GIT y GITHUB/Proyectos/Intermedio/03-simulador-de-git-flow/rubrica.json | dcbe6ab8102603927b053aaf05b1f4cf2108ad03 | 893
GIT y GITHUB/Proyectos/Intermedio/04-github-team-collaboration-studio/documentacion/01-guia-construccion.md | 592e76aa1ccf83f7513a329fb2fd0dfe5e00eba1 | 8023
GIT y GITHUB/Proyectos/Intermedio/04-github-team-collaboration-studio/index.html | 060ea12207513f3c3744595dadc9a6cd29f8fcb4 | 8056
GIT y GITHUB/Proyectos/Intermedio/04-github-team-collaboration-studio/rubrica.json | b943afc80ed20b2c929696f79bd27509554f05e2 | 1084
GIT y GITHUB/Proyectos/actividad.js | d3ae5db410501728e5db833b7209af859e720d94 | 555
GIT y GITHUB/Proyectos/index.html | b157204f0effab9aa218d1c3b340ee1ce4d10a44 | 21930
GIT y GITHUB/README.md | a5f23762f233e86fa3c1423d1bc308a1a42b6524 | 7633
GIT y GITHUB/Recursos/Datos/evaluaciones.js | 8827067be6f4a7507a472e56cb22ddbf1c19b3f6 | 9428
GIT y GITHUB/Recursos/JS/git-diagramas.js | 56784bb042da29aaba4d7f9d379dde816f96d979 | 4932
GIT y GITHUB/Recursos/JS/git-exercises.js | 593181bf28bb572c88bddbe9b6e6a4fbe7bf8597 | 44360
GIT y GITHUB/Recursos/JS/git-inspector.js | 26a05f95bf81953a78656eecda229d19c1f18323 | 10565
GIT y GITHUB/Recursos/JS/git-module-demos.js | c3021677d33f2286805a7b739adc84f30cb77235 | 26493
GIT y GITHUB/Recursos/JS/git-rescue.js | 716a5be9c1b05ce4c81e753f4860d45de02e3c3c | 20955
GIT y GITHUB/Recursos/JS/git-simulator.js | 3154bf9089b4d73a54f786e5c8fdbc9117d41067 | 51707
GIT y GITHUB/Recursos/JS/git-workflow.js | 3bfdaf2a426ebc84bb1f95fe08c410cbbcb79ed8 | 33632
GIT y GITHUB/index.html | e560e650fd66d8e430b6d358de9e54e905610adc | 35012
HTML/Avanzado/11-interaccion-nativa/index.html | 1ad77901e43753129dda085386b1d9de9e3c0fa6 | 7736
HTML/Avanzado/12-accesibilidad-integral/index.html | 1f6031d06203dde295ad742016bc3f7cb999b596 | 7724
HTML/Avanzado/13-metadatos-y-seo/index.html | b8e2cfc804543acdc8b90b53eaa692e73f2cb504 | 7257
HTML/Avanzado/14-rendimiento-y-buenas-practicas/index.html | 013a78e69c9fafe62a262b45cb5ec66aef2fd4ed | 9915
HTML/Avanzado/15-validacion-y-publicacion-web/index.html | 7920f0319fc15c6c42890168186bcc28976bf753 | 8063
HTML/Documentacion/apuntes/01-introduccion-desarrollo-web.md | ceb7072e3d5dc2a27733d55670d7d0dbb8e7cae4 | 12566
HTML/Documentacion/apuntes/02-sintaxis-y-estructura-html.md | 6d3582a1d898ada4d143db59ebc7b29140df6f6b | 5777
HTML/Documentacion/apuntes/03-textos-y-listas.md | 04cdcabd217c44267ea3645e0c2d211882e54331 | 6774
HTML/Documentacion/apuntes/04-enlaces-y-rutas.md | 3f2f16e25bb8efbc45e029c61a1284a3975b0a84 | 6697
HTML/Documentacion/apuntes/05-html-semantico.md | 122fd4c4506ac138b00b2256b680b07797db6338 | 5744
HTML/Documentacion/apuntes/06-imagenes-y-figuras.md | 595a1d3fa754e8c2afeca3c36048ac2611292d46 | 3275
HTML/Documentacion/apuntes/07-audio-video-e-integracion.md | 2c8df4e20fb98175671e6735d61ba822d8d9293c | 3206
HTML/Documentacion/apuntes/08-tablas-de-datos.md | d22b16f6ec45f28b9c6c1b629318b1e23cbf273c | 2792
HTML/Documentacion/apuntes/09-formularios-y-controles.md | c4bbe91e374d0efdc334ed9b44066465cfebcbaa | 3179
HTML/Documentacion/apuntes/10-envio-y-validacion-nativa.md | 1a5d6af802f385b758ecb3289ea9cc6e11c2703f | 3194
HTML/Documentacion/apuntes/11-interaccion-nativa.md | 24ad86a8f421a9a0c12ee1b34adca292cc1a526d | 3711
HTML/Documentacion/apuntes/12-accesibilidad-integral.md | 633b5afa2231e90dcc41b87142ed3d4ee3dfe667 | 2828
HTML/Documentacion/apuntes/13-metadatos-y-seo.md | 3250213ab693898347910025d2449323f593c3c2 | 3023
HTML/Documentacion/apuntes/14-rendimiento-y-buenas-practicas.md | 76f964d1f9dea0d93996ca0aa76a1f47373fa04c | 5207
HTML/Documentacion/apuntes/15-validacion-y-publicacion-web.md | 00aac30202821ce919de67372ff202543a7c4b36 | 3636
HTML/Documentacion/docs-data.js | 68160d4dcd8f92b5a7a2a62200dba0e4ea37e976 | 78260
HTML/Documentacion/docs-manifest.json | e3ed6c3944bcf22aec2be755d2004bf845532ef3 | 2658
HTML/Documentacion/index.html | 230ff4befeb25bb0084ba2a01d75d8ba58c8eae0 | 3465
HTML/Ejercicios/Avanzado/11-componentes-interactivos-nativos/index.html | 090b6cbc3097e02b0505d5f688fc1cba389c6cdf | 4934
HTML/Ejercicios/Avanzado/12-auditoria-y-correccion-wcag/index.html | e6caa7e23dc2e6b3af90c16c4285439f68252a18 | 4933
HTML/Ejercicios/Avanzado/13-metadatos-seo-y-open-graph/index.html | 64ab3899cf0d165f06865c0d9cfe0ba92a99600b | 5156
HTML/Ejercicios/Avanzado/14-imagenes-responsivas-y-carga/index.html | fddf8c991dd35829564b22be19ea4d04692279c5 | 6006
HTML/Ejercicios/Avanzado/15-validacion-y-preparacion-publicacion/index.html | c45c5a0a19359ee046d0c239a7ab324bf0c3dfb8 | 5574
HTML/Ejercicios/Fundamentos/01-primera-pagina-y-devtools/index.html | 4fdf90ab9519036b6701d6fe7b376b8861a0c974 | 6815
HTML/Ejercicios/Fundamentos/02-estructura-base-y-metadatos/index.html | 0308acdd1e38461327c7acc3c90614831dc9e10e | 6410
HTML/Ejercicios/Fundamentos/03-jerarquia-de-textos-y-listas/index.html | 875d2117b50a65e59c240f1aea843d17067fe745 | 6556
HTML/Ejercicios/Fundamentos/04-navegacion-y-rutas-relativas/index.html | 95f0e51441603707548100720cc9745df0e1fa0b | 6301
HTML/Ejercicios/Fundamentos/05-maquetado-semantico-completo/index.html | 3db8b3fc9b4d5761509c3743af02f11cc910d761 | 6262
HTML/Ejercicios/Intermedio/06-galeria-con-figure-y-alt/index.html | cc6f0fd51f4fa39983786d3d043c55e3cab4cd76 | 5241
HTML/Ejercicios/Intermedio/07-reproductor-multimedia-y-subtitulos/index.html | 82df5d3efcd5f9ec2a229a3edc99f92687a1696f | 5767
HTML/Ejercicios/Intermedio/08-tabla-academica-accesible/index.html | fa8c7a32d8b8be6886888a6d4c24f39d9b638057 | 5605
HTML/Ejercicios/Intermedio/09-formulario-de-registro-semantico/index.html | 3455c185d85c825b040869ee2f0d92006711c7d0 | 5872
HTML/Ejercicios/Intermedio/10-validacion-nativa-sin-javascript/index.html | 5172e019894996241a5dbc503f9fe0332dbcb2f0 | 5345
HTML/Ejercicios/index.html | 7b7b952e712d4632a4be4189a0c75ba67c8ae422 | 13933
HTML/Evaluaciones/avanzado.html | 64f5e80e68c4ba84f0780e9f19ec6b34923d76f4 | 6276
HTML/Evaluaciones/fundamentos.html | 6497c61e10871b34ea04c03d2c301186953a7d31 | 6063
HTML/Evaluaciones/index.html | 57bbadf3fa58f232d2555d913de88ae4314c1d13 | 6594
HTML/Evaluaciones/intermedio.html | 9fc3df3b1fdc95ef815f44eec75cef1ef8b2b658 | 6364
HTML/Fundamentos/01-introduccion-al-desarrollo-web/index.html | 7a5323efe46b8ad4eb736bc17a735ad64001aec6 | 18864
HTML/Fundamentos/02-sintaxis-y-estructura-html/index.html | 3b71c376f634d13b8eadb6b28432b7e7f2e2406f | 16563
HTML/Fundamentos/03-textos-y-listas/index.html | fac4a9a575a3aa27996e333b304d68630a0731ab | 16066
HTML/Fundamentos/04-enlaces-y-rutas/index.html | c417eb7a59c38ddf867bfc7daac82d792d8caa2c | 15343
HTML/Fundamentos/05-html-semantico/index.html | 8c46145ddd3d45461ba6664ba48dfc4dec9d723f | 16588
HTML/Intermedio/06-imagenes-y-figuras/index.html | a7eb7bc678212f096207f161a7169a80c146b10e | 8456
HTML/Intermedio/07-audio-video-e-integracion/index.html | afd3033a45317714fbc5c4ef2c85f6979fe2ce19 | 7877
HTML/Intermedio/08-tablas-de-datos/index.html | 0ea0b76d92393bc1746f018d5793a0ea5125fbac | 7670
HTML/Intermedio/09-formularios-y-controles/index.html | e934cfe7f4bfa2eaf98a6fda95969bc87a0c7027 | 8402
HTML/Intermedio/10-envio-y-validacion-nativa/index.html | 9337991bda5b313955ff68e30853eb7638808afb | 7890
HTML/Laboratorios/Avanzado/11-lab-acordeon-dialog-y-popover-nativos/index.html | b51089d5ca4d8bdc45074fff97b3b5f00f30f08e | 3638
HTML/Laboratorios/Avanzado/12-lab-recorrido-teclado-y-nombres-accesibles/index.html | 008bf34d0d709ccf53b780e1cb06bf33f011f009 | 3199
HTML/Laboratorios/Avanzado/13-lab-cabecera-seo-y-datos-estructurados/index.html | 6a87d68b6c131ffd6bd22f0d2c0bb2e77a0b8dcf | 3198
HTML/Laboratorios/Avanzado/14-lab-picture-srcset-y-prioridad-de-carga/index.html | 9ec5948c93a1c898d65f64ddc0693ed829ea8ac9 | 3238
HTML/Laboratorios/Avanzado/15-lab-auditoria-final-y-github-pages/index.html | d7193386fe298f0eeded2d292259e8832168fda6 | 3529
HTML/Laboratorios/Fundamentos/01-lab-entorno-vscode-y-live-server/index.html | 9861b3d82582645c6cd8d4b0f242243d7e6c23c6 | 5032
HTML/Laboratorios/Fundamentos/02-lab-documento-html5-valido/index.html | 6636ad27e3b0ae38efcd0f8b90ee87da54899652 | 3598
HTML/Laboratorios/Fundamentos/03-lab-articulo-tecnico-y-glosario/index.html | fcdef565705df58f25b1379e057e60062dd4f2d2 | 3743
HTML/Laboratorios/Fundamentos/04-lab-sitio-multipagina-enlazado/index.html | 5746d3f0959fb52da20416b6e6f3344cb44c59a7 | 3496
HTML/Laboratorios/Fundamentos/05-lab-landing-semantica-accesible/index.html | fb68dc4b3412644533699d465131d0306216ebee | 3620
HTML/Laboratorios/Intermedio/06-lab-optimizacion-y-formatos-de-imagen/index.html | 5fa46db2d3b7d13a98ba8ac389ed61ecd07059b3 | 3395
HTML/Laboratorios/Intermedio/07-lab-medios-locales-y-pistas-vtt/index.html | c6744a395dde37ab6c7664ec21beb84b50b442da | 3416
HTML/Laboratorios/Intermedio/08-lab-tabla-comparativa-con-scope/index.html | f4c4d0e3b5f710d6caae27fa6f7fe1caf9b3a89a | 3528
HTML/Laboratorios/Intermedio/09-lab-encuesta-con-fieldset-y-datalist/index.html | a151494a31b84b599536475b2d012ce3ad15054b | 3325
HTML/Laboratorios/Intermedio/10-lab-inspeccion-get-post-y-restricciones/index.html | a1ef97cd0aa0bc3b835c1c65c5316163e2d1f96a | 3724
HTML/Laboratorios/index.html | 1231536237272ffb009f68e7bd97b773c3b6d49e | 5516
HTML/Proyectos/Avanzado/03-portal-documental-accesible-y-seo/documentacion/01-guia-construccion.md | bdebef9051137351368220dbe66107f05fe3b3da | 406
HTML/Proyectos/Avanzado/03-portal-documental-accesible-y-seo/index.html | 77673895fa99bbcfa019ed5f034bbb70bcd608f0 | 4086
HTML/Proyectos/Avanzado/03-portal-documental-accesible-y-seo/rubrica.json | 0709f610c05892ade218ca6b397987b882238961 | 556
HTML/Proyectos/Avanzado/03-portal-documental-accesible-y-seo/solucion/faq.html | 6218d7f3e77ee1510e20a6e6a1020bf817ae5e3c | 1316
HTML/Proyectos/Avanzado/03-portal-documental-accesible-y-seo/solucion/index.html | f914408abd8efd7a148d55888c12955f913ac844 | 2322
HTML/Proyectos/Avanzado/04-proyecto-integrador-final-html/documentacion/01-guia-construccion.md | d1a0df8da2ebc8fd90448983f2b9bc05fcfe3849 | 2695
HTML/Proyectos/Avanzado/04-proyecto-integrador-final-html/index.html | a3ded46050950cd043eb88fbecb4bc6570927cf2 | 7016
HTML/Proyectos/Avanzado/04-proyecto-integrador-final-html/rubrica.json | 03e518efc6a49f86320f6a42f12d532addeb5a2e | 570
HTML/Proyectos/Avanzado/04-proyecto-integrador-final-html/solucion/catalogo.html | 7c5c104a6c1615564e799dcf51b02ebbb4296a5b | 1743
HTML/Proyectos/Avanzado/04-proyecto-integrador-final-html/solucion/index.html | fb9dc812ce0ea86ab6df0fc6795b262439573e7a | 2801
HTML/Proyectos/Avanzado/04-proyecto-integrador-final-html/solucion/inscripcion.html | 5a62860eb174167c5a0c939fd043f8fe49d0ca93 | 2173
HTML/Proyectos/Avanzado/04-proyecto-integrador-final-html/solucion/multimedia.html | c69d96da03c930a0a5ac5ff2a5efe417958c8052 | 2855
HTML/Proyectos/Fundamentos/01-sitio-informativo-personal/documentacion/01-guia-construccion.md | 833ebaf43dbfa3b941d1812c31c596c9fb4c15f8 | 961
HTML/Proyectos/Fundamentos/01-sitio-informativo-personal/index.html | f3ad22e8f5c02c0b9bbe502e9bd4fb07cd5d1dbe | 5682
HTML/Proyectos/Fundamentos/01-sitio-informativo-personal/rubrica.json | 97f09ffe9ae8e193e7e06cc5b182fef070619783 | 610
HTML/Proyectos/Fundamentos/01-sitio-informativo-personal/solucion/contacto.html | d28c607fb6b9c4587ccd51ad086556b2d63e0a48 | 1245
HTML/Proyectos/Fundamentos/01-sitio-informativo-personal/solucion/index.html | 8cc67c577e439cac0f1bac5eda0570844eb17fd5 | 1339
HTML/Proyectos/Fundamentos/01-sitio-informativo-personal/solucion/trayectoria.html | 1b2c9d89db420a952fd16f0cbb70fe74a69b671c | 1267
HTML/Proyectos/Intermedio/02-portal-academico-multimedia-y-formularios/documentacion/01-guia-construccion.md | 6a2120efb3e840e77be38943d451cb38c3cf3067 | 903
HTML/Proyectos/Intermedio/02-portal-academico-multimedia-y-formularios/index.html | 9738e057a6fa30ec285967bb922360a6f803928d | 5185
HTML/Proyectos/Intermedio/02-portal-academico-multimedia-y-formularios/rubrica.json | 50529a859a9580d187961b6ebe0beb3ea94e76df | 552
HTML/Proyectos/Intermedio/02-portal-academico-multimedia-y-formularios/solucion/clases.html | 6ac38b50a830bdba3334bee20a657fd190c44f46 | 1621
HTML/Proyectos/Intermedio/02-portal-academico-multimedia-y-formularios/solucion/index.html | b730cddd19e02f4ad6597fcbe1a19d09f9165e30 | 1566
HTML/Proyectos/Intermedio/02-portal-academico-multimedia-y-formularios/solucion/inscripcion.html | 0128a725d5a58d49d6f5fede506b96b1f44d4dc2 | 1624
HTML/Proyectos/index.html | fb3c8331a60c474f83fbba31d039ed60f9374947 | 10000
HTML/Proyectos/visor-solucion.html | abe813b0fccd8d2ab6aab2ca3221f86260142e6c | 3853
HTML/Proyectos/visor-solucion.js | 969e3796b27f0e22c72c052090d7d22ce47456ad | 19886
HTML/README.md | 484ce6965886b0a85a012e3a5472cd6d23e627b5 | 2201
HTML/Recursos/Media/diagrama-compacto.svg | 6c8c46e54ebfd71d3c54d2e6bd53263944fa2ba9 | 472
HTML/Recursos/Media/dos-tonos.wav | 76cb822a31fd05946212c15e99b11dcfb43f3e14 | 32044
HTML/Recursos/Media/ejemplo-diagrama.svg | 771d5bd2e7bfcf7c68cc49491fb74f0e872ad9ce | 1776
HTML/Recursos/Media/flores-es.vtt | 5616674e5e680bf4ca244979a6de46e23ff0b508 | 63
HTML/Recursos/Media/flores.mp4 | ab6a6e17767898634b95bd417303e91d0e2f3859 | 132
HTML/Recursos/Media/subtitulos-es.vtt | 905c4fb7419760985abca17f34022e9449922b65 | 223
HTML/index.html | da59493558fbd8a126a80f56a6e631309155f8f6 | 36275
JAVASCRIPT/Avanzado/01. Modo Estricto/app.js | 8c387d2b612b119e1aff7e0a36c0582d143db3b7 | 37585
JAVASCRIPT/Avanzado/01. Modo Estricto/index.html | c00b6b29fe1d2b09c74c34c65c4de5fae98c129e | 58392
JAVASCRIPT/Avanzado/01. Modo Estricto/main.js | bc115c0776fe3468ea96335033dc77c949a5e7fe | 20502
JAVASCRIPT/Avanzado/02. Operador Ternario/app.js | 3d50823e211d316fdf818c8f0128dacdd957be89 | 36825
JAVASCRIPT/Avanzado/02. Operador Ternario/index.html | 83cc8d58137473b7c40d6363960cc6d3fd67aa3f | 61489
JAVASCRIPT/Avanzado/02. Operador Ternario/main.js | 1d42bf5bdb0cd389710fb116ac2f572149f85e45 | 18915
JAVASCRIPT/Avanzado/03. Funciones Flecha/app.js | b639db3dee5ab8b5f872dedf87fa1101de9df410 | 43571
JAVASCRIPT/Avanzado/03. Funciones Flecha/index.html | b5dd99a72de8201770a8ffd9c653238efe5847fd | 68043
JAVASCRIPT/Avanzado/03. Funciones Flecha/main.js | f4e054354c41bd35901b92a970a2c24aa8adb5fd | 27570
JAVASCRIPT/Avanzado/04. Prototipos/app.js | aafeb07324217acefdc915401cde5bbad8d4a300 | 46469
JAVASCRIPT/Avanzado/04. Prototipos/index.html | d68fe164b72a8a58ad9f20ea355874860bd8aaaf | 66726
JAVASCRIPT/Avanzado/04. Prototipos/main.js | ba34bd988f66f390525840c3942479fa66a78980 | 7182
JAVASCRIPT/Avanzado/05. Memoization/app.js | 0553a151aa61a7c6d8dcdaf4eec5499613f675bb | 16906
JAVASCRIPT/Avanzado/05. Memoization/index.html | f83c8e9de52872c26a6a03c45cbc4a683bec9294 | 31280
JAVASCRIPT/Avanzado/05. Memoization/main.js | 3d75559214c62437127cfaa37541d4963c5310e9 | 9753
JAVASCRIPT/Avanzado/06. Objeto Date/app.js | 02d6e2c765a8ff08882033f751aa63937008b69c | 39989
JAVASCRIPT/Avanzado/06. Objeto Date/index.html | 9b53b62e9df3a9c1a0548435d40d8d127c7a81dd | 64844
JAVASCRIPT/Avanzado/06. Objeto Date/main.js | 04bf48cde890e4e7e1c8d9beea3b96b110c0323c | 20095
JAVASCRIPT/Avanzado/07. Objeto Screen/app.js | 236d7e5026fbd9b50a89e57b6f60890d33f74870 | 4478
JAVASCRIPT/Avanzado/07. Objeto Screen/index.html | 672b29db541c641dfe1b9d6d439589ef0ea9bb97 | 21950
JAVASCRIPT/Avanzado/07. Objeto Screen/main.js | a7dd723b3d889df28b3bb8c2fb240dde8cb22b1c | 2612
JAVASCRIPT/Avanzado/08. Navigator/app.js | 0f6b2f4cc7ec5c3076397db79e1ae0df7a34f5ff | 17107
JAVASCRIPT/Avanzado/08. Navigator/index.html | 2132090138091018e49245f45baf3861faf5cf6e | 38633
JAVASCRIPT/Avanzado/08. Navigator/main.js | 2f20a5e385281dd9014375583177f0948a54cb21 | 10395
JAVASCRIPT/Avanzado/09. Matchmedia/app.js | b2adea45d6c15acf63f733b5dbbe53fbe714d05d | 23895
JAVASCRIPT/Avanzado/09. Matchmedia/index.html | dada783cb2d484529d139e9c336a14ace24e064a | 47750
JAVASCRIPT/Avanzado/09. Matchmedia/main.js | a33845f5c7a1731c0f3f9fab8583f6a9689fa84e | 18553
JAVASCRIPT/Avanzado/10. Visibility Change/app.js | 66dc23fe1ee363ac3e14f07f82984fe388ceff20 | 18438
JAVASCRIPT/Avanzado/10. Visibility Change/index.html | 778a108f9dbd8322372efd362c11cf290acaba99 | 39046
JAVASCRIPT/Avanzado/10. Visibility Change/main.js | afbc42389f62dad57ca62319556eb3c718f4ff00 | 12679
JAVASCRIPT/Avanzado/11. Historial/app.js | 3987d9539820ef2437f2260678d525dc75dce77f | 65196
JAVASCRIPT/Avanzado/11. Historial/index.html | 44833979dd0a74aabd7ec2b6f52e27b9958c57d4 | 64173
JAVASCRIPT/Avanzado/11. Historial/main.js | 8d0b364a49764bc0c924a71dc8af055bb558e7be | 47622
JAVASCRIPT/Avanzado/12. Geolocalization/app.js | c3ca707a2898d533c9fe7008563b5daf4c52f1a7 | 54211
JAVASCRIPT/Avanzado/12. Geolocalization/index.html | c6e342d00f793d784a6a994ae8f5daafb6aa88db | 68404
JAVASCRIPT/Avanzado/12. Geolocalization/main.js | b88fdb4f4ef7a6f5ff30c4d173c8862758b8bc1a | 31100
JAVASCRIPT/Avanzado/13. Drag & Drop/app.js | bad05f01611e1aa3a1f6f8346d73dceda196104b | 62919
JAVASCRIPT/Avanzado/13. Drag & Drop/index.html | 15d05d9f31e3e9450d7e1f86d331e55e2dbd9b37 | 71904
JAVASCRIPT/Avanzado/13. Drag & Drop/main.js | 4d0a66d396d006661cbe145b1031cc693d3dbaa9 | 29924
JAVASCRIPT/Avanzado/14. File Reader/app.js | aaa2da05d558de3fe6fd6ae8b4968819b66a7f6b | 78259
JAVASCRIPT/Avanzado/14. File Reader/index.html | f447faf5ee46f275ed5e6cbd0e323e6a216e85c6 | 61221
JAVASCRIPT/Avanzado/14. File Reader/main.js | bec7de672e1d22fce7798ebf4bface6cf6df1947 | 51813
JAVASCRIPT/Avanzado/15. Canvas/app.js | 0dfc4870a07e799ec2b6656944dd50dbebb32ece | 15586
JAVASCRIPT/Avanzado/15. Canvas/index.html | 28ab859944543069175143a8d96d1409137fa1d0 | 22337
JAVASCRIPT/Avanzado/15. Canvas/main.js | 74280fa9d556e815be9869f67322e65f188d1264 | 8949
JAVASCRIPT/Avanzado/16. Local Storage/app.js | 06b1674d9da65332756a0409c1ce703fb16d5e3e | 40246
JAVASCRIPT/Avanzado/16. Local Storage/index.html | 4eb2606fd31a7e82a05dc564b0435f33c34cde19 | 65030
JAVASCRIPT/Avanzado/16. Local Storage/main.js | 313ce91b4eb7e2a99df3e6fd14d319f23d268295 | 24011
JAVASCRIPT/Avanzado/17. Cookies/app.js | 47941c0ca29d3c8fc2c19c36910da14642220102 | 7084
JAVASCRIPT/Avanzado/17. Cookies/index.html | ce00b75d0207a18a321154bb0bb0294d397aa6a5 | 26110
JAVASCRIPT/Avanzado/17. Cookies/main.js | 954933542b7c2f550a61fe6ba37aa8cf39dccb48 | 3901
JAVASCRIPT/Avanzado/18. IndexedDB/app.js | efd64e7563b7913eacec645640308da3db316bd7 | 17354
JAVASCRIPT/Avanzado/18. IndexedDB/index.html | 1def67f18e0ec31c49eba1e256d11de0d8cd151b | 38798
JAVASCRIPT/Avanzado/18. IndexedDB/main.js | 8558d2ff8a39173b61a0742a6c6d4ddb5b59f724 | 32932
JAVASCRIPT/Avanzado/19. Intersection Observer/app.js | 3d8ff52b94bc25d03afbbddf5767566cca5a1bb5 | 18496
JAVASCRIPT/Avanzado/19. Intersection Observer/index.html | 53bfc1e1078d5e907b7290cbe7cf6b064fed0e8c | 46216
JAVASCRIPT/Avanzado/19. Intersection Observer/main.js | 42facd2b5b5de7db737b62cd15a93dc1d39f4bcd | 19373
JAVASCRIPT/Avanzado/20. Apis/app.js | e02754929c29e0844b6e6e89d395fd3587cf642a | 43694
JAVASCRIPT/Avanzado/20. Apis/index.html | 61fec5cfaac46d12fb75cd9564c9f5bccce9f4a2 | 64543
JAVASCRIPT/Avanzado/20. Apis/main.js | f492f8925c11a37cd18874afac966196309f0209 | 26377
JAVASCRIPT/Avanzado/21. Cache/app.js | bfc9ddf9552851a9a43cfaa0956c1b007c35449b | 16635
JAVASCRIPT/Avanzado/21. Cache/index.html | b233b189d88e56d6cc1ef2de3763e6b2a1ee346a | 29800
JAVASCRIPT/Avanzado/21. Cache/main.js | 3f13f035b87dc69a015611a8f2232e2b69856f63 | 5063
JAVASCRIPT/Avanzado/22. Notifications/app.js | 83eb58522b16b4c88930d186f667a406a115611e | 15759
JAVASCRIPT/Avanzado/22. Notifications/index.html | cfcf01795aa8a8add14711f9616bdf74ebc42b3b | 38719
JAVASCRIPT/Avanzado/22. Notifications/main.js | c73b212eb50063e45866fcf648a239ca1da5c392 | 11235
JAVASCRIPT/Avanzado/23. Web Workers/app.js | c6bb8a251b60b323cc78f92e491862a9c50e7274 | 17838
JAVASCRIPT/Avanzado/23. Web Workers/index.html | b03447b42dd68d2acb3eda82c30feb908d93a2ec | 35962
JAVASCRIPT/Avanzado/23. Web Workers/main.js | cdd11bb40d5aec63e404ce00fd8d3d7911a30175 | 17502
JAVASCRIPT/Avanzado/23. Web Workers/worker.js | 9dbc9a391173351cf91461503735e2737fab8e05 | 1188
JAVASCRIPT/Avanzado/24. Service Workers/app.js | 94a541c28e2798d841804c47e69a961b0b699745 | 13784
JAVASCRIPT/Avanzado/24. Service Workers/index.html | d7824daa0017db96776877dfa8fa5c2a64230982 | 29045
JAVASCRIPT/Avanzado/24. Service Workers/main.js | 7748730df54c87366072a2711e1710d0bc665070 | 5168
JAVASCRIPT/Avanzado/24. Service Workers/sw.js | 67d7bec72ec6c69dc71be2852ce067c5105b2b15 | 3481
JAVASCRIPT/Documentacion/apuntes/Avanzado/APIS MODERNAS Y SEGURIDAD.md | 3b5b17dc9406da4b42a96688b75318eb04ef091e | 1392
JAVASCRIPT/Documentacion/apuntes/Avanzado/APIs.md | c20ad8a749554e4b210e6c9df86f17c1aea394e0 | 13992
JAVASCRIPT/Documentacion/apuntes/Avanzado/CACHE.md | c867107773bae5ae4be84253babb68c136bfd8c9 | 17937
JAVASCRIPT/Documentacion/apuntes/Avanzado/CANVAS.md | 8e66f6338ecefdcb4f591da8d94ae065ac27a7df | 16215
JAVASCRIPT/Documentacion/apuntes/Avanzado/COOKIES.md | 59336825917bcc257361f526d0c85e403f65d365 | 8997
JAVASCRIPT/Documentacion/apuntes/Avanzado/DRAG & DROP.md | 9142157670b0393e91e3df84a9af47896fd0d289 | 15020
JAVASCRIPT/Documentacion/apuntes/Avanzado/FILE READER.md | cbbdce6310b69e49ee6fb109c9746a43b0c4dedc | 5440
JAVASCRIPT/Documentacion/apuntes/Avanzado/FUNCIONES FLECHA.md | 949d297ddcc8cb2999c95e1e094ff89da24e50db | 24795
JAVASCRIPT/Documentacion/apuntes/Avanzado/GEOLOCALIZACIÓN.md | ff44d42e13021bbbce20988f4b1762eea2ab6fd5 | 15678
JAVASCRIPT/Documentacion/apuntes/Avanzado/HISTORIAL.md | 4df3b34a32ca50525793d70da47644cfa5b95e95 | 17694
JAVASCRIPT/Documentacion/apuntes/Avanzado/INDEXEDDB.md | d424623c91ae4d813a7d76ac0bf2a68baa69d8b3 | 15114
JAVASCRIPT/Documentacion/apuntes/Avanzado/INTERSECTION OBSERVER.md | 2ee5f6f7f9d2392bc8782f589b7efc5e81969ad1 | 14875
JAVASCRIPT/Documentacion/apuntes/Avanzado/LOCALSTORAGE.md | cf809735a7521a999050b0660241ecae29e9c00a | 15424
JAVASCRIPT/Documentacion/apuntes/Avanzado/MATCHMEDIA.md | ecdad130f3ba6346ace538b2eda6245b9c7e6cae | 15312
JAVASCRIPT/Documentacion/apuntes/Avanzado/MEMOIZATION.md | 6775ac6ada916197e3add8eaf302a7ba62c6fa0b | 11338
JAVASCRIPT/Documentacion/apuntes/Avanzado/MODO ESTRICTO.md | 76239a4d3ffca10cb11e8b769f619d49fbc1cee6 | 37390
JAVASCRIPT/Documentacion/apuntes/Avanzado/NOTIFICATIONS.md | ac762bb30cc54c2e67bc30492ce7ec4ac8496d96 | 15158
JAVASCRIPT/Documentacion/apuntes/Avanzado/OBJETO DATE.md | 54b90c78607cae0d36544152f2720714ffe0f5a5 | 12467
JAVASCRIPT/Documentacion/apuntes/Avanzado/OBJETO NAVIGATOR.md | e07cfb6675a167f3c38d643255599c70f0b61cae | 22788
JAVASCRIPT/Documentacion/apuntes/Avanzado/OBJETO SCREEN.md | b06054344fbde448ad723b6ecc9265faa7c104ef | 7292
JAVASCRIPT/Documentacion/apuntes/Avanzado/OPERADOR TERNARIO.md | 917dd744c2dc0db368d93265f86b05ace27fb950 | 8213
JAVASCRIPT/Documentacion/apuntes/Avanzado/PROTOTIPOS.md | 6fb003a4e7f400c57efd9cd81892c28bf82f109d | 16244
JAVASCRIPT/Documentacion/apuntes/Avanzado/SERVICE WORKERS.md | 0b1d1c6f131e000a78862e07982fef12cb315fc7 | 18873
JAVASCRIPT/Documentacion/apuntes/Avanzado/VISIBILITY CHANGE.md | fdcea9415a16f685ff34a67912eaf7fa92f77ce6 | 13557
JAVASCRIPT/Documentacion/apuntes/Avanzado/WEB WORKERS.md | 01fb9813c0bcc77658a4cdad5999b7c364532a64 | 19350
JAVASCRIPT/Documentacion/apuntes/FOR.md | 2811a8ba72ce908ec7e6cfea67dd09d9a842e389 | 757
JAVASCRIPT/Documentacion/apuntes/Fundamentos/ARRAYS.md | 6105abe43fee9b480dc460ab9bccf2d6f6b7736d | 5639
JAVASCRIPT/Documentacion/apuntes/Fundamentos/ARRAYS_METHODS.md | 5ead322552db9b17d6a01123700c4d99601a56db | 7380
JAVASCRIPT/Documentacion/apuntes/Fundamentos/BUCLES.md | 732e14bcd273ed061d98d5167138f4a19a5265a9 | 6175
JAVASCRIPT/Documentacion/apuntes/Fundamentos/CADENAS.md | f50460d79d6838bf2823b0c4ea77ae198dd65bb7 | 4823
JAVASCRIPT/Documentacion/apuntes/Fundamentos/CONCATENACION.md | 30e65df612cb0b0175b31b74e6f2464199e57fe9 | 5184
JAVASCRIPT/Documentacion/apuntes/Fundamentos/CONDICIONALES.md | 1c3f7fd7ee24fe2131e22af2f69db78795ad1f4c | 4905
JAVASCRIPT/Documentacion/apuntes/Fundamentos/CONSOLE.LOG.md | d81d269168d0c3b93ba8c098f36d4df0ebb61ef5 | 4987
JAVASCRIPT/Documentacion/apuntes/Fundamentos/DOM.md | f4c9aedf5aefc39f4daf46dd6d67aa11784a9261 | 36774
JAVASCRIPT/Documentacion/apuntes/Fundamentos/FUNCIONES.md | 2911146f91007494d0a0f0a31c49b5a47d43dafd | 5465
JAVASCRIPT/Documentacion/apuntes/Fundamentos/MATH.md | 01022ec904d1595c134bef258f03eda63eb6cc26 | 5295
JAVASCRIPT/Documentacion/apuntes/Fundamentos/METODOS DE CADENA.md | 5ea42313d11e4ae98c514db7eff1b448085c9f5b | 5944
JAVASCRIPT/Documentacion/apuntes/Fundamentos/OBJETOS Y DESESTRUCTURACION.md | 773a2369416779f21e8eae2f77b870b235b745e7 | 1296
JAVASCRIPT/Documentacion/apuntes/Fundamentos/OPERADORES.md | d9cef3b9250650449a3babc3e74c558ab28b1158 | 7042
JAVASCRIPT/Documentacion/apuntes/Fundamentos/POO.md | b996fd0ea2b40767369a0bddce7dd941aa5f2fd3 | 5787
JAVASCRIPT/Documentacion/apuntes/Fundamentos/VARIABLES.md | 4d1fba593ae6e37958948f0cf1bc641a59d7a488 | 9224
JAVASCRIPT/Documentacion/apuntes/Intermedio/AJAX.md | 1aa99a087713c8cc407530372a7f5e5ab5f9de8d | 16285
JAVASCRIPT/Documentacion/apuntes/Intermedio/ASYNC Y AWAIT.md | b3e9cd9d1d7723c9aa91595d586808908a7337ec | 11580
JAVASCRIPT/Documentacion/apuntes/Intermedio/AXIOS.md | 48d9fb643d73a0013d045f2c953a220e1f572a42 | 17932
JAVASCRIPT/Documentacion/apuntes/Intermedio/CALLBACKS.md | 186befab3215b194cd9e3ad43a02356709c8a5b3 | 10647
JAVASCRIPT/Documentacion/apuntes/Intermedio/CODIGO OBSOLETO.md | f800a194efedd5bfc90a6999138b24a18c500789 | 11625
JAVASCRIPT/Documentacion/apuntes/Intermedio/CONTROL DE FLUJO.md | f6dcf8bb35eeae79669d9608791fd9df40e4e220 | 10268
JAVASCRIPT/Documentacion/apuntes/Intermedio/DATOS ESTRUCTURADOS (JSON).md | 946a4cd4c3f3cfd404aea977b65fd2b90ab8a74c | 13304
JAVASCRIPT/Documentacion/apuntes/Intermedio/EVENTOS.md | 8ba8c12f03c713ad9bb2ac2dd53f8fa2b7607fe0 | 12485
JAVASCRIPT/Documentacion/apuntes/Intermedio/EXCEPCIONES.md | 33b8ee4e410622a128142578144c46f32147b98d | 9542
JAVASCRIPT/Documentacion/apuntes/Intermedio/EXPRESIONES REGULARES.md | 8066b64a7fc98bd1716cd06ddbddcf8fba609474 | 5780
JAVASCRIPT/Documentacion/apuntes/Intermedio/FETCH.md | 52207767f224cc52d9376806b6549d89ebaa8140 | 18340
JAVASCRIPT/Documentacion/apuntes/Intermedio/LOCATION.md | d4f6de63190b0976b2ddc9f74b05456bd79939c1 | 9751
JAVASCRIPT/Documentacion/apuntes/Intermedio/MODULOS ES Y ESTADO.md | f36c86ca3442502cd24ef28f1d1573386f4da483 | 1541
JAVASCRIPT/Documentacion/apuntes/Intermedio/OBJETOS BARPROP.md | ea5fd5d31c1144cca583f85e14f319d38e59bced | 10612
JAVASCRIPT/Documentacion/apuntes/Intermedio/PESTAÑA APPLICATION.md | 938b355535fed7db03ed1d2b878a0316b3b9bbf5 | 12207
JAVASCRIPT/Documentacion/apuntes/Intermedio/PESTAÑA CONSOLA.md | de1509ad85c14968f2fa0501f15210fcb7ad4a32 | 11732
JAVASCRIPT/Documentacion/apuntes/Intermedio/PESTAÑA ELEMENTS.md | b2b6dc39ae86473e9a86495a26cf1c1271b7508e | 19865
JAVASCRIPT/Documentacion/apuntes/Intermedio/PESTAÑA NETWORK.md | 385f881ec5f6a73b1c2b8ae824dcb456cecc6406 | 11956
JAVASCRIPT/Documentacion/apuntes/Intermedio/PESTAÑA SOURCES.md | c781ea9ce26861825d584bed14da62abcee87c38 | 13663
JAVASCRIPT/Documentacion/apuntes/Intermedio/PESTAÑA TIMELINE.md | cf32f0e7c1952dba0237ef206a4e73ab61ab693a | 12305
JAVASCRIPT/Documentacion/apuntes/Intermedio/PETICIONES HTTP.md | 474976e1f475e9713677ac4ed4f9f7fdcf209556 | 14370
JAVASCRIPT/Documentacion/apuntes/Intermedio/PROMESAS.md | 9d8d27db4a0cc78011e6f51d3f7f16b55e78d5b5 | 15720
JAVASCRIPT/Documentacion/apuntes/Intermedio/RESIZE Y MOVE.md | 2ca882a6a57971307974c802aca06193e150454e | 10668
JAVASCRIPT/Documentacion/apuntes/Intermedio/SCREEN Y SCROLL.md | cbc42b27325086c566103001b3189c46d8df9ae6 | 12745
JAVASCRIPT/Documentacion/apuntes/Intermedio/SWITCH.md | 332bb5f474f1566e016234c5d914620efc67c38e | 11609
JAVASCRIPT/Documentacion/apuntes/Intermedio/TESTING Y ARQUITECTURA.md | ad68e63ede65331a08331aba9b7d3a76cf7f1b87 | 1287
JAVASCRIPT/Documentacion/apuntes/Intermedio/TRY-CATCH.md | cd79ba6ebf07c1ca4a45dc872926f7b6b096619c | 10898
JAVASCRIPT/Documentacion/apuntes/Intermedio/WINDOW.md | 69f6876c184fc211141e96862d866e7090e83b54 | 10783
JAVASCRIPT/Documentacion/apuntes/TEMPORIZADORES.md | c83f0921e8560aebe45282e86254304c2a8d6ed3 | 1058
JAVASCRIPT/Documentacion/docs-data.js | 60df8e592237949427a732ffd4d25fdd0b7ad6e6 | 906562
JAVASCRIPT/Documentacion/index.html | 318b765bc9d5ef764fc47fdec0012585024c07b9 | 3430
JAVASCRIPT/Ejercicios/Avanzado/Drag & Drop File Reader/index.html | 174a1b37a0f0cbb2ecc2faf5f92da5ce2960c95d | 2568
JAVASCRIPT/Ejercicios/Avanzado/Drag & Drop File Reader/main.js | d198d0abc8c9479c45b7f433071fe95b1720f051 | 16398
JAVASCRIPT/Ejercicios/Avanzado/Drag & Drop File Reader/style.css | 12e4b26b2a87569e519ff5b4b5170428da96eeb9 | 20323
JAVASCRIPT/Ejercicios/Avanzado/Galeria Dinamica/index.html | 8a9c18a4cbd527ca227cdad80eb0751b50c83c10 | 4891
JAVASCRIPT/Ejercicios/Avanzado/Galeria Dinamica/main.js | 71a427e251312ede4e8a54d4a4c2af472d033580 | 24106
JAVASCRIPT/Ejercicios/Avanzado/Galeria Dinamica/style.css | c7a293cdc3d020e39e0f0eeb5605a338c8d0816b | 32613
JAVASCRIPT/Ejercicios/Avanzado/IndexedDB/index.html | a06816ad047788d7bb2c7134c43a64e6e06c0d4a | 2563
JAVASCRIPT/Ejercicios/Avanzado/IndexedDB/main.js | 0cef87094d5835a0cabbf68b172da3bf7cd57648 | 16652
JAVASCRIPT/Ejercicios/Avanzado/IndexedDB/style.css | 669c23fc3c787ad3ea6910625a8f9bb4334d0b90 | 14069
JAVASCRIPT/Ejercicios/Avanzado/Intersection Objects Lazyload/index.html | d004617818116423a8a4a0235bc1bdd16aeaf79a | 1977
JAVASCRIPT/Ejercicios/Avanzado/Intersection Objects Lazyload/informacion.txt | 864d14f0d3e4b461b869c707079b407a2e0a2f92 | 33973
JAVASCRIPT/Ejercicios/Avanzado/Intersection Objects Lazyload/main.js | a5dec722ebdcdbb2d6adee0f6e922e75ac7ac0f4 | 8474
JAVASCRIPT/Ejercicios/Avanzado/Intersection Objects Lazyload/style.css | 0ea2335aca55a3d42dc642a70cedd5b370ee59c0 | 10934
JAVASCRIPT/Ejercicios/Avanzado/Local Storage/index.html | 33381b9a409a3832cd97cabe6df7b9028b819555 | 2803
JAVASCRIPT/Ejercicios/Avanzado/Local Storage/main.js | 5856dfbf59d4aa9940d35922048afb614a4aea5e | 9526
JAVASCRIPT/Ejercicios/Avanzado/Local Storage/style.css | ac3e72e61cc9c959365ca50ae1f6219c266815b4 | 14216
JAVASCRIPT/Ejercicios/Avanzado/Reloj/index.html | e4c73b8bb8531f2a54e5377c11a94f07eebf4341 | 3247
JAVASCRIPT/Ejercicios/Avanzado/Reloj/main.js | db69cd8e97b99697f36990ffbd54067d0189bf98 | 3722
JAVASCRIPT/Ejercicios/Avanzado/Reloj/style.css | c73336610f77a6634e37d5c12235fc2cc1da8399 | 17614
JAVASCRIPT/Ejercicios/Avanzado/Texturizador/img/textura1.jpg | 0bdc802668e8c479e8f9bf867d1b786daa08d52b | 47422
JAVASCRIPT/Ejercicios/Avanzado/Texturizador/img/textura2.jpg | cbed6363ef6eb9b050123959e7984908228f5d21 | 15074
JAVASCRIPT/Ejercicios/Avanzado/Texturizador/img/textura3.jpg | d8146fa3eb3f9abb095c651431886e3f80b47980 | 124328
JAVASCRIPT/Ejercicios/Avanzado/Texturizador/img/textura4.svg | bed71cff9cff9a71583f54f38910beb7047abdb5 | 543
JAVASCRIPT/Ejercicios/Avanzado/Texturizador/img/textura5.svg | 51f59714be46d0327e279a4576c4bfa472e871cb | 508
JAVASCRIPT/Ejercicios/Avanzado/Texturizador/img/textura6.svg | 240739e81c4539c298c90311a1b9ebe58620d47f | 501
JAVASCRIPT/Ejercicios/Avanzado/Texturizador/img/textura7.svg | 5faba01abef901250347cf62aa52f767839ccd18 | 530
JAVASCRIPT/Ejercicios/Avanzado/Texturizador/img/textura8.svg | f45934e786b39b3e39863461172954a99fcc57a4 | 697
JAVASCRIPT/Ejercicios/Avanzado/Texturizador/index.html | da9e21cae496f5308f88697c6928bec31952e011 | 3360
JAVASCRIPT/Ejercicios/Avanzado/Texturizador/main.js | e4d6b99fb1489030a6512616eddf056841dcc98f | 8362
JAVASCRIPT/Ejercicios/Avanzado/Texturizador/style.css | 30af2a9c7a7f46898fcfdd324d655a3dd42974b5 | 20998
JAVASCRIPT/Ejercicios/Avanzado/Uso de Cookies/index.html | 57394d2c6c7ce9a8d047fb0b53dc3e18eaf956d3 | 3643
JAVASCRIPT/Ejercicios/Avanzado/Uso de Cookies/main.js | 6904024ba0a79d7bf529619508a95c13f1dd22f2 | 7338
JAVASCRIPT/Ejercicios/Avanzado/Uso de Cookies/style.css | 1e29132068263769a39985a275c2ae049106826e | 9973
JAVASCRIPT/Ejercicios/Avanzado/Web Paint/index.html | 35d1bfe86c9d83af6c820e8076ec5746aad62e89 | 5167
JAVASCRIPT/Ejercicios/Avanzado/Web Paint/main.js | 22d84f62931e5960a300be5c00afa84aa53ff763 | 12103
JAVASCRIPT/Ejercicios/Avanzado/Web Paint/style.css | 2ac6a030ec4844d724523e43d0aca769a84b0f83 | 8295
JAVASCRIPT/Ejercicios/Fundamentos/1 Helados y Precios/index.html | 6da4d63af158cc13f43b9971dc0b7c780a6c1cab | 3343
JAVASCRIPT/Ejercicios/Fundamentos/1 Helados y Precios/main.js | 38b20ec77b07799620b8a5984a1f20d6baba2280 | 2399
JAVASCRIPT/Ejercicios/Fundamentos/10 Nota Final Consola/index.html | 772b6576b2b1d352cdc76f206749b90506b762fb | 3068
JAVASCRIPT/Ejercicios/Fundamentos/10 Nota Final Consola/main.js | 817711572b1f4911886911275c7de96f928c3601 | 5269
JAVASCRIPT/Ejercicios/Fundamentos/11 Ordenar Tareas/index.html | 2e6607fd9a0c84b2c35baa92bedabf074ddbd6b4 | 3033
JAVASCRIPT/Ejercicios/Fundamentos/11 Ordenar Tareas/main.js | fd3806e0a9e7fe55fd655b21a788fa2c1774216e | 2883
JAVASCRIPT/Ejercicios/Fundamentos/12 La LLave Correcta/index.html | 3ca90dba129084588d09b3e0de84ecde0d726b92 | 3036
JAVASCRIPT/Ejercicios/Fundamentos/12 La LLave Correcta/llave.jpg | a543b507dd8a9d0c6a1a3f2834cdfaf7f6dd50f7 | 4916
JAVASCRIPT/Ejercicios/Fundamentos/12 La LLave Correcta/main.js | d4dc2c473dfc3f6297ff3980a8b83458059ea460 | 4862
JAVASCRIPT/Ejercicios/Fundamentos/12 La LLave Correcta/solucion.html | 8cd5f0b265949d1df66aacac3c341b05612a81f6 | 1465
JAVASCRIPT/Ejercicios/Fundamentos/2 Fiesta y Entrada/index.html | 4ee71efdcf713e61063575db96e086dbbb6cdeab | 2508
JAVASCRIPT/Ejercicios/Fundamentos/2 Fiesta y Entrada/main.js | 400a0c4f5d2ba2d16baf8f2cbb468dbe14dc5945 | 1591
JAVASCRIPT/Ejercicios/Fundamentos/3 Asistencia/index.html | 1acb38e4f4f049f0b56804e339bb811a5a9f992d | 3236
JAVASCRIPT/Ejercicios/Fundamentos/3 Asistencia/main.js | c4df401daf6a298b2fb9c40fa0fad9c1e3399526 | 2210
JAVASCRIPT/Ejercicios/Fundamentos/4 Calculadora Básica/index.html | b8a45519d128299f4703db07f593ee3a98246443 | 2588
JAVASCRIPT/Ejercicios/Fundamentos/4 Calculadora Básica/main.js | 0823401c648f936845c7551f044ba6cdb6b92cc3 | 2520
JAVASCRIPT/Ejercicios/Fundamentos/5 Celular Nuevo/index.html | 6b4ba7fe6737a7305c66b8d33095014fbe04493b | 4985
JAVASCRIPT/Ejercicios/Fundamentos/5 Celular Nuevo/main.js | 9f59082b5edd9b76a08e6273053f06fbca54e745 | 5305
JAVASCRIPT/Ejercicios/Fundamentos/6 Apps Celular Nuevo/index.html | 158e99054d3a00f870cbe0f767393ac34d375cd3 | 3216
JAVASCRIPT/Ejercicios/Fundamentos/6 Apps Celular Nuevo/main.js | 4de9f9f4f7405950f00f6a4a232c24e6ed142ce7 | 3207
JAVASCRIPT/Ejercicios/Fundamentos/7 Calculadora Avanzada/index.html | 4962c5b6651f22569ed061c965d42a02896467ed | 2711
JAVASCRIPT/Ejercicios/Fundamentos/7 Calculadora Avanzada/main.js | 7a9803345c1988c09225e11697f897b0edb06523 | 4972
JAVASCRIPT/Ejercicios/Fundamentos/8 Materias y Profesores/index.html | 512d164dc9010f9b659ab1ed6674d28fd12aef8e | 4070
JAVASCRIPT/Ejercicios/Fundamentos/8 Materias y Profesores/main.js | f3397b32db01354bacfad020416aa53e3b771d48 | 7201
JAVASCRIPT/Ejercicios/Fundamentos/9 Inscripción de Materias/index.html | 972d009e2168ccf0b2cd5fab75b182f6d49c642e | 3982
JAVASCRIPT/Ejercicios/Fundamentos/9 Inscripción de Materias/main.js | 11a124b00813d3d6a3836efe1d9e2bae4cc6382f | 5788
JAVASCRIPT/Ejercicios/Intermedio/1 Comprar Computador/index.html | 26b2a11c3fc74719f18a980556ebf17ab0e8740d | 2543
JAVASCRIPT/Ejercicios/Intermedio/1 Comprar Computador/main.js | 94ea5a98cafb6b2aac5c5849086905bcfb894cda | 1932
JAVASCRIPT/Ejercicios/Intermedio/2 Mostrar Datos Web/index.html | 028e8f4c3c5f086406d0dc1c4ca686c10951f350 | 2729
JAVASCRIPT/Ejercicios/Intermedio/2 Mostrar Datos Web/main.js | 9e2823bdc48d1151e0d44cd29d6f84ac31c500ed | 679
JAVASCRIPT/Ejercicios/Intermedio/3 Materia Pendiente/index.html | 9a60716868775c2182ac8740117a8517367b3393 | 3996
JAVASCRIPT/Ejercicios/Intermedio/3 Materia Pendiente/main.js | 5e6d17ca76db17ae0c042f5b69af7c6882599a55 | 1618
JAVASCRIPT/Ejercicios/Intermedio/4 Recuperacion de Materia por Docente/index.html | 43f97b65fbb0302c31ae4b239a4505a86327569b | 3964
JAVASCRIPT/Ejercicios/Intermedio/4 Recuperacion de Materia por Docente/main.js | 33ee0dc83a99c09b91b6361f8bddb7dabc68aa5a | 3332
JAVASCRIPT/Ejercicios/Intermedio/5 Promedio de Notas Corrección/index.html | 4736dbbb388aa665514954758e0bebc3e70468aa | 4581
JAVASCRIPT/Ejercicios/Intermedio/5 Promedio de Notas Corrección/main.js | 9a725f63ab9ab8510fa8b60de3d9c5fb0bf5e3e5 | 6421
JAVASCRIPT/Ejercicios/Intermedio/6 Metodos de Arrays e Inmutabilidad/index.html | 6fe8434c4619c576bac9fb6202541b910a22b00e | 5250
JAVASCRIPT/Ejercicios/Intermedio/6 Notas de Cofla/index.html | 7be48757c729c32b2cb8d02b6a75435a236863f3 | 4219
JAVASCRIPT/Ejercicios/Intermedio/6 Notas de Cofla/main.js | b398ca4bf0dcbfcee2ef25820c80160aadc559d7 | 5109
JAVASCRIPT/Ejercicios/Intermedio/7 Compañeros de Cofla Htdocs/index.html | fdd773bf81d660bbf520625d9b2a48bed5026bda | 4984
JAVASCRIPT/Ejercicios/Intermedio/7 Compañeros de Cofla Htdocs/informacion.txt | f998eae5e26ff60ec0315745a5921fa0627dbb36 | 49
JAVASCRIPT/Ejercicios/Intermedio/7 Compañeros de Cofla Htdocs/main.js | b369873577e300c2710d938abdd5502cab4a98c3 | 2996
JAVASCRIPT/Ejercicios/Intermedio/7 Delegacion de Eventos y Closest/index.html | 4f8ebe0899b4490365a85a456b0bd68ff1f875ba | 5902
JAVASCRIPT/Ejercicios/Intermedio/8 Fetch y Estados de UI/index.html | afe7a357ff3ff117e359f6b54902e21f9edda068 | 6262
JAVASCRIPT/Ejercicios/index.html | 7264c0af79884e2d40645578d147216f36c801ab | 22332
JAVASCRIPT/Evaluaciones/Avanzado/index.html | 8c2c93cc78eda69d364c8b8672db39cf5aeae4a9 | 1179
JAVASCRIPT/Evaluaciones/Fundamentos/index.html | 2d7d5b57389acf09034bcdd396860ef549c544ab | 1191
JAVASCRIPT/Evaluaciones/Intermedio/index.html | ceac1bf19a76d01f2248e2450988a426c7500f10 | 1187
JAVASCRIPT/Evaluaciones/avanzado.html | 54c66c5cf914809475afa1784449f32bdfd0d711 | 12616
JAVASCRIPT/Evaluaciones/fundamentos.html | fa601876f9d0dcb5e664d0b848e5c93ec05a8c57 | 12722
JAVASCRIPT/Evaluaciones/index.html | 6d1ad4e3a66b1a851cddcfb78e7ea1fadc9b8f2c | 4681
JAVASCRIPT/Evaluaciones/intermedio.html | 6c3458ed50932e7f3478963b2359040c862b43e3 | 15067
JAVASCRIPT/Fundamentos/01. Variables/index.html | 3e4fe3ad7b467a806cca3c34e4a3fbb575d577db | 25761
JAVASCRIPT/Fundamentos/01. Variables/variables.js | 27bfc7ff75bbb7ec54770a67a71c13bb3d22acb6 | 6439
JAVASCRIPT/Fundamentos/02. Operadores/index.html | 5fd80872f2f6e025943e0bf9808e895d6446971c | 24179
JAVASCRIPT/Fundamentos/02. Operadores/operadores.js | 832257f54621eeb9c33c629f85bbc858d3b9f0e1 | 4782
JAVASCRIPT/Fundamentos/03. Concatenacion/concatenacion.js | c0eccc91cdf8be17dc53b7dd156ed5eaab8b44a4 | 3574
JAVASCRIPT/Fundamentos/03. Concatenacion/index.html | 6a4e91c0b05e4f6b2a4e9b35089e4e1f960c6007 | 18989
JAVASCRIPT/Fundamentos/04. Condicionales/condicionales.js | 32e3a774106474b319cfee171bfd61cef517765f | 5618
JAVASCRIPT/Fundamentos/04. Condicionales/index.html | 258165f9011d7bfd55e9818a45afba1d54dc0e84 | 19599
JAVASCRIPT/Fundamentos/05. Arrays/arrays.js | 18a58f3a838757d05464ecca8a92f9f9732c1e75 | 4734
JAVASCRIPT/Fundamentos/05. Arrays/index.html | 840374ff650dab01ff6dcbf16c04fcd38baf48b6 | 18576
JAVASCRIPT/Fundamentos/06. Bucles/bucles.js | 3ff3b7486f01ceefe35d61c8ede016acafddbb09 | 2973
JAVASCRIPT/Fundamentos/06. Bucles/index.html | 3a050fef8fd423239a8a1f00ef9a325ed880f44b | 17292
JAVASCRIPT/Fundamentos/07. For/for.js | fc50eaeda887c96afb612b56a3c7ccf249035d8d | 4794
JAVASCRIPT/Fundamentos/07. For/index.html | 8d0542283cc6f41528b9568407b70ef62abb69a4 | 17982
JAVASCRIPT/Fundamentos/08. Funciones/funciones.js | d841932389753361aec447b8a3b51d38a0ad6f69 | 4036
JAVASCRIPT/Fundamentos/08. Funciones/index.html | 996f014ff390db0046a19f81f648b01b36d4fe71 | 17791
JAVASCRIPT/Fundamentos/08. Funciones/main.js | ebf09c68e080171eb233b81048e23f24e395badf | 903
JAVASCRIPT/Fundamentos/09. POO/index.html | db0d0dca68d8e295f620c4bee3428dd5be9b2819 | 17071
JAVASCRIPT/Fundamentos/09. POO/poo.js | f23f68406b4ce32beb8c9f9bde5d55d40a00aebf | 4553
JAVASCRIPT/Fundamentos/10. Cadenas(Metodos)/cadena.js | b108d5a719edd2906f9a4363693949b17eb1011a | 4104
JAVASCRIPT/Fundamentos/10. Cadenas(Metodos)/index.html | 9bb34a8b3d751d2a736003d9f608abb289b11b4f | 18483
JAVASCRIPT/Fundamentos/11. Math/index.html | d6675b63b926a81cd2fba1fc8584591680e7a8cc | 17812
JAVASCRIPT/Fundamentos/11. Math/math.js | ad040ada481cb1ae3c832deb921e354e3d280638 | 3481
JAVASCRIPT/Fundamentos/12. Console.log/console.log.js | 30343d8d39f05593d977de2fae023db2973876a4 | 5712
JAVASCRIPT/Fundamentos/12. Console.log/index.html | 74a3ecad4297048ed0b87e241b53252cb0cea31c | 17383
JAVASCRIPT/Fundamentos/13. Dom/index.html | b1d06e5e67d04a491bc414b52bb0b728a31a2b3f | 20596
JAVASCRIPT/Fundamentos/13. Dom/main.js | cad55d6f300d96cb7efa60541ef7d72e9e396326 | 6240
JAVASCRIPT/Intermedio/01. Window/Window.js | 3898caaa1d64ee86a7e59f3ec075d3391a589526 | 3245
JAVASCRIPT/Intermedio/01. Window/index.html | dce2cd2ebe30fa32e68ea5333afaa82e778d9bad | 13821
JAVASCRIPT/Intermedio/01. Window/window.html | 85082e83534776c235eb1df9bc4ed9e0b5d082f0 | 3585
JAVASCRIPT/Intermedio/02. Objetos Barprop/index.html | 5155ba93bc5e22caf3018432df7914fdf52929ef | 13004
JAVASCRIPT/Intermedio/02. Objetos Barprop/objetos.html | 0610fc0a29531ca59135fb9b08247d999378ab88 | 2335
JAVASCRIPT/Intermedio/02. Objetos Barprop/objetos.js | f0985aa7085751887c795254aef0d701b24b12a3 | 1924
JAVASCRIPT/Intermedio/03. Location/Ejemplo.png | e388f36f80647d5d99ed047ad1157cb87f6060f9 | 95201
JAVASCRIPT/Intermedio/03. Location/index.html | 1a9c3b9cb69c1a4448a59e5ec5709693a2eb8e20 | 13135
JAVASCRIPT/Intermedio/03. Location/location.html | 2e253ce53460f3df1c59cc263eafc672ccad94ba | 2444
JAVASCRIPT/Intermedio/03. Location/location.js | 1872f42172a88a838e6daf819e07e04f0b7316ee | 2834
JAVASCRIPT/Intermedio/04. Screen y Scroll/Screen y Scroll.js | 99a5886196d9dadfee48cccf9d1b9320f080ccb9 | 2553
JAVASCRIPT/Intermedio/04. Screen y Scroll/index.html | a8f7d3b83a84fd2f8b391787548cd446f723c117 | 13707
JAVASCRIPT/Intermedio/04. Screen y Scroll/scroll.html | 4868cbce27d281134b10ebd866a93d991fcb93f6 | 2962
JAVASCRIPT/Intermedio/05. Resize y Move/index.html | 74377a0707e95fa43b3196350f9918d922371dc9 | 13364
JAVASCRIPT/Intermedio/05. Resize y Move/resize y move.html | f742866fcac260cb3c327820fa1d150e15b72374 | 2512
JAVASCRIPT/Intermedio/05. Resize y Move/resize y move.js | 9f253bea423dce0eff333ecd4b02dddbd07b451b | 2450
JAVASCRIPT/Intermedio/06. Eventos/Event Flow/index.html | ff89fe2e37ce4729576877c61570fb2636941df0 | 19637
JAVASCRIPT/Intermedio/06. Eventos/Event Flow/main.js | 49957735bf9a6d98dbeca12939ce20829811c783 | 2386
JAVASCRIPT/Intermedio/06. Eventos/Eventos de Interfaz/index.html | 3c2b655e1e15f174fa3e2d1af9f07e4520f2bd29 | 19734
JAVASCRIPT/Intermedio/06. Eventos/Eventos de Interfaz/main.js | f85d006bc643b77697f88e33797200e6f8335bae | 2251
JAVASCRIPT/Intermedio/06. Eventos/Eventos de Mouse/index.html | 9f806a933fd80d45c7e20b899d1bff05b9385b77 | 18848
JAVASCRIPT/Intermedio/06. Eventos/Eventos de Mouse/main.js | f33bc0fc7eec6c180f5d52c124271713bf5b5771 | 2075
JAVASCRIPT/Intermedio/06. Eventos/Eventos de Teclado/index.html | ed0442ef20e2861b3f4c28ef24be451bc53adec6 | 18607
JAVASCRIPT/Intermedio/06. Eventos/Eventos de Teclado/main.js | 0ffca6f10a6bbd5503e14728d97c76398c76d456 | 1086
JAVASCRIPT/Intermedio/06. Eventos/Handlers/index.html | c431fd29b6cb16d9af36bca89ce4257508042991 | 20745
JAVASCRIPT/Intermedio/06. Eventos/Handlers/main.js | cb6d9343096167ef538bf9b5a39c9b6c1579c484 | 2948
JAVASCRIPT/Intermedio/06. Eventos/index.html | 4e68760e20cae07dd2a4d9ff86fae75b84e1f236 | 17768
JAVASCRIPT/Intermedio/07. Switch/index.html | 8931f55496bb6284bdeef8143c632230f512158d | 13801
JAVASCRIPT/Intermedio/07. Switch/main.js | d836c6b62b8f881cf9757cbc2f1039e0e19ef5b6 | 3057
JAVASCRIPT/Intermedio/08. Try-Catch/index.html | beca2f4e2be0a57c0fcadc1082eb6bc4b8d19207 | 14688
JAVASCRIPT/Intermedio/08. Try-Catch/main.js | 69fd43a54bcc7eb8da36eb9c2dfa5defa47aa79d | 3767
JAVASCRIPT/Intermedio/09. Temporizadores/index.html | cf5d15262993c272f4a9449a3dfcbeadf6d83d2b | 13534
JAVASCRIPT/Intermedio/09. Temporizadores/main.js | 2b710fe3525548115df32be94bcb5aeeb92f675f | 4032
JAVASCRIPT/Intermedio/10. Callbacks/index.html | 4ea1fca4466a1492d267924f8fc724624f8ee4fb | 14065
JAVASCRIPT/Intermedio/10. Callbacks/main.js | 15c46f5bfb33794ca47ac26b87370c89f311c47c | 5628
JAVASCRIPT/Intermedio/11. Promesas/index.html | 6c5817de0d80f437395318d0e7d69e0d9cf44b2c | 16946
JAVASCRIPT/Intermedio/11. Promesas/main.js | 5ce1057f7f49e6d7ae8ab145d102e14fc40a4ba1 | 16154
JAVASCRIPT/Intermedio/12. Async y Await/index.html | 9cb5a61f7192e62f25608ff8dc9dde01ec93a53c | 14590
JAVASCRIPT/Intermedio/12. Async y Await/main.js | 6a1a7ea31c589d5dafe2492a5bfd328c361b33db | 22887
JAVASCRIPT/Intermedio/13. Datos Estructurados (JSON)/index.html | 4b021461d121f3721ba8b736dc895a37c486a0ed | 16087
JAVASCRIPT/Intermedio/13. Datos Estructurados (JSON)/main.js | f5369728a82ae3eafa1998f943d08d16b9a5e363 | 30584
JAVASCRIPT/Intermedio/14. Expresiones Regulares/index.html | 639f562e6307cc84f0d6f9213db33bf3b605fb86 | 25441
JAVASCRIPT/Intermedio/15. Peticiones HTTP/index.html | 2acf696a74ab1a5a752b09ef1aaea6b5953a1275 | 16133
JAVASCRIPT/Intermedio/16. Ajax/Ajax Editor/index.html | 7d989e61146a66a19d6bb8125511977e732c3a9e | 44159
JAVASCRIPT/Intermedio/16. Ajax/Ajax Editor/main.js | eae3a498cb597a97c2317a59e7e8d61e81b6c196 | 22666
JAVASCRIPT/Intermedio/16. Ajax/Ajax Editor/style.css | b9c4740cbd70ec6a1a13c030ac51bb3565440011 | 48609
JAVASCRIPT/Intermedio/16. Ajax/Ajax Htdocs/index.html | b46c3a8e2b81ab46a1746d87e797f2662045e960 | 21701
JAVASCRIPT/Intermedio/16. Ajax/Ajax Htdocs/informacion.txt | e29df89f2f72ab3f4ce7b8817b1f7aaa4f9e6160 | 41
JAVASCRIPT/Intermedio/16. Ajax/Ajax Htdocs/main.js | 92202388a28374a5ae2614ea5b5fd0257da8adba | 5973
JAVASCRIPT/Intermedio/16. Ajax/Ajax Htdocs/style.css | 6737ef7167a55158ccfb1dfe28d472759c9bfaa0 | 16955
JAVASCRIPT/Intermedio/16. Ajax/index.html | 871ae7fa247edc28edac25f2872b65a89c6a88c1 | 16237
JAVASCRIPT/Intermedio/17. Fetch/diferencia.jpg | fe764f45ffe6e653bc2a08a02634f62b78a57b9a | 83588
JAVASCRIPT/Intermedio/17. Fetch/index.html | c9325cd06a1e4aafcfc5d293b383aad5fab84049 | 16187
JAVASCRIPT/Intermedio/17. Fetch/main.js | bb66857070a647987eab15f252e99fce8a8e3bb9 | 22172
JAVASCRIPT/Intermedio/18. Libreria Axios/Axios Editor/index.html | 6be97aea713caf63d82128df6bfa60973155e22f | 59607
JAVASCRIPT/Intermedio/18. Libreria Axios/Axios Editor/main.js | c884b060c76634570c913809f979d5171bc93d82 | 47028
JAVASCRIPT/Intermedio/18. Libreria Axios/Axios Editor/style.css | b907065dba62b69847d6acc921338359dc5f3f61 | 54032
JAVASCRIPT/Intermedio/18. Libreria Axios/Axios-Fetch-Htdocs/.vscode/settings.json | 6f3a2913e199cebe9ace75cf7e5a2818da27fbd3 | 40
JAVASCRIPT/Intermedio/18. Libreria Axios/Axios-Fetch-Htdocs/index.html | ae756f51dc99464a26557dcdfb772db03fe4ba68 | 24560
JAVASCRIPT/Intermedio/18. Libreria Axios/Axios-Fetch-Htdocs/informacion.txt | e29df89f2f72ab3f4ce7b8817b1f7aaa4f9e6160 | 41
JAVASCRIPT/Intermedio/18. Libreria Axios/Axios-Fetch-Htdocs/main.js | 5c87aca5e2fb826960a0fa44c16cb5dbf8ffee94 | 13289
JAVASCRIPT/Intermedio/18. Libreria Axios/Axios-Fetch-Htdocs/style.css | 02827bb302a064318f2d515ed3e6862927cc2279 | 20025
JAVASCRIPT/Intermedio/18. Libreria Axios/index.html | 00f5908d34feee6d30f9bc3589affcdfe76150ca | 16205
JAVASCRIPT/Intermedio/19. Codigo Obsoleto/index.html | 651c2bac8eb5ea767a9a41b593255cb30704a260 | 13517
JAVASCRIPT/Intermedio/19. Codigo Obsoleto/main.js | c90b9ff0e0bac8ccf527845617ab40f65fed1eaa | 2621
JAVASCRIPT/Intermedio/20. Pestañas DevTools/Application/application.js | f739f796c6601b52d29783c5d4cf9fed97d7297f | 2498
JAVASCRIPT/Intermedio/20. Pestañas DevTools/Application/index.html | f36f0ce3fbf73be84eaf345067f4d1c7bf96cdb5 | 8641
JAVASCRIPT/Intermedio/20. Pestañas DevTools/Consola/consola.html | 7a574d0a0a5e8c1301ee08e7dfbad640fffc4a0f | 8691
JAVASCRIPT/Intermedio/20. Pestañas DevTools/Consola/consola.js | 9f48c4aa61f7443b1bc617d3daeff43c7f5b81c1 | 2236
JAVASCRIPT/Intermedio/20. Pestañas DevTools/Elements/elements.html | 5f60b1f7b2dda82353510c5174f4d0a704085ed8 | 8733
JAVASCRIPT/Intermedio/20. Pestañas DevTools/Elements/elements.js | 44551df9c6a920995b3c160041823f39a77eac2f | 1787
JAVASCRIPT/Intermedio/20. Pestañas DevTools/Networks/networks.html | c6f12a26d47a8493df9495c4e99ce2e204da1414 | 8572
JAVASCRIPT/Intermedio/20. Pestañas DevTools/Networks/networks.js | cbdd73f1b5ede106129d60a5b53394b6829a2a9c | 1340
JAVASCRIPT/Intermedio/20. Pestañas DevTools/Resources/resources.html | 1e1194d63afc90b624f9c2314d565a3742106a43 | 8697
JAVASCRIPT/Intermedio/20. Pestañas DevTools/Resources/resources.js | db25a5632915ae86f8aac26c7dc6459bbfae813a | 1067
JAVASCRIPT/Intermedio/20. Pestañas DevTools/Timeline-Performance/timeline.html | 067102a43bcfe18304b31088dce759b470fe1d0d | 8798
JAVASCRIPT/Intermedio/20. Pestañas DevTools/Timeline-Performance/timeline.js | 4491c79aed5f0114e004d5d21df8249219afd98d | 1932
JAVASCRIPT/Intermedio/20. Pestañas DevTools/index.html | 7c40a7f9d56428985f8193137aef112e086ac10a | 17652
JAVASCRIPT/Laboratorios/Avanzado/06-persistencia-local/index.html | 37acf91ec7e326a0d36989070a0d3541ad0e7b19 | 4779
JAVASCRIPT/Laboratorios/Avanzado/index.html | d22c8b58bf8852be3e4bcd9c77e604107ab6071b | 1190
JAVASCRIPT/Laboratorios/Fundamentos/01-variables-y-tipos/index.html | 97e300bdd584c12a8dd5135e92f5835fede94844 | 6642
JAVASCRIPT/Laboratorios/Fundamentos/02-condiciones-y-colecciones/index.html | 8033ca1a969de165b0aaa7d115424910d7921893 | 3963
JAVASCRIPT/Laboratorios/Fundamentos/03-dom-y-seleccion/index.html | a98a98cebab3a00be8af7f34fdc1be4f835ddd95 | 3922
JAVASCRIPT/Laboratorios/Fundamentos/index.html | c9d6ff2065406f8ac4ae5f94da858e6c1b92e178 | 1202
JAVASCRIPT/Laboratorios/Intermedio/04-eventos-y-formularios/index.html | d7fa58478afc7501c4d18049c514d97c538de64a | 4321
JAVASCRIPT/Laboratorios/Intermedio/05-promesas-json-fetch/index.html | 40cb627617336367b94bdbf484369a7bae2b895f | 4535
JAVASCRIPT/Laboratorios/Intermedio/index.html | f63ca41ee50e2ff8e7be55f3411c67442f478933 | 1198
JAVASCRIPT/Laboratorios/index.html | bb73e80033cc690d9ea35b03f542867f38b2d10f | 3918
JAVASCRIPT/Proyectos/Algorithm Visualizer/documentacion/01-guia-construccion.md | 996ec594795a7b47f775625005cc26176b3ff73a | 919
JAVASCRIPT/Proyectos/Algorithm Visualizer/index.html | a0c9c5430527b46db01ae562bd042fe4cc40ea0a | 11389
JAVASCRIPT/Proyectos/Algorithm Visualizer/rubrica.json | 84c69aaeccd1d639613be09fc9cf725929092bfc | 746
JAVASCRIPT/Proyectos/Appointment Scheduler/documentacion/01-GUIA-CONSTRUCCION.md | 755d012a1818871a29094aee592ec835b862c0e6 | 512
JAVASCRIPT/Proyectos/Appointment Scheduler/index.html | e80e58271c3a9955bd6697076bb9b89bc675e393 | 5680
JAVASCRIPT/Proyectos/Appointment Scheduler/logic.js | d66c034268d2885f33acfb6f66da6a592a8ed760 | 1379
JAVASCRIPT/Proyectos/Appointment Scheduler/rubrica.json | 07d13bcef8bb641826af7d2b869fd47ec3f3af66 | 748
JAVASCRIPT/Proyectos/Buscador de Peliculas/app.js | 929d73d11dc0768cbdeb69c6025b4cc44d85f621 | 14913
JAVASCRIPT/Proyectos/Buscador de Peliculas/documentacion/01-guia-construccion.md | 336085ac0a010c0d80ff7bc344e4cd1e4d5abd10 | 1022
JAVASCRIPT/Proyectos/Buscador de Peliculas/index.html | 50b5131d6e216043daea718a692d60fec4c17921 | 3924
JAVASCRIPT/Proyectos/Buscador de Peliculas/rubrica.json | 00ec447d1a01f6e97ca7ebf504732221720f1973 | 787
JAVASCRIPT/Proyectos/Buscador de Peliculas/style.css | 9a33c6bb5f88cb16b8f337e9c12f6a72474811cb | 14100
JAVASCRIPT/Proyectos/Calculator Pro/documentacion/01-guia-construccion.md | 5a3f7a9361adaf120d038db2fa2db9c2a757fec6 | 915
JAVASCRIPT/Proyectos/Calculator Pro/index.html | 27e2cc99c8f90633d03237627f5aca11fb46c180 | 5969
JAVASCRIPT/Proyectos/Calculator Pro/logic.js | dddfcf61900ead3da89c72fe1b1b115834f4381b | 1138
JAVASCRIPT/Proyectos/Calculator Pro/rubrica.json | 0f7d0552026824613e392da8695452ad24377af9 | 732
JAVASCRIPT/Proyectos/Data Analytics Studio/documentacion/01-guia-construccion.md | f1b9130c9b0ceaa76fcde06212064ad66a81ccc3 | 936
JAVASCRIPT/Proyectos/Data Analytics Studio/index.html | ebcb1ef703e3254aff65e415922be3ffc0fa2052 | 4345
JAVASCRIPT/Proyectos/Data Analytics Studio/logic.js | 9b9d8ab622cac9b6cdd21f2960a7e530e73d31ba | 4780
JAVASCRIPT/Proyectos/Data Analytics Studio/rubrica.json | 6e9167cf2624133b2fd2a4c92af02120d8d7a7b0 | 749
JAVASCRIPT/Proyectos/Finanzas APP/app.js | 3558fafcf7cb526d03b9f1593ce1461ba5aec6ab | 11767
JAVASCRIPT/Proyectos/Finanzas APP/documentacion/01-guia-construccion.md | f0f1292f503b88c89ebb0ff2fe9ea87819cd139d | 1002
JAVASCRIPT/Proyectos/Finanzas APP/index.html | 6373445361c100c0976c963b65b58e8553e9cbdb | 5560
JAVASCRIPT/Proyectos/Finanzas APP/rubrica.json | bbb8fc043ae53256ada5210b6b3452dbb4f416c2 | 767
JAVASCRIPT/Proyectos/Finanzas APP/style.css | fe2f37bdbbd52ce1a2c257a2f0f45bc30645df96 | 9039
JAVASCRIPT/Proyectos/GitHub Profile Explorer/documentacion/01-guia-construccion.md | 20ac58512e0ccedd0e48725b3ff19412a4f524c8 | 935
JAVASCRIPT/Proyectos/GitHub Profile Explorer/index.html | aea10e499e5d974120cc542f627d06d5c6b09c61 | 6297
JAVASCRIPT/Proyectos/GitHub Profile Explorer/rubrica.json | de3bb32932ab66855b8c94c1f49a75877ac96fd0 | 757
JAVASCRIPT/Proyectos/Inventory Manager/documentacion/01-guia-construccion.md | b1898c460e31aeb548a957df857765a014bc6988 | 924
JAVASCRIPT/Proyectos/Inventory Manager/index.html | 4353d589871aa8c3c733555703958f3d96037432 | 7262
JAVASCRIPT/Proyectos/Inventory Manager/logic.js | b173c342ea550819c86eaa0331180d5fb1b07111 | 1752
JAVASCRIPT/Proyectos/Inventory Manager/rubrica.json | a992bac03f196b0bb9f88e8e03905d9c4c989103 | 739
JAVASCRIPT/Proyectos/Mini Ecommerce/app.js | ab8a2e1c1e276525bffc155dcb2f4ef52b6f8448 | 11526
JAVASCRIPT/Proyectos/Mini Ecommerce/documentacion/01-guia-construccion.md | 60dc67588bd77639fa9b51313f4a30ac5335837c | 1143
JAVASCRIPT/Proyectos/Mini Ecommerce/img/monitor-curvo.svg | 36fc10311bc41b645bfa2772c09665ee71060cda | 1166
JAVASCRIPT/Proyectos/Mini Ecommerce/img/monitor-qhd.svg | 3249723afcf39003e026a4abe236d2c2b6812474 | 1247
JAVASCRIPT/Proyectos/Mini Ecommerce/img/mouse.svg | d5aaab40bd50f4440dedac3389385bbc44a59eae | 1003
JAVASCRIPT/Proyectos/Mini Ecommerce/img/ssd-externo.svg | f48d18486f893752124efa5f52e112b5b6ceeb0e | 969
JAVASCRIPT/Proyectos/Mini Ecommerce/img/ssd-nvme.svg | 7838d05e97e1323de8ef372319a99b8052bb1da0 | 1198
JAVASCRIPT/Proyectos/Mini Ecommerce/img/teclado.svg | e55d45b4c969d0c5299913409b42dbbb7908c170 | 2085
JAVASCRIPT/Proyectos/Mini Ecommerce/index.html | caf260f936345aa833e72701b34ca4939f135bd1 | 4423
JAVASCRIPT/Proyectos/Mini Ecommerce/rubrica.json | 5b775423af13b7986b029a26a62f1c150c8e87b4 | 774
JAVASCRIPT/Proyectos/Mini Ecommerce/style.css | ddb28f561019f1bc57f6f2ba975c8dd1b175a7bf | 11149
JAVASCRIPT/Proyectos/Notes Workspace/documentacion/01-guia-construccion.md | ea9d539edb0ff3466d19b37635b168627738fe6a | 891
JAVASCRIPT/Proyectos/Notes Workspace/index.html | 97a9b402e45bce62d91944dee6061326596de325 | 9430
JAVASCRIPT/Proyectos/Notes Workspace/rubrica.json | de00eea7c0f324f62be9bbdf08e9eb404071dcc1 | 726
JAVASCRIPT/Proyectos/Object-Oriented RPG/documentacion/01-guia-construccion.md | bebb9395a7cbfc600767c67d537faccbba54d223 | 915
JAVASCRIPT/Proyectos/Object-Oriented RPG/index.html | ddb3dacd05da20900acf5acf8071cffefbc68ce5 | 5209
JAVASCRIPT/Proyectos/Object-Oriented RPG/logic.js | 9427b6051957dc64a2d50ff2f21959e8a09a801a | 1817
JAVASCRIPT/Proyectos/Object-Oriented RPG/rubrica.json | dd63f1d521333d22d3356b0ca355cab873176278 | 737
JAVASCRIPT/Proyectos/Offline Productivity PWA/documentacion/01-guia-construccion.md | 8f9f10b7eb53beb379ddb6e53e7836562b938a78 | 995
JAVASCRIPT/Proyectos/Offline Productivity PWA/index.html | f217b18d5108b42d5fc2cfacc79be48aa5d381d2 | 5902
JAVASCRIPT/Proyectos/Offline Productivity PWA/manifest.json | 9dc65d94af10f5ec09846327b21ee30d8cf8c06d | 188
JAVASCRIPT/Proyectos/Offline Productivity PWA/rubrica.json | da8fc4ab6070cb5dea2cc224ba3d3366c99b0e94 | 773
JAVASCRIPT/Proyectos/Offline Productivity PWA/sw.js | 23f93b07b87900b61ce0ba89a3ef3317c642680a | 991
JAVASCRIPT/Proyectos/Quiz Tecnico/app.js | 9e8e4f74fe4e52b4ee9b7f4d944d2664cf433d70 | 16331
JAVASCRIPT/Proyectos/Quiz Tecnico/documentacion/01-guia-construccion.md | 4de19b9919c197efc2d030508876cb3de7e65810 | 986
JAVASCRIPT/Proyectos/Quiz Tecnico/index.html | 4be6ddbcd490fb75e3debc82388b1a5e89b7f949 | 4977
JAVASCRIPT/Proyectos/Quiz Tecnico/rubrica.json | 352158aa7652f77bc411f48f85eed58a40b18bea | 760
JAVASCRIPT/Proyectos/Quiz Tecnico/style.css | baa08201ba17d0bb0358312d6891fb4a31090c03 | 7836
JAVASCRIPT/Proyectos/Spreadsheet Lite/documentacion/01-GUIA-CONSTRUCCION.md | e4348a98fa8a3ad088ea2c63cb41a13a1690b1a8 | 760
JAVASCRIPT/Proyectos/Spreadsheet Lite/index.html | 8ef4a27b62a895b194de17780abf8f50e7836d4e | 3595
JAVASCRIPT/Proyectos/Spreadsheet Lite/rubrica.json | 60770461a0ec6dcb30818b0c14cc59f9828fd969 | 737
JAVASCRIPT/Proyectos/Student Manager/documentacion/01-GUIA-CONSTRUCCION.md | 78dd795cdc0444e584589ceca5b6032cde0a2ff7 | 850
JAVASCRIPT/Proyectos/Student Manager/index.html | 75e714ebdfe6f292bac316736df7c5eabe2a22cf | 7047
JAVASCRIPT/Proyectos/Student Manager/logic.js | 51fe4d0c109af5be85745f1d8d2891519e2eadfd | 1624
JAVASCRIPT/Proyectos/Student Manager/rubrica.json | 7867169dad2abe871a1edb0c8e4d308b8043f936 | 732
JAVASCRIPT/Proyectos/Tablero Kanban/app.js | c7c287b3cfb2f67a34ad63f43dc772c1481658f1 | 7019
JAVASCRIPT/Proyectos/Tablero Kanban/documentacion/01-guia-construccion.md | 0c495a85fa45d0db6847d80e99a3f9a14ae9dd5d | 1006
JAVASCRIPT/Proyectos/Tablero Kanban/index.html | c4c9801d3368ad84231d2af4cdae2f6cb39908cb | 3460
JAVASCRIPT/Proyectos/Tablero Kanban/rubrica.json | c70fd8dfdea1b24534556e1b71390aac633a087f | 770
JAVASCRIPT/Proyectos/Tablero Kanban/style.css | 40fda7a1ec682196069784aa8a7f7f6184d5e66e | 11475
JAVASCRIPT/Proyectos/index.html | af1cf7895c6a2be7cc72334432bb07aafefe2bd7 | 12523
JAVASCRIPT/index.html | a2e367416d87ad148612a7fbbb10277a98838752 | 37967
NODE/01. Introduccion/index.html | a1e52fab7c4ee8f9c850c058ee45022efb2318a0 | 30675
NODE/01. Introduccion/retos.js | efe695f523872bd05f3d48b41fac5dbe41ac082a | 3656
NODE/02. Fundamentos/index.html | c2ef21e3a06fd341828b06da7b4fd5d91652e919 | 38190
NODE/02. Fundamentos/index.js | 2d705ca69e849fd010629de8edad815e8fded67e | 2388
NODE/03. Instalacion/index.html | 0c402cd4fa78fd73a60cb06bcbf6c93cb1602fac | 25969
NODE/04. REPL/catalogo.js | d1e0748ddbbb97054dede1e4cd9318c5362555c9 | 4730
NODE/04. REPL/index.html | 96044932a960f7e660f06ed485cd55ee0c986b5c | 30273
NODE/05. JavaScriptModerno/index.html | ac35295d6021ff7f1359547aa7130cb1740f681b | 31681
NODE/06. Modulos/app.js | 592509bd4266ce07ee61c96c5262ae195eeb2555 | 1162
NODE/06. Modulos/index.html | 0fa8ad559cbdcb49b1a729b7e625a1b5bc8a7b0e | 34455
NODE/06. Modulos/saludo.js | 6fc1ef1ea435b22d51660b49680a2509ad89efeb | 993
NODE/07. NPM/index.html | b6edebbb0465e4cec20fd0f87b4568e9718d48b0 | 34188
NODE/07. NPM/paquete/package.json | ccd7fa783af3a59d49049004b4a298764698540e | 272
NODE/08. JSON/curso.json | 24d6dccffdef79652f05260c6fd6bd173a398513 | 168
NODE/08. JSON/index.html | 0837c8dd5b68b02192fddefe06dee96f1864eb9c | 38107
NODE/08. JSON/json-demo.js | 044b0508dd96f320f205ec0c9a5fa3021d267eb5 | 1479
NODE/09. Asincronia/index.html | 07da1b189efd339a25f990799f6610d1d012b0e6 | 30650
NODE/10. ArchivosNativos/fs.html | cc978702da2f759c421b44caf895fb848f26217a | 721
NODE/10. ArchivosNativos/fs.js | cabe756dc1c1eb593c32e3c16ec320a55fc65d79 | 5943
NODE/10. ArchivosNativos/index.html | 0ed71c0b16b15d4356f3ab86c907f7abac9ecb41 | 41934
NODE/10. ArchivosNativos/os.js | cf5671be88a29a5e69790233d2f21c91d7abcc51 | 1813
NODE/10. ArchivosNativos/process.js | 31e68185f455e3dbb399fab47d86d3d00c29630f | 1695
NODE/10. ArchivosNativos/timers.js | 5f34b0394cfa3dac88e380f736336d438d0656b0 | 2125
NODE/11. Process/index.html | e637b84ac3b887ba017e8f52c7df035749c521b9 | 31059
NODE/12. EventosStreams/index.html | cd7aae3e67956246a0f1462c43855a891aa01d1c | 33305
NODE/13. CryptoSeguridad/index.html | 4503afddb6a6e05ecab310834f767e303710f466 | 31149
NODE/14. HttpApi/index.html | bf2934b450774a2dc0c3ce1f48ab84a34a168e29 | 27541
NODE/15. Testing/index.html | 9b7d1e16ed908b3a85769279613d579b7eb9df35 | 26581
NODE/16. AutenticacionJWT/index.html | b3fbedcd7c302c967d9ad07194afb1620b449067 | 16397
NODE/17. DespliegueProduccion/index.html | 44172ad8a27ea0851cac0f57f748582821dd796a | 15818
NODE/Avanzado/15. Testing/index.html | eddf23e0b7829abbf8dae9383eb6dfb8e01a3565 | 26021
NODE/Avanzado/16. AutenticacionJWT/index.html | 6316cb055b6d2a236f6f3d122b67a4a50425e761 | 15884
NODE/Avanzado/17. DespliegueProduccion/index.html | 103bdf5fd560ff6d93522378506610ddd19f4923 | 15321
NODE/Documentacion/apuntes/ARCHIVOS NATIVOS.md | 1714a1db8cb141876890de8022af9a4dac1f4719 | 26122
NODE/Documentacion/apuntes/ARQUITECTURA INTERNA ASINCRONIA.md | 396586c9b53da878afe4615c88dc9cf16694e652 | 21712
NODE/Documentacion/apuntes/AUTENTICACION Y JWT.md | 292d4201bc4dd8ad677245fdf980cf7c742e172b | 3844
NODE/Documentacion/apuntes/CRYPTO Y SEGURIDAD.md | 7ebb8b8838aa77d1e46562aee8d91f5b78462eef | 7549
NODE/Documentacion/apuntes/DESPLIEGUE Y PRODUCCION.md | 2d75bf12345cf62a26ad442a103086075faccc21 | 3240
NODE/Documentacion/apuntes/EVENTOS Y STREAMS.md | ae22fa3f798591b9e2f96999b6ea6278c5233382 | 7374
NODE/Documentacion/apuntes/FUNDAMENTOS.md | ca3065f6eb49a75f2237628ecb46fc854950fcc3 | 15078
NODE/Documentacion/apuntes/HTTP Y APIS.md | a74bd83f3029979eed73ffdcc6cdeb51c495a97c | 7799
NODE/Documentacion/apuntes/INSTALACION.md | b56b68e9f08ced1468feea14866ddf6bc71b2478 | 6747
NODE/Documentacion/apuntes/INTRODUCCION.md | 3e1658e35cfd4db1960f26bf357b92805e32803f | 21566
NODE/Documentacion/apuntes/JAVASCRIPT MODERNO.md | b5d15fffe0c96adf0f5fdde168a153900b2310ac | 18768
NODE/Documentacion/apuntes/JSON.md | 7c3d16aeea2febd2c89ed7598fa8a2a479d6cea0 | 12233
NODE/Documentacion/apuntes/MODULOS.md | 4dccd01e5f9034ea2f77e2f64a4fabf5eb15c9b7 | 30289
NODE/Documentacion/apuntes/NPM.md | 3952ec677c9ca8c1c99342f1d81ecd3e525e3737 | 9569
NODE/Documentacion/apuntes/PROCESS.md | a6d600f42edbbced8596cf4e6fdd2d75925bf6d3 | 10111
NODE/Documentacion/apuntes/REPL.md | 19104f95b75a21bcb1f9d686287a7b7389ed6af6 | 26931
NODE/Documentacion/apuntes/TESTING.md | 8c1a1957f0f5eecf3c9e5a8cdf3a19f092f31296 | 7555
NODE/Documentacion/docs-data.js | 55ce42ab028d619fab5f42575b91f28d94271a33 | 243930
NODE/Documentacion/index.html | cfe9f0bc45df3cafb4ac3d22494f9ff1c9f2397e | 3250
NODE/Ejercicios/Fundamentos/01-primer-programa/index.html | 399861df73942ac8f835a191444aa5aec00de3d7 | 3482
NODE/Ejercicios/index.html | 78caa3b9c759682f9fdc4f28f43c35561aca9cc6 | 3491
NODE/Evaluaciones/avanzado.html | b6000ae364ba3d7922ff0011c8227577c89260e9 | 6109
NODE/Evaluaciones/fundamentos.html | b193bdf373c8aebd6b1a25cb2d7e8680e25619d6 | 6854
NODE/Evaluaciones/index.html | c5bbd2fba118e3f54c23fb15c4ecacef5b78681b | 4710
NODE/Evaluaciones/intermedio.html | cb93d80d7a978f54a7bed4176b98aac24100acde | 5918
NODE/Fundamentos/01. Introduccion/index.html | 1c01b6fecc13be02d86149cea719ae6d594df893 | 30224
NODE/Fundamentos/01. Introduccion/retos.js | efe695f523872bd05f3d48b41fac5dbe41ac082a | 3656
NODE/Fundamentos/02. Fundamentos/index.html | b3a559d89af8ad2cee536aa59f33ce34d32f6c64 | 37659
NODE/Fundamentos/02. Fundamentos/index.js | 2d705ca69e849fd010629de8edad815e8fded67e | 2388
NODE/Fundamentos/03. Instalacion/index.html | 4bf960476d327e9d979753e89a75491b2638af6b | 25439
NODE/Fundamentos/04. REPL/catalogo.js | d1e0748ddbbb97054dede1e4cd9318c5362555c9 | 4730
NODE/Fundamentos/04. REPL/index.html | 76525927c63887ffad42efb1231435f725f8135a | 29714
NODE/Fundamentos/05. JavaScriptModerno/index.html | 58074071f3d66afc641ef81f7ea79d3422029c28 | 31176
NODE/Fundamentos/06. Modulos/app.js | 592509bd4266ce07ee61c96c5262ae195eeb2555 | 1162
NODE/Fundamentos/06. Modulos/index.html | 65d70123e257d3141adb152619b463331033c860 | 33909
NODE/Fundamentos/06. Modulos/saludo.js | 6fc1ef1ea435b22d51660b49680a2509ad89efeb | 993
NODE/Fundamentos/07. NPM/index.html | dfbb5f51bb713846cfbdd8ce937df0efcb20d211 | 33621
NODE/Fundamentos/07. NPM/paquete/package.json | ccd7fa783af3a59d49049004b4a298764698540e | 272
NODE/Fundamentos/08. JSON/curso.json | 24d6dccffdef79652f05260c6fd6bd173a398513 | 168
NODE/Fundamentos/08. JSON/index.html | c76c96d7e00b97d6026c317b8929ea25c5c5992a | 37537
NODE/Fundamentos/08. JSON/json-demo.js | 044b0508dd96f320f205ec0c9a5fa3021d267eb5 | 1479
NODE/Intermedio/09. Asincronia/index.html | 505665cbef404bb699e71881a2a30310532a22c0 | 30133
NODE/Intermedio/10. ArchivosNativos/fs.html | cc978702da2f759c421b44caf895fb848f26217a | 721
NODE/Intermedio/10. ArchivosNativos/fs.js | cabe756dc1c1eb593c32e3c16ec320a55fc65d79 | 5943
NODE/Intermedio/10. ArchivosNativos/index.html | c1f456542651bb38e945beec40f92b252bd1ac32 | 41394
NODE/Intermedio/10. ArchivosNativos/os.js | cf5671be88a29a5e69790233d2f21c91d7abcc51 | 1813
NODE/Intermedio/10. ArchivosNativos/process.js | 31e68185f455e3dbb399fab47d86d3d00c29630f | 1695
NODE/Intermedio/10. ArchivosNativos/timers.js | 5f34b0394cfa3dac88e380f736336d438d0656b0 | 2125
NODE/Intermedio/11. Process/index.html | e435ee00dd96f339f2842fb085119837d25633ac | 30507
NODE/Intermedio/12. EventosStreams/index.html | 08af56c7dfe6000e6002e294bafd9efab1c32f5e | 32782
NODE/Intermedio/13. CryptoSeguridad/index.html | 4290bf570bba704cf72cfad81e52fe72a47d1d50 | 30636
NODE/Intermedio/14. HttpApi/index.html | c5ecc49d06f7b6644bcd8810fa519a8263f2cdda | 26993
NODE/Laboratorios/Fundamentos/01-entorno-y-cli/index.html | e01a58b0e89ecb86caf27f24719881b96c226788 | 4404
NODE/Laboratorios/index.html | 298e38aed057db264e7a168d898e6cf1db4d81ef | 1871
NODE/Proyectos/Tareas/Guia_Completa_Tareas.pdf | b871bec963ca48e7afaad464ddbc846dbdec66c5 | 24174
NODE/Proyectos/Tareas/Guia_Completa_Tareas_new.pdf | 52488fee37428fdeb4a96735c6154e6e56a19af6 | 129516
NODE/Proyectos/Tareas/data/eventos.ndjson | 0b9099d85ec923dcd5c50cb842e9104be6bb0a24 | 4181
NODE/Proyectos/Tareas/data/tareas.json | fe51488c7066f6687ef680d6bfaa4f7768ef205c | 3
NODE/Proyectos/Tareas/documentacion/01-guia-construccion.md | ac0b9d0298559c70782def03b5ad224344e9ad6a | 1347
NODE/Proyectos/Tareas/package.json | 1beb74a3c64c0e8996cb9ec0881ad596f4b5e045 | 319
NODE/Proyectos/Tareas/public/app.js | b80ddcfc209e604ae69c1e81c1b0db61fd9861c6 | 6957
NODE/Proyectos/Tareas/public/index.html | 9ca68ab7a634402005a2bd4cfb98bfa9b5e5d223 | 4526
NODE/Proyectos/Tareas/public/styles.css | dbe8fd9f8a395e88f96831514583e7bb2b77c02d | 14110
NODE/Proyectos/Tareas/rubrica.json | fb4ae657b298c4d9e74f8c293caedb3f2ed5fb30 | 723
NODE/Proyectos/Tareas/src/bus.js | b5cf5569e9befc949cf301677bc471521de86024 | 1429
NODE/Proyectos/Tareas/src/index.js | 5c46f8dd002b81b974595dec57097424dffdd9b4 | 3239
NODE/Proyectos/Tareas/src/server.js | b3da382e8ac7a16da98506355452f9a91c84a0a6 | 8280
NODE/Proyectos/Tareas/src/storage.js | ec648220a99ba4a686e6fa91c32f14e6b10decb1 | 2896
NODE/Proyectos/Tareas/src/tareas.js | 01a4421a41dcd58223b802b340cc615d746e5d8c | 3694
NODE/Proyectos/Tareas/tests/tareas.test.js | 46fd2b5737d913df88ab62621e02d784822a8190 | 5151
NODE/Proyectos/index.html | 26869c9c71db1fd8b63b4785cae08642d09d9f4b | 4450
NODE/Proyectos/node-projects-nav.js | f421bfad4516f2a69749166bd6fc5bdbf56c4204 | 3989
NODE/index.html | 0f45ce4b0a2e2095cb8ad3ce11739f1b16c0179d | 13947
README.md | b2dbaea95bbf182b0e1d8dbd894ead821d73e967 | 2602
RESOURCES COURSE/README.md | 67a7dcb604b3be5fb157f3bc7375a4bbc26eb8ee | 10475
RESOURCES COURSE/assets/constellation.svg | 92a77097257d40a2c3eda0831939370a0fa80ced | 1506
RESOURCES COURSE/assets/fonts/OFL-Outfit.txt | 723cd447edee83ed3bb07c3343f478d352aa7440 | 4389
RESOURCES COURSE/assets/fonts/outfit-latin.woff2 | 85e3332e6d9430f3c6b158843ceb6d3f95743f8a | 32292
RESOURCES COURSE/assets/icons/ATRIBUCIONES.md | ec89b825713584ada8b570b07d517bf8728c9740 | 820
RESOURCES COURSE/assets/icons/css3.svg | 4a215611964a295d9ce9115da7a0dc85e6b0a13e | 401
RESOURCES COURSE/assets/icons/git.svg | c429443f8bb245f3828bb0569b7ef05287eaf76b | 513
RESOURCES COURSE/assets/icons/github.svg | d0c803ce24e09adb64053e0e528330cdceb96f93 | 709
RESOURCES COURSE/assets/icons/html5.svg | 760e20a21975a82c6ab93c802fdafc4d6712f7a8 | 392
RESOURCES COURSE/assets/icons/js.svg | f989838d1b55c647c9126e8a56c73be4d73fab61 | 680
RESOURCES COURSE/assets/icons/node.svg | 285ec3a13688808014fee7604144654462418881 | 274
RESOURCES COURSE/assets/icons/portal-home.svg | d8cce5d2479e0534e8c841e8031edab68cbeb43e | 110
RESOURCES COURSE/assets/icons/ui-book.svg | 38ad6673f7c26217f0460bcd03fa85cb1faec070 | 249
RESOURCES COURSE/assets/icons/ui-clipboard.svg | a57fac11a5dce948cd51d8a64e4ccdb1e8a0bdda | 287
RESOURCES COURSE/assets/icons/ui-folder.svg | e52a0876366cdf7eafdd99c8e8097179a910a8d5 | 221
RESOURCES COURSE/assets/icons/ui-home.svg | ac8e8d737983a21a48b4ad19d6ec6e6dfe59aa61 | 235
RESOURCES COURSE/assets/icons/ui-lab.svg | 4c6338aa8e7d878ec0406ec9f6de925aba5eebd7 | 389
RESOURCES COURSE/assets/icons/ui-left.svg | 4602a885e4289536df287abda0c2756a7ac9347a | 192
RESOURCES COURSE/assets/icons/ui-right.svg | 621ed6c4a4dcb19404aa25ca83c56152b034b6e9 | 191
RESOURCES COURSE/config/catalog.json | 6e238355e46630f521323e7631d6afe9dbf78c06 | 70382
RESOURCES COURSE/config/courses.js | 951f109a6bcab862dfa0f806bda228e733d2a65e | 186726
RESOURCES COURSE/config/coverage-matrix.json | e3077b2eb1b5481b366d7802338b5e0d901d7e7f | 2647
RESOURCES COURSE/css/academy.css | 0d8fe3e33668517c09870a5f9475277bcdc71198 | 858312
RESOURCES COURSE/js/academy.js | 85bf8a2c615d879ff3615a283fc97ed1e3039d4d | 204077
RESOURCES COURSE/js/clipboard.js | 7193f8b6cd51a6c4f660709ccd91c2f08cfab06e | 1571
RESOURCES COURSE/js/docs-data-generator.js | fd79891ff30ddf38bc805a56b93bf356162a0aec | 2882
RESOURCES COURSE/js/documentation.js | 8589f3229ef41dbf96fc0cc16346be89b4efd8f8 | 27618
RESOURCES COURSE/js/markdown.js | 2276bd77c1f0af4beb3150390481415de1f7a27e | 9872
RESOURCES COURSE/js/portal.js | bdf0ad843de6924698b9379561aa1f9379d8720a | 45795
RESOURCES COURSE/js/scroll-controls.js | cfecf439dfe25a7372b5f79302092254462337eb | 1329
RESOURCES COURSE/js/slides.js | 2b3397fd095e5c3e5e99368fc2290c2bb45c4404 | 40298
RESOURCES COURSE/templates/course.html | 4098519bd30cddab3263cbae737d3b0a1316e552 | 2747
RESOURCES COURSE/templates/docs-example.js | e839fa8e19d089c3276bd28377b156bab4680b7a | 1188
RESOURCES COURSE/templates/documentation.html | 1005421ddc2343b11a9f1bf97adcdc7c3151d7df | 2738
RESOURCES COURSE/templates/exhibition.html | d9f9e112eba0d5b8776b1ce18a3a24e56cb7d810 | 1226
RESOURCES COURSE/templates/guia-apuntes-template.md | 1442067762cd74df6b2839e83c649a83c26d36c0 | 1376
RESOURCES COURSE/templates/module.html | dc8fc7b2c1ef78b5edc608c538738905a8844c87 | 12604
RESOURCES COURSE/templates/practice.html | 78aa0b66a94a69cf29dd628b3d30567083121d8b | 3330
index.html | f97e1871c6fa47113e9c3d887f28c926b99b277f | 9816
scripts/academy.test.cjs | 1ef692729c11ebdd13a97394c4ba55dc43da6d73 | 34892
scripts/browser-smoke.cjs | e8b719a6b3d1086300a2f223a47da9bdb4a97db0 | 59852
scripts/check-frontend-syntax.cjs | 9cbe8c15761b61eb27f1b4a2952acfc8d1ecad19 | 11753
scripts/check-links.cjs | a6049b9705d4228fa970430a53b972130633d5a0 | 43912
scripts/fixtures/portal-registry.js | 18511697516b36c746520940ae59c98a7bce74f1 | 1351
scripts/git-browser-cases.cjs | ee3442a76114367ee62cb7ffb14fbbcbf699147d | 61554
scripts/git-course.test.cjs | 402a63fbb21deabc48431ec9b9dd8bbbd42200d2 | 47314
scripts/git-labs.test.cjs | 2c96f24f3b97aec9b74f9c965819d70c8e06a845 | 57106
scripts/git-m03-bash.cjs | c414c561f85e3e326988c9b3f8dce3bcc62e0b44 | 16388
scripts/git-pilot-audit.cjs | 4f7c5e19ae721f1adb7edc2b7135ba4580a81401 | 7928
scripts/html-browser-cases.cjs | 24ddb51feb29ffa6bfc2f79bfa8a7cb83a0320e2 | 24485
scripts/html-course.test.cjs | 62cc3a9131d38744d04a52b9e6a91430db195898 | 5499
scripts/html-labs.test.cjs | 9998f1aa7eb5166dbf70564be466252dbb883296 | 24503
scripts/js-browser-cases.cjs | ae37de12273f8c4b251b91c1fa02084b48205033 | 10983
scripts/progress.test.cjs | ab02df38a454aaa251ce80caaf14c8e17efa75a9 | 6358
scripts/validate-catalog.cjs | 4c1c49c1817e5b4b4ea3051d0f64f74f171bccdc | 12064
scripts/validators.test.cjs | 481e18cb01a87d0cef093512e88722248c0af364 | 18072
```
