import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import FormOne from "@/components/formSections.js/FormOne";
import FormThree from "@/components/formSections.js/FormThree";
import FormTwo from "@/components/formSections.js/FormTwo";
import Image from "next/image";
import { useState } from "react";
import img from "../public/assets/car-image/Car Shipping Carrier.png";

export default function Form() {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({})

    const nextStep = () => setStep(step + 1);
    const prevStep = () => setStep(step - 1);

    if (formData.confirm) {
        fetch("http://localhost:5000/users", {
            method: "POST",
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify(formData)
        })
            .then(res => res.json())
            .then(data => console.log(data))
            .catch(err => console.log(err))

        console.log('submit the form')
    }

    return (
        <div div className="text-white">
            <Navbar />
            <section className="bg-gradient-to-b from-black p-2 pb-10 relative to-blue-900">
                <div className="container mx-auto relative">
                    {step === 1 && <FormOne
                        formData={formData}
                        setFormData={setFormData}
                        onNext={nextStep} />}
                    {step === 2 && <FormTwo
                        formData={formData}
                        setFormData={setFormData}
                        onNext={nextStep}
                        onPrev={prevStep} />}
                    {step === 3 && <FormThree
                        formData={formData}
                        setFormData={setFormData}
                        onPrev={prevStep} />}
                </div>
            </section>
            <div className="bg-blue-900 pt-20">
                <Image
                    className="mx-auto"
                    src={img}
                    alt="cars"
                    loading="eager"
                    priority="true" />

            </div>
            <Footer />
        </div>
    )
}