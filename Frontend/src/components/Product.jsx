import React from 'react'

const Product = ({product}) => {
    const{image, title, price, rating} = product
  return (
    <div className='product'>
        <img className='product_img' src={image} alt="" />
        <h1>{title}</h1>
        <p>{rating.rate}</p>
        <p>Price: {price}</p>

      
    </div>
  )
}

export default Product


export const HOF = (product) => {
  return (props) => {
    return (
      <div className='relative'>
        <span className=' bg-black text-white px-4 py-1 rounded'>Best Seller</span>
        <Product {...props}/>
      </div>
    )
  }

}
