import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react'
import React from 'react'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className='bg-slate-900 shadow-md' >
        <div className='container mx-auto px-4'>
            <div className='min-h-16'>
                <div className='flex justify-between items-center md:flex-row flex-col gap-4 md:gap-0 py-8 text-white'>
                    <h1 className='font-extralight text-2xl ' >Subcribe Our Newsletter</h1>
                    <form action="" className='md:w-1/3 w-full mt-8 md:mt-0 relative'>
                        <input type="text" placeholder='Enter your phone number or Email ' className='bg-white text-black  py-4 px-4 rounded shadow-md w-full ' />
                        <button className='text-black bg-gray-200 py-3 px-4 rounded-full absolute right-3 top-1 '>Submit</button>
                    </form>
                </div>

            </div>

        </div>
        <div className='bg-slate-800 text-white py-8'>
            <div className='container mx-auto px-4 flex'>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-4  xl:grid-cols-4'>
                    <div>
                        <h2 className='text-2xl font-semibold my-4'>Contact Me</h2>
                        <p>
                            Lorem ipsum dolor sit amet consectetur adipisicing elit. Distinctio, sapiente. Aut suscipit distinctio, saepe mollitia placeat sunt debitis ducimus nesciunt quia voluptatum quos omnis? Est, quas exercitationem. Laboriosam, alias repellendus?
                        </p>
                        <div className='flex items-center gap-4'>
                            <Facebook size={40} className='bg-white text-black rounded-md p-2'/>
                            <Twitter size={40} className='bg-white text-black rounded-md p-2'/>
                            <Youtube size={40} className='bg-white text-black rounded-md p-2'/>
                            <Instagram size={40} className='bg-white text-black rounded-md p-2'/>

                        </div>
                    </div>
                    <div>
                        <h2 className='text-2xl font-semibold my-4'>Page</h2>
                        <ul>
                            <li>
                                <Link to ="/">Home</Link>
                            </li>
                            <li>
                                <Link to ="/">About</Link>
                            </li>
                            <li>
                                <Link to ="/">FAQS</Link>
                            </li>
                            <li>
                                <Link to ="/">Contact</Link>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h2 className='text-2xl font-semibold my-4'>Category</h2>
                        <ul>
                            <li>
                                <Link to ="/">All</Link>
                            </li>
                            <li>
                                <Link to ="/">Phone</Link>
                            </li>
                            <li>
                                <Link to ="/">Animals Robot</Link>
                            </li>
                            
                        </ul>
                    </div>
                    <div>
                        <h2 className='text-2xl font-semibold my-4'>About Me</h2>
                        <p> Kamboul​​ Phnom Penh</p>
                        <p>+855 96 351 98 45</p>
                        <p>Email vidkaka248@gmail.com</p>
                    </div>
                </div>

            </div>

        </div>
        
    </footer>
  )
}

export default Footer
