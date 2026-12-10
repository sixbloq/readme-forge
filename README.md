# README FORGE ── README工房

Generador de READMEs de perfil de GitHub con widgets SVG. Rellenas tus datos,
eliges un tema y exportas un ZIP con el `README.md` y las láminas listas para
subir a tu repositorio de perfil.

## Uso

Abre `index.html` en el navegador (funciona sin servidor ni build):

```bash
xdg-open index.html
```

- Edita el perfil, el stack, las skills y los enlaces en el panel izquierdo.
- Elige uno de los cuatro temas: `日本ブルータリズム`, `ターミナル`, `スイス`, `設計図`.
- Activa o desactiva secciones.
- `JALAR` importa repos, estrellas y lenguajes públicos desde la API de GitHub.
- `EXPORTAR .ZIP` descarga `README.md` + `assets/*.svg`.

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
| `contact` | directorio de enlaces en dos columnas |

Cada widget se genera para el tema activo con un único motor SVG
(`assets/render.js`): los temas solo cambian tokens de color, borde y grid.

## Temas

| Id | Nombre | Paleta |
| --- | --- | --- |
| `brutalist-jp` | 日本ブルータリズム | papel, tinta, bermellón |
| `terminal` | ターミナル | verde fósforo sobre negro |
| `swiss` | スイス | blanco y negro con acento rojo |
| `blueprint` | 設計図 | azul de plano sobre azul marino |
| `vaporwave` | 蒸気波 | rosa neón y cian sobre violeta |
| `risograph` | 孔版印刷 | crema, tinta verde y rojo riso |
| `dos` | DOS | blanco y amarillo sobre azul de terminal |
| `kawaii` | かわいい | rosa pastel y malva suave |

## Notas

- Sin dependencias ni proceso de build: HTML, CSS y JavaScript clásico.
- Las descargas se generan en el navegador; no se sube nada a ningún servidor.
- La importación de GitHub usa `api.github.com` sin token (límite de 60/h por IP).
- Los enlaces dentro de un SVG no son clicables en un README: por eso el
  Markdown exportado incluye la tabla de contacto aparte.
