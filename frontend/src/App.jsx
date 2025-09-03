import React from 'react'
import Navbar from './components/Navbar'
import { Route,Routes,useLocation } from 'react-router-dom'
import Home from './pages/Home'
import MovieDetail from './pages/MovieDetail'
import SeatLayout from './pages/SeatLayout'
import Mybookings from './pages/Mybookings'
import Favorite from './pages/Favorite'
import Movies from './pages/Movies'
import{Toaster} from 'react-hot-toast'
import Footer from './components/Footer'


const App = () => {
  const isAdminRoute = useLocation().pathname.startsWith('/admin')
  return (
   <>
   <Toaster/>
   {!isAdminRoute&&<Navbar/>}
   <Routes>
<Route path ='/' element ={(
  <div>
    <Home/>
  </div>
  
)}


/>
<Route path ='/movies' element ={(
  <div>
    <Movies/>
  </div>
  
)}


/>
<Route path ='/movies/:id' element ={(
  <div>
    <MovieDetail/>
  </div>
  
)}


/>
<Route path ='/movies/:id/:date' element ={(
  <div>
    <SeatLayout/>
  </div>
  
)}


/>
<Route path ='/my-bookings' element ={(
  <div>
<Mybookings/>
  </div>
  
)}


/>

<Route path ='/favourite' element ={(
  <div>
 <Favorite/>
  </div>
  
)}


/>

   </Routes>

   {!isAdminRoute&&<Footer/>}
   </>
  )
}

export default App
