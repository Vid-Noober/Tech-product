import React from 'react'

import products from '../../ProductContent'
import ProductCard from './ProductCard'

export default function ProductGrid() {
    
    
  return (
    <div className='grid grid-col-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-16 my-24'>
        {products.map((products)=>{
            return <ProductCard key={products} products={products}/>
        })}
    
    </div>
  )
}
