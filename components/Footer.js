import Image from "next/image";
import img from "../public/assets/car-image/Car Shipping Carrier.png";
import giphy from "../public/assets/video/Truck v7 no BG.gif"

export default function Footer() {
    const footerData = [
        { id: 1, text: 'Home', link: '' },
        { id: 2, text: 'How it Works', link: '' },
        { id: 3, text: 'Why chooseUs', link: '' },
        { id: 4, text: 'Testimonials', link: '' },
        { id: 5, text: 'Support', link: '' },
        { id: 6, text: 'Join Our Network', link: '' },
    ]
    return (
        <footer className="bg-white relative">
            <div className="pt-10 w-full">
                {/* <Image
                    className="mx-auto"
                    src={img}
                    alt="cars"
                    loading="eager"
                    priority="true" /> */}

                {/* <Image
                    src={giphy}
                    width={800}
                    height={80}
                    className="mx-auto"
                    alt="" /> */}
            </div>
            <div className="bg-black flex flex-col py-4 px-1 space-y-3 text-gray-400 text-sm">
                {/* <div className="flex flex-wrap justify-center p-2 space-x-4 text-gray-300">
                    {
                        footerData.map(data =>
                            <a key={data.id} className="hover:text-blue-600"
                                href="">
                                {data.text}
                            </a>
                        )
                    }
                </div> */}
                <div className="text-center">
                    © and ™ CARSHIP.COM, a Lead Artisan LLC service. All rights reserved.
                </div>
                {/* <div className="container relative mx-auto">
                    <div className="text-center px-1">
                        All other product names, logos, and brands are property of their respective owners. All company, product and service names used in this website are for identification purposes only. Use of these names, logos, and brands does not imply endorsement.
                    </div>
                </div> */}
                <div className="flex flex-row font-bold justify-center space-x-4 text-gray-300">
                    <a
                        className="hover:text-blue-900"
                        href="">
                        Privacy Policy
                    </a>
                    <a
                        className="hover:text-blue-700"
                        href="">
                        Terms & Conditions
                    </a>
                </div>
            </div>
        </footer>
    )
}