# 🚀 CareerForge Pro

**Build Your Professional Resume & Portfolio with AI-Powered Intelligence**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![React](https://img.shields.io/badge/React-18.x-blue.svg)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-Latest-646cff.svg)](https://vitejs.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.x-0ea5e9.svg)](https://tailwindcss.com)

---

## 📋 About

CareerForge Pro is a comprehensive web application designed to empower professionals in creating stunning resumes and personal portfolios. Whether you're a job seeker, freelancer, or developer, CareerForge Pro provides all the tools you need to showcase your skills and accomplishments to the world.

### ✨ Why CareerForge Pro?

- 🎨 **Professional Templates** - Choose from multiple beautifully designed resume and portfolio templates
- 📊 **ATS Optimization** - Get instant ATS (Applicant Tracking System) scores for your resume
- 🔗 **GitHub Integration** - Automatically import your projects directly from GitHub
- 🎯 **Public Sharing** - Generate shareable public portfolio links
- 📥 **PDF Export** - Download your resume and portfolio as PDF
- 🎭 **Theme Customization** - Switch between multiple color themes
- 📱 **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- ⚡ **Fast & Lightweight** - Built with Vite for optimal performance

---

## ⚙️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **React JS (Vite)** | Frontend framework for fast development |
| **Tailwind CSS** | Utility-first CSS framework for styling |
| **React Router** | Client-side routing |
| **Context API** | State management |
| **html2pdf.js** | PDF generation and download |
| **GitHub API** | Project import functionality |
| **Framer Motion** | Smooth animations and transitions |

---

## 🎯 Features

### 📄 Resume Builder
- Drag-and-drop resume sections
- Auto-save functionality
- Real-time preview
- Multiple professional templates (8+ templates)
- Customizable sections (Education, Experience, Projects, Skills, etc.)

### 🖼️ Portfolio Builder
- Create a stunning personal portfolio
- Showcase your projects with descriptions
- Multiple portfolio templates (6+ templates)
- Custom branding options
- Live preview

### 📊 ATS Score Checker
- Analyze your resume for ATS compatibility
- Get instant feedback on improvements
- Keyword optimization suggestions
- Score-based recommendations

### 🔗 GitHub Integration
- Connect your GitHub account
- Auto-import repositories
- Display project statistics
- Showcase contribution history

### 🎨 Theme System
- Multiple color themes
- Dark/Light mode support
- Custom theme selector
- Persistent theme preference

### 📥 PDF Download
- Export resume as PDF
- Export portfolio as PDF
- High-quality document generation
- Maintain formatting across themes

### 🔒 User Authentication
- Secure user profiles
- Save work locally
- User dashboard

---

## 🛠️ Installation

### Prerequisites
- **Node.js** (v14.0.0 or higher)
- **npm** (v6.0.0 or higher)
- **Git**

### Setup Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/snipetop/careerforge-pro.git
   cd careerforge-pro
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env.local
   ```
   Update `.env.local` with your GitHub API token and other configuration:
   ```
   VITE_GITHUB_API_TOKEN=your_github_token_here
   VITE_API_BASE_URL=http://localhost:5173
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```
   The application will open at `http://localhost:5173`

5. **Build for production**
   ```bash
   npm run build
   ```

---

## 💻 Usage

### Getting Started

1. **Sign Up/Login** - Create an account or log in with GitHub
2. **Start Building** - Browse the dashboard and choose Resume or Portfolio builder
3. **Choose Template** - Select your preferred template
4. **Fill Details** - Add your information section by section
5. **Preview & Customize** - See real-time preview and customize theme
6. **Check ATS Score** (Resume only) - Get recommendations
7. **Download/Share** - Export as PDF or generate public link

### Quick Tips

- ✅ Use **keyboard shortcuts** for faster navigation
- ✅ Take advantage of **auto-save** - your work is always saved
- ✅ Switch **themes** anytime without losing data
- ✅ Import **GitHub projects** to auto-populate portfolio
- ✅ Generate a **public link** and share with recruiters

---

## 📁 Folder Structure

```
careerforge-pro/
├── src/
│   ├── components/           # Reusable UI components
│   │   ├── ui/              # Basic UI components (Button, Input, Card)
│   │   ├── GitHubImport.jsx
│   │   ├── Navbar.jsx
│   │   ├── Sidebar.jsx
│   │   └── ...
│   ├── features/            # Feature-specific modules
│   │   ├── builder/         # Resume builder components
│   │   ├── portfolio/       # Portfolio builder components
│   │   │   └── templates/
│   │   └── resume/          # Resume components
│   │       └── templates/
│   ├── pages/               # Page components
│   │   ├── Landing.jsx
│   │   ├── Builder.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Login.jsx
│   │   └── ...
│   ├── context/             # React Context (State management)
│   │   ├── AppContext.jsx
│   │   └── ThemeContext.jsx
│   ├── routes/              # Route configuration
│   │   └── Routes.jsx
│   ├── utils/               # Utility functions
│   │   └── pdf.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.cjs
├── postcss.config.cjs
└── README.md
```

---

## 🎨 Templates

### Resume Templates
- ✅ Modern Minimal
- ✅ Executive Professional
- ✅ Creative Bold
- ✅ Technical Focus
- ✅ Academic
- ✅ And more...

### Portfolio Templates
- ✅ Portfolio Showcase
- ✅ Project Grid
- ✅ Timeline View
- ✅ Minimalist Card
- ✅ Full-Stack Developer
- ✅ Creative Designer

---

## 📸 Screenshots

*Screenshots coming soon*

---

## 🚀 Future Improvements

- [ ] AI-powered resume suggestions
- [ ] LinkedIn import integration
- [ ] Resume version control
- [ ] Collaborative features
- [ ] Analytics dashboard
- [ ] Mobile app (React Native)
- [ ] More template options
- [ ] Multi-language support
- [ ] Advanced export formats (Word, HTML)
- [ ] Resume parsing from PDF
- [ ] Interview tips and resources
- [ ] Job board integration

---

## 📝 Getting Help

### Documentation
- Check the [Wiki](https://github.com/snipetop/careerforge-pro/wiki) for detailed guides
- Review [FAQ](https://github.com/snipetop/careerforge-pro/discussions)

### Issues & Support
- Found a bug? [Report it here](https://github.com/snipetop/careerforge-pro/issues)
- Have a feature request? [Start a discussion](https://github.com/snipetop/careerforge-pro/discussions)

---

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Kanav Sharma**
- 🔗 GitHub: [@snipetop](https://github.com/snipetop)
- 📧 Email: [your-email@example.com]
- 🌐 Portfolio: [your-portfolio-link]

---

## 🙏 Contributing

Contributions are welcome! If you'd like to contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## ⭐ Show Your Support

If you found CareerForge Pro helpful, please consider:
- ⭐ Giving it a star on GitHub
- 📢 Sharing it with your network
- 💬 Providing feedback
- 🐛 Reporting bugs

---

## 📞 Connect With Me

- **GitHub**: [@snipetop](https://github.com/snipetop)
- **LinkedIn**: [Your LinkedIn Profile]
- **Twitter**: [@YourHandle]

---

<div align="center">

**Built with ❤️ by Kanav Sharma**

**Made with React ⚛️ | Styled with Tailwind CSS 🎨**

[Star the repo](https://github.com/snipetop/careerforge-pro) ⭐ | [Report Issue](https://github.com/snipetop/careerforge-pro/issues) 🐛 | [Request Feature](https://github.com/snipetop/careerforge-pro/discussions) ✨

</div>
