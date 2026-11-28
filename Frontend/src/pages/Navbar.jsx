
import { useState } from 'react';
import { useNavigate } from 'react-router-dom'

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate()

  const handleRegisterClick = () => {
    navigate("/register")
  }

  return (
    <div className="w-full bg-[#111] text-white">

      {/* Main Navbar */}
      <div className="flex justify-between items-center p-3">

        {/* Logo */}
        <div>
          <img
            className="h-10 w-14 rounded-full object-cover"
            src="https://cdn.vectorstock.com/i/500p/95/51/travel-and-tourism-icons-vector-6209551.jpg"
            alt="Logo"
          />
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 items-center">

          <nav className="cursor-pointer hover:text-gray-400 transition-colors duration-150">
            Home
          </nav>

          <nav className="cursor-pointer hover:text-gray-400 transition-colors duration-150">
            Packages
          </nav>

          <nav className="cursor-pointer hover:text-gray-400 transition-colors duration-150">
            Hotels
          </nav>

          <nav className="cursor-pointer hover:text-gray-400 transition-colors duration-150">
            About Us
          </nav>

        </div>

        {/* Register Button */}
        <div className="hidden md:block">
          <button className="px-5 py-2 rounded-lg bg-white text-black hover:bg-[#333] hover:text-white transition-colors duration-150 hover:cursor-pointer active:scale-95"
            onClick={handleRegisterClick}
          >
              Register
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-2xl"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="flex flex-col gap-4 p-4 md:hidden border-t border-gray-700">

          <nav>Home</nav>
          <nav>Packages</nav>
          <nav>Hotels</nav>
          <nav>About Us</nav>

          <button className="w-full rounded-lg bg-white text-black py-2 hover:bg-[#333] hover:text-white transition-colors duration-150 hover:cursor-pointer active:scale-95"
          onClick={handleRegisterClick}
          >
              Register
          </button>

        </div>
      )}

    </div>
  );
}

export default Navbar;
