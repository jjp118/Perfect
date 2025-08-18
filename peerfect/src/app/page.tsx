import oo17 from './img/IMG_0017.jpeg'
import Image from 'next/image'
import './css/home.css'
import { FaHeart } from "react-icons/fa";
import { Pacifico } from 'next/font/google';

const pacifico = Pacifico({
  weight: "400"
})

export default function Home() {
  return (
    <div className=" h-screen w-screen relative">
      <h1 className={`${pacifico.className} text-pink-400 text-8xl absolute top-5 left-1/2 -translate-x-1/2`}>Peerfect<FaHeart className='inline ml-5 relative bottom-1' /></h1>
      <div className="flex h-4/6 w-90 bg-white absolute left-5 top-18 rounded-xl justify-center items-center">
      <Image src={ oo17 } className='w-[95%] h-[97%] rounded-xl' alt=''/>
      
      </div>
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex justify-center items-center flex-col">
      <h2 className={`${pacifico.className} text-6xl text-pink-400`}>True Love Starts Here</h2>
      <button className='bg-pink-600 text-white w-4/5 h-10 rounded-2xl font-sans hover:bg-pink-300'>Get Started</button>
      <button className='bg-pink-300 text-white w-4/5 h-10 rounded-2xl font-sans mt-3'>Learn More</button>
      </div>
    </div>
  
  );
}
