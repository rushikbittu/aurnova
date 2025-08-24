import bcrypt from 'bcryptjs';

// Generate password hash for admin user
const password = 'admin123';
const saltRounds = 10;

bcrypt.hash(password, saltRounds, (err, hash) => {
  if (err) {
    console.error('Error generating hash:', err);
    return;
  }
  
  console.log('✅ Admin password hash generated successfully!');
  console.log('📝 Use this SQL command in Supabase SQL Editor:');
  console.log('');
  console.log(`INSERT INTO users (username, password, role) VALUES ('admin', '${hash}', 'admin');`);
  console.log('');
  console.log('🔑 Admin credentials:');
  console.log('   Username: admin');
  console.log('   Password: admin123');
  console.log('');
  console.log('💡 Alternative: Use the registration endpoint in your app');
  console.log('   POST /api/auth/register');
  console.log('   { "username": "admin", "password": "admin123", "role": "admin" }');
});
