import React from 'react'
import News1 from "../assets/img/news1.jpg"
import News2 from "../assets/img/news2.jpg"
import News3 from "../assets/img/news3.jpg"
import News4 from "../assets/img/news4.jpg"
import News5 from "../assets/img/news5.jpg"
import News6 from "../assets/img/news6.jpg"
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
function News() {
    const newsData = [
    {
      id: 0,
      img: News1,
      desc: "Toyota touts internal combustion engine potential, even in EV age",
    },
    {
      id: 1,
      img: News2,
      desc: "BMW Group India clocks best-ever annual sales in 2023, leads luxury electric car segment",
    },
    {
      id: 2,
      img: News3,
      desc: "MG Astor 2024 launched in India, price starts at Rs 9.98 lakh",
    },
    {
      id: 3,
      img: News4,
      desc: "Kia Sonet facelift launched in India at Rs 7.99 lakh, Tata Nexon & Maruti Suzuki."
    },
    {
      id: 4,
      img: News5,
      desc: "First Shift: New-vehicle inventory reaches 3-year high",
    },
    {
      id: 5,
      img: News6,
      desc: "JLR India sales rise 74% in Q3 on robust demand for Range Rover, Range Rover Velar, Defender",
    },
  ];
  return (
    <section id='news' className='pb-16'>
      <div className="text-center my-11">
         <p className="text-5xl font-bold">
          Cars <span className="text-orange-400">News & Advices</span>
        </p>
        <p className="">Lorem ipsum dolor sit amet consectetur adipisicing elit. Nobis, fugiat expedita! A expedita ex aliquam!</p>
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
          558: { slidesPerView: 2 },
          950: { slidesPerView: 3 },
        }}
      >

      {newsData.map((news)=>{
        return(
          <SwiperSlide key={news.id}>
          <div className="border-gray-500 border-2 rounded-lg flex flex-col justify-between pb-4 hover:scale-75 duration-300">
            <img src={news.img} className='rounded-t-md' />
            <p>{news.desc}</p>
          </div>
          </SwiperSlide>
        )
      })}
     
     </Swiper>
    </section>
  )
}

export default News