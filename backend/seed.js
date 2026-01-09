const mongoose = require('mongoose');
require('dotenv').config();
const User = require('./models/User');
const Transaction = require('./models/Transaction');
const Budget = require('./models/Budget');

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/finance-tracker';

// Categories
const CATEGORIES = [
  'Groceries',
  'Transportation',
  'Entertainment',
  'Utilities',
  'Rent',
  'Shopping',
  'Dining',
  'Healthcare',
  'Education',
  'Other'
];

// Generate random date within last 90 days
const getRandomDate = (daysAgo = 90) => {
  const now = new Date();
  const past = new Date(now.getTime() - daysAgo * 24 * 60 * 60 * 1000);
  const randomTime = past.getTime() + Math.random() * (now.getTime() - past.getTime());
  return new Date(randomTime);
};

// Seed data
const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data (optional - comment out if you want to keep existing data)
    console.log('Clearing existing data...');
    await Transaction.deleteMany({});
    await Budget.deleteMany({});
    await User.deleteMany({ email: 'demo@example.com' });
    console.log('Existing data cleared');

    // Create demo user
    console.log('Creating demo user...');
    const demoUser = new User({
      name: 'Demo User',
      email: 'demo@example.com',
      password: 'demo123' // Will be hashed automatically
    });
    await demoUser.save();
    console.log('Demo user created:', demoUser.email);

    // Create income transactions
    console.log('Creating income transactions...');
    const incomeTransactions = [
      { amount: 5000, description: 'Monthly Salary', date: getRandomDate(5) },
      { amount: 5000, description: 'Monthly Salary', date: getRandomDate(35) },
      { amount: 5000, description: 'Monthly Salary', date: getRandomDate(65) },
      { amount: 500, description: 'Freelance Work', date: getRandomDate(20) },
      { amount: 300, description: 'Side Project', date: getRandomDate(45) },
      { amount: 200, description: 'Cashback Reward', date: getRandomDate(10) }
    ];

    for (const income of incomeTransactions) {
      await Transaction.create({
        amount: income.amount,
        category: 'Other',
        type: 'income',
        description: income.description,
        date: income.date,
        user: demoUser._id
      });
    }
    console.log(`Created ${incomeTransactions.length} income transactions`);

    // Create expense transactions
    console.log('Creating expense transactions...');
    const expenseData = [
      // Groceries
      { category: 'Groceries', amount: 150, description: 'Weekly Groceries', daysAgo: 2 },
      { category: 'Groceries', amount: 180, description: 'Weekly Groceries', daysAgo: 9 },
      { category: 'Groceries', amount: 120, description: 'Weekly Groceries', daysAgo: 16 },
      { category: 'Groceries', amount: 200, description: 'Weekly Groceries', daysAgo: 23 },
      { category: 'Groceries', amount: 160, description: 'Weekly Groceries', daysAgo: 30 },
      { category: 'Groceries', amount: 140, description: 'Weekly Groceries', daysAgo: 37 },
      { category: 'Groceries', amount: 175, description: 'Weekly Groceries', daysAgo: 44 },
      { category: 'Groceries', amount: 190, description: 'Weekly Groceries', daysAgo: 51 },
      { category: 'Groceries', amount: 165, description: 'Weekly Groceries', daysAgo: 58 },
      { category: 'Groceries', amount: 155, description: 'Weekly Groceries', daysAgo: 65 },
      
      // Transportation
      { category: 'Transportation', amount: 50, description: 'Gas', daysAgo: 1 },
      { category: 'Transportation', amount: 45, description: 'Gas', daysAgo: 8 },
      { category: 'Transportation', amount: 60, description: 'Gas', daysAgo: 15 },
      { category: 'Transportation', amount: 40, description: 'Uber Ride', daysAgo: 5 },
      { category: 'Transportation', amount: 25, description: 'Bus Pass', daysAgo: 12 },
      { category: 'Transportation', amount: 30, description: 'Parking', daysAgo: 19 },
      { category: 'Transportation', amount: 55, description: 'Gas', daysAgo: 26 },
      { category: 'Transportation', amount: 35, description: 'Uber Ride', daysAgo: 33 },
      
      // Entertainment
      { category: 'Entertainment', amount: 15, description: 'Netflix Subscription', daysAgo: 3 },
      { category: 'Entertainment', amount: 25, description: 'Movie Tickets', daysAgo: 7 },
      { category: 'Entertainment', amount: 50, description: 'Concert Tickets', daysAgo: 14 },
      { category: 'Entertainment', amount: 20, description: 'Spotify Premium', daysAgo: 21 },
      { category: 'Entertainment', amount: 30, description: 'Video Game', daysAgo: 28 },
      { category: 'Entertainment', amount: 40, description: 'Restaurant & Bar', daysAgo: 35 },
      { category: 'Entertainment', amount: 18, description: 'Streaming Service', daysAgo: 42 },
      
      // Utilities
      { category: 'Utilities', amount: 120, description: 'Electricity Bill', daysAgo: 10 },
      { category: 'Utilities', amount: 80, description: 'Internet Bill', daysAgo: 10 },
      { category: 'Utilities', amount: 60, description: 'Water Bill', daysAgo: 10 },
      { category: 'Utilities', amount: 45, description: 'Phone Bill', daysAgo: 10 },
      { category: 'Utilities', amount: 130, description: 'Electricity Bill', daysAgo: 40 },
      { category: 'Utilities', amount: 85, description: 'Internet Bill', daysAgo: 40 },
      { category: 'Utilities', amount: 65, description: 'Water Bill', daysAgo: 40 },
      { category: 'Utilities', amount: 50, description: 'Phone Bill', daysAgo: 40 },
      
      // Rent
      { category: 'Rent', amount: 1500, description: 'Monthly Rent', daysAgo: 1 },
      { category: 'Rent', amount: 1500, description: 'Monthly Rent', daysAgo: 31 },
      { category: 'Rent', amount: 1500, description: 'Monthly Rent', daysAgo: 61 },
      
      // Shopping
      { category: 'Shopping', amount: 80, description: 'Clothing', daysAgo: 4 },
      { category: 'Shopping', amount: 120, description: 'Electronics', daysAgo: 11 },
      { category: 'Shopping', amount: 45, description: 'Books', daysAgo: 18 },
      { category: 'Shopping', amount: 90, description: 'Home Decor', daysAgo: 25 },
      { category: 'Shopping', amount: 65, description: 'Clothing', daysAgo: 32 },
      { category: 'Shopping', amount: 35, description: 'Accessories', daysAgo: 39 },
      
      // Dining
      { category: 'Dining', amount: 45, description: 'Restaurant', daysAgo: 3 },
      { category: 'Dining', amount: 30, description: 'Fast Food', daysAgo: 6 },
      { category: 'Dining', amount: 55, description: 'Restaurant', daysAgo: 13 },
      { category: 'Dining', amount: 25, description: 'Coffee Shop', daysAgo: 17 },
      { category: 'Dining', amount: 40, description: 'Lunch', daysAgo: 24 },
      { category: 'Dining', amount: 35, description: 'Dinner', daysAgo: 31 },
      { category: 'Dining', amount: 28, description: 'Breakfast', daysAgo: 38 },
      { category: 'Dining', amount: 50, description: 'Restaurant', daysAgo: 45 },
      
      // Healthcare
      { category: 'Healthcare', amount: 100, description: 'Doctor Visit', daysAgo: 15 },
      { category: 'Healthcare', amount: 45, description: 'Pharmacy', daysAgo: 22 },
      { category: 'Healthcare', amount: 200, description: 'Dental Checkup', daysAgo: 50 },
      { category: 'Healthcare', amount: 30, description: 'Vitamins', daysAgo: 55 },
      
      // Education
      { category: 'Education', amount: 150, description: 'Online Course', daysAgo: 20 },
      { category: 'Education', amount: 75, description: 'Books', daysAgo: 27 },
      { category: 'Education', amount: 200, description: 'Workshop', daysAgo: 48 },
      
      // Other
      { category: 'Other', amount: 25, description: 'Miscellaneous', daysAgo: 1 },
      { category: 'Other', amount: 40, description: 'Gift', daysAgo: 8 },
      { category: 'Other', amount: 15, description: 'Donation', daysAgo: 15 }
    ];

    for (const expense of expenseData) {
      await Transaction.create({
        amount: expense.amount,
        category: expense.category,
        type: 'expense',
        description: expense.description,
        date: getRandomDate(expense.daysAgo),
        user: demoUser._id
      });
    }
    console.log(`Created ${expenseData.length} expense transactions`);

    // Create budgets
    console.log('Creating budgets...');
    const budgets = [
      { category: 'Groceries', amount: 600, period: 'monthly' },
      { category: 'Transportation', amount: 300, period: 'monthly' },
      { category: 'Entertainment', amount: 200, period: 'monthly' },
      { category: 'Utilities', amount: 400, period: 'monthly' },
      { category: 'Dining', amount: 300, period: 'monthly' },
      { category: 'Shopping', amount: 400, period: 'monthly' },
      { category: 'Healthcare', amount: 200, period: 'monthly' },
      { category: 'Education', amount: 300, period: 'monthly' }
    ];

    for (const budget of budgets) {
      await Budget.create({
        category: budget.category,
        amount: budget.amount,
        period: budget.period,
        user: demoUser._id
      });
    }
    console.log(`Created ${budgets.length} budgets`);

    console.log('\n✅ Database seeded successfully!');
    console.log('\nDemo User Credentials:');
    console.log('Email: demo@example.com');
    console.log('Password: demo123');
    console.log('\nYou can now login with these credentials to see the dummy data.');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

// Run seed
seedDatabase();

