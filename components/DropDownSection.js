import { FaArrowRight } from 'react-icons/fa';
import { rambla } from '@/pages';

export default function DropDownSection() {
    return (
        <div className='text-black py-4 px-10 lg:px-32'>

            <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
                <div className='flex lg:justify-center items-center font-bold text-2xl'>
                    <span className='bg-blue-700 text-white p-5 rounded-full w-12 h-12 flex justify-center items-center'>1</span>
                    <span className={`${rambla.className} px-4 text-gray-800`}>Get a quote and book your order</span>
                    <FaArrowRight className='text-blue-700 hidden lg:block ms-6' />
                </div>
                <div className='flex lg:justify-center items-center font-bold text-2xl py-1'>
                    <span className='bg-blue-700 text-white p-5 rounded-full w-12 h-12 flex justify-center items-center'>2</span>
                    <span className={`${rambla.className} px-4 text-gray-800`}>We pick up your vehicle</span>
                    <FaArrowRight className='text-blue-700 hidden lg:block ms-6' />
                </div>
                <div className='flex lg:justify-center items-center font-bold text-2xl'>
                    <span className='bg-blue-700 text-white p-5 rounded-full w-12 h-12 flex justify-center items-center'>3</span>
                    <span className={`${rambla.className} px-4 text-gray-800`}>You receive your vehicle</span>

                </div>
            </div>
        </div>
    )
}