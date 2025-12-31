import React from 'react'

const Loading = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-green-50">
      {/* Spinner */}
      <div className="w-16 h-16 border-4 border-green-300 border-t-green-700 rounded-full animate-spin mb-6"></div>

      {/* Loading Text */}
      <p className="text-lg font-medium text-green-700">Loading...</p>
    </div>
  )
}

export default Loading
