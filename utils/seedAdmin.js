const User = require('../models/User');

/**
 * seedAdmin
 * ---------
 * Creates a default admin user on server startup if no admin exists yet.
 * Credentials are configurable via environment variables:
 *   ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD
 * This makes the app immediately usable for testing/demo without
 * manually editing the database.
 */
const seedAdmin = async () => {
  try {
    const adminExists = await User.findOne({ role: 'admin' });
    if (adminExists) {
      console.log('ℹ️  Admin user already exists, skipping seed.');
      return;
    }

    const admin = await User.create({
      name: process.env.ADMIN_NAME || 'System Admin',
      email: process.env.ADMIN_EMAIL || 'admin@example.com',
      password: process.env.ADMIN_PASSWORD || 'Admin@123', // hashed by pre-save hook
      role: 'admin',
    });

    console.log(`✅ Default admin created: ${admin.email}`);
    console.log('⚠️  Change the default admin password in production!');
  } catch (error) {
    console.error(`❌ Admin seeding failed: ${error.message}`);
  }
};

module.exports = seedAdmin;
