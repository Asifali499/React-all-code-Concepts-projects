import React from 'react'

function Card() {
  return (
    <div className="w-80 bg-white rounded-2xl shadow-xl overflow-hidden hover:scale-105 transition duration-300">
      <img
        src="https://images.unsplash.com/photo-1506744038136-46273834b3fb"
        alt="Card"
        className="w-full h-48 object-cover"
      />

      <div className="p-6">
        <h2 className="text-2xl font-bold text-slate-800">
          React & Tailwind
        </h2>

        <p className="text-slate-600 mt-2">
          Build modern and responsive user interfaces with React and Tailwind CSS.
        </p>

        <button className="mt-5 px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
          Learn More
        </button>
      </div>
    </div>
  )
}

export default Card