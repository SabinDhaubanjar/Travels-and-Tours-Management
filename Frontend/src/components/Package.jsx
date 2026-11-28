import React, { useEffect, useState } from 'react'
import api from 'axios'

const Destination = () => {

  const [destinations, setDestinations] = useState([]);

  async function fetchData() {
    try {
      const response = await api.get(
        "http://localhost:3000/api/package/allPackages"
      );

      if (response.status === 200) {
        console.log(response.data.packages)
        setDestinations(response.data.packages);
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
      {/* Destination Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

        {destinations.map((destination) => (

          <div
            key={destination._id}
            className="relative h-64 rounded-xl overflow-hidden group cursor-pointer"
          >

            <img
              src={destination.image}
              alt={destination.name}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-black/30 flex items-end p-5">

              <h2 className="text-white text-2xl font-bold">
                {destination.destination}
              </h2>

            </div>

          </div>

        ))}

      </div>
    </>
  )
}

export default Destination