const http = require('http');

const API = 'http://localhost:3000/api';

// Test results
const results = {
  passed: [],
  failed: []
};

async function makeRequest(method, path, body = null, token = null) {
  return new Promise((resolve, reject) => {
    const url = new URL(API + path);
    const options = {
      hostname: url.hostname,
      port: url.port,
      path: url.pathname + url.search,
      method: method,
      headers: {
        'Content-Type': 'application/json'
      }
    };

    if (token) {
      options.headers['Authorization'] = `Bearer ${token}`;
    }

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          resolve({
            status: res.statusCode,
            body: JSON.parse(data)
          });
        } catch {
          resolve({
            status: res.statusCode,
            body: data
          });
        }
      });
    });

    req.on('error', reject);
    if (body) req.write(JSON.stringify(body));
    req.end();
  });
}

async function test(name, fn) {
  try {
    await fn();
    results.passed.push(name);
    console.log(`✓ ${name}`);
  } catch (err) {
    results.failed.push({ name, error: err.message });
    console.log(`✗ ${name}: ${err.message}`);
  }
}

async function runTests() {
  console.log('\n🧪 TESTING BROTO TYPE APP\n');

  let userToken = null;
  let userId = null;
  const testEmail = `test-${Date.now()}@broto.local`;
  const testPassword = 'Test@123';

  // Test 1: Get all courses
  await test('Get all courses', async () => {
    const res = await makeRequest('GET', '/courses');
    if (res.status !== 200) throw new Error(`Status ${res.status}`);
    if (!Array.isArray(res.body) || res.body.length !== 15) {
      throw new Error(`Expected 15 courses, got ${res.body.length}`);
    }
    if (!res.body[0].icon) throw new Error('Courses missing icons');
    console.log(`   Found ${res.body.length} courses with icons`);
  });

  // Test 2: Sign Up
  await test('Sign Up - Create new user', async () => {
    const res = await makeRequest('POST', '/signup', {
      name: 'Test User',
      email: testEmail,
      password: testPassword
    });
    if (res.status !== 200) throw new Error(`Status ${res.status}: ${res.body.error}`);
    if (!res.body.token) throw new Error('No token returned');
    if (!res.body.user.id) throw new Error('No user ID returned');
    userToken = res.body.token;
    userId = res.body.user.id;
    console.log(`   User created: ${res.body.user.email}`);
  });

  // Test 3: Log In
  await test('Log In - with existing user', async () => {
    const res = await makeRequest('POST', '/login', {
      email: testEmail,
      password: testPassword
    });
    if (res.status !== 200) throw new Error(`Status ${res.status}: ${res.body.error}`);
    if (!res.body.token) throw new Error('No token returned');
    console.log(`   Login successful for ${res.body.user.email}`);
  });

  // Test 4: Invalid login
  await test('Log In - Reject invalid credentials', async () => {
    const res = await makeRequest('POST', '/login', {
      email: testEmail,
      password: 'wrongpassword'
    });
    if (res.status === 200) throw new Error('Should have rejected invalid password');
    console.log(`   Correctly rejected invalid credentials`);
  });

  // Test 5: Enroll in course
  await test('Enroll - In a course (JavaScript)', async () => {
    const res = await makeRequest('POST', '/enroll', {
      courseId: 1
    }, userToken);
    if (res.status !== 200) throw new Error(`Status ${res.status}: ${res.body.error}`);
    console.log(`   Enrolled in course 1 (JavaScript)`);
  });

  // Test 6: Duplicate enrollment (should fail)
  await test('Enroll - Reject duplicate enrollment', async () => {
    const res = await makeRequest('POST', '/enroll', {
      courseId: 1
    }, userToken);
    if (res.status === 200) throw new Error('Should have rejected duplicate enrollment');
    console.log(`   Correctly rejected duplicate enrollment`);
  });

  // Test 7: Enroll in another course
  await test('Enroll - In another course (Python)', async () => {
    const res = await makeRequest('POST', '/enroll', {
      courseId: 3
    }, userToken);
    if (res.status !== 200) throw new Error(`Status ${res.status}: ${res.body.error}`);
    console.log(`   Enrolled in course 3 (Python)`);
  });

  // Test 8: Get my courses
  await test('My Courses - Retrieve user enrollments', async () => {
    const res = await makeRequest('GET', '/my-courses', null, userToken);
    if (res.status !== 200) throw new Error(`Status ${res.status}`);
    if (!Array.isArray(res.body)) throw new Error('Not an array');
    if (res.body.length !== 2) throw new Error(`Expected 2 enrollments, got ${res.body.length}`);
    console.log(`   Found ${res.body.length} enrolled courses: ${res.body.map(c => c.name).join(', ')}`);
  });

  // Test 9: Enroll without token (should fail)
  await test('Enroll - Reject unauthenticated request', async () => {
    const res = await makeRequest('POST', '/enroll', {
      courseId: 5
    });
    if (res.status === 200) throw new Error('Should have rejected unauthenticated request');
    console.log(`   Correctly rejected unauthenticated request`);
  });

  // Test 10: Verify db.json persistence
  await test('Database - Verify file persists data', async () => {
    const fs = require('fs');
    const dbPath = './db.json';
    if (!fs.existsSync(dbPath)) throw new Error('db.json does not exist');
    const data = JSON.parse(fs.readFileSync(dbPath, 'utf8'));
    if (!data.users || data.users.length === 0) throw new Error('No users in db');
    if (!data.enrollments || data.enrollments.length === 0) throw new Error('No enrollments in db');
    console.log(`   DB persisted: ${data.users.length} users, ${data.enrollments.length} enrollments`);
  });

  // Summary
  console.log(`\n📊 TEST RESULTS\n`);
  console.log(`✓ Passed: ${results.passed.length}`);
  console.log(`✗ Failed: ${results.failed.length}`);

  if (results.failed.length > 0) {
    console.log(`\nFailed Tests:`);
    results.failed.forEach(f => console.log(`  - ${f.name}: ${f.error}`));
  }

  console.log(`\n${results.failed.length === 0 ? '🎉 ALL TESTS PASSED!' : '⚠️  SOME TESTS FAILED'}\n`);
  process.exit(results.failed.length === 0 ? 0 : 1);
}

runTests().catch(err => {
  console.error('Test runner error:', err);
  process.exit(1);
});
