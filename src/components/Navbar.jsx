import React from 'react'

import logo from "../components/images/logo.png"


function Navbar() {
  return (
    <nav className='bg-red-100 shadow-md h-30 flex justify-between  items-center p-15' >

      <div className='flex items-center'>
        <img src={logo} className='w-35 h-35' />
        <h5 className='text-pink-400 text-3xl font-bold'>Baby Shop</h5>
      </div>

      <div>
        <ul className='flex text-blue-400 text-xl text-semibold gap-10 cursor-pointer'>
          <li>Home</li>
          <li>Offers</li>
          <li>Products</li>
          <li>cart</li>
          <li>Support</li>
        </ul>
      </div>


    </nav>
  )
}

export default Navbar