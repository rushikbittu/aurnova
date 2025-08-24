import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

console.log('🔍 Testing Supabase connection with explicit fetch...');
console.log('URL:', process.env.SUPABASE_URL);
console.log('Key:', process.env.SUPABASE_ANON_KEY ? '✅ Set' : '❌ Missing');

// Try to use global fetch if available
if (typeof globalThis.fetch === 'undefined') {
  console.log('⚠️  Global fetch not available, trying to import...');
  try {
    const fetch = (await import('node-fetch')).default;
    globalThis.fetch = fetch;
    console.log('✅ Imported node-fetch successfully');
  } catch (err) {
    console.error('❌ Failed to import node-fetch:', err.message);
  }
}

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY,
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  }
);

async function testConnection() {
  try {
    console.log('📡 Testing connection...');
    
    // Test basic connection
    const { data, error } = await supabase
      .from('users')
      .select('count')
      .limit(1);
    
    if (error) {
      console.error('❌ Supabase error:', error);
    } else {
      console.log('✅ Connection successful!');
      console.log('📊 Data:', data);
    }
  } catch (err) {
    console.error('💥 Connection failed:', err.message);
    console.error('Full error:', err);
  }
}

testConnection();
