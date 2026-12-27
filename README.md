# Yash Raka — Portfolio

## Project Structure

```text
yash-raka-portfolio-v2/
├── public/
│   └── assets/
│       ├── badges/          # Cloud certification badges (AWS, OCI)
│       ├── experience/      # Experiential Learning Program photos
│       ├── projects/        # Project UI, pipeline, ArgoCD & Grafana screenshots
│       └── resume/          # Yash_Raka_Resume.pdf
├── src/
│   ├── components/          # Modular UI sections (Navbar, Hero, About, Experience, Skills, Projects, Certifications, Contact, Footer, CommandPalette)
│   ├── data/
│   │   └── portfolioData.js # Single source of truth for all portfolio content
│   ├── App.jsx              # Root layout, theme persistence & toast state
│   ├── index.css            # Tailwind v4 entry & light/dark CSS design tokens
│   └── main.jsx             # React DOM entry point
├── index.html               # Document shell, metadata & Google Fonts
├── package.json             # Project scripts & dependencies
├── vite.config.js           # Vite + React + Tailwind configuration
└── .gitignore               # Git ignore rules
```

## Quick Start

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Build production bundle (outputs to dist/)
npm run build

# Preview production build locally
npm run preview
```
