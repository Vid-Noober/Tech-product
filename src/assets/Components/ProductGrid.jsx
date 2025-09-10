import React from 'react'
import ProductCard from  './ProductCard'
import {useSelector} from 'react-redux'

function ProductGrid() {
  const products = useSelector((state)=>state.products.filteredItems)

  return (
    <div className='grid grid-col-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-16 my-24'>
        {products.map((products)=>{
            return <ProductCard key={products} products={products}/>
        })}
    
    </div>
  )
}

export default ProductGrid