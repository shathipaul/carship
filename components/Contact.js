import { FaSquarePhone } from "react-icons/fa6";
export default function Contact() {
    return (
        <div className="bg-contact py-10 lg:py-14 text-center">
            <h3 className="text-3xl lg:text-5xl font-semibold pb-5">Contact Our Office</h3>
            <button className="bg-white contact-text text-lg lg:text-xl text-center flex-col py-2 px-3 rounded">
                <div className="flex items-center">
                    <FaSquarePhone className="me-2 text-4xl" />
                    (703) 277-9897
                </div>
            </button>
        </div>
    )
}