import React from 'react';
import { Link } from 'react-router-dom';
import { Navbar } from '../components/Common/Navbar';
import { Button } from '../components/Common/Button';
import { CheckCircle, Home } from 'lucide-react';
import { useData } from '../context/DataContext';

const BookingSuccess = () => {
    const { bookings } = useData();
    // Get the latest booking
    const latestBooking = bookings[bookings.length - 1];

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <div className="max-w-3xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                <div className="bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden">
                    <div className="bg-green-600 p-8 flex flex-col items-center justify-center text-center">
                        <CheckCircle className="h-16 w-16 text-white mb-4" />
                        <h1 className="text-3xl font-bold text-white">Booking Confirmed!</h1>
                        <p className="text-green-100 mt-2">Your ticket has been successfully booked.</p>
                    </div>

                    {latestBooking && (
                        <div className="p-8 space-y-6">
                            <h2 className="text-xl font-bold text-gray-900 border-b pb-2">Ticket Details</h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-500">Movie</label>
                                    <p className="text-lg font-semibold text-gray-900">{latestBooking.movieTitle}</p>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-500">Cinema</label>
                                    <p className="text-lg font-semibold text-gray-900">{latestBooking.cinemaName}</p>
                                    <p className="text-sm text-gray-600">{latestBooking.city}</p>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-500">Date</label>
                                    <p className="text-lg font-semibold text-gray-900">{latestBooking.date}</p>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-500">Time</label>
                                    <p className="text-lg font-semibold text-gray-900">{latestBooking.time}</p>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-500">Booking ID</label>
                                    <p className="text-sm font-mono text-gray-600">{latestBooking.id}</p>
                                </div>
                            </div>
                        </div>
                    )}

                    <div className="bg-gray-50 px-8 py-6 flex justify-center">
                        <Link to="/">
                            <Button variant="primary" className="flex items-center gap-2">
                                <Home className="h-4 w-4" /> Go to Dashboard
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookingSuccess;
