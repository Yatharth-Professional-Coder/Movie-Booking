import React, { useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Navbar } from '../components/Common/Navbar';
import { useData } from '../context/DataContext';
import { CinemaCard } from '../components/Booking/CinemaCard';
import { Calendar, ChevronLeft } from 'lucide-react';
import { Button } from '../components/Common/Button';

const CinemaSelection = () => {
    const { movieId } = useParams();
    const navigate = useNavigate();
    const { movies, cinemas, shows } = useData();

    const movie = movies.find(m => m.id == movieId);

    const availableCinemas = useMemo(() => {
        if (!movie) return [];
        // Find all shows for this movie
        const movieShows = shows.filter(s => s.movieId === movie.id);
        // Get unique cinema IDs
        const cinemaIds = [...new Set(movieShows.map(s => s.cinemaId))];
        // Return cinema objects
        return cinemas.filter(c => cinemaIds.includes(c.id));
    }, [movie, shows, cinemas]);

    if (!movie) {
        return <div>Movie not found</div>;
    }

    const handleCinemaSelect = (cinema) => {
        navigate(`/movie/${movieId}/cinema/${cinema.id}`);
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
                <Button variant="ghost" className="mb-4 pl-0 hover:bg-transparent" onClick={() => navigate(-1)}>
                    <ChevronLeft className="h-4 w-4 mr-1" /> Back to Movies
                </Button>

                <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200 mb-8 flex gap-6">
                    <img src={movie.poster} alt={movie.title} className="w-24 h-36 object-cover rounded-md shadow-sm" />
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">{movie.title}</h1>
                        <div className="flex items-center gap-2 text-sm text-gray-500 mt-2">
                            <span className="bg-gray-100 px-2 py-1 rounded text-gray-700">{movie.language}</span>
                            <span>•</span>
                            <span>{movie.genre.join(", ")}</span>
                            <span>•</span>
                            <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {movie.year}</span>
                        </div>
                    </div>
                </div>

                <h2 className="text-xl font-bold text-gray-900 mb-4">Select Cinema</h2>

                {availableCinemas.length > 0 ? (
                    <div className="grid gap-4">
                        {availableCinemas.map(cinema => (
                            <CinemaCard key={cinema.id} cinema={cinema} onSelect={handleCinemaSelect} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-12 bg-white rounded-lg border border-dashed border-gray-300">
                        <p className="text-gray-500">No shows available for this movie currently.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CinemaSelection;
