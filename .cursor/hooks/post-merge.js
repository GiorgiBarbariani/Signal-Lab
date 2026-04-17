#!/usr/bin/env node

/**
 * Post-merge hook for Signal Lab
 * Runs after git pull/merge to ensure environment is updated
 */

const { execSync } = require('child_process');
const fs = require('fs');

console.log('🔄 Running post-merge updates...\n');

// 1. Check if package.json changed
console.log('Checking for dependency changes...');
const changedFiles = execSync('git diff-tree -r --name-only --no-commit-id ORIG_HEAD HEAD', {
  encoding: 'utf-8'
}).split('\n');

const packageJsonChanged = changedFiles.some(file =>
  file.includes('package.json') || file.includes('package-lock.json')
);

if (packageJsonChanged) {
  console.log('📦 Package files changed, installing dependencies...');

  if (changedFiles.some(f => f.startsWith('backend/'))) {
    console.log('Installing backend dependencies...');
    execSync('cd backend && npm ci', { stdio: 'inherit' });
  }

  if (changedFiles.some(f => f.startsWith('frontend/'))) {
    console.log('Installing frontend dependencies...');
    execSync('cd frontend && npm ci', { stdio: 'inherit' });
  }
}

// 2. Check if Prisma schema changed
const prismaChanged = changedFiles.some(file =>
  file.includes('prisma/schema.prisma')
);

if (prismaChanged) {
  console.log('🗄️  Prisma schema changed, generating client and running migrations...');
  execSync('cd backend && npx prisma generate', { stdio: 'inherit' });

  console.log('\n⚠️  Don\'t forget to run migrations:');
  console.log('  cd backend && npx prisma migrate dev');
}

// 3. Check if Docker Compose changed
const dockerChanged = changedFiles.some(file =>
  file.includes('docker-compose') || file.includes('Dockerfile')
);

if (dockerChanged) {
  console.log('🐳 Docker configuration changed');
  console.log('\n⚠️  You may need to rebuild containers:');
  console.log('  docker compose down');
  console.log('  docker compose build');
  console.log('  docker compose up -d');
}

// 4. Check if environment variables changed
const envChanged = changedFiles.some(file =>
  file.includes('.env.example')
);

if (envChanged) {
  console.log('🔐 Environment variables may have changed');
  console.log('\n⚠️  Check .env.example for new variables');
}

// 5. Clear caches if needed
if (changedFiles.some(f => f.includes('tsconfig') || f.includes('next.config'))) {
  console.log('🧹 Configuration changed, clearing caches...');

  if (fs.existsSync('frontend/.next')) {
    console.log('Clearing Next.js cache...');
    execSync('rm -rf frontend/.next', { stdio: 'pipe' });
  }

  if (fs.existsSync('backend/dist')) {
    console.log('Clearing backend build...');
    execSync('rm -rf backend/dist', { stdio: 'pipe' });
  }
}

// 6. Show summary
console.log('\n' + '='.repeat(50));
console.log('✅ Post-merge updates completed!');

if (packageJsonChanged || prismaChanged || dockerChanged || envChanged) {
  console.log('\n📝 Summary of changes:');
  if (packageJsonChanged) console.log('  - Dependencies updated');
  if (prismaChanged) console.log('  - Database schema changed');
  if (dockerChanged) console.log('  - Docker configuration changed');
  if (envChanged) console.log('  - Environment variables changed');

  console.log('\n🚀 Next steps:');
  console.log('  1. Review the changes above');
  console.log('  2. Run any pending migrations');
  console.log('  3. Restart your development servers');
}

process.exit(0);