import { supabase } from './supabaseClient'

export async function fetchCategorias(){
  const { data, error } = await supabase.from('categorias').select('*')
  if(error) throw error
  return data
}

export async function fetchCombos(){
  const { data, error } = await supabase.from('combos').select('*')
  if(error) throw error
  return data
}

export async function fetchProductos(){
  const { data, error } = await supabase.from('productos').select('*')
  if(error) throw error
  return data
}
