import { supabase } from './supabaseClient'

export async function uploadComprobante(file, user_id){
  if(!file) return null
  const ext = file.name.split('.').pop()
  const filename = `comprobantes/${user_id}_${Date.now()}.${ext}`
  const { data, error } = await supabase.storage.from('images').upload(filename, file, { upsert: false })
  if(error) throw error
  // get public URL
  const { data: urlData } = supabase.storage.from('images').getPublicUrl(data.path)
  return urlData.publicUrl
}

export async function uploadProfileImage(file, user_id){
  if(!file) return null
  const ext = file.name.split('.').pop()
  const filename = `profiles/${user_id}_${Date.now()}.${ext}`
  const { data, error } = await supabase.storage.from('images').upload(filename, file, { upsert: true })
  if(error) throw error
  const { data: urlData } = supabase.storage.from('images').getPublicUrl(data.path)
  return urlData.publicUrl
}
