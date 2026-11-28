import Hotels from "../components/Hotels"
import Destination from "../components/Package"


const Hero = () => {

  return (
    <div className="p-3 md:p-6">

      <div className="text-3xl sm:text-5xl md:text-6xl font-bold py-2">
        NEVER STOP EXPLORING
      </div>

      <div className="text-base md:text-xl text-gray-400 py-2 max-w-3xl">
        Whether you're dreaming of a relaxing vacation,
        an adrenaline-fueled adventure, or a cultural
        immersion, we've got you covered.
      </div>

      <div className="text-lg font-bold py-4">
        Popular Packages
      </div>

      <Destination />

      <div className="text-lg font-bold py-4">
        Popular Hotels
      </div>

      <Hotels />


    </div>
  )
}

export default Hero
