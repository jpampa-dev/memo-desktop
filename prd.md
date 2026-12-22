# PRD: Memo

22 de diciembre de 2026 · Borrador 4 · Etapa 1 en marcha: la primera pantalla funciona en local, falta publicarla

Este documento se basta solo: reúne lo decidido hasta hoy. El repositorio será público, así que aquí no van correos, identificadores de cuenta, direcciones internas ni secretos.

En cada decisión se indica quién la tomó. **Dueño**: lo dijo él. **Propuesta**: la recomienda el asistente y falta confirmarla.

## Resumen

Un lugar en el navegador donde vive una criatura que te conoce. Le pides algo y hace aparecer lo que necesitas, armado con tu propia memoria: una hoja, una carta, un mapa, un archivo. Casi no habla: se expresa con sonidos y gestos. No maneja programas de otros; tiene los suyos.

La referencia del dueño es la película *Her*: la cercanía con alguien que te recuerda. La diferencia es que aquí esa cercanía no viene de conversar, sino de que la criatura te entiende y te trae lo justo.

> No abre programas: hace aparecer lo que necesitas, con lo que ya sabe de ti.

| Decisión | Elección | De quién | Estado |
|---|---|---|---|
| Dónde funciona | En el navegador | Dueño | Cerrada |
| Forma | Un escritorio, como un sistema operativo en la nube | Dueño | Cerrada |
| Cómo se le habla | Manteniendo presionado espacio; escribir es opcional | Dueño | Cerrada |
| Asistente | Una criatura tierna que habla poco y usa sonidos | Dueño | Cerrada |
| Nombre del proyecto y de la criatura | Memo | Dueño | Cerrada |
| Cuerpo de la criatura | Una forma viva de luz, inspirada en el personaje de Skydive, con diseño propio. Reemplaza al peluche | Dueño | Cerrada |
| Lo existente | Se puede quitar lo que estorbe | Dueño | Cerrada |
| Programas | Aplicaciones propias. Un asistente que controla una computadora le parece anticuado | Dueño | Cerrada |
| Ritmo | Memo actúa mientras la persona habla y se le puede interrumpir y corregir. Inspirado en Skydive, de OpenAI, pero sin controlar la computadora | Dueño | Cerrada |
| Compatibilidad | Abrir y guardar archivos de Word y Excel | Dueño | Cerrada; alcance en «Aplicaciones propias» |
| Cómo son esas aplicaciones | Simples y combinables, no copias de Word y Excel | Dueño | Cerrada |
| Recordar todo | Todo lo que se hace en el escritorio queda guardado en la memoria | Dueño | Cerrada; alcance en «Qué significa recordar todo» |
| Memoria | Una memoria nueva dentro de Amplify. No se usa ni se modifica el proyecto Memory | Dueño | Cerrada |
| Barra de aplicaciones | Notas, Fotos, Archivos y Música, siempre a mano, como en una Mac pero con diseño propio | Dueño | Cerrada; alcance de cada una por confirmar |
| Apariencia | Modo oscuro por defecto, con botón para pasar a modo claro; se recuerda la elección | Dueño | Cerrada |
| Idiomas | Español e inglés | Dueño | Cerrada |
| Dirección web | La gratuita de Amplify para empezar | Dueño | Cerrada |
| Proyecto | Carpeta y repositorio nuevos | Dueño | Cerrada |
| Usuario principal | La persona con la vida repartida; el dueño es el primer usuario | Dueño | Cerrada |

## Problema

La información de una persona está repartida entre notas, archivos, correos y chats. Cuando la necesita, tiene que recordar dónde la guardó, qué palabra usó y en qué programa está. Los asistentes de hoy responden con más texto que leer; no dejan las cosas listas para usar.

## Para quién es

**Decidido por el dueño el 22 de diciembre de 2026:** una persona con su vida repartida entre notas, archivos y chats que nunca encuentra lo que guardó. El primer usuario real es el propio dueño.

El caso que guía el producto: *«Me voy a Cusco en mayo»*. Tiene el boleto en un PDF, una nota sobre la altura y un presupuesto a medias.

Se consideraron también los estudiantes y las personas mayores; no son el usuario principal.

## Objetivos

1. Que alguien que nunca vio la app entienda qué hace en menos de 10 segundos, con el sonido apagado o sin hablar español.
2. Que pedir algo deje el escritorio **listo para usar**, no una respuesta para leer.
3. Que lo que se muestra sea de la persona de verdad, no inventado.
4. Que la criatura se recuerde después de cerrar la página.

## Fuera de alcance

- Un Windows en la nube: licencias y costo por usuario.
- Una computadora Linux en la nube manejada por la criatura. Se probó y se descartó: ver el anexo.
- Igualar a Word y Excel: macros, tablas dinámicas, control de cambios, plantillas complejas.
- Manejar los programas instalados en la computadora de la persona: una página web no puede.
- Escuchar con la página cerrada.
- Un asistente que conversa largo o finge sentimientos.

## La experiencia

### Escena principal (la del video)

1. El escritorio está casi vacío. La criatura duerme en una esquina.
2. La persona la toca. Se despierta, se estira y hace un sonido.
3. Dice o escribe: «Me voy a Cusco».
4. La criatura se emociona, sale corriendo y vuelve cargando cosas.
5. Se abren y se acomodan tres ventanas: el boleto, la lista para la altura y el mapa de recuerdos con las conexiones encendidas.
6. Falta algo: no hay presupuesto. La criatura inclina la cabeza y muestra una hoja en blanco. La persona acepta y la hoja se arma con los datos del viaje.
7. La persona cierra la página. Al volver, el escritorio está como lo dejó.

### La criatura

Reglas:

- **No dice palabras.** Solo sonidos cortos, de menos de un segundo.
- **Escribe poco.** Un globo de 12 palabras como máximo, y solo cuando el gesto no alcanza. Lo largo se lee en una ventana.
- **Nunca estorba.** Con el escritorio vacío está en el centro; al abrirse una ventana se va a la esquina inferior derecha, y vuelve al centro cuando se cierran todas. No tapa lo que se está leyendo y se puede mover o mandar a dormir.
- **No finge.** Si se le pregunta, dice que es una inteligencia artificial.
- **Todo sonido tiene su equivalente visible,** y hay un botón de silencio siempre a mano.

| Estado | Qué se ve | Sonido |
|---|---|---|
| Dormida | Respira, ojos cerrados | Ninguno |
| Despierta | Se estira y mira a la persona | Saludo que sube |
| Escucha | Orejas o antenas arriba | Tono suave al abrir el micrófono |
| Busca | Sale corriendo, rastrea | Pasitos |
| Trae algo | Vuelve cargando la ventana | Logro breve |
| No encontró | Vuelve con las manos vacías | Dos notas que bajan |
| Duda | Inclina la cabeza | Pregunta corta |
| Pide confirmar | Se pone delante de lo que se va a borrar | Alerta suave |
| Falló algo | Se rasca, muestra «Reintentar» | Nota apagada |

Los sonidos se generan en el navegador (Web Audio), sin archivos con derechos de terceros y sin costo por uso.

**El aspecto.** El 22 de diciembre de 2026 el dueño vio tres estilos creados con Codex (peluche, gotita y robotito) y eligió el **peluche suave**. Después pidió **algo minimalista**: formas planas y pocos colores, sin pelo ni costuras. Está redibujado en SVG, con ojos, orejas, cuerpo y pies por separado para animarlo, y puesto en la maqueta. Se generó pidiendo que no se pareciera a personajes conocidos; no se hizo una búsqueda formal de parecidos.

Ese mismo día el dueño pidió que el personaje fuera **como el de Skydive**, de OpenAI: una forma de vidrio luminoso que se deforma y se convierte en la barra para escribir. Versión propia en `design/escritorio-vivo/02-memo-luz.html`: cuerpo violeta con luz durazno y celeste, dos ojos y orejas que brotan del mismo cuerpo según el estado. No se copian su flor celeste ni su flecha: es la imagen de otra marca. El peluche queda como alternativa en `01-cusco.html`.

### La voz

**Decidido por el dueño:** se habla **manteniendo presionada la barra espaciadora**; escribir es opcional. Lo demás de esta sección es propuesta.

Maqueta: `design/escritorio-vivo/03-memo-voz.html`.

1. La persona mantiene espacio, habla y suelta para terminar. En el teléfono, o con el ratón, mantiene presionado a Memo. La primera vez se avisa que el navegador puede enviar la voz a su proveedor.
2. Memo levanta las orejas y su cuerpo se mueve con el volumen: así se ve que está oyendo. Las palabras aparecen **debajo de Memo**, no en la barra, que mantiene su tamaño. Si la frase es larga, se ve el final.
3. Actúa apenas entiende: al oír «Cusco» empieza a traer ventanas. Los cambios de datos esperan al final de la frase.
4. «Espera» lo detiene. «El hotel cuesta 200» cambia la hoja, y se puede deshacer.
5. Si lo dicho no coincide con un documento, no cambia el documento: lo señala y pregunta.
6. Responde con sonidos y gestos, más bajito mientras escucha.
7. El micrófono solo está abierto mientras se mantiene presionado; también se cierra con Escape o al cambiar de ventana.
8. El aviso «Mantén espacio para hablar» va **debajo de Memo** (elegido por el dueño), en el mismo sitio que las palabras. Deja de salir tras usar la voz tres veces y vuelve al pasar el ratón sobre Memo.
9. Un ícono de teclado en la barra abre el campo de texto, donde espacio vuelve a ser un espacio. Si un botón tiene el foco, un toque corto de espacio lo pulsa, para no romper el uso con teclado.

### El escritorio

- **Memo mantiene el orden** (pedido por el dueño; estas reglas son propuesta):
  - Lo principal va al centro, hasta dos ventanas grandes; lo pequeño, en columnas a los lados. Todo alineado arriba, con la misma separación y sin encimarse.
  - Lo que no entra se guarda, sin cerrarse, y queda como botón arriba a la izquierda.
  - Si la persona arrastra una ventana, se queda donde la dejó. «Ordenar», con un botón o por voz, la devuelve a su sitio.
- Ventanas que se mueven, cambian de tamaño, se minimizan y se cierran, también con el teclado.
- Una barra solo con las aplicaciones y un ícono de teclado para escribir.
- En el teléfono no hay ventanas flotantes: una a la vez, con pestañas para cambiar.
- **Se adapta al ancho y al alto** (pedido por el dueño). La barra nunca tapa contenido: cada ventana termina antes de ella y, si no cabe, se desplaza por dentro con su título fijo. Si falta espacio, Memo se achica y se sienta al lado de la barra, y los botones de arriba pasan a ser íconos.

| Ventana | Qué muestra | De dónde sale |
|---|---|---|
| Nota | Una página, por secciones, editable | La memoria |
| Archivo | PDF o imagen, dentro del escritorio | Los archivos de la persona |
| Mapa | Los recuerdos como constelación, con sus conexiones | La memoria |
| Cajón | Todas las páginas con portada, tipo y orden | La memoria |
| **Hoja** | Números que se calculan solos | La criatura, con datos de la memoria |
| **Carta** | Texto para leer, enviar o imprimir | La criatura, con datos de la memoria |

### Aplicaciones propias

**La persona pide algo y aparece; si prefiere explorar, abre las aplicaciones desde la barra.** La barra la pidió el dueño el 22 de diciembre de 2026; Memo sigue siendo el camino principal. Quien dice «me voy a Cusco» no quiere una hoja de cálculo; quiere saber cuánto gasta, qué lleva y a qué hora sale el tren. La criatura arma esa escena con piezas simples.

| Pieza | Hace | No hace |
|---|---|---|
| Hoja | Filas, sumas, fórmulas básicas, un gráfico | Macros ni tablas dinámicas |
| Carta | Títulos, listas, tablas, imágenes | Maquetación compleja |
| Mapa | Recuerdos y sus conexiones | |
| Archivo | Ver un PDF o una imagen | Editarlos |
| Lista | Pendientes que se tachan | |

Reglas:

- **Las piezas se hablan.** Si cambia el precio del hotel en la hoja, cambia en la carta del viaje.
- **Cada dato recuerda de dónde salió.** Al tocar «230», se ve el boleto del que vino.
- **La criatura edita igual que la persona,** con órdenes claras del programa, no moviendo el ratón. Se ve qué cambió y se deshace con un toque.
- **Se guarda solo.** No existe el botón «Guardar» ni la pregunta por el formato.

**Las cuatro aplicaciones de la barra** (maqueta: `design/escritorio-vivo/04-escritorio.html`; el alcance es propuesta):

| Aplicación | Hace | No hace |
|---|---|---|
| Notas | Escribir, guardar sola, borrar en dos pasos. «Anota que…» crea una | Formato, carpetas |
| Fotos | Ver en cuadrícula y en grande | Editar, reconocer caras |
| Archivos | Reunir boletos, hojas, notas y fotos; al tocar uno se abre su ventana | Carpetas dentro de carpetas, compartir |
| Música | Tres piezas creadas en el navegador, volumen; baja sola cuando Memo escucha | Spotify, subir canciones: evita problemas de derechos |

**Compatibilidad.** Descargar como `.xlsx`, `.docx` y PDF, y abrir archivos sencillos de Word y Excel. Lo que no se pueda conservar se avisa, y **el archivo original nunca se modifica**.

**Referencia del dueño:** los artefactos de Claude. Una hoja que vive dentro de la página, se edita, calcula y se descarga; no un Excel.

**Maqueta hecha el 22 de diciembre de 2026** (`design/escritorio-vivo/01-cusco.html`): la escena de Cusco con la criatura, sus sonidos y una hoja que calcula. Su descarga es un `.xlsx` con fórmulas, comprobado al abrirlo en LibreOffice; falta abrirlo en Excel. Los sonidos no se escucharon todavía.

Piezas libres para no empezar de cero (licencia y actividad leídas en GitHub el 22 de diciembre de 2026; sin probar):

| Para | Opción | Licencia |
|---|---|---|
| Carta | [Tiptap](https://github.com/ueberdosis/tiptap) | MIT |
| Hoja | Tabla propia sencilla; si se queda corta, [Univer](https://github.com/dream-num/univer) | Apache-2.0 |
| Escribir Word | [docx](https://github.com/dolanmiu/docx) | MIT |
| Leer Word | [mammoth.js](https://github.com/mwilliamson/mammoth.js) | BSD-2-Clause |
| Leer y escribir Excel | [ExcelJS](https://github.com/exceljs/exceljs), sin cambios desde enero de 2025 | MIT |
| Ventanas | [daedalOS](https://github.com/DustinBrett/daedalOS) como referencia | MIT |

En Univer, leer y escribir `.xlsx` va en un paquete aparte del código libre: comprobar sus condiciones antes de usarlo.

### Qué significa «recordar todo»

- **Sí:** lo que la persona guarda, los archivos que se crean o se abren, y un resumen de lo que se pidió y lo que se hizo.
- **No:** grabar la pantalla, las teclas ni lo que se visita en el navegador.
- Cada recuerdo se puede ver, corregir y borrar. Hay un modo «no recuerdes esto».

## Requisitos funcionales

**Imprescindible**

| ID | Requisito | Se da por bueno cuando |
|---|---|---|
| R1 | Pedir por voz, manteniendo espacio; escribir es opcional | Se hace la escena principal de las dos formas |
| R1b | Actuar mientras la persona habla | Con «Me voy a Cusco en mayo», la primera ventana aparece antes de terminar una frase larga. Borrar o guardar siempre espera al final. Donde el navegador no dé resultados parciales de voz, actúa al terminar |
| R1c | Interrumpir y corregir | Por voz o por texto, «no, mejor en junio» detiene lo que está en curso y cambia lo ya mostrado, sin empezar de cero |
| R2 | La criatura abre y acomoda ventanas | Una petición abre entre 1 y 4 ventanas sin que se tapen |
| R3 | Todo sale de la memoria de la persona | Cada ventana lleva a su página o archivo; nada se inventa |
| R4 | Estados y sonidos de la criatura | Se ven los nueve estados; en silencio se entiende lo mismo |
| R5 | Guardar algo nuevo | «Anota que…» crea una página y aparece en el mapa conectada |
| R6 | El escritorio se recuerda | Al recargar, vuelven las mismas ventanas en su sitio |
| R7 | Ejemplo listo para probar | Una cuenta nueva carga recuerdos de ejemplo con un toque, y los borra con otro |
| R8 | Confirmar antes de borrar | Ningún borrado ocurre en un solo paso |
| R9 | Errores con salida | Sin red, sin micrófono, sin base de datos o en el límite diario, se dice qué pasó y qué hacer |
| R9b | Hoja propia | «Hazme el presupuesto» arma una hoja con datos de la memoria, que se edita, se recalcula, se guarda sola y se descarga en `.xlsx` |
| R10 | Teléfono | La escena principal se completa en una pantalla de 390 px de ancho |

R7 no es un adorno: **el jurado entra con una cuenta vacía**, y sin datos la criatura no tiene nada que traer.

**Deseable, si sobra tiempo**

| ID | Requisito |
|---|---|
| R11 | Carta propia, con descarga en `.docx` y PDF |
| R12 | Abrir un `.xlsx` o `.docx` sencillo de la persona |
| R13 | La criatura avisa sola de algo próximo: «el tren sale mañana» |
| R14 | Recuerda gustos de la conversación, visibles y borrables |
| R15 | La criatura cambia un poco según lo que la persona guarda |

## Requisitos de calidad

- **Rapidez percibida.** La criatura reacciona en menos de 0,1 s aunque la respuesta tarde. La base de datos se duerme por falta de uso y la primera consulta tardó 20 s en una medición: hay que despertarla al abrir la página.
- **Accesibilidad.** Todo se puede hacer con teclado; contraste AA; con «reducir movimiento» activado, la criatura cambia de pose sin animarse; el lector de pantalla recibe el estado en texto.
- **Idioma.** Interfaz en español e inglés, según el navegador y con cambio manual. Los ejemplos también.
- **Privacidad.** El micrófono solo se abre cuando la persona lo pide. En Chrome, el reconocimiento de voz pasa por servidores de Google: hay que decirlo.

## Arquitectura propuesta

```
Navegador: escritorio, Memo, voz, sonidos, piezas, órdenes conocidas
   │  modo de ejemplo: sin cuenta, datos en el navegador, sin base de datos
   │
Next.js en AWS Amplify Gen 3 (plan gratuito)
   ├── /api/memo ── modelo en Amazon Bedrock (se paga por uso)
   └── backend de Amplify: Postgres 17 + pgvector, inicio de sesión, permisos por fila
```

| Parte | Tecnología | Por qué |
|---|---|---|
| App | Next.js 16.2 o posterior, React, TypeScript | Es la vía con adaptador oficial en la skill de Amplify |
| Publicación | Amplify Gen 3, `aws amplifygen3`, en N. Virginia | Lo pide la competencia; plan de 0 dólares |
| Estilo y animación | CSS y SVG propios, sin biblioteca visual | Ya están resueltos en la maqueta |
| Voz | Web Speech API del navegador | Sin costo; escribir es la alternativa |
| Sonidos y música | Web Audio | Sin archivos ni derechos |
| Entender lo que se pide | Primero reglas en el navegador para lo conocido; el resto, AI SDK con Bedrock | Respuesta inmediata y menos gasto |
| Memoria | Postgres del backend de Amplify, texto completo y pgvector | Todo en Amplify y en un solo repositorio |
| Hoja | Cálculo propio y escritura propia de `.xlsx` | Funciona en la maqueta; se cubre con pruebas |
| Pruebas | Vitest para cálculo, orden de ventanas y órdenes; Playwright para la escena en varios tamaños | |

- **El modelo elige acciones, no escribe interfaz.** Tiene una lista cerrada: abrir una ventana, ordenar, anotar, cambiar un dato, preguntar. El código valida cada acción. Un contenido guardado nunca puede dar órdenes al agente.
- **El modo de ejemplo no depende de la base de datos ni del modelo.** Si fallan, la escena de Cusco sigue funcionando.
- **Freno de gasto:** `/api/memo` tiene un tope diario por visitante y otro total. Al llegar al tope, o si no se puede comprobar, responden solo las reglas del navegador. Además, una alerta de presupuesto en AWS.

### Límites del plan gratuito que mandan en el diseño

Leídos el 22 de diciembre de 2026 en la [página de precios](https://aws.amazon.com/amplify/pricing/), la [guía](https://docs.aws.amazon.com/amplify/latest/userguide/pricing.html) y la skill:

| Límite | Qué hacemos |
|---|---|
| El backend se pausa tras 7 días sin uso y **no se reanuda solo** | Del 16 de enero al 12 de febrero: revisión programada y reanudar a mano (`backend resume`). Falta comprobar qué cuenta como uso |
| 100 BCU-hora al mes: unas 200 horas despierta, al mínimo | No mantenerla despierta: se duerme a los 5 minutos y despierta en segundos |
| 5 horas de vCPU al mes, **compartidas entre páginas y compilaciones** | Páginas estáticas; probar en local y publicar pocas veces |
| 60 segundos por petición y 6 MB por envío | Respuestas en partes; límite de tamaño al subir |
| 100 correos de acceso al día por cuenta | Entrar con Google, o usar el ejemplo sin cuenta |
| Bedrock se cobra aparte | Reglas primero, modelo pequeño, topes |

### Lo que la memoria nueva debe hacer

| Necesidad | Primera versión |
|---|---|
| Guardar | Notas, listas, hojas y archivos, cada uno con su dueño y permisos por fila |
| Conectar | Enlaces entre recuerdos, para el mapa |
| Buscar | Texto completo; pgvector solo si las pruebas muestran que hace falta |
| Saber de dónde salió | Cada dato de una hoja apunta a su nota o archivo |
| Borrar | Siempre en dos pasos |
| Recordar el escritorio | Ventanas abiertas y su lugar |

Archivos propios de la persona: por decidir en la etapa 3. Amplify Gen 3 no trae almacenamiento; se conecta un bucket de S3, que se cobra aparte.

## La hackathon

«Amplify Your Ideas», de AWS. Bases oficiales completas leídas el 22 de diciembre de 2026 en la [pestaña Rules](https://builder.aws.com/build/hackathons/f6996585-e410-3e91-911c-cffaf779e7ae/amplify-your-ideas?tab=rules), actualizadas el 9 de diciembre de 2026.

**Entrega:** 15 de enero de 2027, 23:59 hora del Pacífico.

| Criterio, 25 % cada uno | Cómo lo atacamos |
|---|---|
| Innovación técnica y originalidad (define los empates) | Una criatura que actúa sobre tu memoria, en vez de otro chat |
| Ejecución | Pocas cosas, terminadas; errores con salida; teléfono |
| Utilidad e impacto | Un usuario con nombre y un problema que se ve resuelto |
| Creatividad y narración | La escena de Cusco, que se entiende sin palabras |

Qué hay que entregar:

- [ ] App abierta al público en AWS Amplify, en el plan gratuito, durante toda la evaluación: del 16 de enero al 12 de febrero de 2027, hora del Pacífico
- [ ] Prueba de que se instaló y se usó la *skill* de Amplify
- [ ] Repositorio público con licencia abierta (OSI) y un README que permita ejecutarla
- [ ] Video público de menos de 3 minutos (YouTube, Vimeo, Facebook Video o Youku) que mencione la competencia en voz alta, con `#AWSAmplifyCompetition` al comienzo de la descripción y sin marcas ni música ajenas sin permiso
- [ ] Artículo de al menos 500 palabras en AWS Builder Center: problema, construcción, un momento «ajá», aprendizajes y costo real
- [ ] Una categoría: `#daily-life-enhancement`. Recomendada al dueño el 22 de diciembre; falta su visto bueno

Si falta algo de la lista, o la app no está accesible para los jueces y la IA que puntúa, no se evalúa.

**Detalles de las bases que afectan el trabajo** (segunda lectura completa, 22 de diciembre de 2026):

- **También puntúa una IA.** La app debe entenderse y usarse sin micrófono, sin cuenta y sin ayuda: el ejemplo se inicia con un botón visible y el contenido va como texto real, no solo dibujado.
- **El video no puede mostrar marcas ajenas sin permiso.** Grabar sin la barra del navegador ni logos, y no nombrar ni mostrar Mac, Skydive o *Her*. En la app, el botón dirá «Descargar hoja (.xlsx)» en vez de «Descargar en Excel».
- **El artículo exige siete cosas:** qué se hizo y por qué importa, un hallazgo, un consejo para la comunidad, qué se aprendió y qué se haría distinto, el costo de operarla, la categoría, y los enlaces a la app, el repositorio y el video.
- **Los 50 finalistas tienen una semana para mejorar su entrega,** con la app siempre abierta. Conviene mantenerla abierta hasta el anuncio, no solo hasta el 12 de febrero.
- **Hay que tener perfil en AWS Builder Center.** La edad, el país de residencia y el empleo se pueden verificar, por ejemplo con LinkedIn.

**Lo que dicen las bases sobre nuestras dudas:**

| Duda | Respuesta |
|---|---|
| ¿La app debe ser nueva? | Sí: «Create an original application that has not been previously published» |
| ¿Puede apoyarse en un servidor propio que ya existía? | **Las bases no lo dicen.** Ni lo permiten ni lo prohíben, y no piden declararlo |
| ¿Ese código también debe ser público? | **No está claro.** Piden un repositorio público, con licencia OSI, que contenga «the application code», sin definir si incluye un servidor aparte |
| ¿Se puede exigir inicio de sesión? | No lo dicen. La app debe ser accesible para los jueces y para la IA que puntúa |
| ¿Idioma? | No encontramos ningún requisito |
| ¿Cuántas entregas? | Una por persona o equipo, de hasta cinco personas |

**Países excluidos,** según dónde **vive** la persona: Afganistán, Argentina, Australia, Bielorrusia, Brasil, Brunéi, Catar, Corea del Norte, Croacia, Cuba, Emiratos Árabes Unidos, Filipinas, Hong Kong, Indonesia, Irán, Italia, Kuwait, Malta, Portugal, Rusia, Arabia Saudita, Singapur, Tailandia, Uruguay, Vietnam, y las regiones de Crimea, Donetsk y Luhansk. Perú no está en la lista. Tampoco pueden participar menores de 18 años, empleados de Amazon o AWS, sus familiares inmediatos ni quienes viven con ellos.

**Ya no hace falta** preguntar a los organizadores: la app no se apoya en ningún servidor anterior.

## Plan de construcción

| Etapa | Fechas | Resultado | Se da por terminada cuando |
|---|---|---|---|
| 1. Cimientos | 23 de diciembre | Repositorio público con licencia MIT, Next.js y primera publicación en Amplify, casi vacía | La dirección pública abre desde un teléfono |
| 2. Escritorio y Memo | 24 al 28 de diciembre | Escena de Cusco con datos de ejemplo: Memo, voz, ventanas ordenadas, hoja con descarga, modo oscuro, teléfono | La escena sale 10 de 10 veces y está publicada; el 29 al 31 queda de margen |
| 3. Memoria y cerebro | 29 de diciembre al 5 de enero | Cuenta, notas y archivos guardados, búsqueda, Bedrock | «Anota que…» sigue ahí al volver desde otro equipo |
| 4. Completar | 6 al 9 de enero | Español e inglés, Fotos y Música, prueba con tres personas | Tres personas la usan sin ayuda |
| 5. Entregar | 10 al 14 de enero | Solo arreglos; video, artículo, README y envío el 14 | Lista de entrega completa |
| 6. Vigilar | 16 de enero hasta el anuncio de ganadores | App disponible para el jurado | Revisión cada 3 días: abre, guarda y no está pausada |

**Orden de recorte si hay atraso:** Música, Fotos, carta (R11) y abrir archivos de Word o Excel (R12). El 6 de enero, si la etapa 3 no está lista, se descartan R11 a R15.

**Prueba de la skill de Amplify.** Guardar desde el primer día, en `docs/amplify-skill.md`: la salida de `aws agent-toolkit list-installed-skills`, qué archivos de la skill se siguieron en cada paso y los comandos usados, sin identificadores de cuenta. Las bases piden la prueba, pero no dicen en qué formato.

## Cómo sabremos que funciona

- Tres personas que no la conocen explican qué hace tras ver 10 segundos sin sonido.
- La escena principal sale bien 10 de 10 veces seguidas.
- Con 30 a 40 notas reales, lo buscado aparece entre los cinco primeros resultados en al menos el 85 % de las preguntas. Hoy la búsqueda está ajustada con solo 2 páginas.
- Costo real por conversación medido, no estimado.

## Riesgos

| Riesgo | Qué hacemos |
|---|---|
| Terminar construyendo un Office o un sistema operativo | Lista cerrada de lo que hace cada pieza. Orden: escena de Cusco, voz, Notas y Archivos; Fotos y Música van al final y son lo primero que se recorta |
| Un archivo de Word o Excel se ve distinto | Avisar qué no se conserva y no tocar nunca el original |
| La hoja calcula mal | Pruebas con resultados conocidos y pocas fórmulas |
| Reconocimiento de voz desigual entre navegadores | Escribir siempre funciona igual de bien |
| Actuar mientras se habla (R1b) abre algo equivocado o sale lento | Probarlo antes que el resto de la voz; adelantar solo acciones que se deshacen |

## Preguntas resueltas

| # | Pregunta | Recomendación |
|---|---|---|
| 1 | ¿Para quién es? | **Resuelta:** la persona con la vida repartida, con el dueño como primer usuario |
| 2 | ¿Cómo se llama el proyecto y cómo se llama la criatura? | **Resuelta:** los dos se llaman «Memo». Falta revisar marcas y dominios antes de publicar |
| 3 | ¿Qué cuerpo tiene? | **Resuelta:** una forma viva de luz, como la de Skydive pero propia; antes se había elegido el peluche |
| 4 | ¿Se reutiliza el servidor de Memory? | **Resuelta:** no. Memoria nueva en el backend de Amplify: todo el código es nuevo y público |
| 5 | ¿Dominio nuevo o el actual? | **Resuelta:** la dirección gratuita de Amplify; un dominio propio se puede agregar antes del video |
| 6 | ¿La criatura hace solo sonidos o también dice palabras, como en *Her*? | **Resuelta por el dueño:** casi no habla; usa sonidos y gestos |
| 7 | ¿Español, inglés o los dos? | **Resuelta:** los dos, según el navegador y con cambio manual |

## Anexo: la computadora Linux, probada y descartada

La idea era que la criatura manejara un Linux con LibreOffice. Funciona, pero se siente como un programa viejo dentro de una página, pesa, cuesta por hora y no distingue al producto.

**Prueba hecha el 22 de diciembre de 2026**, en una computadora local, con el escritorio Linux de Agent Zero (XFCE mostrado en la web con Xpra). Su inteligencia artificial no se probó: la hoja la creó un programa.

| Paso | Resultado |
|---|---|
| Abrir el escritorio ya iniciado dentro de una página | 1 s |
| Abrir en LibreOffice una hoja ya preparada | 1,3 s |
| Cambiar un precio con ratón y teclado desde el navegador | Funciona; el total se recalcula |
| Guardar en `.xlsx` | Funciona, pero antes LibreOffice pregunta por el formato |
| Memoria usada | 1,6 GB |
| Tamaño de la imagen | 12,4 GB: demasiado para la nube |

La imagen de [LibreOffice de LinuxServer](https://github.com/linuxserver/docker-libreoffice) pesa menos (3,2 GB), pero abre un escritorio con íconos.

**Otros sistemas parecidos** (buscados el 22 de diciembre de 2026, leídos en su documentación y sin probar):

| Proyecto | Qué tiene | Qué nos enseña |
|---|---|---|
| [Agent Zero](https://github.com/agent0ai/agent-zero) (MIT) | Escritorio Linux con LibreOffice, navegador, archivos y memoria; se ve y se controla desde el navegador | Es lo más parecido a la idea. Sirve para probar qué se siente antes de construir |
| [OpenRoom](https://github.com/MiniMax-AI/OpenRoom) (MIT) | Escritorio web donde el agente usa cada aplicación | Cómo un agente maneja ventanas web sin mover el ratón |
| [Puter](https://github.com/HeyPuter/puter) (AGPL-3.0) | Escritorio web completo, con archivos y aplicaciones | Referencia de ventanas; su licencia obliga a publicar los cambios |

Hay muchos escritorios con agente. **El escritorio solo no es original; lo son la criatura y que parta de tu memoria.** Ahí va el esfuerzo.

## Archivos de esta carpeta

| Ruta | Qué es |
|---|---|
| `prd.md` | Este documento |
| `design/escritorio-vivo/01-cusco.html` | Maqueta de la escena principal: se abre en Chrome |
| `design/escritorio-vivo/02-memo-luz.html` | La misma escena con Memo de luz |
| `design/escritorio-vivo/03-memo-voz.html` | Memo escucha: con micrófono o con un ejemplo automático |
| `design/escritorio-vivo/04-escritorio.html` | **Maqueta vigente:** escritorio con barra de aplicaciones, voz y modo oscuro |
| `design/criatura/estilos/` | Los tres estilos creados con Codex |
| `design/criatura/peluche.svg` | La criatura elegida, redibujada por partes |
| `design/referencias/memory-visual/` | Maquetas anteriores; `01-constelacion.html` sirve de base para el mapa |
| `design/referencias/system.md` | Colores y estilos de Memory, de donde parte la maqueta |
