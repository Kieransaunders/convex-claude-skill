#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const os = require('os');

const skillName = 'convex';
const sourceDir = path.join(__dirname, '..');
const targetBasedir = path.join(os.homedir(), '.claude', 'skills');
const targetDir = path.join(targetBasedir, skillName);

const filesToCopy = [
  'SKILL.md',
  'references'
];

function copyRecursive(src, dest) {
  const stats = fs.statSync(src);
  if (stats.isDirectory()) {
    if (!fs.existsSync(dest)) {
      fs.mkdirSync(dest, { recursive: true });
    }
    fs.readdirSync(src).forEach(childItemName => {
      copyRecursive(path.join(src, childItemName), path.join(dest, childItemName));
    });
  } else {
    fs.copyFileSync(src, dest);
  }
}

console.log(`Installing ${skillName} skill to ${targetDir}...`);

try {
  if (!fs.existsSync(targetBasedir)) {
    fs.mkdirSync(targetBasedir, { recursive: true });
  }
  
  // Ensure target directory exists (or recreate it to be clean, but simple copy is safer for now)
  if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
  }

  filesToCopy.forEach(file => {
    const srcPath = path.join(sourceDir, file);
    const destPath = path.join(targetDir, file);
    
    if (fs.existsSync(srcPath)) {
      copyRecursive(srcPath, destPath);
      console.log(`Copied ${file}`);
    } else {
      console.warn(`Warning: Could not find ${file} in source.`);
    }
  });

  console.log('✅ Installation complete! The Convex skill is now available in Claude Code.');
} catch (error) {
  console.error('❌ Installation failed:', error);
  process.exit(1);
}
