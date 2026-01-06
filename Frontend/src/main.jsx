import React, { lazy, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Kid from './components/Kid.jsx'
import Women from './components/Women.jsx';
import Error from './components/Error.jsx';
import ProductCard from './components/ProductCard.jsx';
import ProductDetails from './components/ProductDetails.jsx';
import About from './components/About.jsx';
import Men from './components/Men.jsx';
import Cart from './components/Cart.jsx';
import Login from './components/Login.jsx';
import Registration from './components/Registration.jsx';
//import Grocery from './components/Grocery.jsx'; // normal import na krke hamlog lazy me dalenege

//lazy loading 
//code splitting
//dynamic import

const Grocery = lazy(() => import('./components/Grocery.jsx'))

const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <ProductCard />
      },

      {
        path: "/kid",
        element: <Kid />
      },
      {
        path: "/login",
        element: <Login/>
      },
      {
        path: "/register",
        element: <Registration/>
      },
      {
        path: "/women",
        element: <Women />
      },
      {
        path: "/men",
        element: <Men />
      },
      {
        path: "/about",
        element: <About />
      },
      {
        path: "/cart",
        element: <Cart />
      },

      {
        path: "/grocery",
        element: <Suspense fallback={<h1>Loading...</h1>}><Grocery /></Suspense>
      },
      {
        path: "/product/:productId",
        element: <ProductDetails />
      }

    ],
    errorElement: <Error />
  },

])


createRoot(document.getElementById('root')).render(

  <RouterProvider router={appRouter} />
)
