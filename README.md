# OESTACK Invitaciones

Web para vender invitaciones digitales de OESTACK. Va en `invitaciones.oestack.com`.
Stack: React + Vite (JavaScript), lucide-react, oxlint.

## Cómo correrlo

```bash
npm install
cp .env.example .env   # y poné el número real de WhatsApp en VITE_WHATSAPP
npm run dev            # desarrollo
npm run build          # build de producción (carpeta dist)
npm run lint           # oxlint
```

## Dónde cambiar cada cosa

- **Precios y textos de planes:** `src/data/planes.js`
- **Eventos y links de demo:** `src/data/eventos.js`
- **Contacto (WhatsApp, Instagram, mail, web):** `src/data/contacto.js` (el WhatsApp sale de `VITE_WHATSAPP`)
- **Colores, tipografías, espaciados y radios:** `src/styles/variables.css`
- **Estilos base y clases utilitarias:** `src/styles/base.css`
- **Secciones:** `src/components/` (orden previsto en `src/App.jsx`)

## Pendiente

- `public/og.jpg` (imagen para compartir en redes, 1200×630)
- Logo / favicon definitivo (hoy `public/favicon.svg` es un placeholder)
