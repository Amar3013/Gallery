import React from 'react'

const Card = ({ elem }) => {
    let idx = elem.id
    return (
    <div className="bg-black-400 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition">

      <img
        src={elem.download_url}
        alt=""
        className="w-full h-56 object-cover"
      />

      <div className="p-4">
        <h2 className="font-semibold text-gray-800">
          {elem.author}
        </h2>

        <p className="text-sm text-gray-500 mt-1">
          
          ID: {Number(idx)+1}
        </p>
      </div>

    </div>
  )
}

export default Card
