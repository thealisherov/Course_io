import React from 'react'
import image from '../assets/image1.png'

const Home = () => {
  return (
    <div className="relative h-[65vh] w-full mt-[5px]">

      {/* Background Image */}
      <img 
        src={image} 
        className="w-full h-full object-cover opacity-80"
        alt="image"
      />

      {/* Text Overlay */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center text-white px-4">
        <h1 className="text-4xl font-bold mb-3 drop-shadow-lg">
          Purchase best price devices every day
        </h1>

        <p className="text-lg opacity-90">
          Get the latest gadgets with affordable prices and fast delivery
        </p>
      </div>
    </div>
  )
}

export default Home;
