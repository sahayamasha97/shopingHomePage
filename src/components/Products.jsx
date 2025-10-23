import React, { useState } from 'react'
import { Allproducts } from "../data"

function Products() {

  const [Search, setSearch] = useState("");

  const [min, setMin] = useState("");

  const [max, setMax] = useState("");

  return (

    <div>

      <div className='pt-10 bg-blue-300'>

        <search className="input-group flex justify-center">

          <div>
            <input type="text" placeholder="Search your Product here" className='w-100 p-2 border-pink-400 bg-white rounded-md ' onChange={(e) => setSearch(e.target.value)} />
          </div>




        </search>

      </div>


      <div className='pt-10 bg-blue-300'>

        <div className='px-10'>
          <h3 className='text-3xl center text-pink-800'>Products are Filtered by Price</h3>
        </div>

      </div>

      <div className='vh-100 bg-blue-300 flex  justify-center gap-20  px-10'>
        <div className='grid sm:grid-cols-2 gap-10 lg:grid-cols-4 md:grid-cols-3 w-full py-20'>
          {
            Allproducts.filter((item) => {
              return Search.toLocaleLowerCase() === " " ? item : item.Name.toLocaleLowerCase().includes(Search)

            }).sort((x, y) => x.rate - y.rate)
              .map(item => (


                <div key={item.id} className='w-full bg-white rounded-lg shadow-lg p-5'>

                  <div >

                    <img src={item.image} />
                    <h3 className='text-center text-black text-yellow-500'>{item.rate}</h3>
                    <h5 className='text-xl text-center'>{item.Name}</h5>
                    <div className='flex justify-center'>
                      <button className='button bg-blue-700 p-2 rounded my-3 text-white shadow-md'>Add to card</button>
                    </div>
                  </div>


                </div>

              ))





          }



        </div>




      </div>

    </div>






  )
}

export default Products