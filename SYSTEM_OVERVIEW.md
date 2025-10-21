# System Overview - Visual Guide

## 🎯 What Problem Does This Solve?

**Before:** One leaderboard application → One institute only  
**After:** One codebase → Unlimited institute-specific builds

## 📊 System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         DEVELOPER                                │
│                                                                   │
│  1. Creates institute config (JSON)                              │
│  2. Adds institute logo                                          │
│  3. Runs generation script                                       │
└───────────────────────────┬─────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────────┐
│                    GENERATION PROCESS                            │
│                                                                   │
│  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐      │
│  │   Validate   │───▶│   Generate   │───▶│  Copy Logo   │      │
│  │    Config    │    │   .env File  │    │  to Public   │      │
│  └──────────────┘    └──────────────┘    └──────────────┘      │
│         │                    │                    │              │
│         └────────────────────┼────────────────────┘              │
│                              ▼                                   │
│                    ┌──────────────────┐                          │
│                    │   Build with     │                          │
│                    │   Vite (npm)     │                          │
│                    └──────────────────┘                          │
│                              │                                   │
└──────────────────────────────┼───────────────────────────────────┘
                               ▼
┌─────────────────────────────────────────────────────────────────┐
│                    INSTITUTE-SPECIFIC BUILD                      │
│                                                                   │
│  builds/abc-academy/                                             │
│  ├── index.html                                                  │
│  ├── assets/                                                     │
│  │   ├── index-abc123.js    (with ABC Academy branding)         │
│  │   └── index-def456.css   (with custom colors)                │
│  └── logo.png                (ABC Academy logo)                  │
└───────────────────────────┬─────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────────┐
│                         DEPLOYMENT                               │
│                                                                   │
│  Deploy to: Netlify, Vercel, GitHub Pages, etc.                 │
│  URL: https://abc-academy.com                                    │
└─────────────────────────────────────────────────────────────────┘
```

## 🔄 Workflow Comparison

### Traditional Approach (Before)
```
Institute A needs leaderboard
    ↓
Clone repo → Modify code → Change branding → Deploy
    ↓
Institute B needs leaderboard
    ↓
Clone repo AGAIN → Modify code AGAIN → Change branding AGAIN → Deploy
    ↓
Update needed?
    ↓
Update ALL repos separately (nightmare!)
```

### New Approach (After)
```
Institute A needs leaderboard
    ↓
Create config.json → Run script → Deploy
    ↓
Institute B needs leaderboard
    ↓
Create config.json → Run script → Deploy
    ↓
Update needed?
    ↓
Update ONE codebase → Regenerate all → Redeploy (easy!)
```

## 📁 File Organization

```
Your Computer
│
├── leadinspire/                    ← Main project (ONE codebase)
│   │
│   ├── src/                        ← Source code (shared by all)
│   │   ├── components/
│   │   ├── services/
│   │   └── config/
│   │
│   ├── institutes/                 ← Institute configs (one per institute)
│   │   ├── abc-academy.json       ← ABC Academy config
│   │   ├── xyz-coaching.json      ← XYZ Coaching config
│   │   └── bright-institute.json  ← Bright Institute config
│   │
│   ├── logos/                      ← Institute logos
│   │   ├── abc-academy.png
│   │   ├── xyz-coaching.png
│   │   └── bright-institute.png
│   │
│   └── builds/                     ← Generated builds (ready to deploy)
│       ├── abc-academy/           ← Deploy to abc-academy.com
│       ├── xyz-coaching/          ← Deploy to xyz-coaching.com
│       └── bright-institute/      ← Deploy to bright-institute.com
```

## 🎨 Customization Flow

```
Institute Config (JSON)
│
├─► instituteName ────────────────────────────────┐
│                                                  │
├─► instituteTagline ─────────────────────────────┤
│                                                  │
├─► logo ─────────────────────────────────────────┤
│   ├─► sourcePath                                │
│   ├─► width                                     │
│   └─► height                                    │
│                                                  ▼
├─► branding ─────────────────────────────────────┤  Generates
│   ├─► primaryColor                              │  .env file
│   ├─► accentColor                               │      │
│   └─► backgroundColor                           │      │
│                                                  │      ▼
├─► googleSheets ─────────────────────────────────┤  Vite Build
│   ├─► apiKey                                    │      │
│   ├─► plusOneSheetId                            │      │
│   ├─► plusTwoSheetId                            │      ▼
│   ├─► plusOneRange                              │  Custom Build
│   └─► plusTwoRange                              │  with branding
│                                                  │      │
├─► features ─────────────────────────────────────┤      │
│   ├─► showPlusOne                               │      ▼
│   ├─► showPlusTwo                               │  Deploy to
│   ├─► enableExport                              │  institute's
│   ├─► enableSearch                              │  domain
│   └─► enableChapterDetails                      │
│                                                  │
└─► contact ──────────────────────────────────────┘
    ├─► email
    ├─► phone
    └─► website
```

## 🔌 Data Flow (Runtime)

```
User visits: https://abc-academy.com
            │
            ▼
    ┌───────────────┐
    │  React App    │
    │  (ABC branded)│
    └───────┬───────┘
            │
            ▼
    ┌───────────────────┐
    │ instituteConfig   │  ← Loaded from .env
    │ - Name: ABC       │
    │ - Logo: abc.png   │
    │ - Sheets: ID123   │
    └───────┬───────────┘
            │
            ▼
    ┌───────────────────┐
    │ Google Sheets API │
    │ Fetch student data│
    └───────┬───────────┘
            │
            ▼
    ┌───────────────────┐
    │ Display Rankings  │
    │ - ABC branding    │
    │ - ABC logo        │
    │ - ABC data        │
    └───────────────────┘
```

## 🏢 Multi-Institute Example

### Scenario: You manage 3 tuition centers

```
┌─────────────────────────────────────────────────────────────┐
│                    ABC ACADEMY                               │
│  Config: institutes/abc-academy.json                         │
│  Logo: logos/abc-academy.png                                 │
│  Sheets: Sheet ID 1                                          │
│  Build: builds/abc-academy/                                  │
│  Deploy: https://abc-academy.com                             │
│  Colors: Blue theme                                          │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                    XYZ COACHING                              │
│  Config: institutes/xyz-coaching.json                        │
│  Logo: logos/xyz-coaching.png                                │
│  Sheets: Sheet ID 2                                          │
│  Build: builds/xyz-coaching/                                 │
│  Deploy: https://xyz-coaching.com                            │
│  Colors: Green theme                                         │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                  BRIGHT INSTITUTE                            │
│  Config: institutes/bright-institute.json                    │
│  Logo: logos/bright-institute.png                            │
│  Sheets: Sheet ID 3                                          │
│  Build: builds/bright-institute/                             │
│  Deploy: https://bright-institute.com                        │
│  Colors: Red theme                                           │
└─────────────────────────────────────────────────────────────┘

All from ONE codebase! 🎉
```

## ⚡ Quick Commands

```bash
# Setup new institute (5 minutes)
cp institutes/_template.json institutes/new-institute.json
# Edit config, add logo
npm run generate institutes/new-institute.json

# Generate all institutes (batch)
npm run generate:all

# Development
npm run dev

# Build single
npm run build
```

## 🎯 Benefits Summary

| Aspect | Before | After |
|--------|--------|-------|
| **Setup Time** | 2-3 hours per institute | 5 minutes per institute |
| **Code Maintenance** | Separate repos | Single codebase |
| **Updates** | Update each separately | Update once, regenerate all |
| **Branding** | Manual code changes | JSON configuration |
| **Scalability** | Limited | Unlimited institutes |
| **Consistency** | Hard to maintain | Automatic |

## 🔐 Security Model

```
┌─────────────────────────────────────────────────────────┐
│                    Your Computer                         │
│  ├─ Source code (public)                                │
│  ├─ Institute configs (can be private)                  │
│  ├─ Logos (can be private)                              │
│  └─ .env files (NEVER commit - contains API keys)       │
└─────────────────────────────────────────────────────────┘
                        │
                        ▼ Build process
┌─────────────────────────────────────────────────────────┐
│                   Generated Build                        │
│  ├─ Compiled code (safe to deploy)                      │
│  ├─ API key embedded (read-only, restricted)            │
│  └─ Logo included                                        │
└─────────────────────────────────────────────────────────┘
                        │
                        ▼ Deploy
┌─────────────────────────────────────────────────────────┐
│                  Public Website                          │
│  ├─ Users can view leaderboard                          │
│  ├─ API key only allows reading sheets                  │
│  └─ No sensitive data exposed                           │
└─────────────────────────────────────────────────────────┘
```

## 📊 Comparison Chart

### Single Institute System
```
┌──────────────┐
│ Leaderboard  │
│   App v1     │
│              │
│ Institute A  │
└──────────────┘
```

### Multi-Institute System (This Project)
```
┌────────────────────────────────────────────────┐
│         LeadInspire Core System                │
│         (Single Codebase)                      │
└───────┬────────────┬────────────┬──────────────┘
        │            │            │
        ▼            ▼            ▼
┌──────────┐  ┌──────────┐  ┌──────────┐
│Institute │  │Institute │  │Institute │
│    A     │  │    B     │  │    C     │
│  Build   │  │  Build   │  │  Build   │
└──────────┘  └──────────┘  └──────────┘
```

## 🎓 Learning Path

1. **Read QUICKSTART.md** (5 min)
   - Understand basic workflow
   - Create first build

2. **Read INSTITUTE_SETUP.md** (15 min)
   - Learn all configuration options
   - Understand Google Sheets setup

3. **Read DEPLOYMENT.md** (10 min)
   - Choose deployment platform
   - Deploy first build

4. **Read DEVELOPER_GUIDE.md** (Optional)
   - Deep dive into code
   - Customize further

## 🚀 Success Metrics

After setup, you should be able to:
- ✅ Generate new institute build in 5 minutes
- ✅ Deploy to any hosting platform
- ✅ Customize branding without code changes
- ✅ Manage unlimited institutes from one codebase
- ✅ Update all institutes by regenerating builds

---

**This system is designed for scalability and ease of use!**

Start with QUICKSTART.md → Create your first build → Deploy → Scale to more institutes! 🎉
