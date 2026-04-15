# Hafiz Arham — AI Engineer Portfolio

Premium animated portfolio website with 3D effects, interactive particles, and smooth animations.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Tailwind](https://img.shields.io/badge/Tailwind-4-06B6D4?logo=tailwindcss)
![Three.js](https://img.shields.io/badge/Three.js-3D-black?logo=three.js)

---

## Quick Start

```bash
# 1. Clone the repo
git clone https://github.com/Arham786Pk/arham-portfolio.git

# 2. Go to the project folder
cd arham-portfolio

# 3. Install dependencies
npm install

# 4. Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build for Production

```bash
npm run build
npm start
```

## Deploy on Vercel (Free)

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) and sign in with GitHub
3. Click **Add New Project** → Import `arham-portfolio`
4. Click **Deploy** — Vercel auto-detects Next.js
5. Live in ~60 seconds

---

## Features

- **Loading Screen** — Marquee text, progress bar, animated entry
- **3D Particle Hero** — Floating stars, orbit rings behind profile photo
- **Profile Photo with Rotating Rings** — Animated teal/purple CSS rings with glowing dots
- **Interactive Background** — Canvas particle network with mouse interaction across entire site
- **TechStack Section** — 25 animated tech pills with hover glow effects
- **Custom Cursor** — Smooth-follow cursor with blend mode (desktop)
- **Social Sidebar** — Fixed GitHub, LinkedIn, Email links
- **Scroll Animations** — Framer Motion reveal on all sections
- **Contact Form** — Opens email client with pre-filled message
- **WhatsApp Integration** — Click to open WhatsApp chat
- **Fully Responsive** — Mobile, tablet, desktop

## Sections

1. **Hero** — Photo with rotating rings, name, rotating roles, CTA buttons
2. **About** — Professional summary, stats (50+ repos, 3.7 CGPA, 5+ certs)
3. **Skills** — 4 AI-focused categories with 40+ skills
4. **Projects** — 9 featured AI/automation projects
5. **Expertise** — 6 core AI capability areas
6. **TechStack** — 25 animated technology pills
7. **Education** — B.S. CS + 5 certifications
8. **Contact** — Email, Phone, WhatsApp, GitHub, LinkedIn + contact form
9. **Footer** — Links, socials, credits

## Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 16 | App Router, SSR |
| TypeScript | Type safety |
| Tailwind CSS v4 | Utility styles |
| Framer Motion | Scroll & entry animations |
| Three.js / R3F | 3D hero scene (particles, rings) |
| react-fast-marquee | Loading screen text |
| react-icons | Iconography |

## Project Structure

```
arham-portfolio/
├── public/
│   └── images/
│       └── arham.jpeg              # Profile photo
├── src/
│   ├── app/
│   │   ├── globals.css             # All styles, animations, responsive
│   │   ├── layout.tsx              # Root layout + SEO metadata
│   │   └── page.tsx                # Main page (all sections)
│   ├── components/
│   │   ├── Navbar.tsx              # Fixed navigation + mobile menu
│   │   ├── Hero.tsx                # Hero section + photo + rings
│   │   ├── HeroScene.tsx           # Three.js particles + orbit rings
│   │   ├── BackgroundAnimation.tsx # Canvas particle network
│   │   ├── LoadingScreen.tsx       # Entry loading screen
│   │   ├── CustomCursor.tsx        # Custom cursor (desktop)
│   │   ├── SocialSidebar.tsx       # Fixed social links
│   │   ├── SectionHeading.tsx      # Reusable section header
│   │   ├── About.tsx               # About section
│   │   ├── Skills.tsx              # Skills grid
│   │   ├── Projects.tsx            # Project cards
│   │   ├── Expertise.tsx           # AI expertise cards
│   │   ├── TechStack.tsx           # Tech pills section
│   │   ├── Education.tsx           # Education + certifications
│   │   ├── Contact.tsx             # Contact links + form
│   │   └── Footer.tsx              # Footer
│   └── data/
│       └── portfolio.ts            # All content (edit this to customize)
├── package.json
├── tsconfig.json
├── tailwind.config.ts (none - Tailwind v4 CSS-only)
└── README.md
```

## Customization

All portfolio content is centralized in **`src/data/portfolio.ts`**:
- Projects, skills, certifications, social links
- Edit this single file to update all content

To change the profile photo:
- Replace `public/images/arham.jpeg` with your photo

## Requirements

- **Node.js** 18+
- **npm** 9+

## License

MIT
