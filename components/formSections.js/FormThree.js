export default function FormThree() {
    return (
        <div className="content-center flex flex-col mt-8 space-y-8 lg:space-y-10 text-center">
            <div className="self-center">
                <h4 className="text-2xl md:text-3xl lg:text-4xl">
                    <span className="font-bold bg-clip-text bg-gradient-to-r from-green-400 text-transparent to-blue-600">
                        Perfect. Youre almost done!
                    </span>
                </h4>
            </div>
            <div className="self-center">
                <div className="text-lg lg:text-xl text-white">
                    Your privacy is important to us.
                    <br />
                    <span className="text-bold text-gray-200 text-sm lg:text-base uppercase">
                        Step 3 of 3 - Free Quote
                    </span>
                </div>
            </div>
            <div className="bg-gray-300 bg-opacity-10 max-w-md p-5 lg:p-8 rounded self-center w-full">
                <div className="grid grid-cols-1">
                    <div className="mb-5 lg:mb-10 relative">
                        <label className="block font-bold mb-2 tracking-wide text-xs lg:text-sm uppercase">
                            What is your name?
                        </label>
                        <div className="grid grid-cols-2">
                            <div className="relative">
                                <input
                                    className="appearance-none bg-gray-100 focus:bg-white block border border-gray-500 focus:border-pink-700 focus:outline-none placeholder-gray-400 focus:placeholder-gray-300 px-2 py-2 focus:ring-2 focus:ring-pink-700 rounded-l text-center lg:text-xl text-gray-900 w-full"
                                    placeholder="First Name"
                                />
                            </div>
                            <div className="relative">
                                <input
                                    className="appearance-none bg-gray-100 focus:bg-white block border border-gray-500 focus:border-pink-700 focus:outline-none placeholder-gray-400 focus:placeholder-gray-300 px-2 py-2 focus:ring-2 focus:ring-pink-700 rounded-l text-center lg:text-xl text-gray-900 w-full"
                                    placeholder="Last Name"
                                />
                            </div>
                        </div>
                    </div>
                    <div className="mb-5 lg:mb-10 relative">
                        <label className="block font-bold mb-2 tracking-wide text-xs lg:text-sm uppercase">
                            What is your email address?
                        </label>
                        <input
                            className="appearance-none bg-gray-100 focus:bg-white block border border-gray-500 focus:border-pink-700 focus:outline-none placeholder-gray-400 focus:placeholder-gray-300 px-2 py-2 focus:ring-2 focus:ring-pink-700 rounded text-center lg:text-xl text-gray-900 w-full"
                            placeholder="Your Email"
                        />
                        <div className="mt-1 text-xs lg:text-sm text-gray-400">
                            A copy of your quotes will be sent here.
                        </div>
                    </div>
                    <div className="relative">
                        <label className="block font-bold mb-2 tracking-wide text-xs lg:text-sm uppercase">
                            What is your phone number?
                        </label>
                        <input
                            className="appearance-none bg-gray-100 focus:bg-white block border border-gray-500 focus:border-pink-700 focus:outline-none placeholder-gray-400 focus:placeholder-gray-300 px-2 py-2 focus:ring-2 focus:ring-pink-700 rounded text-center lg:text-xl text-gray-900 w-full"
                            placeholder="(000) 000-0000"
                        />
                        <div className="mt-1 text-xs lg:text-sm text-gray-400">
                            To verify youre a real person and not a robot, we may send you a confirmation code.
                        </div>
                    </div>
                </div>

            </div>
            <div className="flex justify-center relative self-center space-x-5 w-full">
                <button className="bg-gray-500 hover:bg-gray-600 font-custom italic px-5 py-3 lg:py-4 rounded shadow text-lg lg:text-xl w-36 lg:w-44">
                    « Back
                </button>
                <button className="bg-gradient-to-r font-custom from-green-400 hover:from-pink-700 italic disabled:opacity-50 px-5 py-3 lg:py-4 rounded shadow text-lg lg:text-xl to-blue-600 hover:to-pink-700 w-36 lg:w-44">
                    Get Rates »
                </button>
            </div>
        </div>
    )
}