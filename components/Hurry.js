export default function Hurry() {
    return (
        <div className="bg-gradient-to-b from-blue-900 relative to-gray-900 py-10 lg:py-14 text-center">
            <h3 className="uppercase text-lg lg:text-xl pb-3">Cost to ship your car?</h3>
            <h1 className="text-2xl md:text-4xl font-semibold pb-5 w-4/5 m-auto">Affordable prices to ship your vehicle nationwide! Call in to speak to our Auto Transport Specialists or get an online quote in seconds!</h1>
            <div className="flex flex-col items-center justify-center lg:block pt-6">
                <button className="bg-white contact-text font-semibold text-center flex-col py-2 px-10 rounded mb-2 lg:me-2">
                    Get Quote
                </button>
                <button className="bg-white contact-text font-semibold text-center flex-col py-2 px-16 rounded">
                    Call
                </button>
            </div>
        </div>
    )
}