// Simple test to check if the server is working
import fetch from 'node-fetch';

const BASE_URL = 'http://localhost:3000';

async function testServer() {
  try {
    console.log('Testing server...');
    
    // Test admin login page
    const loginPageResponse = await fetch(`${BASE_URL}/admin/login`);
    console.log('Login page status:', loginPageResponse.status);
    
    // Test admin login with redirect following
    const loginResponse = await fetch(`${BASE_URL}/admin/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: 'password=admin@123',
      redirect: 'follow' // Follow redirects
    });
    
    console.log('Login response status:', loginResponse.status);
    console.log('Login response URL:', loginResponse.url);
    
    // Get cookies
    const cookies = loginResponse.headers.get('set-cookie');
    console.log('Cookies from login:', cookies);
    
    // Test dashboard access
    const dashboardResponse = await fetch(`${BASE_URL}/admin/dashboard`, {
      headers: {
        'Cookie': cookies || ''
      }
    });
    
    console.log('Dashboard response status:', dashboardResponse.status);
    console.log('Dashboard response URL:', dashboardResponse.url);
    
    if (dashboardResponse.status === 200) {
      console.log('Dashboard accessible');
    } else {
      console.log('Dashboard not accessible, redirected to:', dashboardResponse.url);
    }
    
  } catch (error) {
    console.error('Test error:', error);
  }
}

testServer();


