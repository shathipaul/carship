import { rambla } from "@/pages";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";

export default function FormOne({ onNext, setFormData }) {
    const stateAutoCompleteRef1 = useRef();
    const stateAutoCompleteRef2 = useRef();
    const [selectedState1, setSelectedState1] = useState("");
    const [selectedState2, setSelectedState2] = useState("");
    const [error, setError] = useState("");

    const stateOptions = {
        componentRestrictions: { country: "us" },
        fields: ["address_components"],
        types: ["(regions)"]
    };

    const { register, handleSubmit, formState: { isDirty, isValid } } = useForm();

    const onSubmit = data => {
        onNext()
        setFormData(data)
    }

    // useEffect(() => {
    //     const script = document.createElement("script");
    //     script.src = 'https://maps.googleapis.com/maps/api/js?key=AIzaSyDZLB0fWDwJaAiNonHWeTuiElj3as5ZiIo&libraries=places&callback=initMap';
    //     script.async = true;
    //     script.defer = true;
    //     script.addEventListener("load", () => {
    //         if (!window.google) {
    //             console.warn("Places API failed to load.");
    //             return;
    //         }


    //         const initAutocomplete = (inputRef, setSelectedState) => {
    //             const autocomplete = new window.google.maps.places.Autocomplete(
    //                 inputRef.current,
    //                 stateOptions
    //             );

    //             autocomplete.addListener("place_changed", () => {
    //                 const place = autocomplete.getPlace();
    //                 if (!place || !place.address_components) {
    //                     setError("Invalid selection");
    //                     return;
    //                 }

    //                 const stateComponent = place.address_components.find((component) =>
    //                     component.types.includes("administrative_area_level_1")
    //                 );

    //                 const selectedState = stateComponent ? stateComponent.short_name : "";
    //                 setSelectedState(selectedState);
    //             });
    //         };

    //         initAutocomplete(stateAutoCompleteRef1, setSelectedState1);
    //         initAutocomplete(stateAutoCompleteRef2, setSelectedState2);
    //     });

    //     script.addEventListener("error", () => {
    //         console.warn("Places API failed to load");
    //     });

    //     document.body.appendChild(script);

    //     return () => {
    //         document.body.removeChild(script);
    //     };
    // }, []);

    console.log()
    console.log(selectedState2)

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
                                // id={stateAutoCompleteRef1}
                                type="text"
                                size="50"
                                // value={selectedState1}
                                autoComplete="on"
                                // ref={stateAutoCompleteRef1}
                                className=" appearance-none bg-gray-100 focus:bg-white block border border-gray-500 focus:border-pink-700 focus:outline-none placeholder-gray-400 focus:placeholder-gray-300 px-2 py-2 lg:py-3 focus:ring-2 focus:ring-pink-700 rounded text-center lg:text-xl text-gray-900 w-full"
                                placeholder="enter city or zip"
                            />
                        </div>
                        <div className="relative">
                            <label className="block font-bold mb-2 tracking-wide text-xs lg:text-sm uppercase">
                                Where are you shipping to?
                            </label>

                            <input
                                {...register("shippingTo", { required: true })}
                                // id={stateAutoCompleteRef2}
                                type="text"
                                size="50"
                                // value={selectedState2}
                                autoComplete="on"
                                // ref={stateAutoCompleteRef2}
                                className=" appearance-none bg-gray-100 focus:bg-white block border border-gray-500 focus:border-pink-700 focus:outline-none placeholder-gray-400 focus:placeholder-gray-300 px-2 py-2 lg:py-3 focus:ring-2 focus:ring-pink-700 rounded text-center lg:text-xl text-gray-900 w-full"
                                placeholder="enter city or zip"
                            />
                        </div>
                    </div>

                </div>
                <div className="flex justify-center relative self-center space-x-5 w-full">
                    <button
                        type="submit"
                        // disabled={!selectedState1 || !selectedState2}
                        className="bg-gradient-to-r font-custom from-green-400 hover:from-pink-700 italic disabled:opacity-50 px-5 py-3 lg:py-4 rounded shadow text-lg lg:text-xl to-blue-600 hover:to-pink-700 w-36 lg:w-44">
                        Continue »
                    </button>
                </div>
            </form>
        </>
    )
}