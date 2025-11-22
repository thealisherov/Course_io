import React from 'react'
import { useSelector } from 'react-redux';
import { useParams } from 'react-router-dom'

const ProductView = () => {
  
  const {id} = useParams();
  const {products } = useSelector((state)=>state.products);
  const product = products.find((product)=>product.id == id);

  if (!product) return <div className='text-4xl text-red-600 font-bold text-center min-h-[70vh]'>
<p className='mt-[200px]'>Sorry this products not found</p>
  </div>
  
  return (
      <div className="container mx-auto py-10 w-[400px] m-auto min-h-[80vh]">
      <h1 className="text-3xl font-bold mb-3">{product.title}</h1>

      <img
        src={product.thumbnail}
        alt={product.title}
        className="w-72 h-72 object-cover rounded-lg mb-4"
      />

      <p className="text-xl text-green-600 font-bold">${product.price}</p>
      <p className="text-gray-500 capitalize">{product.category}</p>
  <p>{product.description}</p>

    </div>
  )
}

export default ProductView