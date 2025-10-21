import express from 'express';
import cors from 'cors';
import multer from 'multer';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import fs from 'fs/promises';
import { exec } from 'child_process';
import { promisify } from 'util';
import Database from 'better-sqlite3';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const execAsync = promisify(exec);

const app = express();
const PORT = process.env.PORT || 3001;

// Database setup
const db = new Database(join(__dirname, 'institutes.db'));
db.exec(`
  CREATE TABLE IF NOT EXISTS institutes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    tagline TEXT,
    config TEXT NOT NULL,
    logo_path TEXT,
    deployment_url TEXT,
    vercel_project_id TEXT,
    status TEXT DEFAULT 'pending',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

// Middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(join(__dirname, 'uploads')));

// Multer setup for file uploads
const storage = multer.diskStorage({
  destination: async (req, file, cb) => {
    const uploadDir = join(__dirname, 'uploads');
    await fs.mkdir(uploadDir, { recursive: true });
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueName = `${Date.now()}-${file.originalname}`;
    cb(null, uniqueName);
  }
});

const upload = multer({ 
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['image/png', 'image/jpeg', 'image/jpg', 'image/svg+xml'];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only PNG, JPG, and SVG files are allowed'));
    }
  }
});

// Helper function to create slug from name
function createSlug(name) {
  return name.toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

// Helper function to generate build
async function generateBuild(config, logoPath, slug) {
  const projectRoot = join(__dirname, '../../');
  const configPath = join(projectRoot, 'institutes', `${slug}.json`);
  const logoDestPath = join(projectRoot, 'logos', `${slug}.png`);
  
  // Write config file
  await fs.writeFile(configPath, JSON.stringify(config, null, 2));
  
  // Copy logo
  if (logoPath) {
    await fs.copyFile(logoPath, logoDestPath);
  }
  
  // Generate build
  const { stdout, stderr } = await execAsync(
    `node scripts/generate-institute.js institutes/${slug}.json`,
    { cwd: projectRoot }
  );
  
  console.log('Build output:', stdout);
  if (stderr) console.error('Build errors:', stderr);
  
  return join(projectRoot, 'builds', slug);
}

// Helper function to deploy to Vercel using CLI
async function deployToVercel(buildPath, projectName) {
  const VERCEL_TOKEN = process.env.VERCEL_TOKEN;

  if (!VERCEL_TOKEN) {
    throw new Error('VERCEL_TOKEN not configured');
  }

  try {
    console.log('Deploying to Vercel using CLI...');

    // Deploy using Vercel CLI
    const { stdout, stderr } = await execAsync(
      `vercel --token ${VERCEL_TOKEN} --scope="" --prod --yes`,
      {
        cwd: buildPath,
        env: {
          ...process.env,
          VERCEL_TOKEN: VERCEL_TOKEN
        },
        timeout: 300000 // 5 minutes timeout
      }
    );

    console.log('Vercel output:', stdout);
    if (stderr) console.log('Vercel stderr:', stderr);

    // Extract URL from output
    const urlMatch = stdout.match(/Production:\s*https:\/\/([^\s]+)/i) ||
                     stdout.match(/https:\/\/([a-z0-9-]+\.vercel\.app)/i);

    if (!urlMatch) {
      throw new Error('Could not extract deployment URL from Vercel output');
    }

    const deploymentUrl = urlMatch[1];
    console.log('✅ Deployment successful:', deploymentUrl);

    return {
      url: deploymentUrl.replace('https://', ''),
      projectId: projectName
    };
  } catch (error) {
    console.error('Vercel deployment error:', error.message);
    if (error.stdout) console.error('stdout:', error.stdout);
    if (error.stderr) console.error('stderr:', error.stderr);
    throw error;
  }
}

// Note: Removed zip and file upload helpers - using Vercel CLI instead

// API Routes

// Get all institutes
app.get('/api/institutes', (req, res) => {
  try {
    const institutes = db.prepare('SELECT * FROM institutes ORDER BY created_at DESC').all();
    res.json(institutes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single institute
app.get('/api/institutes/:id', (req, res) => {
  try {
    const institute = db.prepare('SELECT * FROM institutes WHERE id = ?').get(req.params.id);
    if (!institute) {
      return res.status(404).json({ error: 'Institute not found' });
    }
    res.json(institute);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create new institute
app.post('/api/institutes', upload.single('logo'), async (req, res) => {
  try {
    const { instituteName, instituteTagline, googleSheetsApiKey, plusOneSheetId, plusTwoSheetId, ...otherFields } = req.body;
    
    // Validate required fields
    if (!instituteName || !googleSheetsApiKey || !plusOneSheetId || !plusTwoSheetId) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    
    const slug = createSlug(instituteName);
    
    // Check if slug already exists
    const existing = db.prepare('SELECT id FROM institutes WHERE slug = ?').get(slug);
    if (existing) {
      return res.status(400).json({ error: 'Institute with this name already exists' });
    }
    
    // Create config object
    const config = {
      instituteName,
      instituteTagline: instituteTagline || '',
      logo: {
        sourcePath: req.file ? `logos/${slug}.png` : '',
        path: '/logo.png',
        alt: `${instituteName} Logo`,
        width: 120,
        height: 120
      },
      branding: {
        primaryColor: otherFields.primaryColor || '#FFFFFF',
        accentColor: otherFields.accentColor || '#FCD34D',
        backgroundColor: otherFields.backgroundColor || '#000000'
      },
      googleSheets: {
        apiKey: googleSheetsApiKey,
        plusOneSheetId,
        plusTwoSheetId,
        plusOneRange: otherFields.plusOneRange || 'E6!A2:B59',
        plusTwoRange: otherFields.plusTwoRange || 'E6!A2:B74'
      },
      features: {
        showPlusOne: otherFields.showPlusOne !== 'false',
        showPlusTwo: otherFields.showPlusTwo !== 'false',
        enableExport: otherFields.enableExport !== 'false',
        enableSearch: otherFields.enableSearch !== 'false',
        enableChapterDetails: otherFields.enableChapterDetails !== 'false'
      },
      contact: {
        email: otherFields.email || '',
        phone: otherFields.phone || '',
        website: otherFields.website || ''
      }
    };
    
    // Insert into database
    const stmt = db.prepare(`
      INSERT INTO institutes (name, slug, tagline, config, logo_path, status)
      VALUES (?, ?, ?, ?, ?, ?)
    `);
    
    const result = stmt.run(
      instituteName,
      slug,
      instituteTagline || '',
      JSON.stringify(config),
      req.file ? req.file.path : null,
      'building'
    );
    
    const instituteId = result.lastInsertRowid;
    
    // Start build and deployment process (async)
    (async () => {
      try {
        // Generate build
        const buildPath = await generateBuild(config, req.file?.path, slug);
        
        // Update status
        db.prepare('UPDATE institutes SET status = ? WHERE id = ?').run('deploying', instituteId);
        
        // Deploy to Vercel
        const deployment = await deployToVercel(buildPath, slug);
        
        // Update with deployment info
        db.prepare(`
          UPDATE institutes 
          SET deployment_url = ?, vercel_project_id = ?, status = ?, updated_at = CURRENT_TIMESTAMP
          WHERE id = ?
        `).run(deployment.url, deployment.projectId, 'deployed', instituteId);
        
        console.log(`Successfully deployed ${instituteName} to ${deployment.url}`);
      } catch (error) {
        console.error('Build/Deploy error:', error);
        db.prepare('UPDATE institutes SET status = ? WHERE id = ?').run('failed', instituteId);
      }
    })();
    
    res.json({
      id: instituteId,
      slug,
      status: 'building',
      message: 'Institute creation started. Build and deployment in progress.'
    });
    
  } catch (error) {
    console.error('Create institute error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Delete institute
app.delete('/api/institutes/:id', async (req, res) => {
  try {
    const institute = db.prepare('SELECT * FROM institutes WHERE id = ?').get(req.params.id);
    
    if (!institute) {
      return res.status(404).json({ error: 'Institute not found' });
    }
    
    // Delete from database
    db.prepare('DELETE FROM institutes WHERE id = ?').run(req.params.id);
    
    // Clean up files (optional)
    // You might want to keep builds for backup
    
    res.json({ message: 'Institute deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    vercelConfigured: !!process.env.VERCEL_TOKEN 
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Admin Panel API running on http://localhost:${PORT}`);
  console.log(`📊 Database: ${join(__dirname, 'institutes.db')}`);
  console.log(`🔑 Vercel configured: ${!!process.env.VERCEL_TOKEN}`);
});
