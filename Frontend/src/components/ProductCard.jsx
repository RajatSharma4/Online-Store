
import React, { useContext, useEffect, useState } from 'react'
import Product, { HOF } from './Product'
import Skeleton from './Skeleton'
import { Link } from 'react-router-dom'
import UserContext from "../utils/UserContext"

const ProductCard = () => {
  const [listOfProducts, setListOfProducts] = useState([])
  const [filterProduct, setFilterProduct] = useState([])
  const [searchProducts, setSearchProducts] = useState("")

  const user = useContext(UserContext)

  useEffect(() => {
    fetchData()

  },[])

  const fetchData = async () => {
    const data = await fetch("https://fakestoreapi.com/products")
    const resData = await data.json()
    setListOfProducts(resData)
    setFilterProduct(resData)
  }

  const HOFComponent = HOF(Product)

  const submitHandler = (e) => {
    e.preventDefault()
    const filteredData = listOfProducts.filter((product) =>
      product.title.toLowerCase().includes(searchProducts.toLowerCase())
    )
    setFilterProduct(filteredData)

  }

  return listOfProducts.length === 0 ? (
    <Skeleton />
  ) : (
    <div className="px-6 py-8">
      {/* Search & Filter Section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div className="flex w-full sm:w-1/2 gap-2">
          <input
            type="text"
            placeholder="Search products..."
            className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
            onChange={(e) => setSearchProducts(e.target.value)}
            value={searchProducts}
          />
          <button
            className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
            onClick={submitHandler}
          >
            Search
          </button>

          <div>
            <input type="text" className='border border-black mt-1 p-1 rounded' value={user.name} onChange={(e) => user.setUserName(e.target.value)} />
          </div>

        </div>

        <button
          onClick={() => {
            const filteredProduct = listOfProducts.filter(
              (product) => product.rating.rate >= 4
            )
            setListOfProducts(filteredProduct)
          }}
          className="px-4 py-2 bg-green-600 text-white rounded-lg shadow hover:bg-green-700 transition"
        >
          Top Rated Products
        </button>
      </div>

      {/* Product Cards Grid */}
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 ">
        {filterProduct.map((product) => (
          <Link
            key={product.id}
            to={`/product/${product.id}`}
            className="bg-white rounded-2xl shadow hover:shadow-lg transition p-4 flex flex-col"
          >
            {
              product.rating.rate >= 4 ? <HOFComponent product={product} /> : <Product product={product} />
            }
          </Link>
        ))}
      </div>
    </div>
  )
}

export default ProductCard







