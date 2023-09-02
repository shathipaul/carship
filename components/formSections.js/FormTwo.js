import { rambla } from "@/pages";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";

let vehicleYearsArr = [];

export default function FormTwo({ onNext, onPrev, formData, setFormData }) {
    const [menuDropDownOpen, setMenuDropDownOpen] = useState(false);
    const [selectedYear, setSelectedYear] = useState('');
    const [selectedMake, setSelectedMake] = useState('');
    const [selectedModel, setSelectedModel] = useState('');
    const [vehicleMakeArr, setVehicleMakeArr] = useState([]);
    const [vehicleModelArr, setVehicleModelArr] = useState([]);
    const [makeId, setMakeId] = useState('')
    const [error, setError] = useState('');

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

    const [isOpen, setIsOpen] = useState(false);
    const [selectedOption, setSelectedOption] = useState("Select make");
    const options = ["Option 1", "Option 2", "Option 3", "Option 4"];

    const handleOptionClick = (option) => {
        setSelectedOption(option);
        setIsOpen(false);
    };

    const handleMouseEnter = () => {
        setIsOpen(true);
    };

    const handleMouseLeave = () => {
        setIsOpen(false);
    };

    return (
        <>
            <form
                onSubmit={handleSubmit(onSubmit)}
                className="content-center flex flex-col mt-8 space-y-8 lg:space-y-10 text-center">
                <div className="self-center">
                    <h4 className={`${rambla.className} text-2xl md:text-3xl lg:text-4xl`}>
                        <span className="bg-clip-text bg-gradient-to-r from-blue-900 text-transparent to-blue-400">
                            {formData.shippingFrom} to {formData.shippingTo}
                        </span>
                    </h4>
                </div>
                <div className="self-center">
                    <div className="text-lg lg:text-xl text-blue-900 font-semibold">
                        We have matches for your route!
                        <br />
                        <span className="text-bold text-blue-900 font-semibold text-sm lg:text-base uppercase">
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
                                className=" block bg-gray-100 focus:bg-white border-0 focus:border-blue-700 focus:outline-none placeholder-gray-400 focus:placeholder-gray-300 px-2 py-3 focus:ring-2 focus:ring-blue-700 text-center lg:text-xl text-gray-900 w-full disabled:opacity-50"
                            >
                                <option>Select Year:</option>
                                {
                                    vehicleYearsArr?.map((year, index) => (<option
                                        key={index}
                                        value={year}
                                    >{year}</option>))
                                }
                            </select>
                        </div>


                        <div className="mb-2 lg:mb-4 relative">
                            <div
                                className={`block bg-gray-100 focus:bg-white border-0 focus:border-blue-700 focus:outline-none placeholder-gray-400 focus:placeholder-gray-300 px-2 py-3 focus:ring-2 focus:ring-blue-700 text-center lg:text-xl text-gray-900 w-full ${!selectedYear ? "disabled opacity-50" : ""
                                    }`}
                                onMouseEnter={handleMouseEnter}
                                onMouseLeave={handleMouseLeave}
                                style={{ pointerEvents: !selectedYear ? "none" : "auto" }}>
                                <div
                                    className={`${!selectedYear ? "disabled" : ""}`}
                                    onClick={() => setIsOpen(!isOpen)}
                                >
                                    {selectedOption}
                                </div>
                                {isOpen && (
                                    <ul className="options">
                                        {vehicleMakeArr.map((vehicle, index) => (
                                            <li
                                                key={index}
                                                onClick={() => handleOptionClick(vehicle.name)}
                                            >
                                                {vehicle.name}
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                            {/* <select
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
                                className="block bg-gray-100 focus:bg-white border-0 focus:border-blue-700 focus:outline-none placeholder-gray-400 focus:placeholder-gray-300 px-2 py-3 focus:ring-2 focus:ring-blue-700 text-center lg:text-xl text-gray-900 w-full disabled:opacity-50">
                                <option>Select Make:</option>
                                {
                                    vehicleMakeArr?.map((vehicle, index) => <option
                                        key={index}
                                        value={vehicle.name}
                                    >{vehicle.name}</option>)
                                }
                            </select> */}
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
                                className="block bg-gray-100 focus:bg-white border-0 focus:border-blue-700 focus:outline-none placeholder-gray-400 focus:placeholder-gray-300 px-2 py-3 focus:ring-2 focus:ring-blue-700 text-center lg:text-xl text-gray-900 w-full disabled:opacity-50">
                                <option>Select Model:</option>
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
                                className="block bg-gray-100 focus:bg-white border-0 focus:border-blue-700 focus:outline-none placeholder-gray-400 focus:placeholder-gray-300 px-2 py-3 focus:ring-2 focus:ring-blue-700 text-center lg:text-xl text-gray-900 w-full disabled:opacity-50">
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
                                className="block bg-gray-100 focus:bg-white border-0 focus:border-blue-700 focus:outline-none placeholder-gray-400 focus:placeholder-gray-300 px-2 py-3 focus:ring-2 focus:ring-blue-700 text-center lg:text-xl text-gray-900 w-full disabled:opacity-50"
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
                        className="bg-gradient-to-r font-custom from-blue-900 hover:from-blue-700 italic disabled:opacity-50 px-5 py-3 lg:py-4 rounded shadow text-lg lg:text-xl to-blue-500 hover:to-blue-400 w-36 lg:w-44">
                        Continue »
                    </button>
                </div>
            </form>
        </>
    )
}