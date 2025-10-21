# Deployment Guide

Complete guide for deploying institute-specific leaderboards to various hosting platforms.

## 📦 Before Deployment

1. **Generate the build**
   ```bash
   node scripts/generate-institute.js institutes/your-institute.json
   ```

2. **Verify build output**
   - Check `builds/your-institute/` exists
   - Contains `index.html`, `assets/`, etc.

3. **Test locally**
   ```bash
   npm run preview
   ```

## 🚀 Deployment Options

### 1. Vercel (Recommended - Easiest)

**Method A: Vercel CLI**

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
cd builds/your-institute
vercel --prod

# Follow prompts
```

**Method B: GitHub Integration**

1. Push build to GitHub repository
2. Go to [vercel.com](https://vercel.com)
3. Import repository
4. Set build settings:
   - Framework Preset: Other
   - Build Command: (leave empty)
   - Output Directory: `builds/your-institute`

**Custom Domain:**
1. Go to Project Settings > Domains
2. Add domain
3. Update DNS records

---

### 2. Netlify

**Method A: Drag & Drop (No CLI needed)**

1. Go to [app.netlify.com](https://app.netlify.com)
2. Sign in or create account
3. Drag `builds/your-institute/` folder to deploy area
4. Wait for deployment (30 seconds)
5. Get your live URL: `https://random-name.netlify.app`

**Method B: Netlify CLI**

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
cd builds/your-institute
netlify deploy --prod

# Follow prompts
# Choose "Create & configure a new site"
```

**Custom Domain:**
1. Go to Site settings > Domain management
2. Add custom domain
3. Update DNS records as instructed

---

### 3. GitHub Pages

**Setup:**

```bash
cd builds/your-institute

# Initialize git
git init
git add .
git commit -m "Deploy leaderboard"

# Create gh-pages branch
git branch -M gh-pages

# Add remote (replace with your repo URL)
git remote add origin https://github.com/username/repo.git

# Push
git push -u origin gh-pages
```

**Enable GitHub Pages:**
1. Go to repository Settings
2. Pages section
3. Source: Deploy from branch
4. Branch: `gh-pages` / `root`
5. Save

**URL:** `https://username.github.io/repo/`

**Custom Domain:**
1. Add `CNAME` file with your domain
2. Update DNS records
3. Enable HTTPS in GitHub Pages settings

---

### 4. Firebase Hosting

**Setup:**

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login
firebase login

# Initialize
cd builds/your-institute
firebase init hosting

# Select options:
# - Use existing project or create new
# - Public directory: . (current directory)
# - Single-page app: Yes
# - Overwrite index.html: No

# Deploy
firebase deploy --only hosting
```

**Custom Domain:**
1. Go to Firebase Console > Hosting
2. Add custom domain
3. Follow verification steps

---

### 5. Cloudflare Pages

**Method A: Dashboard Upload**

1. Go to [dash.cloudflare.com](https://dash.cloudflare.com)
2. Pages > Create a project
3. Upload assets
4. Drag `builds/your-institute/` folder

**Method B: Git Integration**

1. Push to GitHub/GitLab
2. Connect repository in Cloudflare Pages
3. Build settings:
   - Build command: (leave empty)
   - Build output: `builds/your-institute`

---

### 6. AWS S3 + CloudFront

**Setup S3 Bucket:**

```bash
# Install AWS CLI
# Configure credentials: aws configure

# Create bucket
aws s3 mb s3://your-bucket-name

# Enable static website hosting
aws s3 website s3://your-bucket-name --index-document index.html

# Upload files
cd builds/your-institute
aws s3 sync . s3://your-bucket-name --acl public-read
```

**Setup CloudFront (CDN):**
1. Go to CloudFront console
2. Create distribution
3. Origin: Your S3 bucket
4. Default root object: `index.html`

---

### 7. DigitalOcean App Platform

1. Go to [cloud.digitalocean.com](https://cloud.digitalocean.com)
2. Create > Apps
3. Connect GitHub repository
4. Build settings:
   - Build command: (leave empty)
   - Output directory: `builds/your-institute`
5. Deploy

---

### 8. Render

1. Go to [render.com](https://render.com)
2. New > Static Site
3. Connect repository
4. Build settings:
   - Build command: (leave empty)
   - Publish directory: `builds/your-institute`
5. Create static site

---

## 🔒 Security Checklist

Before deploying:

- [ ] API keys are in environment variables (not hardcoded)
- [ ] Google Sheets are read-only (view access only)
- [ ] API keys are restricted to Google Sheets API
- [ ] `.env` file is in `.gitignore`
- [ ] No sensitive data in public repository

## 🌐 Custom Domain Setup

### DNS Configuration

Add these records to your domain:

**For Vercel/Netlify:**
```
Type: CNAME
Name: www (or @)
Value: [provided by platform]
```

**For GitHub Pages:**
```
Type: A
Name: @
Value: 185.199.108.153
       185.199.109.153
       185.199.110.153
       185.199.111.153

Type: CNAME
Name: www
Value: username.github.io
```

### SSL/HTTPS

Most platforms provide free SSL certificates:
- Vercel: Automatic
- Netlify: Automatic
- GitHub Pages: Enable in settings
- Firebase: Automatic
- Cloudflare: Automatic

## 📊 Multiple Institutes Deployment

### Strategy 1: Separate Domains

Each institute gets its own domain:
- `abc-academy.com` → ABC Academy build
- `xyz-coaching.com` → XYZ Coaching build

### Strategy 2: Subdomains

Use subdomains for each institute:
- `abc.yourplatform.com` → ABC Academy
- `xyz.yourplatform.com` → XYZ Coaching

### Strategy 3: Subdirectories

Host all on one domain:
- `yourplatform.com/abc-academy/`
- `yourplatform.com/xyz-coaching/`

**Note:** Requires base path configuration in Vite config.

## 🔄 Continuous Deployment

### Automated Workflow

**GitHub Actions Example:**

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy Institutes

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Setup Node.js
        uses: actions/setup-node@v2
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: npm install
      
      - name: Generate all institutes
        run: npm run generate:all
      
      - name: Deploy to Netlify
        uses: netlify/actions/cli@master
        with:
          args: deploy --prod --dir=builds/abc-academy
        env:
          NETLIFY_SITE_ID: ${{ secrets.NETLIFY_SITE_ID }}
          NETLIFY_AUTH_TOKEN: ${{ secrets.NETLIFY_AUTH_TOKEN }}
```

## 📈 Performance Optimization

### Before Deployment:

1. **Optimize images**
   ```bash
   # Use tools like:
   # - TinyPNG for logos
   # - ImageOptim
   # - Squoosh
   ```

2. **Enable compression**
   - Most platforms enable gzip/brotli automatically
   - Verify in Network tab (DevTools)

3. **CDN**
   - Use platforms with built-in CDN (Netlify, Vercel, Cloudflare)
   - Or add CloudFront/Cloudflare in front

## 🐛 Troubleshooting

### Blank Page After Deploy

- Check browser console for errors
- Verify base path configuration
- Check if assets are loading (Network tab)

### API Not Working

- Verify Google Sheets API key is set
- Check CORS settings
- Ensure sheets are publicly readable

### 404 on Refresh

**Solution:** Configure platform for SPA routing

**Netlify:** Create `_redirects` file:
```
/*    /index.html   200
```

**Vercel:** Create `vercel.json`:
```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

## 📞 Support

Platform-specific help:
- **Netlify**: [docs.netlify.com](https://docs.netlify.com)
- **Vercel**: [vercel.com/docs](https://vercel.com/docs)
- **GitHub Pages**: [docs.github.com/pages](https://docs.github.com/pages)
- **Firebase**: [firebase.google.com/docs/hosting](https://firebase.google.com/docs/hosting)

---

**Recommended for beginners:** Vercel (CLI deployment)  
**Recommended for teams:** Vercel or Netlify with Git integration  
**Recommended for enterprise:** AWS S3 + CloudFront
