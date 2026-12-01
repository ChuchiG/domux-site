# Domux · Web Pública y Páginas Legales (Fase 1)

Sitio web estático ligero (HTML + CSS + JS vanilla, sin paso de compilación) diseñado para alojar gratis en **Cloudflare Pages**, **GitHub Pages** o **Vercel** y cumplir con los requisitos de **Google Play Store**, **Apple App Store** y la **UE (RGPD + DSA)**.

## Páginas incluidas
- `index.html` — Landing page sobria de Domux (Fase 1 Local gratis + lista de espera Fase 2 Cloud).
- `privacidad.html` — Política de Privacidad (RGPD, Google Data Safety y Apple Privacy Labels).
- `soporte.html` — Centro de Ayuda y Soporte obligatorio para App Store Connect.
- `terminos.html` — Términos de Uso, Aviso Legal (LSSI-CE / DSA) y exención de asesoramiento fiscal.

## Campos a completar antes de publicar (`[Completar antes de publicar]`)
Antes de enviar las URLs a Google Play Console y App Store Connect, busca `[Completar antes de publicar]` en los archivos HTML y sustitúyelo por tus datos reales:
1. Titular legal (tu nombre completo y NIF, o razón social y CIF).
2. Domicilio físico de notificaciones (exigido por el art. 30 DSA si declaras cuenta Trader en la UE).
3. Email real de contacto/soporte (sustituye `soporte@domux.app` y `privacidad@domux.app` si usas otro dominio).
4. Teléfono de contacto (requerido en App Store Connect bajo el estatus *Trader UE*).
5. Enlaces definitivos a Google Play y App Store cuando estén aprobadas.

## Despliegue rápido a 0 €/mes (Cloudflare Pages)
1. Sube la carpeta `website/` desde el panel de Cloudflare Pages (*Workers & Pages → Create → Pages → Upload assets*) o conecta el repositorio indicando directorio de salida `website`.
2. Activa tu dominio propio (opcional, ~10 €/año) con HTTPS automático.
3. Introduce las URLs resultantes en las tiendas:
   - **Política de privacidad:** `https://tu-dominio.es/privacidad.html`
   - **URL de soporte (Apple):** `https://tu-dominio.es/soporte.html`
   - **Web / Marketing:** `https://tu-dominio.es/`
