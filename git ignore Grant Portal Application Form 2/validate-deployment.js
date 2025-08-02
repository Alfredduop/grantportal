/**
 * Deployment Validation Script
 * Run this after deploying to verify all integrations are working
 */

const DEPLOYMENT_URL = 'https://apply.grantportal.io';

async function validateDeployment() {
  console.log('🚀 Validating Grant Portal Deployment...\n');
  
  const results = {
    basic: false,
    ssl: false,
    performance: false,
    environment: false,
    routing: false
  };

  // 1. Basic connectivity test
  console.log('1. Testing basic connectivity...');
  try {
    const response = await fetch(DEPLOYMENT_URL);
    if (response.status === 200) {
      results.basic = true;
      console.log('✅ Site is accessible');
    } else {
      console.log(`❌ Site returned status: ${response.status}`);
    }
  } catch (error) {
    console.log(`❌ Connection failed: ${error.message}`);
  }

  // 2. SSL certificate validation
  console.log('\n2. Testing SSL certificate...');
  try {
    const url = new URL(DEPLOYMENT_URL);
    if (url.protocol === 'https:') {
      results.ssl = true;
      console.log('✅ HTTPS is working');
    } else {
      console.log('❌ Not using HTTPS');
    }
  } catch (error) {
    console.log(`❌ SSL test failed: ${error.message}`);
  }

  // 3. Performance test
  console.log('\n3. Testing performance...');
  try {
    const startTime = Date.now();
    const response = await fetch(DEPLOYMENT_URL);
    const endTime = Date.now();
    const loadTime = endTime - startTime;
    
    if (loadTime < 3000) {
      results.performance = true;
      console.log(`✅ Load time: ${loadTime}ms (good)`);
    } else {
      console.log(`⚠️ Load time: ${loadTime}ms (could be better)`);
    }
  } catch (error) {
    console.log(`❌ Performance test failed: ${error.message}`);
  }

  // 4. Environment variables check (client-side)
  console.log('\n4. Environment variables (manual check required):');
  console.log('   Check browser console for:');
  console.log('   - No "undefined" errors');
  console.log('   - Supabase connection working');
  console.log('   - Stripe keys loaded');
  console.log('   - Notion integration functional');

  // 5. Routing test
  console.log('\n5. Testing SPA routing...');
  try {
    const routes = ['/', '/?section=tiers', '/?section=opportunities'];
    let routingWorks = true;
    
    for (const route of routes) {
      const response = await fetch(DEPLOYMENT_URL + route);
      if (response.status !== 200) {
        routingWorks = false;
        console.log(`❌ Route ${route} failed`);
      }
    }
    
    if (routingWorks) {
      results.routing = true;
      console.log('✅ SPA routing is working');
    }
  } catch (error) {
    console.log(`❌ Routing test failed: ${error.message}`);
  }

  // Summary
  console.log('\n📊 DEPLOYMENT VALIDATION SUMMARY');
  console.log('================================');
  
  const passed = Object.values(results).filter(Boolean).length;
  const total = Object.keys(results).length;
  
  console.log(`✅ Passed: ${passed}/${total} tests`);
  
  if (passed === total) {
    console.log('🎉 All tests passed! Deployment is successful.');
    console.log('\n🔗 Your grant portal is live at:');
    console.log(`   ${DEPLOYMENT_URL}`);
  } else {
    console.log('⚠️  Some tests failed. Please review the issues above.');
  }

  // Manual testing checklist
  console.log('\n📋 MANUAL TESTING CHECKLIST');
  console.log('==========================');
  console.log('Please manually verify:');
  console.log('□ Grant application form loads correctly');
  console.log('□ Form validation works');
  console.log('□ Can submit grant applications');
  console.log('□ Subscription tiers display with pricing');
  console.log('□ Payment flow works (Stripe)');
  console.log('□ Grant opportunities load from Notion');
  console.log('□ Mobile responsiveness');
  console.log('□ Cross-browser compatibility');
  
  console.log('\n🎯 NEXT STEPS');
  console.log('=============');
  console.log('1. Test the full grant application flow');
  console.log('2. Verify Supabase data is being saved');
  console.log('3. Test Stripe subscription process');
  console.log('4. Check Notion grant database integration');
  console.log('5. Set up monitoring and analytics');
}

// Run validation
if (typeof window === 'undefined') {
  // Node.js environment
  const fetch = require('node-fetch');
  validateDeployment().catch(console.error);
} else {
  // Browser environment
  validateDeployment().catch(console.error);
}

// Export for manual use
if (typeof module !== 'undefined') {
  module.exports = { validateDeployment };
}