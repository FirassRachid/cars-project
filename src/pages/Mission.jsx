import React from 'react';
import Mimg from '../assets/img/mission.jpg';
function Mission() {
  return (
    <section id='mission' className='py-10'>
      <p className='text-5xl font-bold text-center my-5'>Our <span className='text-orange-400'>Mission</span> </p>
      <div className="p-4 lg:flex gap-8 ">
        <div className='mx-auto md:w-5/6 lg:w-5/6 my-auto'>
          <img src={Mimg} className="rounded-lg " />
        </div>
        <div className='basis-11/12'>
          <p className='text-orange-400 text-3xl font-bold mt-8 lg:mt-0'>To Creat a community where every journey is extrordinary</p>
          <p className='text-3xl font-bold my-5'>Empower individuals to achieve sustainable mobility soultions and inspire a positive impact on the environment</p>
          <p className="my-7 text-lg">Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque.</p>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sapiente commodi cum perferendis mollitia est quod unde veniam velit exercitationem adipisci soluta, illum temporibus possimus, vero repellendus voluptatem accusamus natus delectus quae iure ratione voluptates! Necessitatibus corrupti iusto vitae quod perferendis.</p>
        </div>
      </div>
    </section>
  )
}

export default Mission