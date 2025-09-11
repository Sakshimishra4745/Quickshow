import React, { useState } from 'react'
import { dummyBookingData, dummyShowsData } from '../../assets/assets';
import Loading from '../../components/Loading';
import { useEffect } from 'react';
import Title from '../../components/Title';
import { dateFormat } from '../../lib/dateFormat';



const ListShows = () => {
  const currency = import.meta.env.VITE_CURRENCY
  const[shows,setShows] = useState([]);
  const[loading,setLoading] = useState(true);
  const[bookings,setBookings] = useState([]);

  const getAllShows = async()=>{
    try{
      setShows([{
        movie:dummyShowsData[0],
        showDateTime :"2025-06-30T02:30:00.00Z",
        showPrice:59,
        occupiedSeats:{
          A1:"user_1",
          B1:"user_2",
          C1:"user_3"
        }
      }])
        setBookings([
      {
        user: { name: "Sakshi Mishra" },
        show: {
          movie: dummyBookingData[0],
          showDateTime: "2025-06-30T02:30:00.00Z",
        },
        seats: ["A1", "B1"],  
        amount: 59 * 2
      },
      {
        user: { name: "Amit Kumar" },
        show: {
          movie: dummyBookingData[1],
          showDateTime: "2025-07-01T06:30:00.00Z",
        },
        seats: ["C1"],
        amount: 59 * 1
      }
    ]);
      setLoading(false);

    }catch(error){
      console.error(error);
    }
  }
  useEffect(() => {
getAllShows();
  
    
  }, []);
  
  return ! loading ? (
    <div>
      <Title text1="list" text2="shows"/>
      <div className='max-w-4xl mt-6 overflow-x-auto'>
        <table className='w-full border-collapse rounded-md overflow-hidden text-nowrap'>
          <thead className='text-sm font-light'>{
            bookings.map((item,index)=>(
<tr key={index} className='border-b border-primary/20 bg-primary/5 even:bg-primary/10'>
<td className='p-2 min-w-45 pl-5'>{item.user.name}</td>
<td className='p-2'>{item.show.movie.title}</td>
<td className='p-2'>{dateFormat(item.show.showDateTime)}</td>
<td className='p-2'>{currency}{item.amount}</td>

</tr>
            ))}
           <tr className='bg-primary/20 text-left tect-white'>
              <th className='p-2 font-mediu, pl-5'>"User Name"</th>
              <th className='p-2 font-mediu'>Movie Name</th>
              <th className='p-2 font-mediu'>show Time</th>
              <th className='p-2 font-mediu'>Seats</th>
              <th className='p-2 font-mediu'>Amount</th>


            </tr>
          </thead>
          <tbody className='text-sm font-light'>
            {shows.map((show,index)=>(
              <tr key ={index} className='border-b border-primary/10 bg-primary/5 even:bg-primary/10'>
<td className='p-2 min-w-45 pl-5'>{show.movie.title}</td>
<td className='p-2'>{dateFormat(show.showDateTime)}</td>
<td className='p-2'>{currency}{Object.keys(show.occupiedSeats).length*show.showPrice}</td>


              </tr>

            ))}

          </tbody>
        </table>

      </div>
    </div>
  ):<Loading/>
}

export default ListShows
