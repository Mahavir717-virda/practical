import mongoose from 'mongoose';
import dotenv from 'dotenv';
import LeaveType from './models/LeaveType.js';
import Employee from './models/Employee.js';

dotenv.config();

const sampleLeaveTypes = [
  { name: 'Sick Leave', daysAllowed: 12 },
  { name: 'Casual Leave', daysAllowed: 10 },
  { name: 'Annual Leave', daysAllowed: 15 },
  { name: 'Maternity Leave', daysAllowed: 90 }
];

async function seedDatabase() {
  try {
    // 1. Connect using your exact environment URI
    await mongoose.connect(process.env.MONGO_URI);
    console.log('📦 Connected to MongoDB Atlas for seeding...');

    // 2. Clear old matching collections to prevent duplicates
    await LeaveType.deleteMany({});
    console.log('🧹 Cleaned up old leave types...');

    // 3. Insert leave categories
    await LeaveType.insertMany(sampleLeaveTypes);
    console.log('✅ Leave types successfully added to collection!');

    // 4. Create an initial default HR Manager account for backend management
    const existingHR = await Employee.findOne({ email: 'admin@company.com' });
    if (!existingHR) {
      const hrAdmin = new Employee({
        name: 'System HR Administrator',
        email: 'admin@company.com',
        password: 'Password123!', // This will be automatically hashed by your model
        role: 'HR'
      });
      await hrAdmin.save();
      console.log('👤 Created Default HR Account: admin@company.com / Password123!');
    } else {
      console.log('ℹ️ HR Account already exists. Skipping...');
    }

  } catch (error) {
    console.error('❌ Error injecting data:', error);
  } finally {
    // 5. Safely close database thread connection
    mongoose.connection.close();
    console.log('🔌 Database connection safely closed.');
  }
}

seedDatabase();
