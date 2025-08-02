const fs = require('fs');
const path = require('path');

/**
 * Build script for Framer deployment
 * Prepares the React app for upload to Framer hosting
 */

console.log('🚀 Building React app for Framer deployment...\n');

// Check if build directory exists
const buildDir = path.join(__dirname, 'build');
if (!fs.existsSync(buildDir)) {
  console.error('❌ Build directory not found. Run "npm run build" first.');
  process.exit(1);
}

// Get build stats
const getDirectorySize = (dirPath) => {
  let totalSize = 0;
  const files = fs.readdirSync(dirPath);
  
  files.forEach(file => {
    const filePath = path.join(dirPath, file);
    const stats = fs.statSync(filePath);
    
    if (stats.isDirectory()) {
      totalSize += getDirectorySize(filePath);
    } else {
      totalSize += stats.size;
    }
  });
  
  return totalSize;
};

const buildSize = getDirectorySize(buildDir);
const buildSizeMB = (buildSize / 1024 / 1024).toFixed(2);

console.log('✅ Build completed successfully!');
console.log(`📦 Build size: ${buildSizeMB} MB`);
console.log(`📁 Build location: ${buildDir}\n`);

// List key files for verification
console.log('📋 Key files in build:');
const buildFiles = fs.readdirSync(buildDir);

buildFiles.forEach(file => {
  const filePath = path.join(buildDir, file);
  const stats = fs.statSync(filePath);
  
  if (stats.isFile()) {
    console.log(`   📄 ${file}`);
  } else if (stats.isDirectory()) {
    console.log(`   📁 ${file}/`);
    
    // Show contents of static directory
    if (file === 'static') {
      const staticFiles = fs.readdirSync(filePath);
      staticFiles.forEach(staticFile => {
        console.log(`      📄 ${staticFile}`);
      });
    }
  }
});

console.log('\n🎯 Ready for Framer upload!');
console.log('\nNext steps:');
console.log('1. Go to your Framer project dashboard');
console.log('2. Navigate to Assets/Files section');
console.log('3. Upload all contents of the build/ folder');
console.log('4. Configure domain routing: apply.grantportal.io → uploaded files');
console.log('5. Add environment variables in Framer settings');

// Check for environment variables
console.log('\n🔧 Environment variables to add in Framer:');
const envVars = [
  'REACT_APP_SUPABASE_URL',
  'REACT_APP_SUPABASE_ANON_KEY', 
  'REACT_APP_STRIPE_PUBLISHABLE_KEY',
  'REACT_APP_NOTION_API_KEY',
  'REACT_APP_NOTION_DATABASE_ID'
];

envVars.forEach(envVar => {
  const value = process.env[envVar];
  if (value) {
    console.log(`   ✅ ${envVar}: ${value.substring(0, 20)}...`);
  } else {
    console.log(`   ⚠️  ${envVar}: Not set locally (add to Framer)`);
  }
});

console.log('\n🌐 Test URLs after deployment:');
console.log('   Main site: https://grantportal.io');
console.log('   React app: https://apply.grantportal.io');

console.log('\n✨ Deployment ready!');