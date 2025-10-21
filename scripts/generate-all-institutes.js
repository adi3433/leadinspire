#!/usr/bin/env node

/**
 * Batch Institute Generator
 * 
 * Generates builds for all institutes in the institutes/ directory
 * 
 * Usage:
 *   node scripts/generate-all-institutes.js
 *   npm run generate:all
 */

import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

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

function main() {
  log('\n🚀 Batch Institute Generator\n', 'bright');

  const projectRoot = path.resolve(__dirname, '..');
  const institutesDir = path.join(projectRoot, 'institutes');

  // Check if institutes directory exists
  if (!fs.existsSync(institutesDir)) {
    log('✗ institutes/ directory not found', 'red');
    log('  Create it and add institute configuration files', 'yellow');
    process.exit(1);
  }

  // Get all JSON files in institutes directory
  const files = fs.readdirSync(institutesDir)
    .filter(file => file.endsWith('.json') && !file.startsWith('_'))
    .map(file => path.join(institutesDir, file));

  if (files.length === 0) {
    log('✗ No institute configuration files found', 'red');
    log('  Add JSON files to institutes/ directory', 'yellow');
    process.exit(1);
  }

  log(`Found ${files.length} institute configuration(s):\n`, 'cyan');
  files.forEach((file, index) => {
    log(`  ${index + 1}. ${path.basename(file)}`, 'cyan');
  });

  log('\n📦 Starting batch generation...\n', 'bright');

  const results = {
    success: [],
    failed: [],
  };

  // Generate each institute
  files.forEach((file, index) => {
    const fileName = path.basename(file);
    log(`\n[${ index + 1}/${files.length}] Processing: ${fileName}`, 'cyan');
    log('─'.repeat(60), 'cyan');

    try {
      execSync(`node scripts/generate-institute.js "${file}"`, {
        cwd: projectRoot,
        stdio: 'inherit',
      });
      results.success.push(fileName);
    } catch (error) {
      log(`✗ Failed to generate: ${fileName}`, 'red');
      results.failed.push(fileName);
    }
  });

  // Summary
  log('\n' + '═'.repeat(60), 'bright');
  log('📊 Generation Summary', 'bright');
  log('═'.repeat(60), 'bright');

  log(`\n✓ Successful: ${results.success.length}`, 'green');
  results.success.forEach(name => {
    log(`  • ${name}`, 'green');
  });

  if (results.failed.length > 0) {
    log(`\n✗ Failed: ${results.failed.length}`, 'red');
    results.failed.forEach(name => {
      log(`  • ${name}`, 'red');
    });
  }

  log('\n✨ Batch generation complete!\n', 'bright');

  if (results.failed.length > 0) {
    process.exit(1);
  }
}

main();
