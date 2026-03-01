import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {Routes,Route} from "react-router-dom"
import Home from './pages/Home.jsx'
import Auth from "./pages/Auth.jsx"
import Checkout from './pages/Checkout.jsx'
import Navbar from './components/Navbar.jsx'
import AuthProvider from './context/AuthContext.jsx'
import ProductDetails from './pages/ProductDetails.jsx'
import CartProvider from './context/CartContext.jsx'
function App() {


  return (
    <>
     <AuthProvider>
    <CartProvider>
     
        <div className='app'>
          <Navbar/>
      <Routes>
        <Route path="/" element= {<Home/>}></Route>
        <Route path="/auth" element={<Auth/>}></Route>
        <Route path="/checkout" element={<Checkout/>}></Route>
        <Route path="/products/:id" element={<ProductDetails/>}></Route>
      </Routes>
        </div>
        </CartProvider>
        </AuthProvider>
       
    </>
  )
}

export default App
