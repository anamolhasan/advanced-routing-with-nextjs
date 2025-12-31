import React from 'react'
import Link from 'next/link'

const Footer = () => {
  return (
    <footer className="bg-green-700 text-white py-8 mt-12">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
        
        {/* Left */}
        <p className="text-center md:text-left text-sm text-gray-200">
          &copy; {new Date().getFullYear()} Bike Sharing. All rights reserved.
        </p>

        {/* Right Links */}
        <div className="flex gap-6 mt-4 md:mt-0">
          <Link href="/" className="hover:text-green-300 transition">
            Home
          </Link>
          <Link href="/about" className="hover:text-green-300 transition">
            About
          </Link>
          <Link href="/contact" className="hover:text-green-300 transition">
            Contact
          </Link>
          <Link href="/blog" className="hover:text-green-300 transition">
            Blog
          </Link>
        </div>
      </div>
    </footer>
  )
}

export default Footer
