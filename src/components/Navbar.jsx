import React from 'react'

const Navbar = ({ onReportClick }) => {
  return (
    <nav className="bg-white shadow-lg rounded-2xl p-6 mb-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          {/* Logo/Icon */}
          <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-3 rounded-xl">
            <svg 
              className="w-6 h-6 text-white" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" 
              />
            </svg>
          </div>
          
          {/* Title */}
          <div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              ReClaim
            </h1>
            <p className="text-xs text-gray-500 font-medium">Campus Lost & Found items</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-3">
        
          <button
            onClick={onReportClick}
            className="px-5 py-2.5 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-lg hover:shadow-lg hover:scale-105 transition-all duration-200"
          >
            Report Item
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar