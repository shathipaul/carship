import { rambla } from "@/pages";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Typewriter } from "react-simple-typewriter";
import giphy from "../public/assets/video/Truck v7 no BG.gif"
import Image from "next/image";

export default function Header() {
    const [shouldShake, setShouldShake] = useState(false);

    useEffect(() => {
        // Start shaking after 3 seconds
        const shakeTimer = setTimeout(() => {
            setShouldShake(true);
        }, 2000);

        // Clear the timer if the component unmounts
        return () => clearTimeout(shakeTimer);
    }, []);



    return (
        <header className="bg-gradient-to-b from-yellow-500 p-2 pb-16 pt-8 sm:pt-14 md:pt-16 lg:pt-8 relative to-white via-yellow-200">
            <div className="container mx-auto relative">
                <div className="content-center flex flex-col space-y-4 text-center">
                    <div className="self-center">
                        <h1 className={`${rambla.className} text-4xl sm:text-6xl lg:text-6xl`}>
                            The best way to
                            <br />
                            <span className="bg-clip-text bg-gradient-to-r from-blue-900 italic text-transparent to-blue-400">
                                ship your {' '}
                                <span className='text-primary'>
                                    <Typewriter
                                        className='text-primary'
                                        words={['car',
                                            'SUV',
                                            'hybrid',
                                            'truck',
                                            'minivan',
                                            'hatchback',
                                            'car!'
                                        ]}
                                        loop={1}
                                        cursor
                                        cursorStyle='_'
                                        typeSpeed={50}
                                        deleteSpeed={50}
                                        delaySpeed={1400}
                                    /></span>
                            </span>
                        </h1>
                    </div>
                    <div className="leading-6 self-center text-gray-300 text-sm sm:text-xl">
                        <p className="text-blue-900 font-semibold">
                            <span className="font-bold text-base sm:text-2xl text-blue-400">
                                Real quotes {' '}
                            </span>
                            with rates as-low-as {' '}
                            <span className="font-bold text-base sm:text-2xl text-blue-900">
                                33$ per mile
                            </span>
                        </p>
                        <p className="sm:max-w-xl px-5 text-blue-900 font-semibold">
                            We analyze 100s of car transporters, and find the best to compete for you. It only takes 1 minute.
                        </p>
                    </div>
                    <div className="justify-center p-5 self-center">
                        <Link href={'/form'}>
                            <button className={`bg-blue-700 hover:bg-blue-900 px-5 sm:px-6 py-3 sm:py-5 rounded shadow-md text-xl sm:text-2xl font-semibold animate-bounce-btn ${shouldShake ? 'animate-shake' : ''
                                }`}>
                                Calculate Your Rate
                            </button>
                        </Link>

                    </div>
                </div>

            </div>
            <Image
                src={giphy}
                width={800}
                height={80}
                className="mx-auto"
                alt="" />
        </header>
    )
}