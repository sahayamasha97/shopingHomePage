import React from 'react'



function Footer() {
  return (
    <footer>
      <div className='flex justify-around items-center text-white p-5 shadow bg-black'>

        <div className=''>
          &copy;  2025 BabyShop. All Rights Reserved.
        </div>

        <div className=''>
          <ul className='flex gap-10 text-md cursor-pointer'>
            <li>Home</li>
            <li>Offers</li>

            <li>Products</li>

            <li>Cart</li>
            <li>Support</li>

          </ul>


        </div>


      </div>




    </footer>
  )
}

export default Footer