// Seed admin user
require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/user');

async function createAdmin() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    const existing = await User.findOne({ email: 'admin@system.com' });
    if (existing) {
      console.log('Admin already exists:', existing.email);
      process.exit(0);
    }

    const hashed = await bcrypt.hash('Admin@123', 10);
    const admin = new User({
      name: 'System Admin',
      email: 'admin@system.com',
      password: hashed,
      role: 'admin'
    });

    await admin.save();
    console.log('✅ Admin created successfully');
    console.log('Email: admin@system.com');
    console.log('Password: Admin@123');
    process.exit(0);
  } catch (err) {
    console.error('Error creating admin:', err.message);
    process.exit(1);
  }
}

createAdmin();
