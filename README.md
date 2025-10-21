# LeadInspire - Multi-Institute Leaderboard System

A professional, customizable leaderboard application for tuition centers and educational institutes. Generate separate builds for multiple institutes with custom branding, logos, and Google Sheets integration.

## 🌟 Features

- ✅ **Multi-Institute Support** - Generate separate builds for unlimited institutes
- ✅ **Custom Branding** - Institute name, logo, tagline, and colors
- ✅ **Google Sheets Integration** - Real-time data sync from Google Sheets
- ✅ **Dual Class System** - Support for Plus One and Plus Two classes
- ✅ **Student Rankings** - Automatic ranking with special styling for top 3
- ✅ **Chapter-wise Details** - Click any student to view detailed chapter marks
- ✅ **Search & Filter** - Quick student search functionality
- ✅ **CSV Export** - Download leaderboard data
- ✅ **Responsive Design** - Mobile-first, works on all devices
- ✅ **Modern UI** - Dark theme with glassmorphism effects

## 🚀 Quick Start

### Option 1: Admin Panel (Recommended - No Command Line!)

**Perfect automation with web interface:**

1. **Setup admin panel**
   ```bash
   cd admin-panel
   npm install
   cp .env.example .env
   # Add your Vercel token to .env
   ```

2. **Start the system**
   ```bash
   # Terminal 1
   npm run server
   
   # Terminal 2
   npm run dev
   ```

3. **Open browser**
   - Go to http://localhost:3000
   - Fill form with institute details
   - Click "Create & Deploy"
   - Get live URL automatically!

**See [ADMIN_PANEL_SETUP.md](ADMIN_PANEL_SETUP.md) for detailed guide.**

---

### Option 2: Command Line (Traditional)

**For developers who prefer CLI:**

1. **Clone the repository**
   ```bash
   git clone <YOUR_GIT_URL>
   cd leadinspire
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create institute configuration**
   ```bash
   # Copy template
   cp institutes/_template.json institutes/your-institute.json
   
   # Edit with institute details
   # Add logo to logos/ directory
   ```

4. **Generate institute build**
   ```bash
   node scripts/generate-institute.js institutes/your-institute.json
   ```

5. **Deploy**
   - Build output is in `builds/your-institute/`
   - Deploy to Netlify, Vercel, or any static host

### For Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## 📚 Documentation

### Admin Panel (Web Interface)
- **[ADMIN_PANEL_SETUP.md](ADMIN_PANEL_SETUP.md)** - ⭐ **Start here!** Web-based automation setup
- **[admin-panel/README.md](admin-panel/README.md)** - Admin panel technical documentation

### Command Line Setup
- **[INSTITUTE_SETUP.md](INSTITUTE_SETUP.md)** - Complete guide for creating institute-specific builds
- **[GOOGLE_SHEETS_SETUP.md](GOOGLE_SHEETS_SETUP.md)** - Google Sheets API configuration guide

## 🏗️ Project Structure

```
leadinspire/
├── admin-panel/            # 🆕 Web-based admin panel
│   ├── src/               # React frontend
│   ├── server/            # Express backend + database
│   └── README.md          # Admin panel docs
├── institutes/             # Institute configuration files
│   ├── _template.json     # Configuration template
│   └── example-academy.json
├── logos/                  # Institute logos
├── builds/                 # Generated builds (auto-created)
├── scripts/
│   ├── generate-institute.js      # Build generator
│   └── generate-all-institutes.js # Batch generator
├── src/
│   ├── components/        # React components
│   ├── config/            # Configuration system
│   ├── services/          # API services
│   ├── hooks/             # Custom React hooks
│   └── pages/             # Page components
└── public/                # Static assets
```

## 🎯 Use Cases

Perfect for:
- Tuition centers managing multiple branches
- Educational institutes with competitive exams
- Coaching centers tracking student performance
- Schools with multiple classes/sections

## 🛠️ Technology Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **UI Framework**: Tailwind CSS + shadcn/ui
- **State Management**: React Hooks + TanStack Query
- **API**: Google Sheets API v4
- **Icons**: Lucide React

## 📋 Institute Configuration

Each institute needs a JSON configuration file:

```json
{
  "instituteName": "ABC Academy",
  "instituteTagline": "Excellence in Education",
  "logo": {
    "sourcePath": "logos/abc-academy.png",
    "path": "/logo.png",
    "width": 120,
    "height": 120
  },
  "googleSheets": {
    "apiKey": "YOUR_API_KEY",
    "plusOneSheetId": "SHEET_ID",
    "plusTwoSheetId": "SHEET_ID"
  }
}
```

See [INSTITUTE_SETUP.md](INSTITUTE_SETUP.md) for complete configuration reference.

## 🔧 Google Sheets Setup

1. Create Google Cloud Project
2. Enable Google Sheets API
3. Get API Key
4. Prepare sheet with structure:
   - Column A: Student Name
   - Column B: Total Score
   - Columns C-Z: Chapter scores (optional)

See [GOOGLE_SHEETS_SETUP.md](GOOGLE_SHEETS_SETUP.md) for detailed instructions.

## 📦 Generating Builds

### Single Institute

```bash
node scripts/generate-institute.js institutes/abc-academy.json
```

### Multiple Institutes (Batch)

```bash
# Windows
for %f in (institutes\*.json) do node scripts/generate-institute.js %f

# Linux/Mac
for config in institutes/*.json; do
  node scripts/generate-institute.js "$config"
done
```

## 🎨 Customization

- **Logo**: Add PNG/SVG to `logos/` directory
- **Colors**: Customize in institute config
- **Features**: Enable/disable features per institute
- **Ranges**: Configure Google Sheets ranges

## 🚀 Deployment

Generated builds can be deployed to:

- **Netlify**: Drag and drop `builds/institute-name/` folder
- **Vercel**: Import folder or connect Git
- **GitHub Pages**: Push to gh-pages branch
- **Firebase Hosting**: Use Firebase CLI
- **Any Static Host**: Upload folder contents

## 🔒 Security

- Never commit API keys to public repositories
- Use environment variables for sensitive data
- Restrict Google API keys to specific APIs
- Make Google Sheets read-only (view access only)

## 📞 Support

For issues or questions:

1. Check documentation files
2. Review browser console for errors
3. Verify Google Sheets configuration
4. Test with example configuration

## 📝 License

This project is built for educational purposes and can be customized for commercial use.

## 🤝 Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

**Made with ❤️ for educational institutes**
