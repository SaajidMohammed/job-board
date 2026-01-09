import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='border-b border-gray-100 bg-white sticky top-0 z-50'>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-6">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to='/' className='text-2xl font-bold text-blue-600 tracking-light'>
            Job <span className="text-gray-900">Board</span>
          </Link>
          {/* Navigation Links */}
          <div className="hidden md:flex space-x-8 items-center">
            <Link to='/jobs' className='text-gray-600 hover:text-blue-600 font-medium transition'>
              Find Jobs
            </Link>
            <Link to='/dashboard' className='text-gray-600 hover:text-blue-600 font-medium transition'>
              Dashboard
            </Link>
            <Link to='/post-job' className='bg-blue-600 text-white px-5 py-2 rounded-lg font-medium hover bg:blue-700 transition shadow-sm'>
              Post a Job
            </Link>
          </div>
          {/* Mobile Menu Icon */}
          <div className="md:hidden text-gray-600">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Navbar
