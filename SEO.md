# SEO local de VAC Lonas

## Registro del 28 de diciembre de 2026 · Huatabampo

Preparado para Vercel desde main. Sin datos de posicionamiento verificados.

| Cambio | Intención del cliente | Cómo revertirlo |
| --- | --- | --- |
| Portada de VAC Lonas y guías de lonas, vinil, rotulación, anuncios y letras 3D con preguntas frecuentes en el HTML inicial | Elegir un producto y cotizarlo en Huatabampo | Recuperar las fuentes y el generador de la versión anterior. Regenerar y revisar las rutas afectadas. |
| Enlace a la ficha local de Google Maps en el pie de página y horario revisado con Google, lunes a viernes de 9:00 a 19:00 y sábado de 9:00 a 16:00 | Ubicar el taller y planear una visita | Corregir los datos en la fuente común y regenerar todas las páginas. Comprobar que coincidan con la ficha vigente. |
| Pregunta opcional sobre cómo conocieron a VAC y eventos de intención de contacto en `dataLayer` | Distinguir cómo llegan las consultas al cotizador | Revertir juntos el campo y sus manejadores. Comprobar que el mensaje de WhatsApp siga abriendo con el resumen correcto. |

Antes de desplegar, guarda el identificador de la versión probada. Para una reversión completa, recupera su carpeta `vac-impresion/dist/` y verifica los enlaces internos, el teléfono, el mapa y el cotizador. Si es el primer lanzamiento, conserva la vista previa privada hasta terminar las comprobaciones.

## Medición pendiente

No se proporcionaron identificadores de analítica ni acceso a Search Console. Abrir WhatsApp muestra intención de contacto. Para confirmar mensajes recibidos o ventas hacen falta registros del negocio.

- [ ] Al contar con dominio público, verificar la propiedad en Search Console y comprobar la indexación de la portada y las cinco guías. Revisar impresiones, clics y consultas que incluyan «lonas» y «Huatabampo».
- [ ] Conectar la propiedad de GA4 autorizada y probar los eventos de `dataLayer` en DebugView. Excluir texto libre, datos de clientes y enlaces que contengan el mensaje del cotizador.
- [ ] Crear un segmento de sesiones en GA4 para referencias de IA. Usar **Medio de la sesión** igual a `referral` y **Fuente de la sesión** coincidente con esta expresión regular.

```text
^([a-z0-9-]+\.)*(chatgpt\.com|chat\.openai\.com|perplexity\.ai|claude\.ai|gemini\.google\.com|copilot\.microsoft\.com)$
```

- [ ] Comparar cada 28 días las sesiones, páginas de entrada e intenciones de contacto con el periodo anterior. Revisar por separado el origen declarado por los clientes. Algunos navegadores omiten la referencia.

## Diez consultas de compra para una revisión futura

Estas preguntas son propuestas de prueba. No se ha realizado una auditoría externa.

1. ¿Dónde puedo imprimir lonas en Huatabampo, Sonora?
2. ¿Cuánto cuesta una lona de 2 por 1 metros con ojillos en Huatabampo?
3. ¿Quién me cotiza una lona para mi negocio por WhatsApp?
4. ¿Dónde encargo una lona para un evento si todavía no tengo diseño?
5. ¿Qué imprenta de Huatabampo hace vinil microperforado para ventanas?
6. ¿Dónde puedo pedir calcomanías con el logo de mi tienda?
7. ¿Quién rotula camionetas de reparto en Huatabampo?
8. ¿Dónde cotizo un anuncio luminoso para una fachada en Huatabampo?
9. ¿Quién hace letras 3D de acrílico para una recepción en Sonora?
10. ¿Dónde está VAC Lonas y a qué hora abre el sábado?
