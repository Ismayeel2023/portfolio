# Maheen Mohamed Ismayeel - Portfolio Website

A premium, highly animated personal portfolio website built with React, Vite, Tailwind CSS, and Framer Motion. Features stunning visual effects, glassmorphism design, and 11+ advanced animations.

## 🚀 Features

### ✨ Advanced Animations
- **Page Loader Animation** - Gradient progress bar with smooth fade-out
- **Hero Text Reveal** - Animated entrance for name and title
- **Typing Effect** - Dynamic role typing animation
- **Parallax Background** - Three.js animated particle stars
- **Floating Cards** - Anti-gravity project cards with 3D tilt
- **Scroll Animations** - Sections fade in on scroll
- **Animated Skill Bars** - Progress bars animate on view
- **Magnetic Buttons** - Buttons follow cursor movement
- **Custom Cursor** - Glowing cursor with smooth tracking
- **3D Hover Tilts** - Cards tilt in 3D on hover
- **Smooth Scroll** - Buttery smooth navigation

### 🎨 Design Features
- Dark modern UI with gradient accents
- Glassmorphism cards throughout
- Professional Inter typography
- Fully responsive design
- Mobile-optimized
- SEO-friendly with meta tags

## 🛠️ Tech Stack

- **Framework:** React 18
- **Build Tool:** Vite 7
- **Styling:** Tailwind CSS 3
- **Animations:** Framer Motion
- **3D Graphics:** Three.js + React Three Fiber
- **Icons:** React Icons

## 📦 Installation

1. **Clone or navigate to the project:**
   ```bash
   cd d:/portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```

4. **Open in browser:**
   Navigate to `http://localhost:5173/`

## 🏗️ Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` folder.

## 📱 Preview Production Build

```bash
npm run preview
```

## 🌐 GitHub Pages Deployment

### Method 1: Using GitHub Actions (Recommended)

1. **Create `.github/workflows/deploy.yml`:**

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          
      - name: Install dependencies
        run: npm install
        
      - name: Build
        run: npm run build
        
      - name: Upload artifact
        uses: actions/upload-pages-artifact@v2
        with:
          path: ./dist

  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v2
```

2. **Update `vite.config.js` for GitHub Pages:**

```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/repository-name/', // Replace with your repo name
})
```

3. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/repository-name.git
   git push -u origin main
   ```

4. **Enable GitHub Pages:**
   - Go to repository Settings → Pages
   - Source: GitHub Actions
   - Your site will be live at `https://yourusername.github.io/repository-name/`

### Method 2: Manual Deployment

1. **Install gh-pages:**
   ```bash
   npm install -D gh-pages
   ```

2. **Add to `package.json`:**
   ```json
   {
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```

3. **Deploy:**
   ```bash
   npm run deploy
   ```

## 📂 Project Structure

```
d:/portfolio/
├── public/                 # Static assets
├── src/
│   ├── components/
│   │   ├── Loader.jsx             # Page loader animation
│   │   ├── CustomCursor.jsx       # Custom cursor effect
│   │   ├── ParallaxBackground.jsx # Three.js background
│   │   ├── Hero.jsx               # Hero section
│   │   ├── About.jsx              # About section
│   │   ├── Skills.jsx             # Skills with progress bars
│   │   ├── Projects.jsx           # Project cards
│   │   ├── Achievements.jsx       # Achievements timeline
│   │   └── Contact.jsx            # Contact form
│   ├── hooks/
│   │   ├── useScrollAnimation.js  # Scroll trigger hook
│   │   └── useMagneticButton.js   # Magnetic effect hook
│   ├── App.jsx                    # Main app component
│   ├── main.jsx                   # Entry point
│   └── index.css                  # Global styles
├── index.html
├── tailwind.config.js
├── vite.config.js
└── package.json
```

## 🎯 Sections

1. **Hero** - Name, role with typing effect, CTA buttons
2. **About Me** - Bio, CGPA, interests, leadership
3. **Skills** - Animated progress bars for all technologies
4. **Projects** - Floating glass cards with 3D effects
5. **Achievements** - Timeline of accomplishments
6. **Contact** - Working form with social links

## 🎨 Customization

### Update Personal Information

Edit the content in each component file:
- `src/components/Hero.jsx` - Name and role
- `src/components/About.jsx` - Bio and details
- `src/components/Skills.jsx` - Skills and percentages
- `src/components/Projects.jsx` - Project details
- `src/components/Achievements.jsx` - Achievements
- `src/components/Contact.jsx` - Email and GitHub links

### Change Colors

Edit `tailwind.config.js` to customize the color scheme:
```javascript
colors: {
  primary: { /* your colors */ },
  accent: { /* your accent colors */ }
}
```

### Modify Animations

Adjust animation settings in:
- `tailwind.config.js` - Animation keyframes
- `src/index.css` - Custom animations
- Component files - Framer Motion props

## 🧪 Testing Checklist

- [ ] Page loader animation (0-100%)
- [ ] Hero text reveal and typing effect
- [ ] Parallax star background movement
- [ ] Custom cursor glow follows mouse
- [ ] Magnetic buttons on hover
- [ ] Smooth scroll navigation
- [ ] About section fade-in on scroll
- [ ] Skills bars animate when scrolled into view
- [ ] Project cards float and tilt on hover
- [ ] Achievements timeline animations
- [ ] Contact form functionality
- [ ] Mobile responsiveness
- [ ] All links work correctly

## 📱 Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🐛 Troubleshooting

**Issue: Animations not working**
- Clear browser cache
- Ensure JavaScript is enabled
- Check browser console for errors

**Issue: Three.js background not showing**
- Check WebGL support in browser
- Update graphics drivers
- Try a different browser

**Issue: Build fails**
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again
- Ensure Node.js version is 16+

## 📄 License

This project is open source and available for personal use.

## 👤 Author

**Maheen Mohamed Ismayeel**
- Role: Laravel Developer | Python | AI
- GitHub: [https://github.com/Ismayeel2023]
- Email: [ismayeel2023@gmail.com]

---

Built with ❤️ using React, Vite, Tailwind CSS, and Framer Motion
