const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
const BASE_URL = 'https://www.omdbapi.com';

export const fetchMovies = async () => {
    if (!API_KEY) {
        console.warn("OMDB API Key is missing. Please add VITE_OMDB_API_KEY to your .env file.");
        return [];
    }

    try {
        // OMDB is a search API, so we search for a generic term to populate the home page
        // Searching for "Action" movies from 2024 to get a relevant list
        const response = await fetch(`${BASE_URL}/?apikey=${API_KEY}&s=Action&type=movie&y=2024`);

        if (!response.ok) {
            throw new Error(`API Error: ${response.status}`);
        }

        const data = await response.json();

        if (data.Response === "False") {
            console.warn("OMDB API Error:", data.Error);
            return [];
        }

        // Parallel fetch for details to get Plot and Genre (optional but better UX)
        // Limiting to first 8 to avoid rate limits/performance issues on free keys
        const detailedMovies = await Promise.all(
            data.Search.slice(0, 8).map(async (movie) => {
                try {
                    const detailResponse = await fetch(`${BASE_URL}/?apikey=${API_KEY}&i=${movie.imdbID}&plot=short`);
                    const detailData = await detailResponse.json();
                    return detailData.Response === "True" ? detailData : movie;
                } catch (e) {
                    return movie;
                }
            })
        );

        return detailedMovies.map(movie => ({
            id: movie.imdbID,
            title: movie.Title,
            poster: movie.Poster !== "N/A" ? movie.Poster : "https://placehold.co/400x600?text=No+Poster",
            year: movie.Year,
            rating: movie.imdbRating && movie.imdbRating !== "N/A" ? parseFloat(movie.imdbRating) : 0,
            language: movie.Language ? movie.Language.split(',')[0].trim().toUpperCase() : "EN",
            genre: movie.Genre ? movie.Genre.split(', ') : ["Unknown"],
            description: movie.Plot && movie.Plot !== "N/A" ? movie.Plot : "No description available."
        }));

    } catch (error) {
        console.error("Failed to fetch movies:", error);
        return [];
    }
};
