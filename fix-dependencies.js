#!/usr/bin/env node

import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

console.log('🔧 Fixing Analytics Dashboard Dependencies...\n');

try {
  // Check if we're in the right directory
  if (!fs.existsSync('package.json')) {
    console.error('❌ Error: package.json not found. Please run this script from the project root.');
    process.exit(1);
  }

  console.log('📦 Step 1: Clearing node_modules and package-lock.json...');
  
  // Remove node_modules and package-lock.json
  if (fs.existsSync('node_modules')) {
    execSync('rm -rf node_modules', { stdio: 'inherit' });
  }
  if (fs.existsSync('package-lock.json')) {
    fs.unlinkSync('package-lock.json');
  }
  
  // Also clear backend dependencies
  if (fs.existsSync('backend/node_modules')) {
    execSync('rm -rf backend/node_modules', { stdio: 'inherit' });
  }
  if (fs.existsSync('backend/package-lock.json')) {
    fs.unlinkSync('backend/package-lock.json');
  }

  console.log('✅ Cleared dependencies');

  console.log('\n📦 Step 2: Installing frontend dependencies...');
  execSync('npm install', { stdio: 'inherit' });
  console.log('✅ Frontend dependencies installed');

  console.log('\n📦 Step 3: Installing backend dependencies...');
  execSync('cd backend && npm install', { stdio: 'inherit' });
  console.log('✅ Backend dependencies installed');

  console.log('\n🧹 Step 4: Clearing Vite cache...');
  if (fs.existsSync('.vite')) {
    execSync('rm -rf .vite', { stdio: 'inherit' });
  }
  console.log('✅ Vite cache cleared');

  console.log('\n🎉 Dependencies fixed successfully!');
  console.log('\n📋 Next steps:');
  console.log('1. Start MongoDB: mongod');
  console.log('2. Seed database: cd backend && npm run seed');
  console.log('3. Start backend: cd backend && npm start');
  console.log('4. Start frontend: npm run dev');
  console.log('\n🚀 Your analytics dashboard should now work properly!');

} catch (error) {
  console.error('\n❌ Error occurred:', error.message);
  console.log('\n🔧 Manual fix steps:');
  console.log('1. Delete node_modules and package-lock.json');
  console.log('2. Delete backend/node_modules and backend/package-lock.json');
  console.log('3. Run: npm install');
  console.log('4. Run: cd backend && npm install');
  console.log('5. Run: npm run dev');
  process.exit(1);
}
