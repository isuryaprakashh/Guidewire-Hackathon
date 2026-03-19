const mongoose = require('mongoose');
require('dotenv').config();
const User = require('./models/User');

const seedAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    const adminEmail = 'admin@gigshield.ai';
    let admin = await User.findOne({ email: adminEmail });

    if (!admin) {
      await User.create({
        name: 'GigShield Admin',
        email: adminEmail,
        password: 'adminpassword',
        phone: '1234567890',
        platform: 'Zomato',
        zone: 'mumbai-andheri',
        pincode: '400053',
        upiId: 'admin@okaxis',
        role: 'admin',
      });
      console.log('✅ Admin user created successfully.');
      console.log('Email: admin@gigshield.ai');
      console.log('Password: adminpassword');
    } else {
      console.log('⚠️ Admin user already exists. You can log in with admin@gigshield.ai');
    }
  } catch (error) {
    console.error('Error seeding admin:', error);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
};

seedAdmin();
