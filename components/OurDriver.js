import { FaRegCopyright } from "react-icons/fa";
export default function OurDriver() {
    const carData = [
        { id: 1, title: 'Pass Your DOT Medical Exam!', des: 'We know how important it is that you maintain a current CDL medical card. With extensive knowledge of the exam requirements, we will guide you through so you can Keep on Truckin.' },
        { id: 2, title: 'What is a Driver Helpful DOT physical Exam?', des: 'Helping drivers is what do. We know the medical requirements and we are interested in helping the driver maintain their livelihood. When needed, we steer drivers with medical conditions thru the requirements so they maintain a current CDL medical card.' },
        { id: 3, title: 'Need your DOT physical Exam Today?', des: 'Give us a call! We are committed to getting you back on the road in no time.' },
    ]
    return (
        <div className="text-center py-8">
            <h3 className="uppercase font-semibold text-blue text-xl px-8 pb-3">Our priority is to the driver!</h3>
            <h1 className=" custom-font text-4xl px-3">We Perform Driver Helpful<FaRegCopyright className="inline" /> DOT Physical Exam to Assist Obtaining a CDL Medical Card.</h1>
            <div className="grid lg:grid-cols-2 px-4 lg:px-16 gap-6">
                {
                    carData.map(data => <div key={data.id}>
                        <h3 className="contact-text text-xl font-semibold py-5">{data.title}</h3>
                        <p className="lg:px-5 text-black">{data.des}</p>
                    </div>)
                }
            </div>
            <button className="bg-contact text-white text-xl px-8 py-2 rounded-full my-8">
                Learn More
            </button>
        </div>
    )
}