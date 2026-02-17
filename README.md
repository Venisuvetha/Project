# VeniSuvetha - QA Engineer Portfolio

A modern, responsive portfolio website built with **React** and **Vite** showcasing the professional experience, skills, and projects of a QA Engineer.

## 🚀 Features

- **Responsive Design**: Mobile-first, fully responsive layout that works on all devices
- **Modern UI**: Clean and professional design with smooth animations
- **Skill Showcase**: Display technical skills and expertise areas
- **Project Showcase**: Featured projects with descriptions and tech stack
- **Contact Section**: Multiple ways to connect (Email, LinkedIn, GitHub, Twitter)
- **Fast Performance**: Built with Vite for lightning-fast development and production builds

## 📋 Tech Stack

- **React 18**: Modern UI library
- **Vite 5**: Next-generation bundler and dev server
- **CSS3**: Modern styling with responsive grid layouts
- **JavaScript (ES6+)**: Modern JavaScript features

## 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/venisuvetha-portfolio.git
cd venisuvetha-portfolio
```

2. Install dependencies:
```bash
npm install
```

## 🏃 Getting Started

### Development Server

Start the development server with hot module replacement:
```bash
npm run dev
```

The application will automatically open in your browser at `http://localhost:5173`

You can also run the "Dev Server" task from VS Code's Task Runner (Ctrl+Shift+B or Cmd+Shift+B on Mac).

### Build for Production

Create an optimized production build:
```bash
npm run build
```

### Preview Production Build

Preview the production build locally:
```bash
npm run preview
```

## 📁 Project Structure

```
.
├── index.html           # HTML template
├── package.json         # Project dependencies and scripts
├── vite.config.js       # Vite configuration
├── src/
│   ├── main.jsx         # React entry point
│   ├── App.jsx          # Main App component
│   ├── App.css          # App styles
│   └── index.css        # Global styles
├── dist/                # Production build output
└── .gitignore           # Git ignore file
```

## 🎨 Customization

### Update Portfolio Content

Edit [src/App.jsx](src/App.jsx) to customize:
- Your name, title, and tagline
- About me section
- Skills list
- Featured projects and descriptions
- Contact information and links

### Customize Styling

Modify the CSS files:
- [src/index.css](src/index.css): Global styles and color scheme
- [src/App.css](src/App.css): Component-specific styles

### Update Contact Links

Replace the placeholder contact links in [src/App.jsx](src/App.jsx):
- Email: `mailto:youremail@example.com`
- LinkedIn: `https://linkedin.com/in/yourprofile`
- GitHub: `https://github.com/yourprofile`
- Twitter: `https://twitter.com/yourprofile`

## 🌐 Deployment

The project can be easily deployed to:

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### GitHub Pages
```bash
# Add to package.json: "homepage": "https://yourusername.github.io/venisuvetha-portfolio"
# Build and deploy to gh-pages branch
```

### Netlify
- Connect your GitHub repository to Netlify
- Build command: `npm run build`
- Publish directory: `dist/`

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📧 Contact

- Email: venisuvetha@example.com
- LinkedIn: [linkedin.com/in/venisuvetha](https://linkedin.com/in/venisuvetha)
- GitHub: [github.com/venisuvetha](https://github.com/venisuvetha)

## 🙌 Acknowledgments

- Built with [React](https://react.dev)
- Powered by [Vite](https://vitejs.dev)
- Inspired by modern web design principles
