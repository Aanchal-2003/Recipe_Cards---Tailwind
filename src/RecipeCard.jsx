import React from 'react'

export default function RecipeCard({ recipe }) {
  return (
    <div className='w-full p-2'>
      <div className='max-w-7xl grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 mx-auto gap-x-3 gap-y-6 '>
        {
          recipe.map((data, index) => {
            return (
              <div key={data.id} className='card shadow-md rounded-xl p-2 '>
                <img src={data.image} className='w-full h-56  object-cover rounded-xl' />
                <span className='font-bold '>{data.name}</span>
                <div className='grid grid-flow-col justify-between '>
                  <span className='text-gray-400'>{data.cuisine}</span>
                  <span className='bg-green-800 text-white rounded px-1'>{data.rating}</span>
                </div >
                <span className='text-gray-500 '>{data.prepTimeMinutes}min</span>
              </div>
            )
          })
        }

      </div>
    </div>
  )
}
