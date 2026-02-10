import React from 'react';
import { MapPin } from 'lucide-react';
import { Button } from '../Common/Button';

export const CinemaCard = ({ cinema, onSelect }) => {
    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start">
                <div>
                    <h3 className="text-lg font-bold text-gray-900">{cinema.name}</h3>
                    <div className="flex items-center gap-1 text-sm text-gray-500 mt-1">
                        <MapPin className="h-4 w-4" />
                        <span>{cinema.location}, {cinema.city}</span>
                    </div>
                </div>
                <Button onClick={() => onSelect(cinema)}>View Shows</Button>
            </div>
        </div>
    );
};
