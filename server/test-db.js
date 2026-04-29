const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/userModel');

dotenv.config();

const test = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected successfully');

    const email = 'test' + Date.now() + '@example.com';
    const user = await User.create({
      name: 'Test User',
      email,
      password: 'password123',
    });

    console.log('User created successfully:', user.email);
    
    const foundUser = await User.findOne({ email });
    console.log('User verified in DB:', foundUser.name);

    await mongoose.connection.close();
    process.exit(0);
  } catch (err) {
    console.error('Test failed:', err.message);
    process.exit(1);
  }
};

test();
