import Image from "next/image";
import img1 from "../public/assets/service-image/icon1.svg"
import img2 from "../public/assets/service-image/icon2.svg"
import img3 from "../public/assets/service-image/icon3.svg"
import { rambla } from "@/pages";

export default function ServiceSection() {
    const imgData = [
        { id: 1, title: '1.Request Quotes', imgSrc: img1, altText: 'img1', text: 'Complete our online quote form and we will filter hundreds of transporters based on your vehicle and route to compete for you.' },
        { id: 2, title: '2. Compare Services', imgSrc: img2, altText: 'img1', text: 'Each transporter offers their own unique level of service! They will provide an accurate quote and help answer specific questions.' },
        { id: 3, title: '3. Hire a Transporter', imgSrc: img3, altText: 'img1', text: 'When youre ready, choose your favorite transporter.Theres no obligation, so you only pick a transporter if youre 100% satisfied.' },
    ]
    return (
        <section className="bg-gradient-to-b from-blue-900 lg:py-10 relative to-gray-900">
            <div className="container mx-auto px-4 relative">
                <div className="content-center flex flex-col py-10 space-y-10 text-center">
                    <h2 className={`${rambla.className} italic text-2xl sm:text-3xl text-gray-200`}>Heres how it works...</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3">
                        {
                            imgData.map(data =>
                                <div
                                    key={data.id}
                                    className="p-2">
                                    <p className="font-bold mb-2 text-lg sm:text-xl">
                                        1.Request Quotes
                                    </p>
                                    <Image
                                        className="mb-2 mx-auto"
                                        src={data.imgSrc}
                                        alt={data.altText}
                                        width={150}
                                        height={150}
                                        loading="lazy" />
                                    <p className="text-gray-200 text-sm sm:text-base">
                                        Complete our online quote form and we will filter hundreds of transporters based on your vehicle and route to compete for you.
                                    </p>
                                </div>
                            )
                        }
                    </div>
                </div>
            </div>
        </section>
    )
}