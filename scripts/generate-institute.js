#!/usr/bin/env node

/**
 * Institute Configuration Generator
 * 
 * This script generates institute-specific builds by:
 * 1. Reading institute configuration from JSON
 * 2. Copying logo files to public directory
 * 3. Generating .env file with institute-specific values
 * 4. Building the application
 * 
 * Usage:
 *   node scripts/generate-institute.js <config-file>
 *   node scripts/generate-institute.js institutes/abc-academy.json
 */

import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// ANSI color codes for terminal output
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  red: '\x1b[31m',
  cyan: '\x1b[36m',
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function validateConfig(config) {
  const required = [
    'instituteName',
    'instituteTagline',
    'googleSheets.apiKey',
    'googleSheets.plusOneSheetId',
    'googleSheets.plusTwoSheetId',
  ];

  const errors = [];

  required.forEach(field => {
    const keys = field.split('.');
    let value = config;
    
    for (const key of keys) {
      value = value?.[key];
    }

    if (!value) {
      errors.push(`Missing required field: ${field}`);
    }
  });

  return errors;
}

function generateEnvFile(config, outputDir) {
  const envContent = `# Auto-generated environment file for ${config.instituteName}
# Generated on: ${new Date().toISOString()}

# Institute Information
VITE_INSTITUTE_NAME="${config.instituteName}"
VITE_INSTITUTE_TAGLINE="${config.instituteTagline}"

# Logo Configuration
VITE_LOGO_PATH="${config.logo?.path || '/logo.png'}"
VITE_LOGO_ALT="${config.logo?.alt || 'Institute Logo'}"
VITE_LOGO_WIDTH="${config.logo?.width || 120}"
VITE_LOGO_HEIGHT="${config.logo?.height || 120}"

# Branding
VITE_PRIMARY_COLOR="${config.branding?.primaryColor || '#FFFFFF'}"
VITE_ACCENT_COLOR="${config.branding?.accentColor || '#FCD34D'}"
VITE_BG_COLOR="${config.branding?.backgroundColor || '#000000'}"

# Google Sheets Configuration
VITE_GOOGLE_SHEETS_API_KEY="${config.googleSheets.apiKey}"
VITE_GOOGLE_SHEET_PLUS_ONE_ID="${config.googleSheets.plusOneSheetId}"
VITE_GOOGLE_SHEET_PLUS_TWO_ID="${config.googleSheets.plusTwoSheetId}"
VITE_GOOGLE_SHEET_PLUS_ONE_RANGE="${config.googleSheets.plusOneRange || 'E6!A2:B59'}"
VITE_GOOGLE_SHEET_PLUS_TWO_RANGE="${config.googleSheets.plusTwoRange || 'E6!A2:B74'}"

# Features
VITE_SHOW_PLUS_ONE="${config.features?.showPlusOne !== false}"
VITE_SHOW_PLUS_TWO="${config.features?.showPlusTwo !== false}"
VITE_ENABLE_EXPORT="${config.features?.enableExport !== false}"
VITE_ENABLE_SEARCH="${config.features?.enableSearch !== false}"
VITE_ENABLE_CHAPTER_DETAILS="${config.features?.enableChapterDetails !== false}"

# Contact Information
VITE_CONTACT_EMAIL="${config.contact?.email || ''}"
VITE_CONTACT_PHONE="${config.contact?.phone || ''}"
VITE_CONTACT_WEBSITE="${config.contact?.website || ''}"
`;

  const envPath = path.join(outputDir, '.env');
  fs.writeFileSync(envPath, envContent);
  log(`✓ Generated .env file`, 'green');
}

function copyLogo(config, projectRoot, publicDir) {
  if (config.logo?.sourcePath) {
    const sourcePath = path.resolve(projectRoot, config.logo.sourcePath);
    const targetPath = path.join(publicDir, path.basename(config.logo.path || 'logo.png'));

    if (fs.existsSync(sourcePath)) {
      fs.copyFileSync(sourcePath, targetPath);
      log(`✓ Copied logo: ${sourcePath} → ${targetPath}`, 'green');
    } else {
      log(`⚠ Logo file not found: ${sourcePath}`, 'yellow');
    }
  }
}

function buildProject(projectRoot, instituteName) {
  log('\n📦 Building project...', 'cyan');
  
  try {
    execSync('npm run build', { 
      cwd: projectRoot, 
      stdio: 'inherit' 
    });
    
    log(`\n✓ Build completed successfully!`, 'green');
    
    const distDir = path.join(projectRoot, 'dist');
    const outputDir = path.join(projectRoot, 'builds', instituteName.toLowerCase().replace(/\s+/g, '-'));
    
    // Create builds directory if it doesn't exist
    if (!fs.existsSync(path.join(projectRoot, 'builds'))) {
      fs.mkdirSync(path.join(projectRoot, 'builds'));
    }
    
    // Copy dist to builds folder
    if (fs.existsSync(distDir)) {
      if (fs.existsSync(outputDir)) {
        fs.rmSync(outputDir, { recursive: true });
      }
      fs.cpSync(distDir, outputDir, { recursive: true });
      log(`✓ Build output saved to: ${outputDir}`, 'green');
    }
    
  } catch (error) {
    log(`✗ Build failed: ${error.message}`, 'red');
    process.exit(1);
  }
}

function main() {
  log('\n🚀 Institute Configuration Generator\n', 'bright');

  // Get config file path from command line
  const configPath = process.argv[2];

  if (!configPath) {
    log('Usage: node scripts/generate-institute.js <config-file>', 'yellow');
    log('Example: node scripts/generate-institute.js institutes/abc-academy.json\n', 'yellow');
    process.exit(1);
  }

  const projectRoot = path.resolve(__dirname, '..');
  const fullConfigPath = path.resolve(projectRoot, configPath);

  // Check if config file exists
  if (!fs.existsSync(fullConfigPath)) {
    log(`✗ Config file not found: ${fullConfigPath}`, 'red');
    process.exit(1);
  }

  log(`📄 Reading config: ${fullConfigPath}`, 'cyan');

  // Read and parse config
  let config;
  try {
    const configContent = fs.readFileSync(fullConfigPath, 'utf8');
    config = JSON.parse(configContent);
  } catch (error) {
    log(`✗ Failed to parse config file: ${error.message}`, 'red');
    process.exit(1);
  }

  // Validate config
  const errors = validateConfig(config);
  if (errors.length > 0) {
    log('\n✗ Configuration errors:', 'red');
    errors.forEach(error => log(`  - ${error}`, 'red'));
    process.exit(1);
  }

  log(`✓ Configuration validated`, 'green');
  log(`\n📋 Institute: ${config.instituteName}`, 'cyan');
  log(`   Tagline: ${config.instituteTagline}`, 'cyan');

  // Generate .env file
  log('\n⚙️  Generating configuration files...', 'cyan');
  generateEnvFile(config, projectRoot);

  // Copy logo if specified
  const publicDir = path.join(projectRoot, 'public');
  copyLogo(config, projectRoot, publicDir);

  // Build project
  buildProject(projectRoot, config.instituteName);

  log('\n✨ Done! Your institute-specific build is ready.\n', 'bright');
}

main();
