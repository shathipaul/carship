import Image from "next/image";
import img from "../public/assets/car-image/Car Shipping Carrier.png"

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
        <footer className="bg-blue-900 relative">
            <div className="pt-10">
                <Image
                    className="mx-auto"
                    src={img}
                    alt="cars"
                    width={382}
                    height={80}
                    loading="eager"
                    priority="true" />
            </div>
            <div className="bg-black flex flex-col py-4 space-y-3 text-gray-400 text-sm">
                <div className="flex flex-wrap justify-center p-2 space-x-4 text-gray-300">
                    {
                        footerData.map(data =>
                            <a key={data.id} className="hover:text-pink-600"
                                href="">
                                {data.text}
                            </a>
                        )
                    }
                </div>
                <div className="text-center">
                    © and ™ CARSHIP.COM, a Lead Artisan LLC service. All rights reserved.
                </div>
                <div className="container relative mx-auto">
                    <div className="text-center px-1">
                        All other product names, logos, and brands are property of their respective owners. All company, product and service names used in this website are for identification purposes only. Use of these names, logos, and brands does not imply endorsement.
                    </div>
                </div>
                <div className="flex flex-row font-bold justify-center space-x-4 text-gray-300">
                    <a
                        className="hover:text-pink-600"
                        href="">
                        Privacy Policy
                    </a>
                    <a
                        className="hover:text-pink-600"
                        href="">
                        Terms & Conditions
                    </a>
                </div>
            </div>
        </footer>
    )
}