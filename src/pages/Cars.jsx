import React from "react";
import Car1 from "../assets/img/car1.png";
import Car2 from "../assets/img/car2.png";
import Car3 from "../assets/img/car3.png";
import Car4 from "../assets/img/car4.png";
import Car5 from "../assets/img/car5.png";
import Car6 from "../assets/img/car6.png";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

function Cars() {
  const cars = [
    {
      id: 0,
      img: Car1,
      name: "Cadillac Escalade",
      price: "22,440",
    },
    {
      id: 1,
      img: Car2,
      name: "BMW 3 Series",
      price: "54,890",
    },
    {
      id: 2,
      img: Car3,
      name: "Mercedes",
      price: "75,890",
    },
    {
      id: 3,
      img: Car4,
      name: "BMW 7 Series",
      price: "55,789",
    },
    {
      id: 4,
      img: Car5,
      name: "Mercedes-Benz",
      price: "95,776",
    },
    {
      id: 5,
      img: Car6,
      name: "Range Rover",
      price: "88,450",
    },
  ];

  return (
    <section id="cars" className="py-14">
      <div className="text-center mb-10">
        <p className="text-5xl font-bold">
          Featured <span className="text-orange-400">Cars</span>
        </p>
        <p className="text-xl mt-4">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sint,
          reprehenderit quidem.
        </p>
      </div>

      <Swiper
        modules={[Autoplay]}
        spaceBetween={20}
        slidesPerView={3}
        loop={true}
        speed={800}
        autoplay={{
          delay: 1000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        breakpoints={{
          450: { slidesPerView: 1 },
          550: { slidesPerView: 2 },
          950: { slidesPerView: 3 },
        }}
      >
        {cars.map((car) => (
          <SwiperSlide key={car.id}>
            <div className="border-gray-400 border-2 rounded-md flex flex-col justify-between p-4 bg-slate-200 hover:scale-75 duration-300 ">
              <img src={car.img} alt={car.name} />
              <div className="text-center mt-4">
                <p className="text-orange-400">{car.name}</p>
                <p>Starting at {car.price}</p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}

export default Cars;
