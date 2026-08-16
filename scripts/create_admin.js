// Script to create admin role for a user by email using Supabase service role key
// Usage: node scripts/create_admin.js admin@example.com

const { createClient } = require('@supabase/supabase-js')
const email = process.argv[2]
if(!email){
  console.error('Usage: node scripts/create_admin.js admin@example.com')
  process.exit(1)
}

const SUPABASE_URL = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL
const SERVICE_ROLE = process.env.SUPABASE_SERVICE_ROLE_KEY
if(!SUPABASE_URL || !SERVICE_ROLE){
  console.error('Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY as env vars')
  process.exit(1)
}

const supabase = createClient(SUPABASE_URL, SERVICE_ROLE, {auth: {persistSession: false}})

;(async ()=>{
  try{
    const { data: users, error } = await supabase.auth.admin.listUsers()
    if(error) throw error
    const user = users.find(u => u.email && u.email.toLowerCase() === email.toLowerCase())
    if(!user){
      console.error('User not found in Auth. Please register the user first or create via Supabase Auth UI.')
      process.exit(1)
    }
    const user_id = user.id
    // upsert into roles
    const { data, error: e2 } = await supabase.from('roles').upsert({ user_id, role: 'ADMIN' }, { onConflict: 'user_id' }).select()
    if(e2) throw e2
    console.log('Admin role assigned to', email, 'user_id=', user_id)
    process.exit(0)
  }catch(err){
    console.error('Error:', err.message || err)
    process.exit(1)
  }
})()
