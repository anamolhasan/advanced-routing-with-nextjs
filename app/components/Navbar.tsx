import Link from 'next/link'
import React from 'react'

const Navbar = () => {
  return (
    <header className="bg-green-700 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="text-2xl font-extrabold tracking-wide hover:text-green-200 transition"
        >
          My Dashboard
        </Link>

        {/* Menu */}
        <nav>
          <ul className="flex gap-6 text-lg">
            <li>
              <Link
                href="/"
                className="hover:text-green-200 transition"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/dashboard"
                className="hover:text-green-200 transition"
              >
                Dashboard
              </Link>
            </li>
            <li>
              <Link
                href="/dashboard/reports"
                className="hover:text-green-200 transition"
              >
                Reports
              </Link>
            </li>
            <li>
              <Link
                href="/dashboard/overview"
                className="hover:text-green-200 transition"
              >
                Overview
              </Link>
            </li>
            <li>
              <Link
                href="/dashboard/settings"
                className="hover:text-green-200 transition"
              >
                Settings
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
