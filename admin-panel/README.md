# LeadInspire Admin Panel

**Automated Institute Setup & Deployment System**

A web-based admin panel that allows developers to create institute-specific leaderboard builds with automatic deployment to Vercel - all through a simple form interface.

## 🎯 What It Does

1. **Fill a Form** - Enter institute details, upload logo, add Google Sheets info
2. **Automatic Build** - System generates custom build automatically
3. **Auto Deploy** - Deploys to Vercel automatically
4. **Get Link** - Receive live URL instantly

**No command line needed!** Everything happens through the web interface.

---

## 🚀 Quick Start

### 1. Install Dependencies

```bash
cd admin-panel
npm install
```

### 2. Configure Vercel Token

```bash
# Copy example env file
cp .env.example .env

# Edit .env and add your Vercel token
# Get token from: https://vercel.com/account/tokens
```

Your `.env` file should look like:
```env
VERCEL_TOKEN=your_actual_vercel_token_here
PORT=3001
```

### 3. Start the System

**Terminal 1 - Backend Server:**
```bash
npm run server
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

### 4. Open Admin Panel

Open http://localhost:3000 in your browser

---

## 📋 How to Use

### Creating a New Institute

1. **Click "New Institute" button**

2. **Fill in the form:**
   - **Institute Name** (required) - e.g., "ABC Academy"
   - **Tagline** - e.g., "Excellence in Education"
   - **Logo** - Upload PNG/JPG/SVG (max 5MB)
   - **Google Sheets API Key** (required)
   - **Plus One Sheet ID** (required)
   - **Plus Two Sheet ID** (required)
   - **Sheet Ranges** - Default: E6!A2:B59
   - **Brand Colors** - Choose primary, accent, background
   - **Contact Info** - Email, phone, website (optional)
   - **Features** - Toggle features on/off

3. **Click "Create & Deploy"**

4. **Wait for deployment** (2-5 minutes)
   - Status will show: Building → Deploying → Deployed
   - Page auto-refreshes every 5 seconds

5. **Get your link!**
   - Once deployed, click the link to open
   - Copy URL to share with institute

---

## 🎨 Features

### Admin Dashboard
- ✅ View all institutes at a glance
- ✅ Real-time status updates
- ✅ Stats dashboard (total, deployed, building, failed)
- ✅ One-click access to deployed sites
- ✅ Copy deployment URLs
- ✅ Delete institutes

### Automated Workflow
- ✅ Automatic build generation
- ✅ Automatic Vercel deployment
- ✅ Logo processing
- ✅ Config file generation
- ✅ Status tracking
- ✅ Error handling

### Institute Management
- ✅ Create unlimited institutes
- ✅ Custom branding per institute
- ✅ Separate Google Sheets per institute
- ✅ Feature toggles per institute
- ✅ Contact information management

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────┐
│         Admin Panel (React)                  │
│         http://localhost:3000                │
│  • Form interface                            │
│  • Dashboard                                 │
│  • Real-time updates                         │
└──────────────────┬──────────────────────────┘
                   │
                   ▼
┌─────────────────────────────────────────────┐
│         Backend API (Express)                │
│         http://localhost:3001                │
│  • Handle form submissions                   │
│  • Generate builds                           │
│  • Deploy to Vercel                          │
│  • Store institute data                      │
└──────────────────┬──────────────────────────┘
                   │
                   ├──► SQLite Database (institutes.db)
                   │
                   ├──► Build Generator (scripts/)
                   │
                   └──► Vercel API (deployment)
```

---

## 📁 Project Structure

```
admin-panel/
├── src/
│   ├── App.jsx                 # Main app component
│   ├── components/
│   │   ├── CreateInstituteForm.jsx  # Form component
│   │   └── InstituteCard.jsx        # Institute display card
│   ├── App.css                 # Styles
│   └── main.jsx                # Entry point
│
├── server/
│   ├── index.js                # Express server
│   ├── institutes.db           # SQLite database (auto-created)
│   └── uploads/                # Uploaded logos (auto-created)
│
├── package.json
├── vite.config.js
├── tailwind.config.js
└── .env                        # Configuration (create this)
```

---

## 🔧 Configuration

### Vercel Token Setup

1. Go to https://vercel.com/account/tokens
2. Click "Create Token"
3. Give it a name (e.g., "LeadInspire Admin")
4. Copy the token
5. Add to `.env` file:
   ```env
   VERCEL_TOKEN=your_token_here
   ```

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `VERCEL_TOKEN` | Vercel API token for deployment | Yes |
| `PORT` | Backend server port | No (default: 3001) |

---

## 🔍 API Endpoints

### GET /api/institutes
Get all institutes

### GET /api/institutes/:id
Get single institute

### POST /api/institutes
Create new institute (with file upload)

**Form Data:**
- `instituteName` (required)
- `instituteTagline`
- `logo` (file)
- `googleSheetsApiKey` (required)
- `plusOneSheetId` (required)
- `plusTwoSheetId` (required)
- `plusOneRange`
- `plusTwoRange`
- `primaryColor`
- `accentColor`
- `backgroundColor`
- `email`
- `phone`
- `website`
- Feature toggles

### DELETE /api/institutes/:id
Delete institute

### GET /api/health
Health check & configuration status

---

## 📊 Database Schema

```sql
CREATE TABLE institutes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  tagline TEXT,
  config TEXT NOT NULL,           -- JSON config
  logo_path TEXT,
  deployment_url TEXT,
  vercel_project_id TEXT,
  status TEXT DEFAULT 'pending',  -- pending, building, deploying, deployed, failed
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

---

## 🎯 Status Flow

```
Form Submitted
    ↓
Building (generating build)
    ↓
Deploying (uploading to Vercel)
    ↓
Deployed (live URL available)
```

If any step fails, status becomes `failed`.

---

## 🐛 Troubleshooting

### "Vercel: Not Configured"

**Problem:** Vercel token not set  
**Solution:** Add `VERCEL_TOKEN` to `.env` file

### Build Fails

**Problem:** Build generation error  
**Solution:** 
- Check console logs in backend terminal
- Verify Google Sheets API key is valid
- Ensure Sheet IDs are correct

### Deployment Fails

**Problem:** Vercel deployment error  
**Solution:**
- Verify Vercel token is valid
- Check Vercel account has space for new project
- Review backend logs for detailed error

### Logo Not Uploading

**Problem:** File upload fails  
**Solution:**
- Check file size (max 5MB)
- Verify file format (PNG, JPG, SVG only)
- Ensure uploads/ directory exists

---

## 🔒 Security

### Best Practices

- ✅ Never commit `.env` file
- ✅ Keep Vercel token secret
- ✅ Use HTTPS in production
- ✅ Validate all form inputs
- ✅ Sanitize file uploads
- ✅ Limit file sizes

### Production Deployment

For production use:
1. Deploy admin panel to secure server
2. Add authentication (login system)
3. Use environment variables for secrets
4. Enable HTTPS
5. Add rate limiting
6. Implement proper error logging

---

## 🚀 Production Setup

### Option 1: Deploy Admin Panel to Vercel

```bash
# In admin-panel directory
vercel

# Add environment variable in Vercel dashboard:
# VERCEL_TOKEN=your_token
```

### Option 2: Deploy to Your Server

```bash
# Build frontend
npm run build

# Run server with PM2
pm2 start server/index.js --name leadinspire-admin

# Configure nginx reverse proxy
```

---

## 📈 Scaling

### Multiple Developers

- Deploy admin panel once
- Share URL with team
- Each developer can create institutes
- All data stored in central database

### High Volume

For many institutes:
- Use PostgreSQL instead of SQLite
- Add Redis for caching
- Implement job queue for builds
- Scale backend horizontally

---

## 🔄 Updates

### Updating Institute

Currently, to update an institute:
1. Delete old institute
2. Create new one with updated details

**Future Enhancement:** Add edit functionality

### Batch Operations

**Future Enhancement:** 
- Bulk create from CSV
- Bulk update
- Export institute list

---

## 💡 Tips

1. **Test First** - Create a test institute to verify setup
2. **Monitor Status** - Dashboard auto-refreshes every 5 seconds
3. **Save URLs** - Copy deployment URLs immediately
4. **Backup Database** - Regularly backup `institutes.db`
5. **Check Logs** - Backend terminal shows detailed logs

---

## 📞 Support

### Common Issues

**Q: How long does deployment take?**  
A: Usually 2-5 minutes (build + deploy)

**Q: Can I use custom domain?**  
A: Yes, configure in Vercel dashboard after deployment

**Q: How many institutes can I create?**  
A: Unlimited (limited by Vercel account)

**Q: Can I edit an institute after creation?**  
A: Currently no, delete and recreate (edit feature coming soon)

---

## 🎉 Success!

Once setup, you can:
- ✅ Create new institutes in 2 minutes
- ✅ Get live URLs automatically
- ✅ Manage all institutes from one dashboard
- ✅ No command line needed

**Perfect automation for tuition center deployments!** 🚀

---

## 📝 License

Part of the LeadInspire project.

## 🤝 Contributing

Contributions welcome! Please test thoroughly before submitting PRs.

---

**Made with ❤️ for effortless institute management**
