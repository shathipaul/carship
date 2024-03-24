import { rambla } from "@/pages";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

let vehicleYearsArr = [];

export default function FormTwo({ onNext, onPrev, formData, setFormData }) {
    const [selectedYear, setSelectedYear] = useState("Select Year");
    const [selectedMake, setSelectedMake] = useState("Select Make");
    const [selectedModel, setSelectedModel] = useState("Select Model");
    const [selectedOperable, setSelectedOperable] = useState("Is Operable?")
    const [vehicleMakeArr, setVehicleMakeArr] = useState([]);
    const [vehicleModelArr, setVehicleModelArr] = useState([]);
    const [isYearOpen, setIsYearOpen] = useState(false);
    const [isMakeOpen, setIsMakeOpen] = useState(false);
    const [isModelOpen, setIsModelOpen] = useState(false);
    const [isOperable, setIsOperable] = useState(false);
    const [selectedDate, setSelectedDate] = useState(null);
    const [makeId, setMakeId] = useState('');
    const [error, setError] = useState('');
    const datePickerRef = useRef(null);

    const [calenderValue, setCalenderValue] = useState('')

    const { register, handleSubmit, setValue, formState: { isDirty, isValid } } = useForm({ mode: "onChange" });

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

    const handleYearClick = (year) => {
        setSelectedYear(year);
        setIsYearOpen(false);
        setValue('vehicleYear', year);
        setIsMakeOpen(true);
    };

    const handleMakeClick = (make) => {
        setSelectedMake(make);
        setIsMakeOpen(false);
        const selectedVehicle = vehicleMakeArr.find(vehicle => vehicle.name === make);
        if (selectedVehicle) {
            setMakeId(selectedVehicle.id);
        }
        setValue('vehicleMake', make);
        setIsModelOpen(true);
    };

    const handleModelClick = (model) => {
        setSelectedModel(model);
        setIsModelOpen(false);
        setValue('vehicleModel', model);
        setIsOperable(true);
    }

    const handleOperable = (option) => {
        setSelectedOperable(option);
        setIsOperable(false);
        setValue('vehicleOperable', option);
    }

    const handleCalender = (date) => {
        setCalenderValue(date ? date.toISOString().slice(0, 10) : '')
        setValue('shippingDate', date);
    }

    const clearSelectedYear = () => {
        setSelectedYear("Select Year");
    };
    const clearSelectedMake = () => {
        setSelectedMake("Select Make");
        setSelectedModel("Select Model");
        setSelectedOperable("Is Operable?")
    };
    const clearSelectedModel = () => {
        setSelectedModel("Select Model");
        setSelectedOperable("Is Operable?")
    };

    useEffect(() => {
        if (selectedOperable !== 'Is Operable?') {
            datePickerRef.current.setOpen(true);
        }
    }, [selectedOperable]);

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
                        <span className="">
                            {formData.shippingFrom} to {formData.shippingTo}
                        </span>
                    </h4>
                </div>
                <div className="self-center">
                    <div className="text-lg lg:text-xl font-semibold">
                        We have matches for your route!
                        <br />
                        <span className="text-bold font-semibold text-sm lg:text-base uppercase">
                            Step 2 of 3 - Vehicle
                        </span>
                    </div>
                </div>
                <div className="bg-blue-700 max-w-md px-3 pt-2 pb-9  rounded self-center w-full">
                    <div className="self-center">
                        <h4 className={`${rambla.className} text-2xl md:text-3xl lg:text-3xl capitalize`}>

                            Get An Instant Quote

                        </h4>
                    </div>
                    <div className="self-center  font-semibold pb-2">
                        <div className="text-lg lg:text-lg capitalize">
                            or call now
                        </div>
                    </div>
                    <div className="grid grid-cols-1">
                        <div className="mb-2 lg:mb-4 relative">
                            <label className="block font-bold mb-2 tracking-wide text-xs lg:text-sm uppercase">
                                What Type of Vehicle?
                            </label>
                            <div
                                onMouseEnter={() => setIsYearOpen(true)}
                                onMouseLeave={() => setIsYearOpen(false)}
                                className=" block font-semibold bg-gray-100 focus:bg-white border-0 border-blue-700 focus:outline-none placeholder-gray-400 focus:placeholder-gray-300 px-2 py-3 ring-2 ring-blue-700 text-center text-xl text-gray-900 w-full disabled:opacity-50"
                            >
                                <div
                                    onClick={() => setIsYearOpen(!isYearOpen)}
                                    onMouseEnter={clearSelectedYear}
                                >
                                    {selectedYear}
                                </div>
                                {isYearOpen && (
                                    <ul className="options">
                                        {vehicleYearsArr.map((year, index) => (
                                            <li
                                                key={index}
                                                onClick={() => handleYearClick(year)}
                                            >
                                                {year}
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                            <input
                                {...register("vehicleYear", { required: true })}
                                value={selectedYear}
                                className="hidden"
                            />
                        </div>
                        <div className="mb-2 lg:mb-4 relative">
                            <div

                                className={`block font-semibold bg-gray-100 focus:bg-white border-0 border-blue-700 focus:outline-none placeholder-gray-400 focus:placeholder-gray-300 px-2 py-3 ring-2 ring-blue-700 text-center text-xl text-gray-900 w-full ${selectedYear === "Select Year" ? "disabled opacity-50" : ""
                                    }`}
                                onMouseEnter={() => setIsMakeOpen(true)}
                                onMouseLeave={() => setIsMakeOpen(false)}
                            >
                                <div
                                    className={`${!selectedYear ? "disabled" : ""}`}
                                    onClick={() => setIsMakeOpen(!isMakeOpen)}
                                    onMouseEnter={clearSelectedMake}
                                >
                                    {selectedMake}
                                </div>
                                {isMakeOpen && selectedYear !== "Select Year" && (
                                    <ul className="options">
                                        {vehicleMakeArr.map((vehicle, index) => (
                                            <li
                                                key={index}
                                                onClick={() => handleMakeClick(vehicle.name)}
                                            >
                                                {vehicle.name}
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                            <input
                                {...register("vehicleMake", { required: true })}
                                value={selectedMake}
                                className="hidden"
                            />
                        </div>

                        <div className="mb-5 lg:mb-10 relative">
                            <div
                                onMouseEnter={() => setIsModelOpen(true)}
                                onMouseLeave={() => setIsModelOpen(false)}
                                className={`block font-semibold bg-gray-100 focus:bg-white border-0 border-blue-700 focus:outline-none placeholder-gray-400 focus:placeholder-gray-300 px-2 py-3 ring-2 ring-blue-700 text-center text-xl text-gray-900 w-full ${selectedMake === "Select Make" ? "disabled opacity-50" : ""
                                    }`}>

                                <div
                                    className={`${!selectedMake ? "disabled" : ""}`}
                                    onClick={() => setIsModelOpen(!isModelOpen)}
                                    onMouseEnter={clearSelectedModel}
                                >
                                    {selectedModel}
                                </div>
                                {isModelOpen && selectedMake !== "Select Make" && (
                                    <ul className="options">
                                        {vehicleModelArr?.map((model, index) => {
                                            if (model.make_id === makeId) {
                                                return (
                                                    <li key={index}
                                                        onClick={() => handleModelClick(model.name)}>
                                                        {model.name}
                                                    </li>
                                                );
                                            }
                                            return null;
                                        })}
                                        {vehicleModelArr?.every(model => model.make_id !== makeId) && (
                                            <li value="noModelToShow">No model to show</li>
                                        )}
                                    </ul>
                                )}
                            </div>
                            <input
                                {...register("vehicleModel", { required: true })}
                                value={selectedModel}
                                className="hidden"
                            />
                        </div>
                        <div className="mb-5 lg:mb-10 relative">
                            <label className="block font-bold mb-2 tracking-wide text-xs lg:text-sm uppercase">
                                Is the vehicle operable?
                            </label>
                            <div
                                className="block font-semibold bg-gray-100 focus:bg-white border-0 border-blue-700 focus:outline-none placeholder-gray-400 focus:placeholder-gray-300 px-2 py-3 ring-2 ring-blue-700 text-center text-xl text-gray-900 w-full disabled:opacity-50">

                                <div
                                    onClick={() => setIsOperable(!isOperable)}>
                                    {selectedOperable}
                                </div>
                                {isOperable && selectedModel !== "Select Model" && (
                                    <ul>
                                        <li onClick={() => handleOperable('No')}>No</li>
                                        <li onClick={() => handleOperable('Yes')}>Yes</li>
                                    </ul>
                                )}
                            </div>
                            <input
                                {...register("vehicleOperable", { required: true })}
                                value={selectedOperable}
                                className="hidden"
                            />
                        </div>
                        <div className="relative">
                            <label className="block font-bold mb-2 tracking-wide text-xs lg:text-sm uppercase">
                                When would you like to ship?
                            </label>
                            <div className="block font-semibold bg-gray-100 focus:bg-white border-0 border-blue-700 focus:outline-none placeholder-gray-400 focus:placeholder-gray-300 px-2 py-3 ring-2 ring-blue-700 text-center lg:text-xl text-gray-900 w-full disabled:opacity-50">
                                {selectedOperable !== 'Is Operable' && (
                                    <DatePicker
                                        ref={datePickerRef}
                                        className="bg-gray-100 text-center placeholder:text-black placeholder:text-lg text-lg "
                                        onChange={(date) => {
                                            setSelectedDate(date);
                                            handleCalender(date);
                                        }}
                                        selected={selectedDate}
                                        dateFormat="yyyy-MM-dd"
                                        placeholderText="Select Date"
                                    />
                                )}
                                {/* <input
                                    {...register('shippingDate', { required: true })}
                                    value={selectedDate ? selectedDate.toISOString().slice(0, 10) : ''}
                                    className="hidden"
                                /> */}
                                <input
                                    {...register('shippingDate', { required: true })}
                                    value={calenderValue}
                                    className="hidden"
                                />
                            </div>
                            {/* <input
                                {...register('shippingDate', { required: true })}
                                value={calenderValue}
                            // className="hidden"
                            /> */}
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
                        // disabled={!isDirty || !isValid}
                        className="bg-gradient-to-r font-custom from-blue-900 hover:from-blue-700 italic disabled:opacity-50 px-5 py-3 lg:py-4 rounded shadow text-lg lg:text-xl to-blue-500 hover:to-blue-400 w-36 lg:w-44">
                        Continue »
                    </button>
                </div>
            </form >
        </>
    )
}