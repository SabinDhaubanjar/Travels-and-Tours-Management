
import React from "react";

import {
  MapPin,
  Phone,
  Mail,
  Clock,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#111] text-gray-300">

      <div className="max-w-7xl mx-auto px-6 py-14">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Column 1: Website Logo and Description */}
          <div>
            <h2 className="text-3xl font-bold text-white mb-4">
              Travel<span className="text-orange-500">Mate</span>
            </h2>

            <p className="text-gray-400 leading-7 mb-6">
              Discover beautiful destinations, explore new cultures,
              and create unforgettable memories with TravelMate.
              Your journey, our passion.
            </p>

            {/* Social Media Icons */}
            <div className="flex items-center gap-5">

              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="hover:text-orange-500 transition duration-300"
              >
                <FaFacebookF size={20} />
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="hover:text-orange-500 transition duration-300"
              >
                <FaInstagram size={20} />
              </a>

              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Twitter"
                className="hover:text-orange-500 transition duration-300"
              >
                <FaTwitter size={20} />
              </a>

              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="hover:text-orange-500 transition duration-300"
              >
                <FaYoutube size={20} />
              </a>

            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-6">
              Quick Links
            </h3>

            <ul className="space-y-3">

              {[
                "Home",
                "About Us",
                "Destinations",
                "Tour Packages",
                "Hotels",
                "Contact Us",
              ].map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-orange-500 transition duration-300"
                  >
                    {link}
                  </a>
                </li>
              ))}

            </ul>
          </div>

          {/* Column 3: Our Services */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-6">
              Our Services
            </h3>

            <ul className="space-y-3">

              {[
                "Tour Packages",
                "Hotel Booking",
                "Travel Planning",
                "Destination Guides",
                "Booking Management",
              ].map((service) => (
                <li key={service}>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-orange-500 transition duration-300"
                  >
                    {service}
                  </a>
                </li>
              ))}

            </ul>
          </div>

          {/* Column 4: Contact Information */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-6">
              Contact Information
            </h3>

            <ul className="space-y-5">

              <li className="flex items-start gap-3">
                <MapPin
                  size={20}
                  className="text-orange-500 shrink-0"
                />
                <span className="text-gray-400">
                  Kathmandu, Nepal
                </span>
              </li>

              <li className="flex items-center gap-3">
                <Phone
                  size={20}
                  className="text-orange-500 shrink-0"
                />
                <span className="text-gray-400">
                  +977-XXXXXXXXXX
                </span>
              </li>

              <li className="flex items-center gap-3">
                <Mail
                  size={20}
                  className="text-orange-500 shrink-0"
                />
                <span className="text-gray-400">
                  info@travelmate.com
                </span>
              </li>

              <li className="flex items-center gap-3">
                <Clock
                  size={20}
                  className="text-orange-500 shrink-0"
                />
                <span className="text-gray-400">
                  Sunday – Friday
                </span>
              </li>

            </ul>
          </div>

        </div>

        {/* Bottom Copyright Section */}
        <div className="border-t border-gray-800 mt-12 pt-6">

          <div className="flex flex-col md:flex-row justify-between items-center gap-4">

            <p className="text-sm text-gray-500">
              © {new Date().getFullYear()} TravelMate. All rights reserved.
            </p>

            <p className="text-sm text-gray-500">
              Made with ❤️ for travelers.
            </p>

          </div>

        </div>

      </div>

    </footer>
  );
};

export default Footer;
