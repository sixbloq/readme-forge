# README FORGE ── README工房

Generador de READMEs de perfil de GitHub con widgets SVG. Rellenas tus datos,
eliges un tema y exportas un ZIP con el `README.md` y las láminas listas para
subir a tu repositorio de perfil.

## Uso

Abre `index.html` en el navegador (funciona sin servidor ni build):

```bash
xdg-open index.html
```

- Edita el perfil, el stack, las skills, los proyectos, la experiencia, las
  certificaciones y los enlaces en el panel izquierdo.
- Sube una foto de perfil (se recorta y convierte a data URI para que el SVG sea
  autocontenido) o deja que `JALAR` la importe de GitHub.
- Elige uno de los cuatro temas: `日本ブルータリズム`, `ターミナル`, `スイス`, `設計図`.
- Activa o desactiva secciones.
- `JALAR` importa repos, estrellas y lenguajes públicos desde la API de GitHub.
- `EXPORTAR .ZIP` descarga `README.md` + `assets/*.svg`.
- El selector `ES / EN / FR` de la barra superior cambia el idioma de toda la
  interfaz (se guarda en `localStorage`).

## Idiomas

La interfaz está disponible en **español**, **inglés** y **francés**. Los textos
viven en `assets/i18n.js`; el HTML usa claves `data-i18n`, `data-i18n-html` y
`data-i18n-ph`, y la app las aplica al cambiar de idioma.

## Estructura

```
readme-forge/
├── index.html
└── assets/
    ├── styles.css      # interfaz brutalista
    ├── render.js       # temas + dibujo de widgets + markdown
    ├── zip.js          # ZIP mínimo (método store)
    └── app.js          # estado, formulario, vista previa, importación
```

## Widgets

| Widget | Contenido |
| --- | --- |
| `about` | nombre, alias, base, rol, enfoque, dato curioso, ahora, encargos |
| `stack` | chips agrupados por tecnología |
| `skills` | barras de nivel 1–5 |
| `stats` | repos, estrellas, años, lenguaje principal y distribución |
| `projects` | proyectos con descripción y tecnología |
| `experience` | trayectoria con rol, lugar, periodo y descripción |
| `certs` | certificaciones en dos columnas |
| `contact` | foto de perfil opcional y directorio de enlaces |

Cada widget se genera para el tema activo con un único motor SVG
(`assets/render.js`): los temas solo cambian tokens de color, borde y grid.

## Temas

| Id | Nombre | Paleta |
| --- | --- | --- |
| `brutalist-jp` | 日本ブルータリズム | papel, tinta, bermellón |
| `brutalist-ru` | ロシア構成主義 | crema, negro y rojo constructivista |
| `terminal` | ターミナル | verde fósforo sobre negro |
| `swiss` | スイス | blanco y negro con acento rojo |
| `blueprint` | 設計図 | azul de plano sobre azul marino |
| `vaporwave` | 蒸気波 | rosa neón y cian sobre violeta |
| `risograph` | 孔版印刷 | crema, tinta verde y rojo riso |
| `dos` | DOS | blanco y amarillo sobre azul de terminal |
| `kawaii` | かわいい | rosa pastel y malva suave |
| `cybercore` | サイバーコア | cian y magenta sobre negro |
| `frutiger-aero` | フルーティガー・エアロ | azul cielo, blanco y lima |
| `laincore` | レインコア | malva apagado y gris CRT |
| `dreamcore` | ドリームコア | lavanda y rosa soñador |
| `lgbt` | レインボー | rosa con franja arcoíris |
| `furry` | ファーリー | naranja cálido y crema |
| `witchcore` | ウィッチコア | pergamino, marrón y oro |
| `internetcore` | インターネットコア | gris web, azul enlace y verde |
| `neumorphism` | ニューモーフィズム | gris azulado suave con relieves |

Cada tema no solo cambia la paleta: también la composición. Las variantes del
motor son `header` (`bar` · `tab` · `window` · `plain`), `chip` (`outline` ·
`solid` · `underline`), `gauge` (`blocks` · `bar` · `ascii` · `dots`), `seal`
(`square` · `circle`), `radius` y la maquetación de cada widget: `aboutStyle`
(`rows` · `poster` · `terminal`), `stackStyle` (`chips` · `columns` · `inline`),
`statsStyle` (`grid` · `hero` · `columns`) y `contactStyle` (`columns` · `list` ·
`chips`).

Además, cada tema dibuja un motivo de fondo propio: sol japonés, constructivismo
ruso, scanlines de CRT, retícula suiza, plano técnico, sol con rejilla
vaporwave, semitono riso, bisel de ventana, corazones kawaii, HUD cybercore,
burbujas aero, red de nodos laincore, nubes dreamcore, arcoíris lateral LGBT,
huellas furry, estrellas y doble marco witchcore y ventana web internetcore.

Y una firma propia de la estética: prompt `$` o `C:\>` en terminal y DOS,
chips con esquinas biseladas y glitch en cybercore, sello con carita en kawaii
o huella en furry, medidores arcoíris en LGBT, degradados en Frutiger Aero y
Vaporwave, bloque de plano técnico en blueprint, franja de obra en
internetcore, texto vertical en el brutalismo japonés y sello de lacre en
witchcore.

Cada tema usa además su propia tipografía y densidad de retícula, y todos los
pares de color de texto cumplen contraste AA (4.5:1) sobre su fondo.

## Personalización

En la sección ESTILO de la app, el panel **PERSONALIZAR COLORES** permite:

- Editar los 7 colores del tema: papel, tinta, acento, fondo y texto de
  cabecera, fondo y texto del sello.
- Cambiar la estructura: cabecera, chips, medidor, sello, radio y la
  maquetación de sobre mí, stack, stats y contacto.
- Partir del tema seleccionado: al tocar cualquier control se crea el tema
  `カスタム` con esa base.
- El tema personalizado se guarda en `localStorage` y sobrevive a recargas.

## Notas

- Sin dependencias ni proceso de build: HTML, CSS y JavaScript clásico.
- Las descargas se generan en el navegador; no se sube nada a ningún servidor.
- La importación de GitHub usa `api.github.com` sin token (límite de 60/h por IP).
- Los enlaces dentro de un SVG no son clicables en un README: por eso el
  Markdown exportado incluye la tabla de contacto aparte.
