const mongoose = require('mongoose');
require('dotenv').config();

const fixDb = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');
    
    // Drop the phone_1 index from the users collection
    await mongoose.connection.collection('users').dropIndex('phone_1');
    console.log('Successfully dropped the legacy phone_1 unique index.');
    
  } catch (error) {
    if (error.codeName === 'IndexNotFound') {
      console.log('Index phone_1 does not exist, nothing to drop.');
    } else {
      console.error('Error dropping index:', error.message);
    }
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
};

fixDb();
