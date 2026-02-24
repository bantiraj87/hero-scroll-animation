# Scroll-Driven Hero Section Animation

A smooth scroll-driven hero section animation built with Next.js, React, GSAP, and Tailwind CSS.

## Features

- **Scroll-Based Animation**: Car moves across the screen based on scroll position
- **Letter-by-Letter Reveal**: Headline "WELCOME ITZFIZZ" reveals as the car passes each letter
- **Statistics Boxes**: Multiple stat cards fade in at different scroll positions
- **Smooth Performance**: Uses GSAP ScrollTrigger with transform properties for optimal performance
- **Responsive Design**: Works across different screen sizes

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animation**: GSAP + ScrollTrigger

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <your-repo-url>

# Navigate to the project
cd hero-scroll-animation

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
```

The static files will be in the `dist` folder.

## Deployment to GitHub Pages

1. Create a new repository on GitHub
2. Push this code to the repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/<username>/<repo-name>.git
   git push -u origin main
   ```
3. Go to Settings > Pages in your GitHub repository
4. Select "Deploy from a branch" and choose the `main` branch with `/dist` folder
5. Your site will be live at `https://<username>.github.io/<repo-name>`

## Project Structure

```
app/
├── components/
│   └── Hero.tsx          # Main hero section with scroll animation
├── page.tsx              # Main page
├── layout.tsx            # Root layout
└── globals.css           # Global styles
```

## Animation Details

- **Car Movement**: Smooth horizontal translation tied to scroll progress
- **Trail Effect**: Green trail extends behind the car as it moves
- **Letter Reveal**: Each letter lights up when the car passes over it
- **Stat Boxes**: Fade in at specific scroll positions (400px, 600px, 800px, 1000px)

## Links

- **Live Demo**: https://paraschaturvedi.github.io/car-scroll-animation (Reference)

## License

MIT
