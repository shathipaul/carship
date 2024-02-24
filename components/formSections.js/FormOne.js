import React, { useState } from 'react';
import { LoadScript, Autocomplete } from '@react-google-maps/api';
import { useForm } from 'react-hook-form';
import { rambla } from '@/pages';

const libraries = ['places'];

export default function FormOne({ onNext, setFormData }) {
    const [value, setValue] = useState();
    const [filter, setFilter] = useState([]);
    const [FocusSp1Bx2, setFocusSp1Bx2] = useState(false);
    const [inputValue1, setInputValue1] = useState('')
    // const [inputId, setInputId] = useState("city_from" + dropId);


    const { register, handleSubmit, formState: { isDirty, isValid } } = useForm();

    const onSubmit = data => {
        onNext()
        setFormData(data)
    }

    const handleChange = (e) => {
        const { value } = e.target;
        setValue(value);
        setCity(value);
        // setStepOneOpen(num);
        axios
            .post("http://localhost:4000/places_autocomplete", {
                query: value,
            })
            .then(function (response) {
                setFilter(response.data.predictions);
            })
            .catch(function (error) {
                // handle error
                console.log(error);
            });
    };

    const handleFocus = () => {
        setError(false);
    };

    const SelectedCity = (e, city) => {
        axios
            .post("http://localhost:4000/places_geocode", {
                query: e,
            })
            .then(function (response) {
                for (let i = 0; i < response.data.results.length; i++) {
                    for (let j = 0; j < response.data.results[i].types.length; j++) {
                        const element = response.data.results[i].types[j];
                        if (element == "postal_code") {
                            const post_code =
                                response.data.results[i].address_components[0].long_name;
                            setValue(
                                city.slice(0, -5) + " " + post_code + "" + city.slice(-5)
                            );
                            setCity(
                                city.slice(0, -5) + " " + post_code + "" + city.slice(-5)
                            );
                            var lmao =
                                city.slice(0, -5) + " " + post_code + "" + city.slice(-5);
                            console.log(lmao.slice(-10, -5));
                            console.log(lmao.slice(-13, -11));
                            console.log(lmao.slice(0, -15));
                        }
                    }
                }
            })
            .catch(function (error) {
                // handle error
                console.log(error);
            });

        if (dropId == 1) {
            setFocusSp1Bx2(true);
            document.getElementById("city_from2").focus();
        }
    };

    const handleValue = (value) => {
        setInputValue1(value)
    }

    console.log(inputValue1)

    // const handleFromPlaceChanged = (place) => {
    //     if (place && place.address_components) {
    //         const zipCodeComponent = place.address_components.find(
    //             (component) => component.types.includes('postal_code')
    //         );
    //         if (zipCodeComponent) {
    //             const zipCode = zipCodeComponent.long_name;
    //             setFromLocation(zipCode);
    //             setFromZipCode(zipCode);
    //             console.log('From Zip Code:', zipCode);
    //         } else {
    //             console.error('No postal code found in place:', place);
    //         }
    //     } else {
    //         console.error('Invalid place object:', place);
    //     }
    // };

    // const handleToPlaceChanged = (place) => {
    //     if (place && place.address_components) {
    //         const zipCodeComponent = place.address_components.find(
    //             (component) => component.types.includes('postal_code')
    //         );
    //         if (zipCodeComponent) {
    //             const zipCode = zipCodeComponent.long_name;
    //             setToLocation(zipCode);
    //             setToZipCode(zipCode); // Set the zip code separately
    //             console.log('To Zip Code:', zipCode);
    //         } else {
    //             console.error('No postal code found in place:', place);
    //         }
    //     } else {
    //         console.error('Invalid place object:', place);
    //     }
    // };


    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="content-center flex flex-col mt-8 space-y-5 lg:space-y-6 text-center"
        >
            <div className="self-center">
                <h4 className={`${rambla.className} text-2xl md:text-3xl lg:text-4xl`}>
                    <span className="">
                        Calculate Shipping Rates
                    </span>
                </h4>
            </div>
            <div className="self-center  font-semibold">
                <div className="text-lg lg:text-xl">
                    Time is money. Lets save both!
                    <br />
                    <span className="text-bold text-sm lg:text-base uppercase">
                        Step 1 of 3 - Route
                    </span>
                </div>
            </div>



            <div className="bg-blue-700 max-w-md py-6 lg:py-10 px-4  rounded self-center w-full">
                <div className="grid grid-cols-1">
                    <LoadScript googleMapsApiKey="AIzaSyDZLB0fWDwJaAiNonHWeTuiElj3as5ZiIo" libraries={libraries}>
                        <Autocomplete
                            // onLoad={(autocomplete) => console.log('autocomplete from: ', autocomplete)}
                            // onPlaceChanged={handleFromPlaceChanged}
                            options={{
                                types: ['(regions)'],
                                componentRestrictions: { country: 'us' },
                            }}

                        >
                            <div className="mb-3  relative bg-gray-100">
                                <label className="block font-bold pt-2 px-4 text-start tracking-wide text-xs lg:text-sm uppercase text-blue-900">
                                    Where is your vehicle now?
                                </label>

                                <input
                                    {...register("shippingFrom", { required: true })}
                                    type="text"
                                    size="50"
                                    // autoComplete="on"
                                    onSelect={(e) => handleValue(e.target.value)}
                                    value={value}
                                    className="appearance-none bg-gray-100  block focus:outline-none placeholder-gray-400  px-4 py-3 text-lg text-gray-900 w-full border-0 font-semibold"
                                    placeholder="Enter City or Zip"
                                // onChange={handleChange}
                                // onFocus={handleFocus}
                                />
                            </div>
                        </Autocomplete>
                        <Autocomplete
                            // onLoad={(autocomplete) => console.log('autocomplete to: ', autocomplete)}
                            // onPlaceChanged={handleToPlaceChanged}
                            options={{
                                types: ['(regions)'],
                                componentRestrictions: { country: 'us' },
                            }}
                        >
                            <div className="relative bg-gray-100">
                                <label className="block text-start px-4 font-bold pt-2 tracking-wide text-xs lg:text-sm uppercase text-blue-900">
                                    Where are you shipping to?
                                </label>

                                <input
                                    {...register("shippingTo", { required: true })}
                                    type="text"
                                    size="50"
                                    autoComplete="on"
                                    // value={toLocation}
                                    className="appearance-none bg-gray-100 block focus:outline-none placeholder-gray-400 focus:placeholder-gray-400 px-4 py-3  text-lg text-gray-900 w-full border-0 font-semibold"
                                    placeholder="Enter City or Zip"
                                // onChange={handleChange}
                                // onFocus={handleFocus}
                                />
                            </div>
                        </Autocomplete>
                    </LoadScript>
                    <div className="flex justify-center relative self-center space-x-5 w-full pt-4">
                        <button
                            type="submit"
                            disabled={!isDirty || !isValid}
                            className="bg-gradient-to-r font-custom from-blue-500 hover:from-blue-200 italic disabled:opacity-50 px-5 py-3 lg:py-4 rounded shadow text-lg lg:text-xl to-blue-200 hover:to-blue-500 w-full"
                        >
                            Continue »
                        </button>
                    </div>

                </div>
            </div>

        </form>
    )

}