# Ayushman Mohapatra - Cyberpunk AI Engineer Portfolio

A fully responsive, futuristic cyberpunk-themed personal portfolio website for Ayushman Mohapatra, an AI & Machine Learning enthusiast.

## 🚀 Features

### 🎨 Design & Theme
- **Cyberpunk Aesthetic**: Neon colors, glowing effects, and futuristic design
- **Dual Theme System**: Neon Blue Mode & Neon Pink Mode with toggle button
- **Glassmorphism Cards**: Modern translucent card designs
- **Animated Gradient Borders**: Dynamic glowing borders
- **Particle Background**: Canvas-based particle animation in hero section
- **Custom Cursor**: Cyberpunk-style animated cursor

### 🎯 Interactive Features
- **Futuristic Preloader**: Terminal-style boot animation
- **Typing Animation**: Dynamic text typing effect for intro
- **Smooth Scroll**: Elegant navigation with progress indicator
- **Floating Elements**: Animated floating particles and elements
- **Holographic Effects**: CSS-based hologram animations
- **Glitch Text Effects**: Cyberpunk-style text glitches

### 🔊 Audio Experience
- **Ambient Cyberpunk Music**: Procedurally generated background music
- **UI Sound Effects**: Soft cyberpunk sounds on interactions
- **Audio Toggle**: Mute/unmute functionality
- **Volume Controls**: Adjustable music and SFX volumes

### 🤖 AI Integration
- **Smart Chatbot**: AI assistant with predefined responses about skills and projects
- **Contextual Responses**: Smart answers about education, research, and goals
- **Terminal Interface**: Cyberpunk-style chat interface

### 📊 Data Visualization
- **Radar Chart**: Interactive skills visualization using Chart.js
- **GitHub Integration**: Real-time GitHub stats and activity feed
- **Progress Bars**: Animated skill level indicators
- **Project Showcase**: Glassmorphism project cards with hover effects

### 📱 Responsive Design
- **Mobile-First**: Fully responsive for all devices
- **Touch Optimized**: Perfect touch interactions on mobile
- **Performance Optimized**: Fast loading and smooth animations

## 🛠️ Tech Stack

### Frontend Technologies
- **HTML5**: Semantic markup with accessibility features
- **CSS3**: Modern CSS with Grid, Flexbox, and custom properties
- **JavaScript (ES6+)**: Vanilla JavaScript with modern features
- **Canvas API**: Custom particle animations and effects

### Libraries & Frameworks
- **Chart.js**: Interactive data visualization
- **GSAP**: Professional-grade animations
- **AOS**: Scroll-triggered animations
- **Font Awesome**: Icon library

### Audio & Animation
- **Web Audio API**: Procedural sound generation
- **CSS Animations**: Custom keyframe animations
- **CSS Variables**: Dynamic theming system

## 📁 Project Structure

```
ayushman-portfolio/
├── index.html              # Main HTML file
├── styles/
│   ├── style.css          # Main CSS styles
│   └── animations.css     # Animation-specific styles
├── scripts/
│   ├── main.js           # Core functionality
│   ├── animations.js     # Animation logic
│   ├── audio.js          # Audio management
│   └── github.js         # GitHub integration
├── assets/
│   ├── images/           # Image assets
│   ├── audio/           # Audio files
│   └── resume/          # Resume documents
└── README.md            # Project documentation
```

## 🎨 Color Themes

### Neon Blue Theme (Default)
- **Primary**: `#00f3ff` (Electric Blue)
- **Background**: `#050510` (Deep Space)
- **Secondary**: `#ff00ff` (Magenta Accent)

### Neon Pink Theme
- **Primary**: `#ff00ff` (Electric Pink)
- **Background**: `#100515` (Dark Purple)
- **Secondary**: `#00f3ff` (Blue Accent)

## 🚀 Getting Started

### Local Development

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd ayushman-portfolio
   ```

2. **Open in browser:**
   Simply open `index.html` in any modern web browser.

3. **Local server (recommended):**
   ```bash
   # Using Python 3
   python -m http.server 8000
   
   # Using Node.js
   npx http-server
   
   # Using PHP
   php -S localhost:8000
   ```

### Browser Support
- Chrome (Latest)
- Firefox (Latest)
- Safari (Latest)
- Edge (Latest)

## 🎯 Key Features Implementation

### Theme Switching
```javascript
// Toggle between Neon Blue and Neon Pink themes
document.body.classList.toggle('theme-pink');
```

### Audio Management
```javascript
// Initialize audio system
const audioManager = new AudioManager();

// Play UI sounds
audioManager.playUISound();

// Toggle ambient music
audioManager.toggleMusic();
```

### GitHub Integration
```javascript
// Fetch GitHub data
const github = new GitHubIntegration();
github.fetchUserData();
github.fetchLanguages();
github.displayActivity();
```

### Particle Animation
```javascript
// Canvas-based particle system
class Particle {
    constructor() {
        // Initialize particle properties
    }
    
    update() {
        // Update particle position
    }
    
    draw() {
        // Render particle to canvas
    }
}
```

## 🔧 Customization

### Adding New Projects
1. Add project card in `index.html`:
```html
<div class="project-card" data-aos="fade-up">
    <div class="project-header">
        <h3>Project Name</h3>
        <div class="project-tech">Tech Stack</div>
    </div>
    <div class="project-content">
        <p>Project description...</p>
        <div class="project-actions">
            <button class="btn btn-primary" onclick="openModal('project-modal')">
                View Details
            </button>
        </div>
    </div>
</div>
```

### Adding New Skills
1. Update radar chart data in `animations.js`:
```javascript
const skillsData = {
    labels: ['Skill 1', 'Skill 2', 'Skill 3'],
    datasets: [{
        data: [90, 80, 70], // Skill percentages
        // ... other config
    }]
};
```

### Customizing Colors
1. Update CSS variables in `style.css`:
```css
:root {
    --primary-color: #your-color;
    --secondary-color: #your-color;
    --background-color: #your-color;
}
```

## 📈 Performance Features

### Optimizations
- **Lazy Loading**: Images and heavy assets load on demand
- **CSS Sprites**: Icon optimization
- **Minified Assets**: Production-ready code
- **Efficient Animations**: GPU-accelerated transforms
- **Memory Management**: Proper cleanup of event listeners

### Accessibility
- **Keyboard Navigation**: Full keyboard support
- **Screen Reader Support**: ARIA labels and semantic HTML
- **High Contrast Mode**: CSS media query support
- **Reduced Motion**: Respects user preferences

## 🎮 User Interactions

### Keyboard Shortcuts
- `Ctrl + M`: Toggle music
- `Enter`: Submit forms and chat messages
- `Escape`: Close modals

### Mouse Interactions
- **Custom Cursor**: Follows mouse with cyberpunk styling
- **Hover Effects**: Neon glow and scale animations
- **Scroll Effects**: Parallax and reveal animations

## 🌐 SEO & Analytics

### SEO Features
- **Meta Tags**: Complete Open Graph and Twitter Card support
- **Structured Data**: JSON-LD for person schema
- **Semantic HTML**: Proper heading hierarchy
- **Alt Text**: Descriptive image descriptions

### Analytics Ready
- **Event Tracking**: Ready for Google Analytics integration
- **Performance Monitoring**: Core Web Vitals optimization
- **User Behavior**: Scroll and interaction tracking points

## 🚀 Deployment

### GitHub Pages
1. Push to GitHub repository
2. Enable GitHub Pages in repository settings
3. Select `main` branch and `/ (root)` folder

### Netlify
1. Connect GitHub repository
2. Set build command: `echo "No build needed"`
3. Set publish directory: `.`

### Vercel
1. Import project from GitHub
2. Configure as static site
3. Deploy

## 🤝 Contributing

1. Fork the project
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Design Inspiration**: Cyberpunk 2077, Blade Runner, Tron
- **Libraries**: Chart.js, GSAP, AOS
- **Fonts**: Orbitron, Roboto Mono
- **Icons**: Font Awesome

## 📞 Contact

Ayushman Mohapatra
- 📧 Email: ayushmanmohapatra72@gmail.com
- 📱 Instagram: [@_.ayushs._](https://instagram.com/_.ayushs._)
- 💻 GitHub: [bigul222](https://github.com/bigul222)

---

**Made with ❤️ and cyberpunk aesthetics**