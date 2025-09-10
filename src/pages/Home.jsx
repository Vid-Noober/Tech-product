import React from 'react'
import banner from "../assets/Image/Homepage Slider For Clothing Brand Website Sale (Blog Banner) (1).jpg"
import ProductGrid from '../assets/Components/ProductGrid'
import Footer from '../assets/Components/Footer'
import { useDispatch } from 'react-redux'
import { filterByCategory } from '../features/product/ProductSlice'

const categories = ["All", "Phone", "Animals Robot"]

const Home = () => {
  const dispatch = useDispatch()

  const handleCategoryClick = (cat) => {
    dispatch(filterByCategory(cat))
  }

  return (
    <div className='bg'>
      <img src={banner} alt="example" className='h-[70vh] w-full' />

      <div className="container mx-auto my-10 px-4 py-4">
        <div className='flex gap-4 mb-6'> 
          {categories.map((cat, index) => (
            <button 
              key={index}
              className='bg-gray-300 py-3 px-4 rounded-md text-black active:scale-105 hover:bg-zinc-400 transition-all ease-in'
              onClick={() => handleCategoryClick(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
        <ProductGrid />
      </div>
      <Footer />
    </div>
  )
}

export default Home
