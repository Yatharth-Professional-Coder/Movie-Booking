import React from 'react';
import { cn } from '../../utils/cn';

export const TimeSlotSelector = ({
    selectedDate,
    setSelectedDate,
    selectedTime,
    setSelectedTime,
    availableTimes
}) => {
    const dates = Array.from({ length: 7 }, (_, i) => {
        const date = new Date();
        date.setDate(date.getDate() + i);
        return date;
    });

    return (
        <div className="space-y-6">
            <div>
                <h3 className="text-sm font-medium text-gray-700 mb-3">Select Date</h3>
                <div className="flex gap-3 overflow-x-auto pb-2">
                    {dates.map((date) => {
                        const isSelected = date.toDateString() === selectedDate.toDateString();
                        return (
                            <button
                                key={date.toISOString()}
                                onClick={() => setSelectedDate(date)}
                                className={cn(
                                    "flex flex-col items-center justify-center min-w-[70px] p-2 rounded-lg border text-sm transition-colors",
                                    isSelected
                                        ? "bg-indigo-600 text-white border-indigo-600 shadow-md"
                                        : "bg-white text-gray-700 border-gray-200 hover:border-indigo-400"
                                )}
                            >
                                <span className="text-xs uppercase opacity-70">
                                    {date.toLocaleDateString('en-US', { weekday: 'short' })}
                                </span>
                                <span className="text-lg font-bold">
                                    {date.getDate()}
                                </span>
                            </button>
                        );
                    })}
                </div>
            </div>

            <div>
                <h3 className="text-sm font-medium text-gray-700 mb-3">Select Time</h3>
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
                    {availableTimes.map((time) => (
                        <button
                            key={time}
                            onClick={() => setSelectedTime(time)}
                            className={cn(
                                "py-2 px-4 rounded-md border text-sm font-medium transition-all",
                                selectedTime === time
                                    ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
                                    : "bg-white text-gray-900 border-gray-200 hover:border-indigo-400"
                            )}
                        >
                            {time}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};
