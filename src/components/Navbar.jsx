import { useState } from "react";

import NavbarMenue from "../mockData/data";
import { FaDumbbell } from "react-icons/fa";
import { MdMenu } from "react-icons/md";
import { CiSearch } from "react-icons/ci";
import { PiShoppingCartThin } from "react-icons/pi";

import ResponsiveMenue from "./ResponsiveMenue";
const Navbar = () => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <nav>
        <div className="container flex justify-between items-center py-8">
          {/* Logo Section  */}
          <div className="text-2xl flex items-center gap-2 font-bold uppercase">
            <p>
              <FaDumbbell />
            </p>
            <p>
              Coders
              <span className="text-secondary">Gym</span>
            </p>
          </div>
          {/* Menu Section  */}
          <div className="hidden md:block">
            <ul className="flex  gap-6 items-center text-gray-600">
              {NavbarMenue.map((item) => {
                return (
                  <li key={item.id}>
                    <a
                      className="inline-block py-1 px-3 hover:text-primary font-semibold"
                      href={item.link}
                    >
                      {item.title}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
          {/* Icone Section  */}
          <div className="flex items-center gap-4">
            <button
              className="text-2xl hover:bg-primary
         hover:text-white rounded-full
          p-2 duration-200"
            >
              <CiSearch />
            </button>
            <button
              className="text-2xl hover:bg-primary
         hover:text-white rounded-full
          p-2 duration-200"
            >
              <PiShoppingCartThin />
            </button>
            <button
              className="text-2xl hover:bg-primary
           text-primary border-2 border-primary px-6 py-2
         hover:text-white rounded-md
          p-2 duration-200 hidden md:block  "
            >
              Login
            </button>
          </div>
          {/* Mobile hamburger Menu Section  */}
          <div className="md:hidden">
            <MdMenu className="text-4xl" onClick={() => setOpen(!open)} />
            <ResponsiveMenue open={open} />
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
