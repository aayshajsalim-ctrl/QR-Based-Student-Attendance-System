// Test script to check add student functionality
import fetch from 'node-fetch';

const BASE_URL = 'http://localhost:3000';

async function testAddStudent() {
  try {
    console.log('Testing admin login...');
    
    // First, login as admin
    const loginResponse = await fetch(`${BASE_URL}/admin/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: 'password=admin@123'
    });
    
    console.log('Login response status:', loginResponse.status);
    
    if (loginResponse.status === 302 || loginResponse.status === 200) {
      console.log('Admin login successful');
      
      // Get cookies from login response
      const cookies = loginResponse.headers.get('set-cookie');
      console.log('Cookies:', cookies);
      
      // Now try to add a student
      console.log('Testing add student...');
      const addStudentResponse = await fetch(`${BASE_URL}/admin/students/add`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          'Cookie': cookies || ''
        },
        body: 'name=Test Student&rollNo=001&department=CS&registerNumber=REG001&address=Test Address&phoneNumber=1234567890'
      });
      
      console.log('Add student response status:', addStudentResponse.status);
      console.log('Add student response headers:', addStudentResponse.headers);
      
      const responseText = await addStudentResponse.text();
      console.log('Response text length:', responseText.length);
      
      if (addStudentResponse.status === 302) {
        console.log('Student added successfully (redirected)');
      } else {
        console.log('Add student response:', responseText.substring(0, 500));
      }
    } else {
      console.log('Admin login failed');
    }
  } catch (error) {
    console.error('Test error:', error);
  }
}

testAddStudent();


