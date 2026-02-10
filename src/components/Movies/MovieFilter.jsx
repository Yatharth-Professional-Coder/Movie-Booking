import React from 'react';
import { Input } from '../Common/Input';
import { useData } from '../../context/DataContext';

export const MovieFilter = ({
    selectedCity,
    setSelectedCity,
    searchQuery,
    setSearchQuery
}) => {
    const { cinemas } = useData();

    // Extract unique cities from cinemas
    const cities = [...new Set(cinemas.map(cinema => cinema.city))];

    return (
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 mb-6 flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">Search Movies</label>
                <Input
                    placeholder="Search by movie name..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>
            <div className="w-full sm:w-64">
                <label className="block text-sm font-medium text-gray-700 mb-1">Filter by City</label>
                <select
                    className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    value={selectedCity}
                    onChange={(e) => setSelectedCity(e.target.value)}
                >
                    <option value="">All Cities</option>
                    {cities.map(city => (
                        <option key={city} value={city}>{city}</option>
                    ))}
                </select>
            </div>
        </div>
    );
};
