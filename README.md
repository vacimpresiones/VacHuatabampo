# VAC Lonas · Huatabampo, Sonora

Sitio en español de VAC Impresión & Diseño. Incluye un catálogo con fotos del taller, cinco guías de servicios, preguntas frecuentes y un cotizador. El cliente revisa el resumen y abre WhatsApp para enviarlo al +52 647 404 0838. VAC confirma el precio y la entrega en el chat.

## Vista previa local

Desde la raíz del repositorio, con Node.js y npm disponibles, ejecuta `npm run dev` y abre la dirección que muestra la terminal.

## Edición y generación

- Edita la portada en `vac-impresion/content/home.html` y las guías en `lonas.html`, `anuncios.html`, `letras.html`, `vinil.html` y `rotulacion.html` de la misma carpeta.
- Las fotos están en `vac-impresion/dist/fotos/`. Si cambias una imagen, actualiza su texto alternativo en la fuente correspondiente. El archivo `vac-impresion/dist/fotos.js` controla la vista ampliada.
- En Vercel el generador usa el dominio de producción del proyecto. La variable SITE_ORIGIN o la opción --origin permiten fijar el dominio HTTPS de forma explícita.

```sh
node vac-impresion/build.mjs --origin https://example.com
```

La raíz estática es `vac-impresion/dist/`. Conserva en Git la salida generada junto con sus fuentes. Revisa la portada, las guías y el enlace de WhatsApp antes de publicar. La generación por sí sola no publica el sitio.

Consulta [SEO y medición](SEO.md) para revisar los cambios, revertirlos o preparar la medición de solicitudes.
