export default function FormOne() {
    return (
        <section className="bg-gradient-to-b from-black p-2 pb-10 relative to-blue-900">
            <div className="container mx-auto relative">
                <div className="content-center flex flex-col mt-8 space-y-8 lg:space-y-10 text-center">
                    <div className="self-center">
                        <h4 className="text-2xl md:text-3xl lg:text-4xl">
                            <span className="bg-clip-text bg-gradient-to-r from-green-400 text-transparent to-blue-600">
                                Calculate Shipping Rates
                            </span>
                        </h4>
                    </div>
                    <div className="self-center">
                        <div className="text-lg lg:text-xl text-white">
                            Time is money. Lets save both!
                            <br />
                            <span className="text-bold text-gray-200 text-sm lg:text-base uppercase">
                                Step 1 of 3 - Rout
                            </span>
                        </div>
                    </div>

                    <div className="bg-gray-300 bg-opacity-10 max-w-md p-5 lg:p-8 rounded self-center w-full">
                        <div className="grid grid-cols-1">
                            <div className="mb-5 lg:mb-10 relative">
                                <label className="block font-bold mb-2 tracking-wide text-xs lg:text-sm uppercase">
                                    Where is your vehicle now?
                                </label>
                                <input
                                    id="form"
                                    className=" bg-gray-100 focus:bg-white block border border-gray-500 focus:border-pink-700 focus:outline-none placeholder-gray-400 focus:placeholder-gray-300 px-2 py-2 lg:py-3 focus:ring-2 focus:ring-pink-700 rounded text-center lg:text-xl text-gray-900 w-full"
                                    placeholder="enter city or zip"
                                />
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}