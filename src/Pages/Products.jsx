import React, { useContext } from 'react'
import { ProContext } from '../Context/ProductDataContext'
import { Link } from 'react-router-dom'

const Products = () => {
  const data = useContext(ProContext)

  return (
    <div className="min-h-screen bg-black text-white px-6 py-10">
       <h1 className="text-3xl font-bold mb-8 text-center">
        Our Products
      </h1>
      <div className="flex flex-wrap gap-5 justify-center">
        {data.map((elem, idx) => (
          <Link to={`/product/${elem.id}`}
          key={idx}>
            <div
              className="w-64 bg-zinc-800 rounded-xl p-4
                         transition-all duration-300
                         hover:scale-105 hover:bg-zinc-700
                         hover:shadow-lg hover:shadow-zinc-900"
            >
              {/* Image */}
              <div className="w-full h-44 flex items-center justify-center bg-zinc-900 rounded-lg">
                <img
                  src={elem.image}
                  alt={elem.title}
                  className="h-36 object-contain"
                />
              </div>

              {/* Title */}
              <h2 className="mt-3 text-sm font-medium text-center line-clamp-2">
                {elem.title}
              </h2>
            </div>
          </Link>
        ))}
      </div>

    </div>
  )
}

export default Products
