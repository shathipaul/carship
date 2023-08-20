import Image from "next/image";
import img1 from "../public/assets/review-image/marissa.jpg"
import img2 from "../public/assets/review-image/charlie.jpg"
import img3 from "../public/assets/review-image/marie.jpg"
import img4 from "../public/assets/review-image/freddy.jpg"
import { rambla } from "@/pages";

export default function ReviewSection() {
    const reviewData = [
        { id: 1, imgSrc: img1, altText: 'img1', text: 'I was scared shipping an almost new Lexus. Compared pricing, spoke with a few companies and booked the transport within a few days. I got multiple quotes, but chose a company that had the best contact via text message. Easy.', name: 'Marissa S.' },
        { id: 2, imgSrc: img2, altText: 'img1', text: 'I needed to get my daughter home from college on a budget. Found a great transporter on your site that understood my situation and was able to work with me. Simple process, provided excellent service at a great rate.', name: 'Charlie B.' },
        { id: 3, imgSrc: img3, altText: 'img1', text: 'My transporter was the first one to send my quote. The rep Samantha was great and answered all my questions with full patience. I got my car right at my door the very next Friday with a friendly smile. Excellent service.', name: 'Marie Z.' },
        { id: 4, imgSrc: img4, altText: 'img1', text: 'My wife and I winter in FL every year, but the long drive is a killer for us. A friend suggested locating a hauler. Best decision we ever made! Driver was able to pick the car up within the week and was in FL as promised when we arrived.', name: 'Freddy W.' },
    ]
    return (
        <section className="bg-gradient-to-b from-gray-900 lg:py-10 relative to-blue-900">
            <div className="container mx-auto px-4 relative">
                <div className="content-center flex flex-col py-10 space-y-10 text-center">
                    <h2 className={`${rambla.className} italic text-2xl sm:text-3xl text-gray-200`}>
                        What are people saying...
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2">
                        {
                            reviewData.map(data =>
                                <div
                                    key={data.id}
                                    className="mb-5 md:mx-5 p-2 relative">
                                    <Image
                                        className="absolute border border-blue-900 rounded-full z-30"
                                        src={data.imgSrc}
                                        alt={data.altText}
                                        width={96}
                                        height={96}
                                        loading="lazy" />
                                    <div className="bg-gray-100 leading-tight ml-20 opacity-80 hover:opacity-100 px-5 py-2 rounded text-gray-800 text-left text-xs sm:text-sm">
                                        {data.text}
                                        <div className="font-bold text-blue-900 text-right">
                                            - {data.name}
                                        </div>
                                    </div>
                                </div>
                            )
                        }

                    </div>
                </div>
            </div>
        </section>
    )
}