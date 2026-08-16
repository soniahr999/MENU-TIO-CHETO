import React from 'react'

export default function ProductCard({title, price, image}){
  return (
    <article className="bg-gray-900 rounded-lg overflow-hidden shadow-md">
      {image ? (
        <img src={image} alt={title} className="w-full h-40 object-cover" />
      ) : (
        <img src="/images/combos/placeholder.svg" alt={`placeholder ${title}`} className="w-full h-40 object-cover" />
      )}
      <div className="p-3">
        <h3 className="font-semibold">{title}</h3>
        <div className="flex items-center justify-between mt-2">
          <div className="text-red-500 font-bold">${Number(price).toFixed(2)}</div>
          <button className="bg-red-600 px-3 py-1 rounded">Agregar</button>
        </div>
      </div>
    </article>
  )
}
