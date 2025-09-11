import React from 'react'
import Navbar from './components/Navbar'
import { Route, Routes, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import MovieDetail from './pages/MovieDetail'
import SeatLayout from './pages/SeatLayout'
import Mybookings from './pages/Mybookings'
import Favorite from './pages/Favorite'
import Movies from './pages/Movies'
import { Toaster } from 'react-hot-toast'
import Footer from './components/Footer'
import Dashboard from './pages/admin/Dashboard'
import ListShows from './pages/admin/ListShows'
import Layout from './pages/admin/Layout'
import ListBooking from './pages/admin/ListBooking'
import AddShows from './pages/admin/AddShows'



const App = () => {
  const isAdminRoute = useLocation().pathname.startsWith('/admin')
  return (
    <>
      <Toaster />
      {!isAdminRoute && <Navbar />}
      <Routes>
        <Route path='/' element={(
          <div>
            <Home />
          </div>

        )}


        />
        <Route path='/movies' element={(
          <div>
            <Movies />
          </div>

        )}


        />
        <Route path='/movies/:id' element={(
          <div>
            <MovieDetail />
          </div>

        )}


        />
        <Route path='/movies/:id/:date' element={(
          <div>
            <SeatLayout />
          </div>

        )}


        />
        <Route path='/my-bookings' element={(
          <div>
            <Mybookings />
          </div>

        )}


        />

        <Route path='/favourite' element={(
          <div>
            <Favorite />
          </div>

        )}


        />
        <Route path='/admin/*' element={<Layout />} > <Route index element={<Dashboard />} />
          <Route path="add-shows" element={<AddShows />} />

          <Route path="list-shows" element={<ListShows />} />
          <Route path="list-bookings" element={<ListBooking />} />



        </Route>

      </Routes>


      {!isAdminRoute && <Footer />}
    </>
  )
}

export default App
