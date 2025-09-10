import { Facebook, Instagram, Youtube } from 'lucide-react'
import React from 'react'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className='bg-slate-900 shadow-md'>
      <div className='container mx-auto px-4'>
        {/* Newsletter */}
        <div className='min-h-16'>
          <div className='flex justify-between items-center md:flex-row flex-col gap-4 md:gap-0 py-8 text-white'>
            <h1 className='font-extralight text-2xl'>Subscribe Our Newsletter</h1>
            <form action="" className='md:w-1/3 w-full mt-8 md:mt-0 relative'>
              <input
                type="text"
                placeholder='Enter your phone number or Email'
                className='bg-white text-black py-4 px-4 rounded shadow-md w-full'
              />
              <button className='text-black bg-gray-200 py-3 px-4 rounded-full absolute right-3 top-1'>
                Submit
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Footer Content */}
      <div className='bg-slate-800 text-white py-8'>
        <div className='container mx-auto px-4 flex'>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-4 xl:grid-cols-4'>
            
            {/* Contact + Social Media */}
            <div>
              <h2 className='text-2xl font-semibold my-4'>Contact Me</h2>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Distinctio, sapiente. Aut suscipit distinctio, saepe mollitia
                placeat sunt debitis ducimus nesciunt quia voluptatum quos omnis?
              </p>
              <div className='flex items-center gap-4 mt-4'>
                <a
                  href="https://web.facebook.com/Vudkeoysl"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Facebook
                    size={40}
                    className='bg-white text-black rounded-md p-2 hover:bg-blue-600 hover:text-white transition-all'
                  />
                </a>
                <a
                  href="https://www.instagram.com/vidvid534/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Instagram
                    size={40}
                    className='bg-white text-black rounded-md p-2 hover:bg-red-600 hover:text-white transition-all'
                  />
                </a>
                <a
                  href="https://www.youtube.com/@vidnoober716"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Youtube
                    size={40}
                    className='bg-white text-black rounded-md p-2 hover:bg-pink-500 hover:text-white transition-all'
                  />
                </a>
              </div>
            </div>

            {/* Pages */}
            <div>
              <h2 className='text-2xl font-semibold my-4'>Pages</h2>
              <ul className='space-y-2'>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/">About</Link></li>
                <li><Link to="/">FAQS</Link></li>
                <li><Link to="/">Contact</Link></li>
              </ul>
            </div>

            {/* Categories */}
            <div>
              <h2 className='text-2xl font-semibold my-4'>Categories</h2>
              <ul className='space-y-2'>
                <li><Link to="/">All</Link></li>
                <li><Link to="/">Phone</Link></li>
                <li><Link to="/">Animals Robot</Link></li>
              </ul>
            </div>

            {/* About */}
            <div>
              <h2 className='text-2xl font-semibold my-4'>About Me</h2>
              <p>Kamboul, Phnom Penh</p>
              <p>+855 96 351 98 45</p>
              <p>Email: vidkaka248@gmail.com</p>
            </div>

          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
