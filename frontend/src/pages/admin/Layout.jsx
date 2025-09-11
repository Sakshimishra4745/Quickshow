import React from 'react'
import AdminNavbar from './AdminNavbar'
import AdminSidebar from './AdminSidebar'
import { Outlet } from 'react-router-dom'

const Layout = () => {
  return (
    <>
      {/* Top Navbar */}
      <AdminNavbar />

      {/* Sidebar + Content */}
      <div className="flex h-[calc(100vh-64px)]">
        {/* Sidebar */}
        <div className="w-60 border-r border-gray-300 ">
          <AdminSidebar />
        </div>

        {/* Main Content */}
        <div className="flex-1 px-4 py-6 md:px-10 overflow-y-auto">
          <Outlet />
        </div>
      </div>
    </>
  )
}

export default Layout
