const dotenv = require('dotenv');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const connectDB = require('./config/db');
const User = require('./models/User');
const Medicine = require('./models/Medicine');

dotenv.config();

const seedData = async () => {
  try {
    await connectDB();
    await User.deleteMany();
    await Medicine.deleteMany();

    const password = await bcrypt.hash('Password123', 10);
    const user = await User.create({
      name: 'Aarogya User',
      email: 'user@aarogya.com',
      password,
    });

    const medicines = [
      {
        userId: user._id,
        medicineName: 'Vitamin D',
        dosage: '1000 IU',
        frequency: 'Once a day',
        reminderTime: '08:00',
        startDate: new Date(),
        endDate: new Date(new Date().setDate(new Date().getDate() + 30)),
        notes: 'Take after breakfast',
        takenStatus: 'pending',
      },
      {
        userId: user._id,
        medicineName: 'Omega 3',
        dosage: '1 capsule',
        frequency: 'Twice',
        reminderTime: '20:00',
        startDate: new Date(),
        endDate: new Date(new Date().setDate(new Date().getDate() + 21)),
        notes: 'With dinner',
        takenStatus: 'pending',
      },
    ];

    await Medicine.insertMany(medicines);
    console.log('Seed data created successfully');
    process.exit();
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
};

seedData();
