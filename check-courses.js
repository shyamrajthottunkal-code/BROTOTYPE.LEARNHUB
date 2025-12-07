const http = require('http');

const API = 'http://localhost:3000/api';

async function makeRequest(method, path) {
  return new Promise((resolve, reject) => {
    const url = new URL(API + path);
    const options = {
      hostname: url.hostname,
      port: url.port,
      path: url.pathname,
      method: method,
      headers: { 'Content-Type': 'application/json' }
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          resolve(JSON.parse(data));
        } catch {
          resolve(data);
        }
      });
    });

    req.on('error', reject);
    req.end();
  });
}

async function checkCourses() {
  console.log('\n📚 CHECKING COURSES\n');
  
  try {
    const courses = await makeRequest('GET', '/courses');
    
    console.log(`Total Courses: ${courses.length}\n`);
    
    if (courses.length !== 15) {
      console.log(`❌ ERROR: Expected 15 courses, got ${courses.length}\n`);
      process.exit(1);
    }

    // Check for duplicates
    const names = courses.map(c => c.name);
    const uniqueNames = new Set(names);
    
    if (uniqueNames.size !== courses.length) {
      console.log(`❌ ERROR: Found duplicate course names!\n`);
      const duplicates = names.filter((name, idx) => names.indexOf(name) !== idx);
      console.log(`Duplicates: ${duplicates.join(', ')}\n`);
      process.exit(1);
    }

    // Check for duplicate IDs
    const ids = courses.map(c => c.id);
    const uniqueIds = new Set(ids);
    
    if (uniqueIds.size !== courses.length) {
      console.log(`❌ ERROR: Found duplicate course IDs!\n`);
      process.exit(1);
    }

    // Display all courses
    console.log('✅ All courses are unique:\n');
    console.log('ID | Icon | Name               | Price | Weeks | Lessons | Projects');
    console.log('---|------|-------------------|-------|-------|---------|----------');
    
    courses.forEach(c => {
      const name = c.name.padEnd(18);
      console.log(`${c.id.toString().padEnd(2)} | ${c.icon}  | ${name} | $${c.price.toString().padEnd(3)} | ${c.weeks.toString().padEnd(5)} | ${c.lessons.toString().padEnd(7)} | ${c.projects}`);
    });

    // Verify all required fields
    console.log('\n✅ Verifying fields:\n');
    let allValid = true;
    
    courses.forEach((c, idx) => {
      if (!c.id || !c.name || !c.icon || !c.price || !c.weeks || !c.lessons || !c.projects || !c.desc) {
        console.log(`❌ Course ${idx + 1} (${c.name}) missing fields`);
        allValid = false;
      }
    });

    if (allValid) {
      console.log('✅ All courses have required fields (id, name, icon, price, weeks, lessons, projects, desc)\n');
    }

    console.log('✅ COURSE CHECK PASSED: 15 unique courses, no duplicates\n');
    process.exit(0);

  } catch (err) {
    console.error('❌ Error:', err.message);
    process.exit(1);
  }
}

checkCourses();
