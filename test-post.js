// Test POST request directly
import fetch from 'node-fetch';

const BASE_URL = 'http://localhost:3000';

async function testPost() {
  try {
    console.log('Testing POST to admin login...');
    
    const response = await fetch(`${BASE_URL}/admin/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: 'password=admin@123'
    });
    
    console.log('Response status:', response.status);
    console.log('Response headers:', Object.fromEntries(response.headers.entries()));
    
    const text = await response.text();
    console.log('Response text length:', text.length);
    console.log('Response contains "dashboard":', text.includes('dashboard'));
    console.log('Response contains "login":', text.includes('login'));
    
    // Check if it's a redirect
    if (response.status === 302) {
      console.log('Redirect location:', response.headers.get('location'));
    }
    
  } catch (error) {
    console.error('Test error:', error);
  }
}

testPost();


