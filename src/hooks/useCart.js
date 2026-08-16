import { useState } from 'react'

export function useCart() {
  const [items, setItems] = useState([])
  
  const add = (item) => setItems((prev) => [...prev, item])
  const remove = (id) => setItems((prev) => prev.filter((i) => i.id !== id))
  const clear = () => setItems([])
  
  return { items, add, remove, clear }
}
