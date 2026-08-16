import { supabase } from './supabaseClient'

export async function signUp({email, password, nombre}){
  const { data, error } = await supabase.auth.signUp({ email, password })
  if(error) throw error
  // create profile row
  if(data?.user){
    await supabase.from('profiles').upsert({ user_id: data.user.id, correo: email, nombre })
  }
  return data
}

export async function signIn({email, password}){
  const { data, error } = await supabase.auth.signInWithPassword({ email, password })
  if(error) throw error
  return data
}

export async function signOut(){
  await supabase.auth.signOut()
}

export function getUser(){
  return supabase.auth.getUser()
}
