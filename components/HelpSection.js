import { rambla } from "@/pages"

export default function HelpSection() {
    const helpData = [
        { id: 1, title: 'How does car shipping work?', text: ' To ship a personally owned vehicle, you will almost always book with a nationwide broker who has access to a network of carriers. Many carriers are small companies running the same route back and forth. The brokers job is to monitor routes and seasonal rates, providing you with a competitive price that will get your vehicle shipped on-time. The broker will list your shipment on a load board where carriers go to search and fill their trucks.' },
        { id: 2, title: 'What is the benefit of comparing quotes?', text: ' There are so many reasons! For starters, youll get an accurate range of shipping rates, but the lowest isnt always the best. You want to find a company who will work for you to get your vehicle assigned to a carrier and shipped according to your specific needs. Most Brokers use the same load boards, so we suggest you only choose one shipping broker, or else you may end up competing with yourself, because the carrier will always pick the highest paying shipment.' },
        { id: 3, title: 'How is pricing calculated?', text: 'Generally, rates are calculated by monitoring current routes, seasonal changes, carrier availability, and more. Pricing is more affordable for smaller fully operable vehicles, and when pickup/dropoff is closer to the major interstate highways. Sometimes, if you can meet the carrier closer to a major hub, you could save a lot. While most transporters give you an initial automated quote within seconds, we appreciate the brokers who exceed expectations by taking time to analyze your route and specific needs.' },
        { id: 4, title: 'Why should I use carship.com?', text: ' The authority to operate within the car shipping industry is managed by the USDOT. However, like many industries, there are a lot of companies who operate without proper authority. The companies youll find here on carship are fully licensed and bonded/ insured.Scammers will give you low - ball pricing, ask for more money later, and when there are issues or vehicle damage you will have no recourse.Avoid this headache, and pick carship if you want your vehicle transported professionally for a fair price.' },
    ]
    return (
        <section id="help" className="bg-gradient-to-b from-black relative to-gray-800 scroll-margin">
            <div className="container relative mx-auto">
                <div className="flex flex-col text-center content-center space-y-8 mt-8 text-gray-400 p-5">
                    <h3 className={`${rambla.className} text-2xl text-pink-700`}>
                        Help with Car Shipping
                    </h3>
                    {
                        helpData.map(data => <div
                            key={data.id}
                            className="p-1 self-center">
                            <div className="font-bold text-gray-300">
                                How does car shipping work?
                            </div>
                            <div className="leading-normal text-xs md:text-sm mt-1">
                                To ship a personally owned vehicle, you will almost always book with a nationwide broker who has access to a network of carriers. Many carriers are small companies running the same route back and forth. The brokers job is to monitor routes and seasonal rates, providing you with a competitive price that will get your vehicle shipped on-time. The broker will list your shipment on a load board where carriers go to search and fill their trucks.
                            </div>
                        </div>)
                    }
                </div>
            </div>
        </section>
    )
}