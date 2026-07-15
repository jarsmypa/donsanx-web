# Publicar DonSanx en Hostinger

Este proyecto genera archivos estáticos. Hostinger solo debe servir el contenido de `dist`; no necesita Node.js ni un proceso permanente en producción.

## Generar la versión final

```bash
npm ci
npm run build
```

## Subir por el administrador de archivos

1. Abrir **Sitios web → Administrar → Administrador de archivos** en Hostinger.
2. Entrar en `public_html` y eliminar únicamente los archivos de la web anterior.
3. Subir **el contenido interno de `dist`**, no la carpeta `dist` completa.
4. Confirmar que `.htaccess` también esté dentro de `public_html`.
5. En **Dominios**, apuntar `donsanx.me` al hosting y activar el SSL gratuito.
6. Probar `/`, `/about`, una URL inexistente y el botón de WhatsApp.

## Actualizaciones futuras

Cada cambio se publica repitiendo `npm run build` y reemplazando el contenido de `public_html` por el nuevo contenido de `dist`.

## Dominio y DNS

Si el dominio sigue usando DNS de DigitalOcean, cambiar los nameservers por los indicados en Hostinger o actualizar los registros `A` para que apunten a la IP de Hostinger. Conservar los registros de correo existentes si el correo se administra en otro proveedor.
