import { rambla } from "@/pages";
import axios from "axios";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

export default function FormTwo({ onNext, onPrev, formData, setFormData }) {
    const [carData, setCarData] = useState([])
    const { register, handleSubmit, formState: { isSubmitting, isDirty, isValid } } = useForm({ mode: "onChange" });

    const onSubmit = data => {
        onNext()
        setFormData((prevData) => ({ ...prevData, ...data }))
    }

    useEffect(() => {
        async function fetchData() {
            try {
                const response = await axios.get('https://vpic.nhtsa.dot.gov/api/vehicles/GetMakesForVehicleType/car?format=json');
                setCarData(response.data.Results);
            } catch (error) {
                console.error('Error fetching data:', error);
            }
        }

        fetchData();
    }, []);

    // console.log(carData)
    return (
        <>
            <form
                onSubmit={handleSubmit(onSubmit)}
                className="content-center flex flex-col mt-8 space-y-8 lg:space-y-10 text-center">
                <div className="self-center">
                    <h4 className={`${rambla.className} text-2xl md:text-3xl lg:text-4xl`}>
                        <span className="bg-clip-text bg-gradient-to-r from-green-400 text-transparent to-blue-600">
                            {formData.shippingFrom} to {formData.shippingTo}
                        </span>
                    </h4>
                </div>
                <div className="self-center">
                    <div className="text-lg lg:text-xl text-white">
                        We have matches for your route!
                        <br />
                        <span className="text-bold text-gray-200 text-sm lg:text-base uppercase">
                            Step 2 of 3 - Vehicle
                        </span>
                    </div>
                </div>
                <div className="bg-gray-300 bg-opacity-10 max-w-md p-5 lg:p-8 rounded self-center w-full">
                    <div className="grid grid-cols-1">
                        <div className="mb-2 lg:mb-4 relative">
                            <label className="block font-bold mb-2 tracking-wide text-xs lg:text-sm uppercase">
                                What Type of Vehicle?
                            </label>
                            <select
                                {...register("year", { required: true })}
                                id="year"
                                className="block bg-gray-100 focus:bg-white border border-gray-500 focus:border-pink-700 focus:outline-none placeholder-gray-400 focus:placeholder-gray-300 px-2 py-2 focus:ring-2 focus:ring-pink-700 rounded text-center lg:text-xl text-gray-900 w-full">
                                <option value={null}>Select Year:</option>
                                <option value="2023">2023</option>
                                <option value="2022">2022</option>
                                <option value="2021">2021</option>
                            </select>
                        </div>
                        <div className="mb-2 lg:mb-4 relative">
                            <select
                                {...register("vehicleName", { required: true })}
                                id="vehicleName"
                                className="block bg-gray-100 focus:bg-white border border-gray-500 focus:border-pink-700 focus:outline-none placeholder-gray-400 focus:placeholder-gray-300 px-2 py-2 focus:ring-2 focus:ring-pink-700 rounded text-center lg:text-xl text-gray-900 w-full disabled:opacity-50">
                                <option value={null}>Select Make:</option>
                                {
                                    carData.map(e => <option key={e.MakeId} value={e.MakeName}>{e.MakeName}</option>)
                                }
                            </select>
                        </div>
                        <div className="mb-5 lg:mb-10 relative">
                            <select
                                {...register("vehicleModel", { required: true })}
                                id="vehicleModel"
                                className="block bg-gray-100 focus:bg-white border border-gray-500 focus:border-pink-700 focus:outline-none placeholder-gray-400 focus:placeholder-gray-300 px-2 py-2 focus:ring-2 focus:ring-pink-700 rounded text-center lg:text-xl text-gray-900 w-full disabled:opacity-50">
                                <option value={null}>Select Model:</option>
                                <option value="Integra">Integra</option>
                                <option value="MDX">MDX</option>
                                <option value="NSX">NSX</option>
                                <option value="RDX">RDX</option>
                                <option value="TLX">TLX</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>
                        <div className="mb-5 lg:mb-10 relative">
                            <label className="block font-bold mb-2 tracking-wide text-xs lg:text-sm uppercase">
                                Is the vehicle operable?
                            </label>
                            <select
                                {...register("vehicleOperable", { required: true })}
                                id="vehicleOperable"
                                className="block bg-gray-100 focus:bg-white border border-gray-500 focus:border-pink-700 focus:outline-none placeholder-gray-400 focus:placeholder-gray-300 px-2 py-2 focus:ring-2 focus:ring-pink-700 rounded text-center lg:text-xl text-gray-900 w-full">
                                <option value="yes">Yes</option>
                                <option value="no">No</option>
                            </select>
                        </div>
                        <div className="relative">
                            <label className="block font-bold mb-2 tracking-wide text-xs lg:text-sm uppercase">
                                When would you like to ship?
                            </label>
                            <select
                                {...register("shippingDuration", { required: true })}
                                id="shippingDuration"
                                className="block bg-gray-100 focus:bg-white border border-gray-500 focus:border-pink-700 focus:outline-none placeholder-gray-400 focus:placeholder-gray-300 px-2 py-2 focus:ring-2 focus:ring-pink-700 rounded text-center lg:text-xl text-gray-900 w-full">
                                <option value="as soon as possible">As soon as possible</option>
                                <option value="within a week">Within a week</option>
                                <option value="within 2 weeks">Within 2 weeks</option>
                                <option value="within 3 weeks">Within 3 weeks</option>
                            </select>
                        </div>
                    </div>

                </div>
                <div className="flex justify-center relative self-center space-x-5 w-full">
                    <button
                        onClick={() => onPrev()}
                        className="bg-gray-500 hover:bg-gray-600 font-custom italic px-5 py-3 lg:py-4 rounded shadow text-lg lg:text-xl w-36 lg:w-44">
                        « Back
                    </button>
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