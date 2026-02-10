import { createContext, useContext, useState, useEffect } from 'react';
import { seedData, generateShows } from '../utils/seedData';
import { getStoredMovies, getStoredCinemas, getStoredShows, getStoredBookings, addBooking as addBookingUtil } from '../utils/storageUtils';
import { fetchMovies } from '../services/movieService';

const DataContext = createContext();

export const DataProvider = ({ children }) => {
    const [movies, setMovies] = useState([]);
    const [cinemas, setCinemas] = useState([]);
    const [shows, setShows] = useState([]);
    const [bookings, setBookings] = useState([]);

    useEffect(() => {
        // Only seed cinemas if needed, don't seed movies as we fetch them
        const loadData = async () => {
            seedData(); // This still seeds cinemas and shows logic if needed

            let currentMovies = [];
            try {
                const fetchedMovies = await fetchMovies();
                if (fetchedMovies.length > 0) {
                    currentMovies = fetchedMovies;
                    setMovies(fetchedMovies);
                } else {
                    // Fallback or handle empty state
                    currentMovies = getStoredMovies();
                    setMovies(currentMovies);
                }
            } catch (error) {
                console.error("Error loading movies:", error);
                currentMovies = getStoredMovies();
                setMovies(currentMovies);
            }

            const storedCinemas = getStoredCinemas();
            setCinemas(storedCinemas);

            let storedShows = getStoredShows();

            // Generate shows for fetched movies if they don't exist
            if (currentMovies.length > 0 && storedCinemas.length > 0) {
                let showsUpdated = false;
                const newShows = [...storedShows];

                currentMovies.forEach(movie => {
                    // Check if shows exist for this movie (string ID comparison)
                    const hasShows = newShows.some(s => s.movieId == movie.id);
                    if (!hasShows) {
                        storedCinemas.forEach(cinema => {
                            // Randomly decide if a movie is playing at a cinema
                            if (Math.random() > 0.3) {
                                const times = generateShows();
                                if (times.length > 0) {
                                    newShows.push({
                                        id: `${movie.id}-${cinema.id}`,
                                        movieId: movie.id,
                                        cinemaId: cinema.id,
                                        times: times
                                    });
                                    showsUpdated = true;
                                }
                            }
                        });
                    }
                });

                if (showsUpdated) {
                    storedShows = newShows;
                    localStorage.setItem('shows', JSON.stringify(newShows));
                }
            }

            setShows(storedShows);
            setBookings(getStoredBookings());
        };

        loadData();
    }, []);

    const addBooking = (bookingData) => {
        const newBooking = addBookingUtil(bookingData);
        setBookings(prev => [...prev, newBooking]);
        return newBooking;
    };

    return (
        <DataContext.Provider value={{ movies, cinemas, shows, bookings, addBooking }}>
            {children}
        </DataContext.Provider>
    );
};

export const useData = () => useContext(DataContext);
