import { FaArrowRight } from 'react-icons/fa';

export default function DropDownSection() {
    return (
        <div className='text-black py-4 px-32'>

            <div className='grid lg:grid-cols-3 gap-8'>
                <div className='flex justify-center items-center font-bold text-xl'>
                    <span className='bg-blue-700 text-white p-5 rounded-full w-12 h-12 flex justify-center items-center'>1</span>
                    <span className='px-4'>Get a quote and <br /> book your order</span>
                    <FaArrowRight className='text-blue-700 hidden lg:block ms-6' />
                </div>
                <div className='flex justify-center items-center font-bold text-xl py-1'>
                    <span className='bg-blue-700 text-white p-5 rounded-full w-12 h-12 flex justify-center items-center'>2</span>
                    <span className='px-4'>We pick up your <br /> vehicle</span>
                    <FaArrowRight className='text-blue-700 hidden lg:block ms-6' />
                </div>
                <div className='flex justify-center items-center font-bold text-xl'>
                    <span className='bg-blue-700 text-white p-5 rounded-full w-12 h-12 flex justify-center items-center'>3</span>
                    <span className='px-4'>You receive your <br /> vehicle</span>

                </div>
            </div>
        </div>
    )
}