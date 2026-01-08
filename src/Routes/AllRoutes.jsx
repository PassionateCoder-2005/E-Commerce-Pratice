import React from 'react'
import { Route, Routes } from 'react-router-dom'
import HomePage from '../Pages/HomePage'
import Products from '../Pages/Products'
import ProDets from '../Pages/ProDets'

const AllRoutes = () => {
  return (
    <div>
        <Routes>
            <Route path='/' element={<HomePage/>}/>
            <Route path='/product' element={<Products/>}/>
            <Route path='/product/:id' element={<ProDets/>}/>
        </Routes>
    </div>
  )
}

export default AllRoutes