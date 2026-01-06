import React from 'react'
import { useSelector } from 'react-redux'
import { clearItems } from '../store/CartSlice'
import { useDispatch } from 'react-redux'

const Cart = () => {

  const cartItems = useSelector((store) => store.cart.cartItems)

  const dispatch = useDispatch()

  const clearCartHandler = ()=>{
        dispatch(clearItems())
  }
  

  return (
    <div className='max-w-5xl mx-auto mt-10'>

      <div className='flex justify-between'>
        <h1 className='font-bold text-xl'>CART - ({cartItems.length})</h1>
        <button onClick={clearCartHandler} className='text-white bg-black py-2 px-4 rounded-md'>Clear Cart</button>
      </div>
      
      {
        cartItems.map((item, index) => (
          <div key={index} className="max-w-6xl mx-auto px-6 py-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
              {/* Product Image */}
              <div className="flex justify-center">
                <img
                  className="w-[350px] h-[400px] object-contain rounded-lg shadow-lg"
                  src={item.image}
                  alt={item.title}
                />
              </div>

              {/* Product Info */}
              <div className="space-y-5">
                <h1 className="text-3xl font-bold text-gray-800">{item.title}</h1>

                <div className="flex items-center gap-3">
                  <p className="text-yellow-500 font-semibold">
                    ⭐ {item.rating.rate} / 5
                  </p>
                  <span className="text-sm text-gray-500">({item.rating.count} reviews)</span>
                </div>

                <p className="text-2xl font-semibold text-green-600">₹ {item.price}</p>

                <p className="text-gray-600 leading-relaxed">{item.description}</p>

                {/* Buttons */}
                <div className="flex gap-4 mt-6">
                 
                  <button className="px-6 py-3 bg-orange-500 text-white font-medium rounded-lg shadow hover:bg-orange-600 transition">
                    Buy Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))
      }
    </div>
  )
}

export default Cart
