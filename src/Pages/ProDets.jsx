import React, { useContext } from 'react'
import { useParams } from 'react-router-dom'
import { ProContext } from '../Context/ProductDataContext'

const ProDets = () => {
    let data=useContext(ProContext)
    let {id}=useParams()
    let selectedProduct=data.find((elem)=>elem.id===Number(id))

  return (
    <div className='h-screen bg-black text-white' >
        {selectedProduct? <div className="a min-h-screen flex items-center justify-center px-6">
    
    <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 gap-10
                    bg-zinc-900 rounded-3xl p-8
                    shadow-2xl shadow-blue-500/10">

      {/* Image Section */}
      <div className="flex items-center justify-center bg-black rounded-2xl p-6">
        <img
          src={selectedProduct.image}
          alt={selectedProduct.title}
          className="h-96 object-contain transition-transform duration-300 hover:scale-105"
        />
      </div>

      {/* Content Section */}
      <div className="flex flex-col justify-center">
        <h1 className="text-3xl md:text-4xl font-bold leading-tight">
          {selectedProduct.title}
        </h1>

        <div className="mt-6 flex items-center gap-4">
          <span className="text-4xl font-extrabold text-green-400">
            ${selectedProduct.price}
          </span>
          <span className="text-sm text-zinc-400 line-through">
            ${selectedProduct.price + 50}
          </span>
        </div>

        <p className="mt-6 text-zinc-400 leading-relaxed">
          Premium quality product with modern design and smooth performance.
          Perfect choice for daily use and long-term durability.
        </p>

        <button
          className="mt-10 w-fit px-10 py-4 rounded-full
                     bg-gradient-to-r from-blue-500 to-blue-700
                     font-semibold text-lg
                     transition-all duration-300
                     hover:scale-105 hover:shadow-xl hover:shadow-blue-500/40
                     active:scale-95"
        >
          Add to Cart
        </button>
      </div>

    </div>
  </div>: <div className="flex items-center justify-center h-full w-full">
      <div className="relative w-20 h-20">
        <div className="absolute inset-0 rounded-full border-4 border-blue-500/20"></div>
        <div className="absolute inset-0 rounded-full border-4 border-blue-500 border-t-transparent animate-spin"></div>
      </div>
    </div>}
    </div>
  )
}

export default ProDets