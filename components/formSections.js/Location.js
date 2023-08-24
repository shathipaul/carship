import React, { useEffect, useRef, useState } from 'react';

function LocationInput(props) {
    const [suggestions, setSuggestions] = useState([]);
    const inputRef = useRef();

    useEffect(() => {
        if (!window.google) {
            console.warn("Places API failed to load");
            return;
        }

        const autoComplete = new window.google.maps.places.Autocomplete(
            inputRef.current,
            {
                types: ['(regions)'],
                componentRestrictions: { country: 'us' }
            }
        );

        autoComplete.addListener('place_changed', () => {
            const place = autoComplete.getPlace();
            if (!place) return;

            // Extract state from place
            const stateComponent = place.address_components.find(
                component => component.types.includes('administrative_area_level_1')
            );

            if (stateComponent) {
                const state = stateComponent.short_name;
                props.onChange(state);
            }
        });

        autoComplete.addListener('predictions_changed', () => {
            const newSuggestions = autoComplete.getPlacePredictions();
            setSuggestions(newSuggestions);
        });
    }, []);

    return (
        <div>
            <input
                ref={inputRef}
                type="text"
                placeholder="Enter state"
                onChange={() => setSuggestions([])}
            />
            <ul>
                {suggestions.map((suggestion, index) => (
                    <li key={index}>{suggestion.description}</li>
                ))}
            </ul>
        </div>
    );
}

function App() {
    const [selectedState, setSelectedState] = useState('');

    console.log(selectedState)

    return (
        <div>
            <LocationInput onChange={setSelectedState} />
            <p>Selected state: {selectedState}</p>
        </div>
    );
}

export default App;






