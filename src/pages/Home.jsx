import React from 'react';
import bgHome from '../assets/img/hero.jpg';
function Home() {
  return (
    <section id='home' className=' h-fit text-slate-100 bg-black flex py-32 px-2 max-sm:flex-col-reverse '>
      <div className='w-1/2 max-sm:mx-auto max-sm:w-fit'>
        <p className='text-7xl font-bold my-10'>
          Find Your Perfect Ride Today
        </p>
        <p className='text-2xl my-10'>
          over 1000+ New cars Available 
        </p>
        <p className='mb-11'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eos ut fugiat eaque error, ducimus, deserunt quam soluta dolore veniam, provident cum iste et. Libero ratione quis, deleniti exercitationem veritatis accusamus.</p>
        <a href="##" className='bg-orange-400 py-2 px-2 mr-5 rounded-md hover:bg-black border-orange-400 hover:border-solid border-2 duration-300'>Expolore More</a>
        <a href="##" className='py-2 px-2 border-orange-400 border-solid border-2 rounded-md hover:bg-orange-400 duration-300'>See Cars</a>
    </div>

      <div className='w-1/2 max-sm:w-11/12'>
        <img src={bgHome}   />
      </div>
    </section>
  )
}

export default Home