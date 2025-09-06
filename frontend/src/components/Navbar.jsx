import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { assets } from '../assets/assets'
import { MenuIcon, SearchIcon, XIcon } from 'lucide-react'
import { useClerk, UserButton, useUser } from '@clerk/clerk-react'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const { user } = useUser()
  const { openSignIn } = useClerk();

  return (
    <div className='  left-0  w-full flex items-center justify-between px-6 md:px-16 lg:px-36 py5 sticky top-0 z-50 bg-black text-white shadow-md'>
      <Link to='/' className='max-md:flex-1'>
        <img src={assets.logo} alt="" className='w-36 h-auto'/>
      </Link>

     <div
  className={`max-md:fixed max-md:inset-0 max-md:font-medium max-md:text-lg 
  z-50 flex flex-col md:flex-row items-center 
  max-md:justify-center gap-8 px-6 md:px-12 py-6 
  max-md:h-screen
  backdrop-blur-lg bg-black/70 md:bg-white/10  border-gray-300/20 
  shadow-xl overflow-hidden transition-[width] duration-300
  ${isOpen ? 'max-md:w-full' : 'max-md:w-0'}`}
>

  <XIcon
    className="md:hidden absolute top-6 right-6 w-7 h-7 cursor-pointer hover:rotate-90 transition duration-300"
    onClick={() => setIsOpen(false)}
  />

  {/* Nav Links */}
  <Link
    className="relative text-white md:text-gray-200 hover:text-orange-400 transition duration-300 after:absolute after:bottom-[-6px] after:left-0 after:w-0 after:h-[2px] after:bg-orange-400 hover:after:w-full after:transition-all after:duration-300"
    onClick={() => {
      scrollTo(0, 0);
      setIsOpen(false);
    }}
    to="/"
  >
    Home
  </Link>
  <Link
    className="relative text-white md:text-gray-200 hover:text-orange-400 transition duration-300 after:absolute after:bottom-[-6px] after:left-0 after:w-0 after:h-[2px] after:bg-orange-400 hover:after:w-full after:transition-all after:duration-300"
    onClick={() => {
      scrollTo(0, 0);
      setIsOpen(false);
    }}
    to="/movies"
  >
    Movies
  </Link>
  <Link
    className="relative text-white md:text-gray-200 hover:text-orange-400 transition duration-300 after:absolute after:bottom-[-6px] after:left-0 after:w-0 after:h-[2px] after:bg-orange-400 hover:after:w-full after:transition-all after:duration-300"
    onClick={() => {
      scrollTo(0, 0);
      setIsOpen(false);
    }}
    to="/"
  >
    Theaters
  </Link>
  <Link
    className="relative text-white md:text-gray-200 hover:text-orange-400 transition duration-300 after:absolute after:bottom-[-6px] after:left-0 after:w-0 after:h-[2px] after:bg-orange-400 hover:after:w-full after:transition-all after:duration-300"
    onClick={() => {
      scrollTo(0, 0);
      setIsOpen(false);
    }}
    to="/"
  >
    Releases
  </Link>
  <Link
    className="relative text-white md:text-gray-200 hover:text-orange-400 transition duration-300 after:absolute after:bottom-[-6px] after:left-0 after:w-0 after:h-[2px] after:bg-orange-400 hover:after:w-full after:transition-all after:duration-300"
    onClick={() => {
      scrollTo(0, 0);
      setIsOpen(false);
    }}
    to="/favourite"
  >
    Favourite
  </Link>
</div>


      <div className='flex items-center gap-8'>
        <SearchIcon className='max-md:hidden w-6 h-6 cursor-pointer' />
        {
          !user ? (
            <button
              onClick={openSignIn}
              className='px-4 py-1 sm:px-7 sm:py-2 bg-primary hover:bg-primary-dull transition rounded-full font-medium cursor-pointer'>
              Login
            </button>
          ) : (
            <UserButton />
          )
        }
      </div>

      <MenuIcon className='max-md:ml-4 md:hidden w-8 h-8 cursor-pointer' onClick={() => setIsOpen(!isOpen)} />
    </div>
  )
}

export default Navbar
