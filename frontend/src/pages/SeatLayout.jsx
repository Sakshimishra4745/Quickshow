import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { assets, dummyDateTimeData, dummyShowsData } from "../assets/assets";
import Loading from "../components/Loading";
import { ArrowRightIcon, ClockIcon } from "lucide-react";
import isTimeFormat from "../lib/isoTimeFormat";
import BlurCircle from "../components/BlurCircle";
import toast from "react-hot-toast";

const SeatLayout = () => {
  const groupRows = [["A", "B"], ["C", "D"], ["E", "F"], ["G", "H"], ["I", "J"]];
  const { id, date } = useParams();
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [selectedTime, setSelectedTime] = useState(null);
  const [show, setShow] = useState(null);
  const navigate = useNavigate();

  const getShow = async () => {
    const foundShow = dummyShowsData.find((show) => show._id === id);
    if (foundShow) {
      setShow({
        movie: foundShow,
        dateTime: dummyDateTimeData,
      });
    }
  };

  const handleSeatClick = (seatId) => {
    if (!selectedTime) {
      return toast.error("Please select time first");
    }

    if (!selectedSeats.includes(seatId) && selectedSeats.length >= 5) {
      return toast.error("You can only select 5 seats");
    }

    setSelectedSeats((prev) =>
      prev.includes(seatId)
        ? prev.filter((seat) => seat !== seatId)
        : [...prev, seatId]
    );
  };

  const renderSeats = (row, count = 9) => (
    <div key={row} className="flex gap-2 mt-2">
      <div className="flex flex-wrap items-center justify-center gap-2">
        {Array.from({ length: count }, (_, i) => {
          const seatId = `${row}${i + 1}`;
          const isSelected = selectedSeats.includes(seatId);
          return (
            <button
              key={seatId}
              onClick={() => handleSeatClick(seatId)}
              className={`h-9 w-9 flex items-center justify-center rounded-md border text-xs font-medium transition ${
                isSelected
                  ? "bg-red-500 text-white border-red-600"
                  : "bg-white text-gray-700 hover:bg-primary/10 border-primary/40"
              }`}
            >
              {seatId}
            </button>
          );
        })}
      </div>
    </div>
  );

  useEffect(() => {
    getShow();
  }, [id]);

  if (!show) {
    return <Loading />;
  }

  return (
    <div className="flex flex-col md:flex-row px-6 md:px-16 lg:px-32 py-10 gap-10">
      {/* Left side: timings */}
      <div className="w-64 bg-primary/10 border border-primary/20 rounded-xl py-6 h-max md:sticky md:top-20 shadow-md">
        <p className="text-lg font-semibold px-6">Available Timings</p>
        <div className="mt-5 space-y-2">
          {show.dateTime[date].map((item, index) => (
            <div
              key={index}
              onClick={() => setSelectedTime(item)}
              className={`flex items-center gap-2 px-6 py-2 rounded-md cursor-pointer transition ${
                selectedTime?.time === item.time
                  ? "bg-red-500 text-white shadow"
                  : "hover:bg-primary/20 text-gray-700"
              }`}
            >
              <ClockIcon className="w-4 h-4" />
              <p className="text-sm">{isTimeFormat(item.time)}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Right side: seat layout */}
      <div className="relative flex-1 flex flex-col items-center">
        <BlurCircle top="-100px" left="-100px" />
        <BlurCircle bottom="0" right="0" />

        <h1 className="text-2xl font-semibold mb-4">Select Your Seats</h1>
        <img
          src={assets.screenImage}
          alt="screen"
          srcSet=""
          className="w-full max-w-md"
        />
        <p className="text-gray-500 text-sm mb-6">SCREEN SIDE</p>

        {/* Front rows */}
        <div className="flex flex-col items-center mt-6 text-xs text-gray-600">
          <div className="grid grid-cols-1 gap-6">
            {groupRows[0].map((row) => renderSeats(row))}
          </div>
        </div>

        {/* Other rows */}
        <div className="grid grid-cols-2 gap-8 mt-10">
          {groupRows.slice(1).map((group, index) => (
            <div key={index} className="space-y-4">
              {group.map((row) => renderSeats(row))}
            </div>
          ))}
        </div>

        {/* Selected seats info */}
        <div className="mt-8 text-sm text-gray-700">
          {selectedSeats.length > 0 ? (
            <p>
              Selected Seats:{" "}
              <span className="font-semibold text-red-500">
                {selectedSeats.join(", ")}
              </span>
            </p>
          ) : (
            <p className="text-gray-400">No seats selected yet</p>
          )}
        </div>
        <button onClick={()=>navigate('/my-bookings')} className="flex items-center gap-1 mt-20 px-10 py-3 text-sm bg-red-500 hover:bg-primary-dull transistion rounded-full font-medium cursor-pointer active:scale-95">
          Proceed to Checkout
          <ArrowRightIcon strokeWidth={3} className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default SeatLayout;
