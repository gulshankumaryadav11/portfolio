# Diksha Agrawal - Personal Portfolio Website

A modern, responsive portfolio website built with React.js, Vite, Tailwind CSS, React Router DOM, Framer Motion, and React Icons.

## Tech Stack

- **React.js** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **React Router DOM** - Routing
- **Framer Motion** - Animations
- **React Icons** - Icons

## Features

- Fully responsive design (mobile, tablet, desktop)
- Smooth animations with Framer Motion
- Interactive navigation with active state highlighting
- Project filtering system
- Contact form with validation
- SEO optimized
- Accessible (ARIA labels, semantic HTML)

## Pages

- **Home** - Hero section with introduction and stats
- **About** - Personal information and background
- **Skills** - Technical skills and tools
- **Projects** - Portfolio projects with filtering
- **Experience** - Work experience and certifications
- **Resume** - Educational background and achievements
- **Blog** - Tech articles and thoughts
- **Contact** - Contact form and information

## Getting Started

### Installation

```bash
npm install
```

### Development Server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to view it in the browser.

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/       # Reusable components (Navbar, Footer)
├── pages/           # Page components
├── data/            # Data arrays (projects, skills, blogs)
├── assets/          # Static assets
└── App.jsx          # Main app with routing
```

## Customization

### Colors

Edit `tailwind.config.js` to customize the color palette:
- Primary background: `#07110F`
- Secondary background: `#F7F8F5`
- Accent green: `#B8F36B`
- Dark green: `#173D32`

### Content

Edit files in `src/data/` to update:
- Skills (`skills.js`)
- Projects (`projects.js`)
- Experience (`experience.js`)
- Blogs (`blogs.js`)

### Images

Replace placeholder images in:
- `public/images/profile.jpg` - Profile photo
- `public/images/projects/` - Project screenshots
- `public/images/blog/` - Blog post images
- `public/images/certificates/` - Certificate images

### Resume

Place your resume PDF at:
- `public/resume/Diksha-Agrawal-Resume.pdf`

## Deployment

This project can be deployed to:
- Vercel
- Netlify
- GitHub Pages
- Any static hosting service

## License

 2026 Diksha Agrawal. All rights reserved.
