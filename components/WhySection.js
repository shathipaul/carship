import { rambla } from "@/pages";
import Link from "next/link";

export default function WhySection() {
    return (
        <section className="bg-black lg:py-10 relative">
            <div className="container mx-auto px-4 relative">
                <div className="content-center flex flex-col py-10 space-y-2 text-center">
                    <h2 className={`${rambla.className} italic text-2xl sm:text-3xl text-blue-700`}>
                        But why choose carship?
                    </h2>
                    <div className="leading-snug sm:leading-normal px-2 sm:px-5 md:px-10 lg:px-28 xl:px-44 2xl:px-60">
                        <div>
                            For many of us, our vehicle is a cherished possession. Right now, youre trying to figure out how to transport it safely for a reasonable price. Like many industries, there are good guys and bad guys. The transporters youll find here are professionals, fully licensed and bonded/insured.
                        </div>
                        <div className="m-2">
                            <div className="cursor-pointer text-blue-700 hover:text-blue-400">
                                read more
                            </div>
                        </div>
                    </div>
                    <div className="italic font-bold text-gray-200">
                        - Daniel Wright, carship.com
                    </div>
                    <div className="pt-5">
                        <Link href={'/form'}>
                            <button className="bg-black hover:bg-blue-900 border-2 border-blue-700 duration-150 ease-in-out px-5 py-3 rounded hover:scale-105 shadow text-lg text-blue-700 hover:text-white transform">
                                Im ready. Lets go!
                            </button>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    )
}