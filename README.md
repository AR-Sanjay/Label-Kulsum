# LABEL KULSUM — Website

**The Art of Handcrafted Elegance.**

A premium brand portfolio and enquiry website for LABEL KULSUM, built with React, TypeScript, Vite, Tailwind CSS and GSAP.

The website showcases handcrafted ethnic fashion, embroidery, services and portfolio work. It is an enquiry-based website, not an e-commerce store.

## 1. Technology Stack

- React 18
- TypeScript
- Vite 6
- React Router 7
- Tailwind CSS 3
- GSAP
- Lucide React

## 2. Prerequisites

- Node.js 18 or later
- npm
- Visual Studio Code (recommended)

## 3. Installation

Clone or extract the project, open its folder in PowerShell and run:

```powershell
npm install
```

Open the project in VS Code:

```powershell
code .
```

## 4. Run Locally

Start the development server:

```powershell
npm run dev
```

Open the local URL printed in the terminal, usually:

`http://localhost:5173/`

To test the website on another device connected to the same Wi-Fi:

```powershell
npm run dev -- --host 0.0.0.0
```

Use the Network URL displayed in the terminal on your phone.

## 5. Production Build

Build the website:

```powershell
npm run build
```

This runs the TypeScript check and generates the production website in `dist/`.

Preview the production build:

```powershell
npm run preview
```

## 6. Website Structure

The website includes:

- Home — Brand introduction and featured visuals.
- About — Brand story and approach.
- Expertise — Craftsmanship and areas of expertise.
- Services — Custom orders and business services.
- Portfolio — Images, videos and project showcases.
- Sustainability — Thoughtful craftsmanship and material utilisation.
- Contact — Business contact details and enquiry form.

## 7. Enquiry System

The website uses a WhatsApp-based enquiry workflow. No database or Supabase account is required.

1. A customer completes the enquiry form.
2. The website validates the submitted information.
3. WhatsApp opens with a pre-filled enquiry message.
4. The customer reviews the message and presses Send.
5. LABEL KULSUM receives the enquiry directly on WhatsApp.

**Important:** The website does not automatically send messages. Customers must press Send in WhatsApp.

If a customer selects a reference image, they must attach it separately in the WhatsApp conversation.

The enquiry form currently targets the primary business WhatsApp number configured in `src/components/EnquiryForm.tsx`.

## 8. Business Configuration

Edit:

`src/data/siteConfig.ts`

This file contains the central business configuration:

- Brand name and tagline
- Website URL
- Primary WhatsApp number
- Secondary WhatsApp number
- Business email
- Instagram URL
- Location
- Media paths

Use the appropriate international format for WhatsApp numbers: digits only, including the country code.

Update the website URL when the production domain is available.

## 9. Images and Videos

Website media is stored in:

- `public/images/`
- `public/videos/`

Use paths beginning with `/images/` or `/videos/` when referencing public assets.

Examples:

```ts
'/images/label-kulsum-logo.png'
'/videos/hero-montage-optimized.mp4'
```

The homepage hero currently uses the optimized hero montage.

Portfolio content is maintained in:

`src/data/content.ts`

Add or update portfolio entries in the `works` array. Each entry contains its title, category, media type, source path and description.

Only include confirmed business, fabric and craftsmanship details.

## 10. Deployment

The website can be deployed using a static hosting platform such as Vercel or Netlify.

Build settings:

| Setting | Value |
|---|---|
| Build command | `npm run build` |
| Output directory | `dist` |
| Framework | Vite |

Because the website uses React Router, configure SPA fallback routing so direct page visits and browser refreshes resolve to `index.html`.

After connecting the domain:

1. Add the custom domain in the hosting dashboard.
2. Configure the DNS records provided by the hosting platform.
3. Update the production URL in `src/data/siteConfig.ts`.
4. Update the canonical URL and domain references in `index.html`, `public/sitemap.xml` and `public/robots.txt`.
5. Verify all routes, media, contact links and enquiry functionality on desktop and mobile.

## 11. Important Notes

- This is a brand portfolio and enquiry website, not an online store.
- No Supabase, database, payment gateway or customer account system is required for the current enquiry workflow.
- WhatsApp enquiries require customer confirmation before sending.
- Keep business information accurate and do not publish unverified claims.
- Do not commit private credentials, API keys or local environment files.