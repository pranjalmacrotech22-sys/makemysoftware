# Dreelio Clone - React + Framer Motion

A pixel-perfect recreation of the Dreelio website with smooth animations powered by Framer Motion. Built with React and Vite for optimal performance.

## ✨ Features

- 🎨 **Light, modern UI** with cloud backgrounds and gradient accents
- ✨ **Smooth scroll animations** powered by Framer Motion
- 📱 **Fully responsive** design for all devices
- 🚀 **Fast performance** with Vite build tool
- 🎯 **Complete sections**: Hero, Dashboard, Project Management, Features, Testimonials, Pricing, Blog, Community, CTA

## 🎬 Animations

- Scroll-triggered fade-in and slide-up animations
- Hover effects on cards and buttons
- Animated chart bars
- Cloud floating animations
- Smooth page transitions
- Interactive toggles and color pickers

## 🛠️ Tech Stack

- **React 18** - UI library
- **Framer Motion 11** - Animation library
- **Vite 5** - Build tool and dev server
- **CSS3** - Modern styling with custom properties

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and visit `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Fixed navigation bar
│   │   ├── Hero.jsx            # Hero section with cloud background
│   │   ├── Dashboard.jsx       # Animated dashboard mockup
│   │   ├── Logos.jsx           # Client logos section
│   │   ├── ProjectManagement.jsx # Project management feature
│   │   ├── FeatureCards.jsx    # Feature cards with demos
│   │   ├── Testimonials.jsx    # Customer testimonials
│   │   ├── Pricing.jsx         # Pricing plans with toggle
│   │   ├── Blog.jsx            # Blog posts grid
│   │   ├── Community.jsx       # Social media links
│   │   ├── CTA.jsx             # Call-to-action section
│   │   └── Footer.jsx          # Footer with links
│   ├── App.jsx                 # Main app component
│   ├── App.css                 # Global app styles
│   ├── index.css               # Base styles & CSS variables
│   └── main.jsx                # Entry point
├── index.html
├── package.json
└── vite.config.js
```

## 🎨 Customization

### Colors

Edit the CSS variables in `src/index.css`:

```css
:root {
  --primary: #4f46e5;
  --secondary: #7c3aed;
  --accent: #ec4899;
  --dark: #1a1a1a;
  --gray: #6b7280;
  --light-gray: #f5f7fa;
  --light-blue: #dbeafe;
  --text: #1a1a1a;
  --text-secondary: #6b7280;
  --white: #ffffff;
  --border: #e5e7eb;
}
```

### Content

Update the content in each component file. All text, images, and data are defined within the components for easy customization.

## 🎯 Key Sections

1. **Hero** - Eye-catching header with animated clouds and CTA buttons
2. **Dashboard** - Interactive dashboard mockup with animated stats and charts
3. **Logos** - Trusted by section with client logos
4. **Project Management** - Feature showcase with project table mockup
5. **Feature Cards** - Interactive cards with color palette and integrations
6. **Testimonials** - Grid of customer testimonials
7. **Pricing** - Three-tier pricing with annual/monthly toggle
8. **Blog** - Featured blog posts with images
9. **Community** - Social media community links
10. **CTA** - Final call-to-action with cloud background
11. **Footer** - Complete footer with navigation and social links

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📝 License

This project is for educational purposes only.

## 🙏 Credits

Design inspired by the original Dreelio Framer template.
# makemysoftware
