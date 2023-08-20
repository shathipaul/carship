import Image from "next/image";
import img1 from "../public/assets/company-logo/car shipping visit from trucar.png"
import img2 from "../public/assets/company-logo/car shipping come from ebay.png"
import img3 from "../public/assets/company-logo/car shipping arrive from autotrader.png"
import img4 from "../public/assets/company-logo/car shipping on cars.png"
import { rambla } from "@/pages";

export default function ClientSection() {
    const imgData = [
        { id: 1, imgSrc: img1, altText: 'img1' },
        { id: 2, imgSrc: img2, altText: 'img1' },
        { id: 3, imgSrc: img3, altText: 'img1' },
        { id: 4, imgSrc: img4, altText: 'img1' },
    ]
    return (
        <section className="bg-black relative">
            <div className="container mx-auto px-4 relative">
                <div className="flex flex-col py-10 space-y-10">
                    <div className="text-center text-gray-400 text-xs sm:text-base">
                        <span className={`${rambla.className} italic text-sm sm:text-lg letter-spacing`}>
                            carship {' '}
                        </span>
                        <span>
                            users regularly arrive from:
                        </span>
                    </div>
                    <div className="grid grid-cols-2 lg:grid-cols-4 justify-items-center">
                        {
                            imgData.map(data =>
                                <Image
                                    key={data.id}
                                    className="mb-5 mr-5 lg:m-auto max-w-full opacity-80 hover:opacity-100"
                                    src={data.imgSrc}
                                    alt={data.altText}
                                    width={200}
                                    height={70}
                                    loading="lazy" />
                            )
                        }
                    </div>
                </div>
            </div>
        </section>
    )
}