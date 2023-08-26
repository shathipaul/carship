import { rambla } from "@/pages";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

let vehicleYearsArr = [];

export default function FormTwo({ onNext, onPrev, formData, setFormData }) {
    const [selectedYear, setSelectedYear] = useState(null);
    const [selectedMake, setSelectedMake] = useState(null);
    const [selectedModel, setSelectedModel] = useState(null);
    const [vehicleMakeArr, setVehicleMakeArr] = useState([]);
    const [vehicleModelArr, setVehicleModelArr] = useState([]);
    const [makeId, setMakeId] = useState(null)
    const [error, setError] = useState(null);

    const { register, handleSubmit, formState: { isDirty, isValid } } = useForm({ mode: "onChange" });

    const onSubmit = data => {
        onNext()
        setFormData((prevData) => ({ ...prevData, ...data }))
    };

    useEffect(() => {
        for (var i = new Date().getUTCFullYear(); i >= 1980; i--) {
            vehicleYearsArr.push(i.toString())
        }
    }, []);

    useEffect(() => {
        const fetchVehicleMakeData = async () => {
            try {
                const response = await fetch('/car_makes.json');
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                const data = await response.json();
                setVehicleMakeArr(data.data);
            } catch (err) {
                setError(err);
            }
        };

        fetchVehicleMakeData();
    }, []);

    useEffect(() => {
        const fetchVehicleModelData = async () => {
            try {
                const response = await fetch('/car_models.json');
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                const data = await response.json();
                setVehicleModelArr(data);
            } catch (err) {
                setError(err);
            }
        };

        fetchVehicleModelData();
    }, []);

    // useEffect(() => {
    //     async function getManufacturesData() {
    //         if (page >= 3) return setVehicleMakeArr(vehicleMakeArr.sort((a, b) => a > b ? 1 : a == b ? 0 : -1))
    //         const response = await fetch('https://vpic.nhtsa.dot.gov/api/vehicles/getallmanufacturers?format=json&page=' + page);

    //         if (response.ok) {
    //             const data = await response.json();
    //             console.log(data)

    //             const companiesList = [...new Set(data.Results.map(a => a.Mfr_CommonName).filter(a => a != null))]

    //             console.log({ companiesList })
    //             setVehicleMakeArr([...new Set([...vehicleMakeArr, ...companiesList])])
    //             setPage(page + 1)
    //         } else {
    //             const errorData = await response.json();
    //             console.error('Error:', errorData);
    //         }
    //     }

    //     getManufacturesData()
    // }, [page])

    // const onVehicleMakeSelect = async (make) => {
    //     var arr = []
    //     arr.loading = true
    //     setVehicleModelArr(arr)
    //     const response = await fetch(`https://vpic.nhtsa.dot.gov/api/vehicles/getmodelsformakeyear/make/${encodeURIComponent(make)}/modelyear/${encodeURIComponent(selectedYear)}?format=json`);

    //     if (response.ok) {
    //         const data = await response.json();
    //         const modelsList = [...new Set(data.Results.map(a => a.Model_Name).filter(a => a != null))]
    //         console.log("Models for " + make + ":", modelsList)
    //         setVehicleModelArr(modelsList)
    //     } else {
    //         const errorData = await response.json();
    //         console.error('Error:', errorData);
    //     }
    // }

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
                                {...register("vehicleYear", { required: true })}
                                data-native-menu="false"
                                id="vehicleYear"
                                value={selectedYear}
                                autocomplete={vehicleYearsArr}
                                onChange={(e) => setSelectedYear(e.target.value)}
                                className="block bg-gray-100 focus:bg-white border border-gray-500 focus:border-pink-700 focus:outline-none placeholder-gray-400 focus:placeholder-gray-300 px-2 py-2 focus:ring-2 focus:ring-pink-700 rounded text-center lg:text-xl text-gray-900 w-full disabled:opacity-50"
                            >
                                <option value={null}>Select Year:</option>
                                {
                                    vehicleYearsArr?.map((year, index) => (<option
                                        className=" bg-gradient-to-t from-slate-600"
                                        key={index}
                                        value={year}
                                    >{year}</option>))
                                }
                            </select>
                        </div>
                        <div className="mb-2 lg:mb-4 relative">
                            <select
                                {...register("vehicleMake", { required: true })}
                                data-native-menu="false"
                                id="vehicleMake"
                                value={selectedMake}
                                autocomplete={vehicleMakeArr}
                                disabled={!selectedYear}
                                onChange={(e) => {
                                    setSelectedMake(e.target.value);
                                    const selectedVehicle = vehicleMakeArr.find(vehicle => vehicle.name === e.target.value);
                                    if (selectedVehicle) {
                                        setMakeId(selectedVehicle.id);
                                    }
                                }}
                                className="block bg-gray-100 focus:bg-white border border-gray-500 focus:border-pink-700 focus:outline-none placeholder-gray-400 focus:placeholder-gray-300 px-2 py-2 focus:ring-2 focus:ring-pink-700 rounded text-center lg:text-xl text-gray-900 w-full disabled:opacity-50">
                                <option value={null}>Select Make:</option>
                                {
                                    vehicleMakeArr?.map((vehicle, index) => <option
                                        key={index}
                                        value={vehicle.name}
                                    >{vehicle.name}</option>)
                                }
                            </select>
                        </div>
                        <div className="mb-5 lg:mb-10 relative">
                            <select
                                {...register("vehicleModel", { required: true })}
                                data-native-menu="false"
                                id="vehicleModel"
                                value={selectedModel}
                                autocomplete={vehicleModelArr}
                                disabled={!selectedMake}
                                onChange={(e) => setSelectedModel(e.target.value)}
                                className="block bg-gray-100 focus:bg-white border border-gray-500 focus:border-pink-700 focus:outline-none placeholder-gray-400 focus:placeholder-gray-300 px-2 py-2 focus:ring-2 focus:ring-pink-700 rounded text-center lg:text-xl text-gray-900 w-full disabled:opacity-50">
                                <option value={null}>Select Model:</option>
                                {vehicleModelArr?.map((model, index) => {
                                    if (model.make_id === makeId) {
                                        return (
                                            <option key={index} value={model.name}>
                                                {model.name}
                                            </option>
                                        );
                                    }
                                    return null;
                                })}
                                {vehicleModelArr?.every(model => model.make_id !== makeId) && (
                                    <option value="noModelToShow">No model to show</option>
                                )}
                            </select>
                        </div>
                        <div className="mb-5 lg:mb-10 relative">
                            <label className="block font-bold mb-2 tracking-wide text-xs lg:text-sm uppercase">
                                Is the vehicle operable?
                            </label>
                            <select
                                {...register("vehicleOperable", { required: true })}
                                data-native-menu="false"
                                id="vehicleOperable"
                                className="block bg-gray-100 focus:bg-white border border-gray-500 focus:border-pink-700 focus:outline-none placeholder-gray-400 focus:placeholder-gray-300 px-2 py-2 focus:ring-2 focus:ring-pink-700 rounded text-center lg:text-xl text-gray-900 w-full disabled:opacity-50">
                                <option value="yes">Yes</option>
                                <option value="no">No</option>
                            </select>
                        </div>
                        <div className="relative">
                            <label className="block font-bold mb-2 tracking-wide text-xs lg:text-sm uppercase">
                                When would you like to ship?
                            </label>
                            <input
                                {...register("shippingDate", { required: true })}
                                data-native-menu="false"
                                id="shippingDate"
                                type="date"
                                className="block bg-gray-100 focus:bg-white border border-gray-500 focus:border-pink-700 focus:outline-none placeholder-gray-400 focus:placeholder-gray-300 px-2 py-2 focus:ring-2 focus:ring-pink-700 rounded text-center lg:text-xl text-gray-900 w-full disabled:opacity-50"
                            />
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