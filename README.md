# Shivalingam Plumbing Solutions Website

Modern, responsive business website built with **React**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Quick Start

```bash
npm install
npm run dev
```

## Configuration

1. **Phone, WhatsApp & Location**: Update `src/config/siteConfig.js`:
   - `displayPhone`: Business phone number displayed in the footer
   - `whatsappNumber`: Country code + 10-digit WhatsApp number (without `+` or spaces)
   - `locationLabel`, `mapEmbedUrl`, `mapExternalUrl`: Your Google Maps address/coordinates
2. **Enquiry Form Endpoint (Optional)**:
   - Copy `.env.example` to `.env` and set `VITE_ENQUIRY_ENDPOINT` to a Formspree/webhook/API endpoint.
   - Without an endpoint configured, form submissions display an instant confirmation card with a 1-click prefilled WhatsApp handoff.
