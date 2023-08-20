import Image from "next/image";
import img1 from "../public/assets/phone-image/All Day Auto Transport.png"
import img2 from "../public/assets/phone-image/Secure Auto Shipping.png"
import img3 from "../public/assets/phone-image/Sakaem Logistics.png"
import img4 from "../public/assets/phone-image/Travelers Auto Transport.png"
import img5 from "../public/assets/phone-image/Car-Go Auto Transport.png"
import img6 from "../public/assets/phone-image/Cavalier Auto Transport.png"
import { rambla } from "@/pages";

export default function PhoneCallSection() {
    const phoneData = [
        { id: 1, imgUrl: img1, text: 'If we dont ship your car, we dont get paid. Its that simple! Weve been in business for over 8 years and ship 1000+ cars per month.', phone: '(866) 580-8865', title: 'TOP CUSTOMER SERVICE' },
        { id: 2, imgUrl: img2, text: 'We believe transporting your vehicle should be a hassle-free experience. Call us now for a No Deposit price on your car shipping!', phone: '(866) 580-8865', title: 'BEST FOR YOUR BUDGET' },
        { id: 3, imgUrl: img3, text: 'Were dedicated to elevating the standard of car shipping through friendly customer service, on- time pickups, & damage free delivery.', phone: '(866) 580-8865', title: 'MOST FLEXIBLE RATES' },
        { id: 4, imgUrl: img4, text: 'We understand shipping a vehicle can be stressful! Delivered straight to your door, our experts handle every step of the process ensuring no speed bumps along the way.', phone: '(866) 580-8865', title: 'TOP CUSTOMER SERVICE' },
        { id: 5, imgUrl: img5, text: 'Choose an auto transport company that puts your needs first! Car-Go has been serving your auto transport needs since 1979.', phone: '(866) 580-8865', title: 'BEST FOR NEW SHIPPERS' },
        { id: 6, imgUrl: img6, text: '10 years transporting vehicles has put us at the forefront of the car shipping industry. Cavalier is a 5-Star Rated company.', phone: '(866) 580-8865', title: 'MOST PERSONALIZED SERVICE' },
    ]
    return (
        <section id="phone" className="bg-black relative scroll-margin">
            <div className="container mx-auto px-4 relative">
                <div className="flex flex-col py-10 space-y-10 text-center">
                    <h2 className={`${rambla.className} italic text-2xl sm:text-3xl text-gray-200`}>
                        Call transporters directly...
                    </h2>
                    <div className="flex flex-wrap flex-auto justify-center">
                        {
                            phoneData.map(data => <div
                                key={data.id}
                                className="bg-white h-64 mt-10 mx-5 text-center w-64">
                                <div className="h-16 relative">
                                    <Image
                                        className="absolute bottom-0 w-64"
                                        src={data.imgUrl}
                                        alt={'data.altText'}
                                        width={256}
                                        height={150}
                                        loading="lazy" />
                                </div>
                                <div className="h-40 p-2">
                                    <div className="bg-gray-100 h-full p-2 relative shadow-inner">
                                        <div className="leading-tight text-black text-sm letter-spacing">
                                            {data.text}
                                        </div>
                                        <div className="absolute bottom-4 mx-auto w-full -ml-2">
                                            <a className="px-4 py-3 rounded shadow-md text-lg transform bg-blue-500">
                                                {data.phone}
                                            </a>
                                        </div>
                                    </div>

                                </div>
                                <div className="font-bold h-8 italic text-black uppercase">
                                    {data.title}
                                </div>
                            </div>)
                        }
                    </div>
                </div>
            </div>
        </section>
    )
}