import { rambla } from "@/pages";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import Location from "./Location";

function GetLatlong(address, callback) {
    var geocoder = new window.google.maps.Geocoder();

    geocoder.geocode({
        'address': address
    }, function (results, status) {
        if (status === window.google.maps.GeocoderStatus.OK) {
            var latitude = results[0].geometry.location.lat();
            var longitude = results[0].geometry.location.lng();

            callback(latitude, longitude);
        }
    });
}

export default function FormOne({ onNext, setFormData }, props) {
    const [originCity, setOriginCity] = useState("");
    const [destinationCity, setDestinationCity] = useState("");

    const { register, handleSubmit, formState: { isDirty, isValid } } = useForm();

    const onSubmit = data => {
        onNext()
        setFormData(data)
    }

    const autoCompleteRef = useRef();
    const [localText, setLocalText] = useState("");
    const [error, setError] = useState("");
    const options = {
        componentRestrictions: { country: "us" },
        fields: ["address_components", "name", "formatted_address"],
        types: ["geocode"]
    };


    // useEffect(() => {
    //     if (!window.google) {
    //         console.warn("Places API failed to load.");
    //         return;
    //     }

    //     autoCompleteRef.current = new window.google.maps.places.Autocomplete(
    //         autoCompleteRef.current, // Use autoCompleteRef as input
    //         options
    //     );

    //     autoCompleteRef.current.addListener("place_changed", async function () {
    //         const place = await autoCompleteRef.current.getPlace();
    //         setError("");

    //         if (!place || !place.address_components) {
    //             return;
    //         }
    //         setLocalText("")
    //         props.onChange({ target: { value: "" } })

    // const getCity = (formatted_address) => {
    //     const addressSegments = formatted_address.split(",")
    //     const stateSegment = addressSegments.map((v, index) => {
    //         return { value: v, index: index }
    //     }).find(v => v.value.trim().startsWith(state))

    //     if (stateSegment)
    //         return addressSegments[stateSegment.index - 1].trim()
    //     else
    //         return false

    // }
    //         console.log({ place });
    //         let postalCode = place.address_components.find(value => value.short_name.length == 5 && !isNaN(parseInt(value.short_name)))?.short_name
    //         const name = place.name

    //         const state = place.address_components.find(value => (value.short_name.length == 2) && (value.short_name.toUpperCase() == value.short_name))?.short_name
    //         let city = getCity(place.formatted_address)
    //         if (!city) city = place.address_components[place.address_components.map(a => a.short_name).indexOf("US") - 1].long_name

    //         const sendOutput = () => {
    //             if (!postalCode) { setError("Please type a valid ZIP code."); return props.onChange({ target: { value: "" } }) }
    //             if (!name) { setError("Couldn't obtain place name."); return props.onChange({ target: { value: "" } }) }
    //             if (!city) { setError("Couldn't obtain city name."); return props.onChange({ target: { value: "" } }) }
    //             if (!state) { setError("Couldn't obtain state name."); return props.onChange({ target: { value: "" } }) }

    //             console.log("postal: ", postalCode, "\n", "place: ", name, "\n", "city: ", city, "\n", "state: ", state)
    //             const outputText = `${name} (${city} - ${state} - ${postalCode})`
    //             setLocalText(outputText)
    //             props.onChange({ target: { value: outputText } })
    //         }
    //         if (postalCode && city) return sendOutput()

    //         GetLatlong(place.formatted_address, async (lat, lng) => {
    //             console.log("Coords: ", { lat, lng })
    //             const result = await (await fetch(`https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=AIzaSyDZLB0fWDwJaAiNonHWeTuiElj3as5ZiIo`)).json()
    //             console.log("Reverse geocode result: ", result.results[0].formatted_address)

    //             postalCode = result.results[0].formatted_address.split(" ").map(v => v.replaceAll(",", "")).find(value => value.length == 5 && !isNaN(parseInt(value)))
    //             sendOutput()
    //         })

    //     });
    // }, []);




    // useEffect(() => {
    //     const script = document.createElement('script');
    //     script.src = `https://maps.googleapis.com/maps/api/js?key=AIzaSyDZLB0fWDwJaAiNonHWeTuiElj3as5ZiIo&libraries=places&callback=initMap`;
    //     script.async = true;
    //     script.onload = initialize;
    //     document.body.appendChild(script);
    // }, []);



    const initialize = () => {
        const input = document.getElementById('searchTextField');
        const autocomplete = new google.maps.places.Autocomplete(input, {
            componentRestrictions: { country: 'us' },
            types: ['(regions)']
        });

        autocomplete.addListener('place_changed', function () {
            const place = autocomplete.getPlace();
            // console.log(place)
            let postalCode = place.address_components.find(value => value.short_name.length == 5 && !isNaN(parseInt(value.short_name)))?.short_name
            const name = place.name

            GetLatlong(place.formatted_address, async (lat, lng) => {
                console.log("Coords: ", { lat, lng })
                const result = await (await fetch(`https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=AIzaSyDZLB0fWDwJaAiNonHWeTuiElj3as5ZiIo`)).json()
                console.log("Reverse geocode result: ", result.results[0].formatted_address)

                postalCode = result.results[0].formatted_address.split(" ").map(v => v.replaceAll(",", "")).find(value => value.length == 5 && !isNaN(parseInt(value)))
                sendOutput()
            })


            const state = place.address_components.find(value => (value.short_name.length == 2) && (value.short_name.toUpperCase() == value.short_name))?.short_name


            const sendOutput = () => {
                if (!postalCode) { setError("Please type a valid ZIP code."); return props.onChange({ target: { value: "" } }) }
                if (!name) { setError("Couldn't obtain place name."); return props.onChange({ target: { value: "" } }) }
                if (!city) { setError("Couldn't obtain city name."); return props.onChange({ target: { value: "" } }) }
                if (!state) { setError("Couldn't obtain state name."); return props.onChange({ target: { value: "" } }) }

                console.log("postal: ", postalCode, "\n", "place: ", name, "\n", "city: ", city, "\n", "state: ", state)
                const outputText = `${name} (${city} - ${state} - ${postalCode})`
                setLocalText(outputText)
                props.onChange({ target: { value: outputText } })
            }
            if (postalCode && city) return sendOutput()





            console.log(name)
            console.log(postalCode)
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
                            {/* <Location
                                className=" bg-gray-100 focus:bg-white block border border-gray-500 focus:border-pink-700 focus:outline-none placeholder-gray-400 focus:placeholder-gray-300 px-2 py-2 lg:py-3 focus:ring-2 focus:ring-pink-700 rounded text-center lg:text-xl text-gray-900 w-full"
                                type="text"
                                text="Transport car FROM"
                                required
                                autocomplete={"google"}
                                onChange={(event) => {
                                    setOriginCity(event.target.value)
                                }}
                                value={originCity}
                                placeholder="ZIP or Address"
                            /> */}

                            {/* <Location /> */}

                            <input
                                {...register("shippingFrom", { required: true })}
                                id="searchTextField"
                                type="text"
                                size="50"
                                autoComplete={localText}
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
                                id="searchTextField2"
                                type="text"
                                size="50"
                                autoComplete="on"
                                className=" appearance-none bg-gray-100 focus:bg-white block border border-gray-500 focus:border-pink-700 focus:outline-none placeholder-gray-400 focus:placeholder-gray-300 px-2 py-2 lg:py-3 focus:ring-2 focus:ring-pink-700 rounded text-center lg:text-xl text-gray-900 w-full"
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