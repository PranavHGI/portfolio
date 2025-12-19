# Professional Portfolio Website 🚀

A modern, responsive portfolio website built with React, Styled Components, and Vite.

![Portfolio Preview](https://img.shields.io/badge/Status-Production%20Ready-success)
![React](https://img.shields.io/badge/React-19.1.1-blue)
![Styled Components](https://img.shields.io/badge/Styled%20Components-6.1.19-pink)

## ✨ Features

### 🎨 Modern Design
- **Professional UI**: Clean, modern design with consistent spacing and alignment
- **Gradient Accents**: Beautiful purple gradient theme throughout
- **Smooth Animations**: Fade-in, slide-in, and hover effects
- **Glass Morphism**: Modern frosted glass effects on navbar

### 📱 Fully Responsive
- **Mobile-First**: Optimized for all screen sizes
- **Hamburger Menu**: Smooth slide-in mobile navigation
- **Touch-Friendly**: Large tap targets for mobile users
- **Adaptive Layouts**: Grid layouts that stack beautifully on mobile

### 🚀 Performance
- **Fast Loading**: Optimized bundle size with Vite
- **Lazy Loading**: Images and components load on demand
- **Smooth Scrolling**: Native smooth scroll behavior
- **SEO Optimized**: Proper meta tags and semantic HTML

### 💼 Sections

1. **Hero Section**
   - Eye-catching introduction
   - Call-to-action buttons
   - Social media links
   - Animated tech stack icons

2. **About Section**
   - Personal introduction
   - Statistics cards
   - Certifications display
   - Professional image placeholder

3. **Skills Section**
   - Categorized skills
   - Progress bars with percentages
   - Interactive hover effects
   - Tech stack visualization

4. **Projects Section**
   - Project filtering by category
   - Beautiful project cards
   - Tech stack tags
   - Live demo and GitHub links

5. **Contact Section**
   - Professional contact form
   - Form validation
   - Status messages
   - Contact information cards
   - Social media links

6. **Footer**
   - Comprehensive site links
   - Social media icons
   - Contact information
   - Copyright notice

### 🎯 Interactive Elements
- Smooth scroll navigation
- Scroll-to-top button
- Hover effects on all interactive elements
- Form validation and feedback
- Mobile menu with overlay

## 🛠️ Tech Stack

- **Frontend Framework**: React 19.1.1
- **Styling**: Styled Components 6.1.19
- **Build Tool**: Vite (Rolldown)
- **Routing**: React Router DOM 7.9.3
- **CSS**: Tailwind CSS 3.4.18
- **Fonts**: Google Fonts (Inter, Poppins)

## 📦 Installation

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Setup

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd Portfolio
   ```

2. **Install dependencies**
   ```bash
   cd frontend
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:5173
   ```

## 🚀 Deployment

### Build for Production
```bash
cd frontend
npm run build
```

The optimized files will be in `frontend/dist/`

### Deploy Options
- **Vercel** (Recommended): Automatic deployments from GitHub
- **Netlify**: Drag-and-drop or CLI deployment
- **GitHub Pages**: Free hosting for static sites
- **Render**: Free tier with automatic builds

See [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) for detailed instructions.

## 📁 Project Structure

```
Portfolio/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Hero.jsx          # Hero section
│   │   │   ├── About.jsx         # About section
│   │   │   ├── Skills.jsx        # Skills section
│   │   │   ├── Projects.jsx      # Projects section
│   │   │   └── Contact.jsx       # Contact section
│   │   ├── App.jsx               # Main app component
│   │   ├── main.jsx              # Entry point
│   │   └── index.css             # Global styles
│   ├── public/                   # Static assets
│   ├── package.json              # Dependencies
│   └── vite.config.js            # Vite configuration
├── DEPLOYMENT_GUIDE.md           # Deployment instructions
├── DESIGN_SYSTEM.md              # Design system reference
└── README.md                     # This file
```

## 🎨 Customization

### Update Personal Information

1. **Name and Title**
   - Edit `frontend/src/App.jsx` (Navbar logo)
   - Edit `frontend/src/components/Hero.jsx` (Hero section)

2. **Social Media Links**
   - Update links in `Hero.jsx`
   - Update links in `Contact.jsx`
   - Update links in `App.jsx` (Footer)

3. **Projects**
   - Edit `frontend/src/components/Projects.jsx`
   - Add your actual projects with descriptions, tech stack, and links

4. **Skills**
   - Edit `frontend/src/components/Skills.jsx`
   - Update skill categories and proficiency levels

5. **Contact Information**
   - Edit `frontend/src/components/Contact.jsx`
   - Update email, location, and other contact details

### Color Scheme

The color scheme is defined using CSS variables in `App.jsx`:

```css
--primary: #667eea      /* Main purple */
--secondary: #764ba2    /* Deep purple */
--dark: #1a1a1a        /* Text dark */
--gray: #6b7280        /* Text gray */
```

Change these values to customize the entire color scheme.

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🐛 Known Issues

None currently. If you find any issues, please report them.

## 📄 License

This project is open source and available under the MIT License.

## 👤 Author

**Pranav Arvind Agalgave**
- GitHub: [@PranavHGI](https://github.com/PranavHGI)
- LinkedIn: [Pranav Agalgave](https://www.linkedin.com/in/pranav-agalgave-b64388296/)
- LeetCode: [@Pranav4011](https://leetcode.com/u/Pranav4011/)

## 🙏 Acknowledgments

- Design inspiration from modern portfolio websites
- Icons from Devicon CDN
- Fonts from Google Fonts

---

## 📝 Quick Start Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

---

**Made with ❤️ and React**

Ready to deploy? Check out [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md)!
