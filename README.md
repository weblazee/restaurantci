# Restaurant Ci — sitio web estático

Sitio en tres archivos (`index.html`, `styles.css`, `main.js`) sin frameworks
ni dependencias externas. Fuentes y fotografías incluidas en `assets/`.

## Cómo abrirlo

```
python3 -m http.server 8000 --directory restaurant-ci
# luego http://localhost:8000
```

(o doble clic en `index.html` — algunas funciones requieren servidor por CORS de fuentes)

## Estructura

```
restaurant-ci/
├── index.html       Marcado semántico + JSON-LD Restaurant
├── styles.css       Sistema editorial (Fraunces + Inter Tight, paleta cálida)
├── main.js          Reveal en scroll, parallax sutil, formulario mailto
└── assets/
    ├── fonts/       Fraunces e Inter Tight (woff2, self-hosted)
    └── img/         Fotografía editorial en WebP
```

## Datos verificados

Toda la información de contacto, horarios y ubicación es real y verificable:

- **Dirección:** Rambla Ginjolers, 9 — 17480 Roses (Girona)
- **Teléfono:** +34 972 25 75 02
- **Correo:** sanesgallego@telefonica.net
- **Horario:** Lun, Mié–Dom 08:00–24:00 · Martes cerrado
- **Coordenadas:** 42.2618° N, 3.1759° E
- **Cocina:** mediterránea · brasería · tapas (€€)

Fuentes consultadas: ficha oficial en
[restaurantguru.com](https://es.restaurantguru.com/Ci-Roses),
[bravissima.cat](https://bravissima.cat/es/i/2711-restaurant-ci/) y
Google Maps.

Los platos y precios de la carta son una **selección representativa** basada
en las especialidades reseñadas en las fuentes públicas (arroz caldoso de
gambas y cigalas, rape a la brasa, hamburguesas, tapas, postres caseros).
Conviene contrastarlos con la carta del día antes de publicar.

## Fotografía

Las fotografías disponibles en perfiles públicos (Google Maps,
RestaurantGuru) se sirven como collages con marcas de agua, no aptas para
una pieza editorial. Por ello, las imágenes incluidas son **fotografía
gastronómica generada por IA** con dirección artística coherente (brasa,
mar, producto del Cap de Creus, ambiente Costa Brava), pensada como
*placeholders editoriales*.

> **Antes de publicar** se recomienda sustituirlas por fotografía propia
> del restaurante (producto real, sala, equipo). El sistema visual está
> preparado para imágenes en formato vertical 4:5 / 1024×1280.

## Notas de diseño

- Paleta cálida sobre fondo crudo (`#F1ECE2`), tinta carbón (`#14110D`),
  brasa (`#B14622`), oro (`#C8A864`).
- Composición editorial: numerales como anclas de sección, mosaico
  asimétrico, carta con líneas punteadas y precios alineados, bloque a
  sangrado completo para la brasa.
- Accesibilidad: jerarquía H1–H4 limpia, contraste AA, focus visible,
  navegación por teclado, `prefers-reduced-motion` desactiva parallax y
  fade-ins.
- SEO: title <60 c, meta description <160 c, Open Graph, Twitter Card,
  JSON-LD `Restaurant` con `address`, `geo`, `openingHoursSpecification`,
  `servesCuisine`, `priceRange`, `telephone`.
- Rendimiento: tres archivos, ~3 KB de JS, fuentes self-hosted con
  `preload` y `font-display:swap`, imágenes WebP con `loading="lazy"` y
  `decoding="async"`, sin dependencias de red.
