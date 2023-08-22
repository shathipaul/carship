import { rambla } from "@/pages";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

export default function FormOne({ onNext, setFormData }) {
    const { register, handleSubmit, formState: { isDirty, isValid } } = useForm({ mode: "onChange" });

    const onSubmit = data => {
        onNext()
        setFormData(data)
    }

    useEffect(() => {
        const script = document.createElement('script');
        script.src = `https://maps.googleapis.com/maps/api/js?key=AIzaSyDZLB0fWDwJaAiNonHWeTuiElj3as5ZiIo&libraries=places&callback=initMap`;
        script.async = true;
        script.onload = () => {
            initialize('suggestStateFrom');
            initialize('suggestStateTo');
        };
        document.body.appendChild(script);
    }, []);

    const initialize = (inputId) => {
        const input = document.getElementById(inputId);
        const autocomplete = new google.maps.places.Autocomplete(input, {
            componentRestrictions: { country: 'us' },
            types: ['(regions)', 'postal_code']
        });

        autocomplete.addListener('place_changed', function () {
            const place = autocomplete.getPlace();
        });
    };

    return (
        <>
            <form
                onSubmit={handleSubmit(onSubmit)}
                className="content-center flex flex-col mt-8 space-y-8 lg:space-y-10 text-center">
                <div className="self-center">
                    <h4 className={`${rambla.className} text-2xl md:text-3xl lg:text-4xl`}>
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
                            Step 1 of 3 - Route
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
                                {...register("shippingFrom", { required: true })}
                                id="suggestStateFrom"
                                type="text"
                                size="50"
                                autoComplete="on"
                                className=" bg-gray-100 focus:bg-white block border border-gray-500 focus:border-pink-700 focus:outline-none placeholder-gray-400 focus:placeholder-gray-300 px-2 py-2 lg:py-3 focus:ring-2 focus:ring-pink-700 rounded text-center lg:text-xl text-gray-900 w-full"
                                placeholder="enter city or zip"
                            />
                        </div>
                        <div className="relative">
                            <label className="block font-bold mb-2 tracking-wide text-xs lg:text-sm uppercase">
                                WHERE ARE YOU SHIPPING TO?
                            </label>

                            <input
                                {...register("shippingTo", { required: true })}
                                id="suggestStateTo"
                                type="text"
                                size="50"
                                autoComplete="on"
                                className=" bg-gray-100 focus:bg-white block border border-gray-500 focus:border-pink-700 focus:outline-none placeholder-gray-400 focus:placeholder-gray-300 px-2 py-2 lg:py-3 focus:ring-2 focus:ring-pink-700 rounded text-center lg:text-xl text-gray-900 w-full"
                                placeholder="enter city or zip"
                            />
                        </div>
                    </div>

                </div>
                <div className="flex justify-center relative self-center space-x-5 w-full">
                    <button
                        type="submit"
                        disabled={!isDirty || !isValid}
                        className="bg-gradient-to-r font-custom from-green-400 hover:from-pink-700 italic disabled:opacity-50 px-5 py-3 lg:py-4 rounded shadow text-lg lg:text-xl to-blue-600 hover:to-pink-700 w-36 lg:w-44">
                        Continue »
                    </button>
                </div>
            </form>
        </>
    )
}