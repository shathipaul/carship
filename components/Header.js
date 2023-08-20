import { rambla } from "@/pages";
import Link from "next/link";
import { useState } from "react";
import { Typewriter } from "react-simple-typewriter";

export default function Header() {
    const [isBouncing, setBouncing] = useState(false);

    const handleButtonClick = () => {
        setBouncing(true);

        // After a delay, reset the bouncing state
        setTimeout(() => {
            setBouncing(false);
        }, 1000 * 3); // Reset after 3 seconds (3 bounces)
    };


    return (
        <header className="bg-gradient-to-b from-black p-2 pb-16 pt-10 sm:pt-14 md:pt-16 lg:pt-24 relative to-blue-900 via-gray-900">
            <div className="container mx-auto relative">
                <div className="content-center flex flex-col mt-14 space-y-14 text-center">
                    <div className="self-center">
                        <h1 className={`${rambla.className} text-4xl sm:text-6xl lg:text-7xl`}>
                            The best way to
                            <br />
                            <span className="bg-clip-text bg-gradient-to-r from-green-400 italic text-transparent to-blue-600">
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
                    <div className="leading-7 self-center text-gray-300 text-sm sm:text-xl">
                        <p>
                            <span className="font-bold text-base sm:text-2xl text-green-400">
                                Real quotes {' '}
                            </span>
                            with rates as-low-as {' '}
                            <span className="font-bold text-base sm:text-2xl text-blue-600">
                                33$ per mile
                            </span>
                        </p>
                        <p className="sm:max-w-xl px-5">
                            We analyze 100s of car transporters, and find the best to compete for you. It only takes 1 minute.
                        </p>
                    </div>
                    <div className="justify-center p-5 self-center">
                        <Link href={'/form'}>
                            <button className="bg-pink-700 hover:bg-pink-800 px-5 sm:px-6 py-3 sm:py-5 rounded shadow-md text-xl sm:text-2xl animate-bounce-btn">
                                Calculate Your Rate
                            </button>
                        </Link>

                    </div>
                </div>

            </div>
        </header>
    )
}