
import React from 'react'
import Skeleton from './Skeleton'
import { useParams } from 'react-router-dom'
import useGetSingleProduct from '../hook/useGetSingleProduct'
import { useDispatch } from 'react-redux'
import { addItems } from '../store/CartSlice'

const ProductDetails = () => {
  const { productId } = useParams()
  const singleProduct = useGetSingleProduct(productId)
  const dispatch = useDispatch()

  if (singleProduct === null) {
    return <Skeleton />
  }

  const { image, title, price, rating, description } = singleProduct

  const handleCartItems = ()=>{
    dispatch(addItems(singleProduct))
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* Product Image */}
        <div className="flex justify-center">
          <img
            className="w-[350px] h-[400px] object-contain rounded-lg shadow-lg"
            src={image}
            alt={title}
          />
        </div>

        {/* Product Info */}
        <div className="space-y-5">
          <h1 className="text-3xl font-bold text-gray-800">{title}</h1>

          <div className="flex items-center gap-3">
            <p className="text-yellow-500 font-semibold">
              ⭐ {rating.rate} / 5
            </p>
            <span className="text-sm text-gray-500">({rating.count} reviews)</span>
          </div>

          <p className="text-2xl font-semibold text-green-600">₹ {price}</p>

          <p className="text-gray-600 leading-relaxed">{description}</p>

          {/* Buttons */}
          <div className="flex gap-4 mt-6">
            <button onClick={handleCartItems} className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg shadow hover:bg-blue-700 transition">
              Add to Cart
            </button>
            <button className="px-6 py-3 bg-orange-500 text-white font-medium rounded-lg shadow hover:bg-orange-600 transition">
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetails

