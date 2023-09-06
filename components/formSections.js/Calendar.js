import { useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

export default function Calendar({ selectedDate, setSelectedDate, selectedOperable, isCalendarOpen, handleCalendar }) {

    return (
        <>
            {isCalendarOpen && selectedOperable !== "Is Operable" &&

                <DatePicker
                    className="block font-semibold bg-gray-100 focus:bg-white border-0 border-blue-700 focus:outline-none placeholder-gray-400 focus:placeholder-gray-300 px-2 py-3 ring-2 ring-blue-700 text-center lg:text-xl text-gray-900 w-full disabled:opacity-50"
                    selected={selectedDate}
                    onChange={(date) => setSelectedDate(date)}
                    dateFormat="yyyy-MM-dd"
                    placeholderText="Select Date"
                />
            }
        </>
    )
}