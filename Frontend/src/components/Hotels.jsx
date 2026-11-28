import React, { useEffect, useState } from 'react'
import api from 'axios'

const Hotels = () => {

  const [hotels, setHotels] = useState([]);

  async function fetchData() {
    try {
      const response = await api.get(
        "http://localhost:3000/api/hotel/allHotels"
      );

      if (response.status === 200) {
        console.log(response.data.hotels)
        setHotels(response.data.hotels);
      }

    } catch (err) {
      console.log(err);
    }
  }

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      {/* Package Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

        {hotels.map((hotel) => (

          <div
            key={hotel._id}
            className="relative h-64 rounded-xl overflow-hidden group cursor-pointer"
          >

            <img
              src={hotel.image}
              alt={hotel.name}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-black/30 flex items-end p-5">

              <h2 className="text-white text-2xl font-bold">
                {hotel.location}
              </h2>

            </div>

          </div>

        ))}

      </div>
    </>
  )
}

export default Hotels