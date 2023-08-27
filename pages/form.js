import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import FormOne from "@/components/formSections.js/FormOne";
import FormOne2 from "@/components/formSections.js/FormOne2";
import FormThree from "@/components/formSections.js/FormThree";
import FormTwo from "@/components/formSections.js/FormTwo";
import { useState } from "react";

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
        console.log(formData.shippingFrom)
    }

    console.log(formData)

    return (
        <div div className="text-white">
            <Navbar />
            <section className="bg-gradient-to-b from-black p-2 pb-10 relative to-blue-900">
                <div className="container mx-auto relative">
                    {step === 1 && <FormOne2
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
            <Footer />
        </div>
    )
}