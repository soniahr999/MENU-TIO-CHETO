import { supabase } from './supabaseClient'

export async function getOrCreateCart(user_id){
  const { data } = await supabase.from('carritos').select('*').eq('user_id', user_id).limit(1).single()
  if(data) return data
  const { data: created } = await supabase.from('carritos').insert({ user_id }).select().single()
  return created
}

export async function getCartItems(carrito_id){
  const { data, error } = await supabase.from('carrito_items').select('*').eq('carrito_id', carrito_id)
  if(error) throw error
  return data
}

export async function addItemToCart(carrito_id, item){
  // item: {producto_id, combo_id, nombre, precio_unitario, cantidad, subtotal}
  const { data, error } = await supabase.from('carrito_items').insert({ carrito_id, ...item }).select().single()
  if(error) throw error
  return data
}

export async function updateCartItem(id, changes){
  const { data, error } = await supabase.from('carrito_items').update(changes).eq('id', id).select().single()
  if(error) throw error
  return data
}

export async function removeCartItem(id){
  const { error } = await supabase.from('carrito_items').delete().eq('id', id)
  if(error) throw error
  return true
}
