# Quick Start Guide - 5 Minutes to Your First Build

This guide will help you create your first institute-specific leaderboard in 5 minutes.

## ⚡ Prerequisites

- Node.js installed (v16 or higher)
- Google Sheets API key (see [GOOGLE_SHEETS_SETUP.md](GOOGLE_SHEETS_SETUP.md))
- Your institute's logo (PNG/JPG, recommended 120x120px)

## 🚀 Step-by-Step

### 1. Install Dependencies (1 min)

```bash
npm install
```

### 2. Create Your Institute Configuration (2 min)

```bash
# Copy the template
cp institutes/_template.json institutes/my-academy.json
```

Edit `institutes/my-academy.json`:

```json
{
  "instituteName": "My Academy",
  "instituteTagline": "Excellence in Education",
  "logo": {
    "sourcePath": "logos/my-academy.png",
    "path": "/logo.png",
    "width": 120,
    "height": 120
  },
  "googleSheets": {
    "apiKey": "YOUR_API_KEY_HERE",
    "plusOneSheetId": "YOUR_SHEET_ID_HERE",
    "plusTwoSheetId": "YOUR_SHEET_ID_HERE",
    "plusOneRange": "E6!A2:B59",
    "plusTwoRange": "E6!A2:B74"
  },
  "features": {
    "showPlusOne": true,
    "showPlusTwo": true,
    "enableExport": true,
    "enableSearch": true,
    "enableChapterDetails": true
  }
}
```

**Required Changes:**
- ✏️ Change `instituteName` to your institute name
- ✏️ Add your Google Sheets `apiKey`
- ✏️ Add your `plusOneSheetId` and `plusTwoSheetId`

### 3. Add Your Logo (30 sec)

```bash
# Copy your logo to logos directory
# Name it: my-academy.png
```

Or use any image editing tool to create a 120x120px logo.

### 4. Generate Build (1 min)

```bash
npm run generate institutes/my-academy.json
```

This will:
- ✅ Validate your configuration
- ✅ Copy your logo
- ✅ Generate environment file
- ✅ Build the application
- ✅ Save to `builds/my-academy/`

### 5. Test Locally (30 sec)

```bash
npm run preview
```

Open http://localhost:4173 in your browser.

## 🎉 Done!

Your institute-specific leaderboard is ready in `builds/my-academy/`

## 📤 Deploy

### Option 1: Vercel (Easiest)

```bash
npm install -g vercel
cd builds/my-academy
vercel
```

### Option 2: Netlify

1. Go to [netlify.com](https://netlify.com)
2. Drag and drop `builds/my-academy/` folder
3. Done! Get your live URL

### Option 3: GitHub Pages

```bash
cd builds/my-academy
git init
git add .
git commit -m "Deploy"
git branch -M gh-pages
git remote add origin YOUR_REPO_URL
git push -u origin gh-pages
```

## 🔧 Troubleshooting

### Build Fails

**"Config file not found"**
- Check file path: `institutes/my-academy.json`
- Use forward slashes even on Windows

**"Missing required field"**
- Verify all required fields are filled
- Check JSON syntax (use [jsonlint.com](https://jsonlint.com))

### Logo Not Showing

- Check file exists: `logos/my-academy.png`
- Verify `sourcePath` in config matches filename
- Supported formats: PNG, JPG, SVG

### Google Sheets Not Loading

- Verify API key is correct
- Check Sheet IDs are correct
- Ensure sheets are publicly readable
- Test sheet URL in browser

## 📝 Next Steps

1. **Customize Colors**: Edit `branding` section in config
2. **Add Contact Info**: Fill `contact` section
3. **Multiple Institutes**: Repeat steps for each institute
4. **Batch Generate**: Use `npm run generate:all`

## 💡 Pro Tips

- Keep configs in version control (Git)
- Use descriptive filenames: `abc-academy.json`
- Test with example data first
- Backup your API keys securely

## 🆘 Need Help?

- **Full Documentation**: [INSTITUTE_SETUP.md](INSTITUTE_SETUP.md)
- **Google Sheets Help**: [GOOGLE_SHEETS_SETUP.md](GOOGLE_SHEETS_SETUP.md)
- **Main README**: [README.md](README.md)

---

**Time to first build: ~5 minutes** ⚡
