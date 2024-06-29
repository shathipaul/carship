import { rambla } from '@/pages';
import img1 from '../public/assets/step-image/negotiation_6597574.webp'
import img2 from '../public/assets/step-image/shipping-truck_10266709.webp'
import img3 from '../public/assets/step-image/route_8170627.webp'
import Image from 'next/image';

export default function DescriptionSection() {
    const stepData = [
        { id: 1, image: img1, title: 'Get a quote and book your order', des: 'If you want to know how to ship a car across the country or anywhere else, getting a quote is the first step in the process. Contact us today to get your free instant quote. Use our instant online quote calculator, all it takes is just a couple of minutes of your time. Alternatively, you can speak directly with our shipping advisors at (864) 546-5038 or use Live Chat.' },
        { id: 2, image: img2, title: 'We pick up your vehicle', des: 'How to ship your car step #2 is the pick up of your vehicle. The carrier assigned to your shipment will contact you a few hours ahead of time to let you know they’re on their way. You will need to confirm that commercial vehicles can access the pick-up location. Before they contact you, check whether there are any restrictions, overhead power cables, or low-hanging branches that will impede the carrier’s truck and trailer.' },
        { id: 3, image: img3, title: 'You receive your vehicle', des: 'How to ship a car is not a long, drawn-out process, and before you know it, the carrier will be getting in touch to let you know they’re just a few hours away from the delivery location. This is merely a courtesy call. However, they’re also informing you so you can make sure you’re available to receive your car. Don’t worry if you know you’re going to be busy because it is possible to make alternative arrangements. You can nominate a third party to act on your behalf. The only stipulation is that they have to be 18 years of age or older. The third-party could be a work colleague, neighbor, relative, or friend.' },
    ]

    return (
        <div className="py-4 px-10 lg:px-32">
            <div className="text-gray-400 hidden lg:block">
                <p>
                    There are several reasons why you might be wondering how to transport a car. You might have bought your dream car online and need to know how to ship a car overseas to get it home. Perhaps you’re relocating because of a promotion or a new job and need to know how to ship a car from state to state. There may be some of you who are heading south for the winter and want to know how to ship a car cross country.

                    Whether you need to know how to ship a car in the US or overseas, we’ve got you covered. Read on for everything you need to know about how to ship a car.
                </p>
                {/* <p className="text-2xl text-black font-bold pt-4 pb-2">How to ship a car in 3 easy steps</p>
                <p>All it takes to ship a car is three easy and simple steps: First, you have to get a quote from an auto transport company and book your shipment. Second, your car will be picked up from the desired location. Third, your car will be transported and delivered to you.

                    Whatever the reason, knowing the process of how to ship a car will put your mind at ease and is the reason why we’ve created this auto transport information page. We’re going to share all the details, so you’ll appreciate how easy, stress-free, and smooth the process is.</p> */}
            </div>

            <div className='pt-4 lg:pt-8'>
                {
                    stepData.map(data => <div
                        key={data.id}
                        className="lg:grid lg:grid-cols-2 py-4"
                    >
                        <div className="text-black py-4">
                            <p className="text-2xl font-bold">Step {data.id}</p>
                            <p className={`${rambla.className} text-3xl font-bold text-gray-800 py-2`}>{data.title}</p>
                            <Image className='lg:hidden py-2 w-28 md:w-32 m-auto' src={data.image} alt='' />
                            <p className="text-gray-400">{data.des}</p>
                        </div>
                        <div className='flex items-center'>
                            <Image className='hidden lg:block w-40 m-auto' src={data.image} alt='' />
                        </div>
                    </div>)
                }
            </div>
        </div>
    )
}