import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Navbar } from '../components/Common/Navbar';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { TimeSlotSelector } from '../components/Booking/TimeSlotSelector';
import { Button } from '../components/Common/Button';
import { ChevronLeft, MapPin } from 'lucide-react';

const TimeSelection = () => {
    const { movieId, cinemaId } = useParams();
    const navigate = useNavigate();
    const { movies, cinemas, shows, addBooking } = useData();
    const { user } = useAuth();

    const [selectedDate, setSelectedDate] = useState(new Date());
    const [selectedTime, setSelectedTime] = useState(null);
    const [isBooking, setIsBooking] = useState(false);

    const movie = movies.find(m => m.id == movieId);
    const cinema = cinemas.find(c => c.id == cinemaId);

    // Find valid shows for thi movie and cinema
    const validShows = shows.find(s => s.movieId == movieId && s.cinemaId == cinemaId);
    const availableTimes = validShows ? validShows.times : [];

    if (!movie || !cinema) {
        return <div>Loading...</div>;
    }

    const handleBooking = () => {
        if (!selectedTime) return;

        setIsBooking(true);
        // Simulate API call
        setTimeout(() => {
            const bookingDetails = {
                userEmail: user.email,
                movieTitle: movie.title,
                cinemaName: cinema.name,
                city: cinema.city,
                date: selectedDate.toLocaleDateString(),
                time: selectedTime,
                poster: movie.poster // Store poster for display
            };

            addBooking(bookingDetails);
            setIsBooking(false);
            navigate('/booking-success');
        }, 1000);
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
                <Button variant="ghost" className="mb-4 pl-0 hover:bg-transparent" onClick={() => navigate(-1)}>
                    <ChevronLeft className="h-4 w-4 mr-1" /> Back to Cinema Selection
                </Button>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-8">
                        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
                            <div className="flex justify-between items-start mb-6">
                                <div>
                                    <h2 className="text-2xl font-bold text-gray-900">{cinema.name}</h2>
                                    <div className="flex items-center gap-1 text-sm text-gray-500 mt-1">
                                        <MapPin className="h-4 w-4" />
                                        <span>{cinema.location}, {cinema.city}</span>
                                    </div>
                                </div>
                            </div>

                            <TimeSlotSelector
                                selectedDate={selectedDate}
                                setSelectedDate={setSelectedDate}
                                selectedTime={selectedTime}
                                setSelectedTime={setSelectedTime}
                                availableTimes={availableTimes}
                            />
                        </div>
                    </div>

                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden sticky top-24">
                            <div className="p-4 bg-gray-900 text-white">
                                <h3 className="font-bold">Booking Summary</h3>
                            </div>
                            <div className="p-6 space-y-4">
                                <div>
                                    <p className="text-xs text-gray-500 uppercase">Movie</p>
                                    <p className="font-medium text-gray-900">{movie.title}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 uppercase">Cinema</p>
                                    <p className="font-medium text-gray-900">{cinema.name}</p>
                                    <p className="text-xs text-gray-500">{cinema.city}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 uppercase">Date</p>
                                    <p className="font-medium text-gray-900">{selectedDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 uppercase">Time</p>
                                    <p className="font-medium text-gray-900">
                                        {selectedTime || <span className="text-gray-400 italic">Select a time</span>}
                                    </p>
                                </div>

                                <div className="pt-4 border-t border-gray-200">
                                    <Button
                                        className="w-full"
                                        size="lg"
                                        disabled={!selectedTime}
                                        onClick={handleBooking}
                                        isLoading={isBooking}
                                    >
                                        Book Ticket
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TimeSelection;
