import React from 'react'
import products from '../../ProductContent'
import { Link } from 'react-router-dom'
function ProductCard({products}) {
  return (
    <Link>
    <div className='shadow-lg rounded-md cursor-pointer'>

       <img src={products.image} alt="" />
    </div>
    <div className='bg-gray-50 p-4'>
      <h2 className='text-lg font-semibold my-4'>{products.title.substring(0,25)+"..."}</h2>
      <p  className='text-sm text-zinc-500 border-b-2 pb-4'>{products.description.substring(0,70)+"..."}</p>
      <div className='flex justify-between items-center mt-4'>
        <p className='text-xl font-semibold'>${products.price}</p>
        <p>View Detail</p>
      </div>
    </div>
    </Link>
  )
}

export default ProductCard
