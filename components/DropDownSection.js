import { FaArrowRight } from 'react-icons/fa';
import { rambla } from '@/pages';
import img1 from '../public/assets/step-image/negotiation_6597574.webp'
import img2 from '../public/assets/step-image/shipping-truck_10266709.webp'
import img3 from '../public/assets/step-image/route_8170627.webp'
import Image from 'next/image';

export default function DropDownSection() {
    return (
        <div className='text-black pt-16 px-6 md:px-10 lg:px-32 hidden lg:block'>

            <div className='grid  lg:grid-cols-3 gap-8'>
                <div className='flex lg:justify-center items-center font-bold text-2xl'>
                    <span className='bg-blue-700 text-white p-5 rounded-full w-12 h-12 flex justify-center items-center'>1</span>
                    <span className={`${rambla.className} px-4 text-gray-800`}>Get a quote and book your order</span>
                    <FaArrowRight className='text-blue-700 hidden lg:block ms-6' />
                </div>
                <Image className='lg:hidden py-1 w-28 md:w-40 m-auto' src={img1} alt='' />
                <div className='flex lg:justify-center items-center font-bold text-2xl py-1'>
                    <span className='bg-blue-700 text-white p-5 rounded-full w-12 h-12 flex justify-center items-center'>2</span>
                    <span className={`${rambla.className} px-4 text-gray-800`}>We pick up your vehicle</span>
                    <FaArrowRight className='text-blue-700 hidden lg:block ms-6' />
                </div>
                <Image className='lg:hidden py-1 w-28 md:w-40 m-auto' src={img2} alt='' />
                <div className='flex lg:justify-center items-center font-bold text-2xl'>
                    <span className='bg-blue-700 text-white p-5 rounded-full w-12 h-12 flex justify-center items-center'>3</span>
                    <span className={`${rambla.className} px-4 text-gray-800`}>You receive your vehicle</span>
                </div>
                <Image className='lg:hidden py-1 w-28 md:w-40 m-auto' src={img3} alt='' />
            </div>
            <div className='flex justify-between py-2'>
                <Image className='hidden lg:block w-40 m-auto' src={img1} alt='' />
                <Image className='hidden lg:block w-40 m-auto' src={img2} alt='' />
                <Image className='hidden lg:block w-40 m-auto' src={img3} alt='' />
            </div>
        </div>
    )
}