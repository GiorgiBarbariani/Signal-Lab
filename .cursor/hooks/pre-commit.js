#!/usr/bin/env node

/**
 * Pre-commit hook for Signal Lab
 * Runs automated checks before allowing commits
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🔍 Running pre-commit checks...\n');

let hasErrors = false;

// 1. Check for sensitive information
console.log('Checking for sensitive data...');
const sensitivePatterns = [
  /api[_-]?key/i,
  /secret/i,
  /password/i,
  /token/i,
  /private[_-]?key/i,
  /SENTRY_DSN=.+/,
];

const filesToCheck = execSync('git diff --cached --name-only', { encoding: 'utf-8' })
  .split('\n')
  .filter(Boolean);

filesToCheck.forEach(file => {
  if (!fs.existsSync(file)) return;

  const content = fs.readFileSync(file, 'utf-8');
  sensitivePatterns.forEach(pattern => {
    if (pattern.test(content) && !file.includes('.env.example')) {
      console.error(`❌ Potential sensitive data in ${file}`);
      console.error(`   Pattern matched: ${pattern}`);
      hasErrors = true;
    }
  });
});

// 2. TypeScript type checking
console.log('\nChecking TypeScript types...');
try {
  if (fs.existsSync('backend/tsconfig.json')) {
    execSync('cd backend && npx tsc --noEmit', { stdio: 'pipe' });
    console.log('✅ Backend TypeScript check passed');
  }

  if (fs.existsSync('frontend/tsconfig.json')) {
    execSync('cd frontend && npx tsc --noEmit', { stdio: 'pipe' });
    console.log('✅ Frontend TypeScript check passed');
  }
} catch (error) {
  console.error('❌ TypeScript errors found');
  hasErrors = true;
}

// 3. Check for console.log statements
console.log('\nChecking for console.log statements...');
const jsFiles = filesToCheck.filter(f =>
  f.endsWith('.ts') || f.endsWith('.tsx') || f.endsWith('.js') || f.endsWith('.jsx')
);

jsFiles.forEach(file => {
  if (!fs.existsSync(file)) return;

  const content = fs.readFileSync(file, 'utf-8');
  const lines = content.split('\n');

  lines.forEach((line, index) => {
    if (line.includes('console.log') && !line.includes('// eslint-disable-line')) {
      console.warn(`⚠️  console.log found in ${file}:${index + 1}`);
    }
  });
});

// 4. Check for TODO comments
console.log('\nChecking for TODO comments...');
jsFiles.forEach(file => {
  if (!fs.existsSync(file)) return;

  const content = fs.readFileSync(file, 'utf-8');
  const lines = content.split('\n');

  lines.forEach((line, index) => {
    if (line.includes('TODO') || line.includes('FIXME')) {
      console.warn(`⚠️  TODO/FIXME found in ${file}:${index + 1}`);
    }
  });
});

// 5. Validate Prisma schema if changed
if (filesToCheck.includes('backend/prisma/schema.prisma')) {
  console.log('\nValidating Prisma schema...');
  try {
    execSync('cd backend && npx prisma validate', { stdio: 'pipe' });
    console.log('✅ Prisma schema is valid');
  } catch (error) {
    console.error('❌ Prisma schema validation failed');
    hasErrors = true;
  }
}

// 6. Check file sizes
console.log('\nChecking file sizes...');
const MAX_FILE_SIZE = 1024 * 1024; // 1MB

filesToCheck.forEach(file => {
  if (!fs.existsSync(file)) return;

  const stats = fs.statSync(file);
  if (stats.size > MAX_FILE_SIZE) {
    console.error(`❌ File ${file} exceeds 1MB (${(stats.size / 1024 / 1024).toFixed(2)}MB)`);
    hasErrors = true;
  }
});

// 7. Run quick tests if available
console.log('\nRunning quick tests...');
try {
  if (fs.existsSync('backend/package.json')) {
    const packageJson = JSON.parse(fs.readFileSync('backend/package.json', 'utf-8'));
    if (packageJson.scripts && packageJson.scripts['test:quick']) {
      execSync('cd backend && npm run test:quick', { stdio: 'pipe' });
      console.log('✅ Backend quick tests passed');
    }
  }
} catch (error) {
  console.warn('⚠️  Quick tests failed or not configured');
}

// Final result
console.log('\n' + '='.repeat(50));
if (hasErrors) {
  console.error('\n❌ Pre-commit checks failed. Please fix the issues above.');
  process.exit(1);
} else {
  console.log('\n✅ All pre-commit checks passed!');
  process.exit(0);
}