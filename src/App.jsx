import { useState } from 'react'
import './App.css'
import { CartProvider } from './context/CartContext'
import { SearchProvider } from './context/searchContext'

import AppRoutes from './routes/AppRoutes'


function App() {

  return (
    <>
      <CartProvider>
        <SearchProvider>
       
            <AppRoutes />
       
        </SearchProvider>
      </CartProvider>

    </>
  )
}




export default App
