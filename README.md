# Priyanka Pagidichembula - 3D Portfolio

A responsive, production-oriented personal portfolio built with React, Vite, Tailwind CSS, React Three Fiber, Drei, Framer Motion, React Router, and EmailJS.

The architecture follows a reusable section-based pattern:

- Procedural 3D workstation in the hero section
- Reusable section-wrapper higher-order component
- Centralized resume data in `src/constants/index.js`
- Animated experience timeline
- Interactive 3D technology balls
- Project cards with custom vector artwork
- Credentials and activities section
- EmailJS contact form with a `mailto:` fallback
- Procedural planet and animated star field
- Mobile navigation and reduced-motion support

## Requirements

- Node.js 18 or newer
- npm 9 or newer

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, normally `http://localhost:5173`.

## Production build

```bash
npm run build
npm run preview
```

The deployable output is generated in `dist/`.

## EmailJS configuration

Copy `.env.example` to `.env` and provide the values from your EmailJS account:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
VITE_CONTACT_EMAIL=23r11a66j9@gcet.edu.in
```

Configure the EmailJS template to accept these variables:

- `from_name`
- `from_email`
- `to_name`
- `to_email`
- `message`

When EmailJS variables are not configured, the contact form safely opens the visitor's email application with a prepared message.

## Resume

The resume is served from:

```text
public/Priyanka_Pagidichembula_Resume.pdf
```

## Deployment

Deploy the contents of `dist/` to any static host such as Netlify, Vercel, GitHub Pages, Cloudflare Pages, or a standard web server.
