import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import FormOne from "@/components/formSections.js/FormOne";
import FormThree from "@/components/formSections.js/FormThree";
import FormTwo from "@/components/formSections.js/FormTwo";


export default function Form() {
    return (
        <div div className="text-white">
            <Navbar />
            <section className="bg-gradient-to-b from-black p-2 pb-10 relative to-blue-900">
                <FormOne />
                <FormTwo />
                <FormThree />
            </section>

            <Footer />
        </div>
    )
}