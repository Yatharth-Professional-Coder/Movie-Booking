import React, { useState } from 'react';
import { Navbar } from '../components/Common/Navbar';
import { useData } from '../context/DataContext';
import { MovieCard } from '../components/Movies/MovieCard';
import { MovieFilter } from '../components/Movies/MovieFilter';

const Dashboard = () => {
    const { movies, shows, cinemas } = useData();
    const [selectedCity, setSelectedCity] = useState('');
    const [searchQuery, setSearchQuery] = useState('');

    const filteredMovies = movies.filter(movie => {
        // Filter by Search Query
        const matchesSearch = movie.title.toLowerCase().includes(searchQuery.toLowerCase());

        // Filter by City
        let matchesCity = true;
        if (selectedCity) {
            // Check if this movie has any shows in any cinema in the selected city
            const cinemasInCity = cinemas.filter(c => c.city === selectedCity).map(c => c.id);
            const moveShowsInCity = shows.filter(s => s.movieId === movie.id && cinemasInCity.includes(s.cinemaId));
            matchesCity = moveShowsInCity.length > 0;
        }

        return matchesSearch && matchesCity;
    });

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-8">Now Showing</h1>

                <MovieFilter
                    selectedCity={selectedCity}
                    setSelectedCity={setSelectedCity}
                    searchQuery={searchQuery}
                    setSearchQuery={setSearchQuery}
                />

                {filteredMovies.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {filteredMovies.map(movie => (
                            <MovieCard key={movie.id} movie={movie} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-12">
                        <p className="text-xl text-gray-500">No movies found matching your criteria.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
