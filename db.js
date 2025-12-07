const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, 'db.json');

// Initialize DB if not exists
function initDB() {
  if (!fs.existsSync(dbPath)) {
    const defaultDB = {
      users: [],
      enrollments: [],
      courses: [
        { id: 1, name: 'JavaScript', price: 49, icon: '📱', weeks: 8, lessons: 48, projects: 6, desc: 'Essential JS from basics to projects.' },
        { id: 2, name: 'UI / UX', price: 59, icon: '🎨', weeks: 6, lessons: 36, projects: 4, desc: 'Design systems, prototyping and user research.' },
        { id: 3, name: 'Python', price: 59, icon: '🐍', weeks: 10, lessons: 60, projects: 8, desc: 'From scripting to web and data.' },
        { id: 4, name: 'Cyber Security', price: 69, icon: '🔒', weeks: 8, lessons: 40, projects: 5, desc: 'Learn defensive & offensive fundamentals.' },
        { id: 5, name: 'Node JS', price: 55, icon: '⚙️', weeks: 7, lessons: 42, projects: 5, desc: 'Backend with Node and Express.' },
        { id: 6, name: 'Flutter', price: 65, icon: '📲', weeks: 8, lessons: 44, projects: 6, desc: 'Cross-platform mobile apps.' },
        { id: 7, name: 'React', price: 59, icon: '⚛️', weeks: 7, lessons: 45, projects: 5, desc: 'Component-driven UI and state management.' },
        { id: 8, name: 'Java', price: 49, icon: '☕', weeks: 9, lessons: 50, projects: 6, desc: 'Core Java, OOP and backend basics.' },
        { id: 9, name: 'PHP', price: 39, icon: '🐘', weeks: 6, lessons: 32, projects: 4, desc: 'Web development with PHP and frameworks.' },
        { id: 10, name: 'Rust', price: 79, icon: '🦀', weeks: 10, lessons: 55, projects: 7, desc: 'Systems programming and safe concurrency.' },
        { id: 11, name: 'Django', price: 59, icon: '🟿', weeks: 8, lessons: 48, projects: 6, desc: 'Full-stack Python with Django.' },
        { id: 12, name: 'SQL', price: 29, icon: '🗄️', weeks: 4, lessons: 20, projects: 3, desc: 'Databases, queries and optimization.' },
        { id: 13, name: 'AI', price: 99, icon: '🤖', weeks: 12, lessons: 80, projects: 10, desc: 'Intro to AI concepts and projects.' },
        { id: 14, name: 'LLM', price: 109, icon: '🧠', weeks: 10, lessons: 60, projects: 8, desc: 'Large language model usage and fine-tuning.' },
        { id: 15, name: 'CEO', price: 129, icon: '👔', weeks: 12, lessons: 40, projects: 6, desc: 'Leadership, strategy and company building.' }
      ]
    };
    fs.writeFileSync(dbPath, JSON.stringify(defaultDB, null, 2));
  }
}

function readDB() {
  initDB();
  return JSON.parse(fs.readFileSync(dbPath, 'utf8'));
}

function writeDB(data) {
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
}

module.exports = { readDB, writeDB, initDB };
