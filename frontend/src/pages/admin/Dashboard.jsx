import { ChartLineIcon, CircleDollarSignIcon, PlayCircleIcon, StarIcon } from 'lucide-react';
import React, { useState, useEffect } from 'react';
import { dummyDashboardData } from '../../assets/assets';
import Loading from '../../components/Loading';
import Title from '../../components/Title';
import BlurCircle from '../../components/BlurCircle';
import { dateFormat } from '../../lib/dateFormat';

const Dashboard = () => {
  const currency = import.meta.env.VITE_CURRENCY;
  const [dashboarddata, setDashboardData] = useState({
    totalBookings: 0,
    totalRevenue: 0,
    activeShows: [],
    totaluser: 0,
  });
  const [loading, setLoading] = useState(true);

  const dashboardCards = [
    { title: "Total Bookings", value: dashboarddata.totalBookings || "0", icon: ChartLineIcon },
    { title: "Total Revenue", value: `${currency} ${dashboarddata.totalRevenue || "0"}`, icon: CircleDollarSignIcon },
    { title: "Active Shows", value: dashboarddata.activeShows.length || "0", icon: PlayCircleIcon },
    { title: "Total Users", value: dashboarddata.totaluser || "0", icon: ChartLineIcon },
  ];

  const fetchDashboardData = async () => {
    setDashboardData(dummyDashboardData); // Replace with API call
    setLoading(false);
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  if (loading) return <Loading />;

  return (
    <div className="pt-0 px-4">
      {/* Title */}
      <Title text1="Admin" text2="Dashboard" />

      {/* Dashboard Cards */}
      <div className="flex flex-wrap gap-4 w-full mt-6 relative">
        <BlurCircle top="-100px" left="0" />
        <div className="relative flex flex-wrap gap-4 w-full">
          {dashboardCards.map((card, index) => (
            <div
              key={index}
              className="flex items-center justify-between px-6 py-4 bg-primary/10 border border-primary/20 
                         rounded-xl max-w-[250px] w-full shadow-md hover:shadow-lg transition"
            >
              <div>
                <h1 className="text-sm text-gray-600">{card.title}</h1>
                <p className="text-2xl font-semibold mt-1">{card.value}</p>
              </div>
              <card.icon className="w-8 h-8 text-primary" />
            </div>
          ))}
        </div>
      </div>

      {/* Active Shows */}
      <p className="mt-10 text-lg font-medium">Active Shows</p>
      <div className="relative flex flex-wrap gap-6 mt-4 max-w-6xl">
        <BlurCircle top="100px" left="-10%" />
        {dashboarddata.activeShows.map((show) => (
          <div
            key={show._id}
            className="w-56 rounded-lg overflow-hidden bg-primary/10 border border-primary/20 
                       hover:-translate-y-1 transition duration-300 shadow-sm"
          >
            <img
              src={show.movie.poster_path}
              alt={show.movie.title}
              className="h-60 w-full object-cover"
            />
            <div className="p-3">
              <p className="font-medium truncate">{show.movie.title}</p>
              <div className="flex items-center justify-between mt-2">
                <p className="text-sm font-medium">{currency}{show.showPrice}</p>
                <div className="flex items-center gap-1">
                  <StarIcon className="w-4 h-4 text-yellow-500" />
                  <span className="text-sm">{show.movie.vote_average.toFixed(1)}</span>
                </div>
              </div>
              <p className="text-xs text-gray-500 mt-1">{dateFormat(show.showDateTime)}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
