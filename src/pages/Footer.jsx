// src/components/Footer.jsx
import React from "react";

const Footer = () => {
  return (
    <footer className="bg-zinc-800 text-gray-200 py-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-14">
        <div>
          <h2 className="text-xl font-bold mb-4">WheelsDeal</h2>
          <p className="text-sm leading-relaxed">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam autem
            ea alias labore voluptatem sed assumenda, ipsum maxime ratione ipsa?
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold mb-4">Pages Links</h2>
          <ul className="space-y-2">
            <li>
              <a href="#mission" className="hover:text-orange-400">
                About Us
              </a>
            </li>
            <li>
              <a href="#cars" className="hover:text-orange-400">
                Our Cars
              </a>
            </li>
            <li>
              <a href="#services" className="hover:text-orange-400">
                Services
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-bold mb-4">Used Cars for Sale</h2>
          <ul className="space-y-2">
            <li>
              <a href="##" className="hover:text-orange-400">
                Toyota Camry
              </a>
            </li>
            <li>
              <a href="##" className="hover:text-orange-400">
                Chevrolet Corvette
              </a>
            </li>
            <li>
              <a href="##" className="hover:text-orange-400">
                Volkswagen Golf
              </a>
            </li>
            <li>
              <a href="##" className="hover:text-orange-400">
                Nissan Rogue
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-bold mb-4">Learn More</h2>
          <ul className="space-y-2">
            <li>
              <a href="##" className="hover:text-orange-400">
                User-friendly
              </a>
            </li>
            <li>
              <a href="##" className="hover:text-orange-400">
                Search and Filters
              </a>
            </li>
            <li>
              <a href="##" className="hover:text-orange-400">
                Secure Payment
              </a>
            </li>
            <li>
              <a href="##" className="hover:text-orange-400">
                Geolocation Services
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-10 border-t border-gray-700 pt-6 text-center text-sm">
        © Copyright developed by
        <span className="font-semibold text-orange-400">
          {" "}
          champion programmers{" "}
        </span>
        | All rights reserved
      </div>

      <p className="font-serif mt-5 -mb-5 ">
        # by{" "}
        <a
          className="text-orange-400"
          href="
          https://firass-rachid.netlify.app/"
          target="_blank "
        >
          Firass Rachid
        </a>
        {" _ "}
        <a
          className="text-orange-400"
          href="https://api.whatsapp.com/send?phone=0963937898507"
          target="_blank"
        >
          whatsapp
        </a>
      </p>
    </footer>
  );
};

export default Footer;
