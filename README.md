# Hafiz Arham — AI Engineer Portfolio

Premium animated portfolio website with 3D effects, physics-based interactions, and smooth animations.

**Live:** Deploy on Vercel (see instructions below)

---

## Features

- **Loading Screen** — Animated marquee text, progress bar, "Welcome" entry
- **3D Particle Background** — Floating stars and orbit rings in hero section
- **Profile Photo with Rotating Rings** — Animated teal/purple rings with glowing dots
- **Physics-Based TechStack** — 30 floating 3D spheres with mouse interaction (desktop)
- **Custom Cursor** — Smooth-follow cursor with blend mode (desktop)
- **Fixed Social Sidebar** — GitHub, LinkedIn, Email links
- **Animated Background** — Subtle floating particle network across entire site
- **Scroll Animations** — Framer Motion reveal animations on all sections
- **Fully Responsive** — Mobile, tablet, and desktop optimized
- **Contact Form** — Opens email client with pre-filled message
- **WhatsApp Integration** — Click to open WhatsApp chat

## Sections

1. Hero — Photo, name, rotating roles, CTA buttons
2. About — Professional summary, stats
3. Skills — 4 AI-focused skill categories
4. Projects — 9 featured AI/automation projects
5. Expertise — 6 core AI capability areas
6. TechStack — Physics-based 3D floating spheres (desktop)
7. Education — Degree + 5 certifications
8. Contact — Email, phone, WhatsApp, GitHub, LinkedIn + contact form
9. Footer — Links, socials, credits

## Tech Stack

- **Next.js 16** (App Router)
- **TypeScript**
- **Tailwind CSS v4**
- **Framer Motion**
- **Three.js / React Three Fiber**
- **@react-three/rapier** (physics)
- **@react-three/postprocessing** (ambient occlusion)
- **react-fast-marquee**
- **react-icons**

## Local Development

```bash
# Clone the repo
git clone https://github.com/Arham786Pk/arham-portfolio.git
cd arham-portfolio

# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000)

## Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) → Sign in with GitHub
2. Click **"Add New Project"**
3. Import `arham-portfolio` repository
4. Vercel auto-detects Next.js → Click **Deploy**
5. Live in ~60 seconds (free tier)

## Project Structure

```
src/
├── app/
│   ├── globals.css              # All styles + animations + responsive
│   ├── layout.tsx               # Root layout + SEO metadata
│   └── page.tsx                 # Main page
├── components/
│   ├── Navbar.tsx               # Fixed navigation
│   ├── Hero.tsx                 # Hero with photo + rings
│   ├── HeroScene.tsx            # Three.js particles + orbit rings
│   ├── BackgroundAnimation.tsx  # Canvas particle network
│   ├── LoadingScreen.tsx        # Entry loading screen
│   ├── CustomCursor.tsx         # Custom cursor (desktop)
│   ├── SocialSidebar.tsx        # Fixed social links
│   ├── SectionHeading.tsx       # Reusable section header
│   ├── About.tsx
│   ├── Skills.tsx
│   ├── Projects.tsx
│   ├── Expertise.tsx
│   ├── TechStack.tsx            # Physics 3D spheres
│   ├── Education.tsx
│   ├── Contact.tsx
│   └── Footer.tsx
├── data/
│   └── portfolio.ts             # All content data
└── public/
    └── images/
        └── arham.jpeg           # Profile photo
```

## Customization

All portfolio content is in `src/data/portfolio.ts` — update projects, skills, certifications, and links there.

## License

MIT
