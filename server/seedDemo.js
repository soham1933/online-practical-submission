require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Assignment = require('./models/Assignment');
const bcrypt = require('bcryptjs');
const connect = require('./config/db');

(async () => {
  try {
    await connect();
    const users = [
      { email: 'admin@example.com', name:'Admin', role:'admin', password: 'admin123' },
      { email: 'teacher1@example.com', name:'Teacher One', role:'teacher', password: 'teacher123' },
      { email: 'student1@example.com', name:'Student One', role:'student', password: 'student123' },
      { email: 'student2@example.com', name:'Student Two', role:'student', password: 'student123' },
    ];
    for (const u of users) {
      let found = await User.findOne({ email: u.email });
      if (!found) {
        const hashed = await bcrypt.hash(u.password, 10);
        await User.create({ name: u.name, email: u.email, password: hashed, role: u.role });
        console.log('created', u.email);
      } else console.log('exists', u.email);
    }
    const existA = await Assignment.findOne({ title: 'Demo Assignment 1' });
    if (!existA) {
      const a = await Assignment.create({ title: 'Demo Assignment 1', description: 'Submit your report as PDF or DOCX', dueDate: new Date(Date.now()+7*24*3600*1000) });
      console.log('created assignment', a._id);
    } else console.log('assignment exists');
    process.exit(0);
  } catch(err){ console.error(err); process.exit(1); }
})();
