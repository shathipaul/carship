// import axios from "axios";
import styles from "../Form.module.scss";
import { useState, useEffect, useMemo } from "react";

import "@reach/combobox/styles.css";
import axios from "axios";
const Dropdown = ({
    title,
    placeholder,
    setCity,
    error,
    setError,
    dropId,
    stepOneOpen,
    setStepOneOpen,
    num,
}) => {
    const [value, setValue] = useState();
    const [filter, setFilter] = useState([]);
    const [FocusSp1Bx2, setFocusSp1Bx2] = useState(false);
    const [inputId, setInputId] = useState("city_from" + dropId);

    const handleChange = (e) => {
        const { value } = e.target;
        setValue(value);
        setCity(value);
        setStepOneOpen(num);
        axios
            .post("http://localhost:5000/places_autocomplete", {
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
            .post("http://localhost:5000/places_geocode", {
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



    return (
        <div>
            <div
                className='input-wrap input-wrap-list'
                style={{ marginBottom: "10px", width: "100%" }}>
                {error && (
                    <span class='city_error_from error-text'>
                        Please enter a valid Zip or City
                    </span>
                )}
                <input
                    className='input q-input'
                    id={inputId}
                    // type="search"
                    name='city_from'
                    value={value}
                    // autocomplete="off"
                    placeholder={placeholder}
                    onChange={handleChange}
                    onFocus={handleFocus}
                />
                <label for='city_from' className='input-label'>
                    {title}
                </label>
                {stepOneOpen && (
                    <ul
                        id='city_select'
                        className='list-select'
                        style={{ display: filter?.length === 0 ? "none" : "block" }}>
                        {filter &&
                            filter.map((city) => {
                                return (
                                    <li
                                        className='res'
                                        key={city?.place_id}
                                        onClick={() => {
                                            setValue(city?.description);
                                            SelectedCity(city?.place_id, city?.description);
                                            setFilter([]);
                                        }}
                                        style={{ cursor: "pointer" }}>
                                        {city?.description}
                                    </li>
                                );
                            })}
                    </ul>
                )}
            </div>
        </div>
    );
};

export default Dropdown;
