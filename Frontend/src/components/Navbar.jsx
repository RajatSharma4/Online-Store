
import React, { useState, useContext } from 'react'
import { Link } from 'react-router-dom'
import UserContext from "../utils/UserContext"
import { useSelector } from 'react-redux'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const cartItems = useSelector((store) => store.cart.cartItems)
  const user = useContext(UserContext)

  return (
    <nav className="bg-white dark:bg-gray-800 shadow-md sticky top-0 z-50 transition-colors">
      <div className="flex justify-between items-center px-6 py-4">
        {/* Brand Logo */}
        <h1 className="text-2xl font-bold text-blue-600 dark:text-yellow-400 tracking-wide cursor-pointer">
          ONLINE-STORE
        </h1>

        {/* Desktop Links */}
        <ul className=" hidden md:flex gap-5 text-md font-medium text-gray-700 dark:text-gray-300">
          <li><Link className='hover:text-white' to="/"><i class="fa-solid fa-house"></i></Link></li>
          <li><Link className='hover:text-white' to="/login">LOGIN</Link></li>
          <li><Link className='hover:text-white' to="/about">ABOUT</Link></li>
          <li><Link className='hover:text-white' to="/men">MEN</Link></li>
          <li><Link className='hover:text-white' to="/women">WOMEN</Link></li>
          <li><Link className='hover:text-white' to="/kid">KIDS</Link></li>
          <li><Link className='hover:text-white' to="/grocery">GROCERY</Link></li>
          <li><Link className='hover:text-white' to="/cart"><i class="fa-solid fa-cart-shopping"></i></Link></li>
          <li className="ml-6 px-4 py-2 border rounded-lg bg-gray-200 dark:bg-gray-700 dark:text-white">
            {user.name}
          </li>
        </ul>

        {/* Mobile Toggle Button */}
        <button
          className="md:hidden px-3 py-2 border rounded text-gray-700 dark:text-gray-200"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Links */}
      {isOpen && (
        <ul className="flex flex-col gap-4 px-6 py-4 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 md:hidden">
          <li><Link className='hover:text-white' to="/" onClick={() => setIsOpen(false)}><i class="fa-solid fa-house"></i></Link></li>
          <li><Link className='hover:text-white' to="/login" onClick={() => setIsOpen(false)}>LOGIN</Link></li>
          <li><Link className='hover:text-white' to="/about" onClick={() => setIsOpen(false)}>ABOUT</Link></li>
          <li><Link className='hover:text-white' to="/men" onClick={() => setIsOpen(false)}>MEN</Link></li>
          <li><Link className='hover:text-white' to="/women" onClick={() => setIsOpen(false)}>WOMEN</Link></li>
          <li><Link className='hover:text-white' to="/kid" onClick={() => setIsOpen(false)}>KIDS</Link></li>
          <li><Link className='hover:text-white' to="/grocery" onClick={() => setIsOpen(false)}>GROCERY</Link></li>
          <li><Link className='hover:text-white' to="/cart" onClick={() => setIsOpen(false)}><i class="fa-solid fa-cart-shopping">{cartItems.length}</i></Link></li>
          <li className="px-4 py-2 border rounded-lg bg-gray-200 dark:bg-gray-700 dark:text-white">
            {user.name}
          </li>
        </ul>
      )}
    </nav>
  )
}

export default Navbar






