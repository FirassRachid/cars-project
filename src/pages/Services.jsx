import React from "react";
import { SiWebmoney } from "react-icons/si";
import { FaUsers, FaShippingFast, FaUser } from "react-icons/fa";
function Services() {
  const chooses = [
    {
      id: 0,
      icon: <SiWebmoney />,
      title: "Financing Options",
      text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Numquam iure, necessitatibus modi sint exercitationem aspernatur sapiente vitae sed animi, itaque perspiciatis adipisci laborum accusantium cupiditate.",
    },
    {
      id: 1,
      icon: <FaUsers />,
      title: "Satisfied Customers",
      text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Numquam iure, necessitatibus modi sint exercitationem aspernatur sapiente vitae sed animi, itaque perspiciatis adipisci laborum accusantium cupiditate.",
    },
    {
      id: 2,
      icon: <FaShippingFast />,
      title: "Fast & Easy Booking",
      text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Numquam iure, necessitatibus modi sint exercitationem aspernatur sapiente vitae sed animi, itaque perspiciatis adipisci laborum accusantium cupiditate .",
    },
  ];
  return (
    <section id="services" className="py-11">
      <div className="text-center mb-10">
        <p className="text-5xl font-bold">
          Why Choose <span className="text-orange-400">WheelsDeal ?</span>
        </p>
        <p className="text-xl mt-4">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sint,
          reprehenderit quidem.
        </p>
      </div>

      <div className="flex gap-4 px-4 max-sm:flex-col">
        {chooses.map((choose) => {
          return (
            <>
              <div className=" bg-slate-200 border-gray-400 border-2 rounded-md flex flex-col text-center px-4 py-4 hover:bg-zinc-800 hover:text-slate-100 duration-300 ">
                <p className="text-green-500 mx-auto text-4xl ">{choose.icon}</p>
                <p className="text-orange-400 text-2xl my-2 ">{choose.title}</p>
                <p className="">{choose.text}</p>
              </div>
            </>
          );
        })}
      </div>
    </section>
  );
}

export default Services;
