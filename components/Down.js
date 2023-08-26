import React, { useEffect, useState } from 'react';


const Down = () => {
    const [selectedLocation, setSelectedLocation] = useState('');
    const [selectedZip, setSelectedZip] = useState('');

    // useEffect(() => {
    //     const script = document.createElement('script');
    //     script.src = `https://maps.googleapis.com/maps/api/js?key=AIzaSyDZLB0fWDwJaAiNonHWeTuiElj3as5ZiIo=places&callback=initialize`;
    //     script.async = true;
    //     document.body.appendChild(script);
    // }, []);

    const initialize = () => {
        const input = document.getElementById('searchTextField2');
        const autocomplete = new google.maps.places.Autocomplete(input, {
            componentRestrictions: { country: 'us' },
            types: ['(regions)'],
        });

        autocomplete.addListener('place_changed', function () {
            const place = autocomplete.getPlace();

            // Extract ZIP code from address components
            const zipComponent = place.address_components.find(
                (component) => component.types.includes('postal_code')
            );
            const zipCode = zipComponent ? zipComponent.long_name : '';

            setSelectedLocation(place.formatted_address);
            setSelectedZip(zipCode);
            console.log(selectedZip)
        });
    };

    console.log(selectedLocation)
    return (
        <div>
            <input
                className=" appearance-none bg-gray-100 focus:bg-white block border border-gray-500 focus:border-pink-700 focus:outline-none placeholder-gray-400 focus:placeholder-gray-300 px-2 py-2 lg:py-3 focus:ring-2 focus:ring-pink-700 rounded text-center lg:text-xl text-gray-900 w-full"
                type="text"
                autoComplete={selectedLocation}
                id="searchTextField2"
                placeholder="Enter a location"

            />
            {/* <div>
                <p>Selected Location: {selectedLocation}</p>
                <p>ZIP Code: {selectedZip}</p>
            </div> */}
        </div>
    );
};

export default Down;