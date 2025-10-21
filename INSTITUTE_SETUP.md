# Institute Setup Guide

This guide explains how to create customized leaderboard applications for different tuition centers/institutes.

## 🎯 Overview

The LeadInspire system allows you to generate **separate, customized builds** for multiple institutes. Each institute gets:

- ✅ Custom institute name and tagline
- ✅ Custom logo
- ✅ Custom branding colors
- ✅ Separate Google Sheets integration
- ✅ Feature toggles (enable/disable specific features)
- ✅ Contact information

## 📁 Project Structure

```
leadinspire/
├── institutes/                    # Institute configuration files
│   ├── example-academy.json
│   └── your-institute.json
├── logos/                         # Institute logos
│   ├── example-academy.png
│   └── your-institute.png
├── builds/                        # Generated builds (auto-created)
│   ├── example-academy/
│   └── your-institute/
├── scripts/
│   └── generate-institute.js      # Build generator script
└── institute.config.json          # Default/template config
```

## 🚀 Quick Start

### Step 1: Create Institute Configuration

Create a new JSON file in the `institutes/` directory:

```bash
institutes/abc-academy.json
```

**Configuration Template:**

```json
{
  "instituteName": "ABC Academy",
  "instituteTagline": "Excellence in Education",
  "logo": {
    "sourcePath": "logos/abc-academy.png",
    "path": "/logo.png",
    "alt": "ABC Academy Logo",
    "width": 120,
    "height": 120
  },
  "branding": {
    "primaryColor": "#FFFFFF",
    "accentColor": "#FCD34D",
    "backgroundColor": "#000000"
  },
  "googleSheets": {
    "apiKey": "YOUR_GOOGLE_API_KEY",
    "plusOneSheetId": "YOUR_PLUS_ONE_SHEET_ID",
    "plusTwoSheetId": "YOUR_PLUS_TWO_SHEET_ID",
    "plusOneRange": "E6!A2:B59",
    "plusTwoRange": "E6!A2:B74"
  },
  "features": {
    "showPlusOne": true,
    "showPlusTwo": true,
    "enableExport": true,
    "enableSearch": true,
    "enableChapterDetails": true
  },
  "contact": {
    "email": "info@abcacademy.com",
    "phone": "+91 1234567890",
    "website": "https://abcacademy.com"
  }
}
```

### Step 2: Add Institute Logo

1. Place your logo in the `logos/` directory
2. Supported formats: PNG, JPG, SVG
3. Recommended size: 120x120px or larger (maintains aspect ratio)

```bash
logos/abc-academy.png
```

### Step 3: Generate Build

Run the generator script:

```bash
node scripts/generate-institute.js institutes/abc-academy.json
```

This will:
1. ✅ Validate your configuration
2. ✅ Generate `.env` file with institute-specific values
3. ✅ Copy logo to public directory
4. ✅ Build the application
5. ✅ Save output to `builds/abc-academy/`

### Step 4: Deploy

The generated build is in `builds/abc-academy/`. Deploy it to:

- **Netlify**: Drag and drop the folder
- **Vercel**: Import the folder
- **GitHub Pages**: Push to gh-pages branch
- **Any static host**: Upload the folder contents

## 📋 Configuration Reference

### Required Fields

| Field | Description | Example |
|-------|-------------|---------|
| `instituteName` | Institute display name | "ABC Academy" |
| `instituteTagline` | Subtitle/tagline | "Excellence in Education" |
| `googleSheets.apiKey` | Google Sheets API key | "AIza..." |
| `googleSheets.plusOneSheetId` | Plus One sheet ID | "1pNVv..." |
| `googleSheets.plusTwoSheetId` | Plus Two sheet ID | "1X-Bv..." |

### Optional Fields

| Field | Description | Default |
|-------|-------------|---------|
| `logo.sourcePath` | Path to logo file | - |
| `logo.width` | Logo width in pixels | 120 |
| `logo.height` | Logo height in pixels | 120 |
| `branding.primaryColor` | Primary color (hex) | "#FFFFFF" |
| `branding.accentColor` | Accent color (hex) | "#FCD34D" |
| `branding.backgroundColor` | Background color (hex) | "#000000" |
| `googleSheets.plusOneRange` | Plus One data range | "E6!A2:B59" |
| `googleSheets.plusTwoRange` | Plus Two data range | "E6!A2:B74" |
| `features.showPlusOne` | Show Plus One class | true |
| `features.showPlusTwo` | Show Plus Two class | true |
| `features.enableExport` | Enable CSV export | true |
| `features.enableSearch` | Enable student search | true |
| `features.enableChapterDetails` | Enable chapter-wise details | true |
| `contact.email` | Contact email | "" |
| `contact.phone` | Contact phone | "" |
| `contact.website` | Contact website | "" |

## 🔧 Google Sheets Setup

### 1. Create Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Enable Google Sheets API

### 2. Get API Key

1. Go to "APIs & Services" > "Credentials"
2. Click "Create Credentials" > "API Key"
3. Copy the API key
4. (Optional) Restrict to Google Sheets API

### 3. Prepare Google Sheet

**Required Structure:**

| Column A | Column B | Column C → Z |
|----------|----------|--------------|
| Student Name | Total Score | Chapter Scores (optional) |

**Example:**

```
A              B       C    D    E    ...
Name           Total   Ch1  Ch2  Ch3  ...
John Doe       450     85   90   88   ...
Jane Smith     445     88   87   89   ...
```

### 4. Get Sheet ID

From the URL: `https://docs.google.com/spreadsheets/d/SHEET_ID_HERE/edit`

Copy the `SHEET_ID_HERE` part.

### 5. Make Sheet Public

1. Click "Share" button
2. Change to "Anyone with the link can view"
3. Save

## 📦 Multiple Institutes Workflow

### Scenario: Managing 10+ Institutes

1. **Create a template:**
   ```bash
   cp institute.config.json institutes/_template.json
   ```

2. **For each institute:**
   ```bash
   # Copy template
   cp institutes/_template.json institutes/institute-name.json
   
   # Edit configuration
   # Add logo to logos/
   
   # Generate build
   node scripts/generate-institute.js institutes/institute-name.json
   ```

3. **Batch processing:**
   ```bash
   # Generate all institutes
   for config in institutes/*.json; do
     node scripts/generate-institute.js "$config"
   done
   ```

## 🎨 Customization Tips

### Logo Guidelines

- **Format**: PNG with transparent background (recommended)
- **Size**: 120x120px to 200x200px
- **Aspect Ratio**: Any (will maintain aspect ratio)
- **File Size**: < 100KB for fast loading

### Color Schemes

**Professional Blue:**
```json
{
  "primaryColor": "#1E40AF",
  "accentColor": "#60A5FA",
  "backgroundColor": "#0F172A"
}
```

**Vibrant Green:**
```json
{
  "primaryColor": "#059669",
  "accentColor": "#34D399",
  "backgroundColor": "#064E3B"
}
```

**Classic Red:**
```json
{
  "primaryColor": "#DC2626",
  "accentColor": "#F87171",
  "backgroundColor": "#7F1D1D"
}
```

## 🐛 Troubleshooting

### Build Fails

**Error: Config file not found**
- Check file path is correct
- Use relative path from project root

**Error: Missing required field**
- Verify all required fields are present
- Check JSON syntax is valid

### Logo Not Showing

- Verify `sourcePath` points to existing file
- Check file format (PNG, JPG, SVG)
- Ensure logo is copied to `public/` directory

### Google Sheets Not Loading

- Verify API key is correct
- Check Sheet IDs are correct
- Ensure sheet is publicly readable
- Verify range format (e.g., "E6!A2:B59")

### CORS Errors

- Normal in development
- Will work in production
- Test with production build

## 📞 Support

For issues or questions:

1. Check `GOOGLE_SHEETS_SETUP.md` for Google Sheets help
2. Review browser console for error messages
3. Verify configuration JSON is valid
4. Test with example configuration first

## 🔄 Updating Existing Builds

To update an institute's configuration:

1. Edit the institute's JSON file
2. Run the generator again:
   ```bash
   node scripts/generate-institute.js institutes/institute-name.json
   ```
3. Redeploy the updated build from `builds/institute-name/`

## 📝 Best Practices

1. **Version Control**: Keep institute configs in Git
2. **Backup**: Save Google Sheets API keys securely
3. **Testing**: Test with example data first
4. **Documentation**: Document custom ranges/features per institute
5. **Naming**: Use consistent naming (lowercase-with-dashes)
6. **Security**: Never commit API keys to public repos

## 🎓 Example Institutes

See `institutes/example-academy.json` for a complete working example.

---

**Need help?** Check the main README.md or GOOGLE_SHEETS_SETUP.md for more information.
