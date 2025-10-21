# Admin Panel Setup Guide

## 🎯 Perfect Automation - Web-Based Institute Creation

This admin panel provides a **complete web interface** for creating and deploying institutes. No command line needed!

---

## ✨ What You Get

### Before (Manual Process):
```
1. Create JSON config file
2. Add logo to folder
3. Run command line script
4. Manually deploy to Vercel
5. Get URL
```
**Time: 10-15 minutes per institute**

### After (Automated with Admin Panel):
```
1. Fill web form
2. Click "Create & Deploy"
3. Wait 2-5 minutes
4. Get live URL automatically
```
**Time: 2 minutes per institute** ⚡

---

## 🚀 Setup Instructions

### Step 1: Get Vercel API Token

1. Go to https://vercel.com/account/tokens
2. Click **"Create Token"**
3. Name it: `LeadInspire Admin`
4. **Copy the token** (you'll need it in Step 3)

### Step 2: Install Admin Panel

```bash
cd admin-panel
npm install
```

### Step 3: Configure Environment

```bash
# Copy example file
cp .env.example .env

# Edit .env file
# Add your Vercel token
```

Your `.env` should look like:
```env
VERCEL_TOKEN=vercel_abc123xyz456...
PORT=3001
```

### Step 4: Start the System

**Open TWO terminal windows:**

**Terminal 1 - Backend Server:**
```bash
cd admin-panel
npm run server
```

You should see:
```
🚀 Admin Panel API running on http://localhost:3001
📊 Database: /path/to/institutes.db
🔑 Vercel configured: true
```

**Terminal 2 - Frontend:**
```bash
cd admin-panel
npm run dev
```

You should see:
```
VITE ready in 500 ms
➜  Local:   http://localhost:3000/
```

### Step 5: Open Admin Panel

Open your browser and go to:
```
http://localhost:3000
```

---

## 🎨 Using the Admin Panel

### Dashboard Overview

When you open the panel, you'll see:

1. **Header**
   - LeadInspire Admin Panel title
   - Vercel connection status (green dot = connected)
   - "New Institute" button

2. **Stats Cards**
   - Total Institutes
   - Deployed (green)
   - Building (yellow)
   - Failed (red)

3. **Institutes List**
   - All created institutes
   - Real-time status updates
   - Deployment URLs
   - Action buttons

### Creating Your First Institute

1. **Click "New Institute" button**

2. **Fill the form:**

   **Basic Information:**
   - Institute Name: `ABC Academy` (required)
   - Tagline: `Excellence in Education`
   - Logo: Click to upload PNG/JPG/SVG

   **Google Sheets:**
   - API Key: `AIzaSy...` (required)
   - Plus One Sheet ID: `1pNVv...` (required)
   - Plus Two Sheet ID: `1X-Bv...` (required)
   - Ranges: Use defaults or customize

   **Branding:**
   - Primary Color: Click color picker
   - Accent Color: Click color picker
   - Background Color: Click color picker

   **Contact (Optional):**
   - Email
   - Phone
   - Website

   **Features:**
   - Check/uncheck features to enable/disable

3. **Click "Create & Deploy"**

4. **Watch the magic happen:**
   - Status changes: Building → Deploying → Deployed
   - Dashboard auto-refreshes every 5 seconds
   - Takes 2-5 minutes total

5. **Get your link:**
   - Once deployed, you'll see the URL
   - Click the external link icon to open
   - Click copy icon to copy URL
   - Share with the institute!

---

## 📊 Status Indicators

| Icon | Status | Meaning |
|------|--------|---------|
| 🟢 | Deployed | Live and ready to use |
| 🟡 | Building | Generating build files |
| 🟡 | Deploying | Uploading to Vercel |
| 🔴 | Failed | Error occurred (check logs) |

---

## 🎯 Real-World Usage

### Scenario: You have 10 institutes to set up

**Old Way (Manual):**
- 10 institutes × 15 minutes = **2.5 hours**
- Plus deployment time
- Plus manual tracking

**New Way (Admin Panel):**
- 10 institutes × 2 minutes = **20 minutes**
- Automatic deployment
- Dashboard tracks everything

**Time Saved: 2+ hours!** ⚡

---

## 🔍 Features in Detail

### Automatic Build Generation

When you submit the form:
1. System creates JSON config file
2. Copies logo to correct location
3. Runs build generator script
4. Creates optimized production build

### Automatic Deployment

After build completes:
1. Packages build files
2. Uploads to Vercel via API
3. Vercel processes and deploys
4. Returns live URL
5. URL saved in database

### Real-Time Updates

- Dashboard polls every 5 seconds
- Status updates automatically
- No page refresh needed
- See progress in real-time

### Institute Management

- View all institutes at once
- Copy URLs with one click
- Open deployed sites
- Delete institutes
- Track creation dates

---

## 💡 Pro Tips

### 1. Test First
Create a test institute with dummy data to verify everything works.

### 2. Prepare Data
Before creating multiple institutes, prepare:
- All logos (named clearly)
- Google Sheets API keys
- Sheet IDs for each institute
- Branding colors

### 3. Batch Creation
Open the form, fill it, submit, repeat. No need to wait for deployment to start the next one.

### 4. Save URLs
Copy deployment URLs immediately and save them in a spreadsheet.

### 5. Monitor Logs
Keep backend terminal visible to see detailed progress and any errors.

---

## 🐛 Troubleshooting

### "Vercel: Not Configured" (Red Dot)

**Problem:** Vercel token not set or invalid

**Solution:**
1. Check `.env` file exists in `admin-panel/`
2. Verify `VERCEL_TOKEN` is set correctly
3. Restart backend server
4. Refresh browser

### Form Submission Fails

**Problem:** Validation error or missing fields

**Solution:**
- Check all required fields (marked with *)
- Verify Google Sheets API key format
- Ensure Sheet IDs are correct
- Check logo file size (max 5MB)

### Build Status Stuck on "Building"

**Problem:** Build process failed

**Solution:**
1. Check backend terminal for errors
2. Verify parent project structure is correct
3. Ensure `scripts/generate-institute.js` exists
4. Check file permissions

### Deployment Fails

**Problem:** Vercel API error

**Solution:**
1. Verify Vercel token is valid
2. Check Vercel account has space
3. Review backend logs for specific error
4. Try again (sometimes temporary API issues)

### Can't Access Admin Panel

**Problem:** Frontend not loading

**Solution:**
1. Verify frontend is running (`npm run dev`)
2. Check port 3000 is not in use
3. Try http://localhost:3000 (not https)
4. Clear browser cache

---

## 🔒 Security Notes

### For Development

- ✅ Run on localhost only
- ✅ Keep `.env` file secret
- ✅ Don't commit `.env` to Git

### For Production

If deploying admin panel for team use:

1. **Add Authentication**
   - Implement login system
   - Use JWT or session auth
   - Restrict access to authorized users

2. **Secure Environment**
   - Use HTTPS only
   - Set secure headers
   - Enable CORS properly

3. **Database**
   - Use PostgreSQL instead of SQLite
   - Regular backups
   - Encrypt sensitive data

4. **Rate Limiting**
   - Limit API requests
   - Prevent abuse
   - Add CAPTCHA if needed

---

## 📈 Scaling Up

### For Small Teams (1-5 developers)

Current setup is perfect:
- SQLite database
- Local or single server deployment
- Manual monitoring

### For Large Teams (5+ developers)

Consider upgrading:
- PostgreSQL database
- Redis for caching
- Job queue (Bull/BullMQ)
- Horizontal scaling
- Load balancer
- Monitoring (Sentry, LogRocket)

---

## 🎉 Success Checklist

After setup, you should be able to:

- [ ] Open admin panel at http://localhost:3000
- [ ] See "Vercel: Connected" (green dot)
- [ ] Create a test institute
- [ ] See status change: Building → Deploying → Deployed
- [ ] Get a live Vercel URL
- [ ] Open the deployed site
- [ ] See the institute's custom branding
- [ ] Copy and share the URL

If all checkboxes are ✅, you're ready to create institutes for real!

---

## 🚀 Next Steps

1. **Create Test Institute**
   - Use dummy data
   - Verify entire flow works
   - Delete after testing

2. **Prepare Real Data**
   - Collect institute information
   - Get all logos ready
   - Set up Google Sheets

3. **Batch Create**
   - Create all institutes
   - Save all URLs
   - Share with institutes

4. **Monitor**
   - Check all deployments successful
   - Test each site
   - Verify data loads correctly

---

## 📞 Support

### Check These First

1. Backend terminal logs
2. Browser console (F12)
3. Network tab (F12 → Network)
4. Database file exists (`server/institutes.db`)

### Common Questions

**Q: Can I run this on Windows?**  
A: Yes! Works on Windows, Mac, and Linux.

**Q: Do I need to keep terminals open?**  
A: Yes, both terminals must stay running.

**Q: Can multiple people use the same admin panel?**  
A: Yes, if deployed to a server. For local, one person at a time.

**Q: How do I update an institute?**  
A: Currently, delete and recreate. Edit feature coming soon.

**Q: Can I use a different deployment platform?**  
A: Currently Vercel only. Netlify/others can be added.

---

## 🎊 You're All Set!

You now have a **fully automated institute creation system**:

✅ Web-based interface  
✅ No command line needed  
✅ Automatic build generation  
✅ Automatic deployment  
✅ Real-time status tracking  
✅ Dashboard management  

**Create your first institute and see the magic! 🚀**

---

**Questions?** Check the main [admin-panel/README.md](admin-panel/README.md) for more details.
