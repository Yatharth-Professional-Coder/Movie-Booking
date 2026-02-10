export const movies = [
    {
        id: 1,
        title: "Pushpa 2: The Rule",
        poster: "https://upload.wikimedia.org/wikipedia/en/1/11/Pushpa_The_Rule.jpg", // Placeholder, will need real URL or local asset
        year: 2024,
        rating: 4.5,
        language: "Telugu",
        genre: ["Action", "Drama"],
        description: "Pushpa Raj expands his empire while facing new threats."
    },
    {
        id: 2,
        title: "Kalki 2898 AD",
        poster: "https://upload.wikimedia.org/wikipedia/en/4/4c/Kalki_2898_AD.jpg",
        year: 2024,
        rating: 4.8,
        language: "Telugu",
        genre: ["Sci-Fi", "Mythology"],
        description: "A modern avatar of Vishnu descends to earth to protect the world from evil forces."
    },
    {
        id: 3,
        title: "Devara",
        poster: "https://upload.wikimedia.org/wikipedia/en/e/e3/Devara_Part_1.jpg",
        year: 2024,
        rating: 4.2,
        language: "Telugu",
        genre: ["Action", "Thriller"],
        description: "An epic action saga set against coastal lands."
    },
    {
        id: 4,
        title: "Game Changer",
        poster: "https://upload.wikimedia.org/wikipedia/en/7/7d/Game_Changer_poster.jpg",
        year: 2024,
        rating: 4.0,
        language: "Telugu",
        genre: ["Political", "Action"],
        description: "A political action drama."
    }
];

export const cinemas = [
    { id: 1, name: "PVR Cinemas", location: "Panjagutta", city: "Hyderabad" },
    { id: 2, name: "AMB Cinemas", location: "Gachibowli", city: "Hyderabad" },
    { id: 3, name: "Prasads IMAX", location: "Khairatabad", city: "Hyderabad" },
    { id: 4, name: "Inox", location: "Banjara Hills", city: "Hyderabad" },
    { id: 5, name: "PVR Icon", location: "Madhapur", city: "Hyderabad" },
    { id: 6, name: "PVR Curo High Street", location: "66 Ft Road", city: "Jalandhar" },
    { id: 7, name: "Nikku Park Cinema", location: "Model Town", city: "Jalandhar" },
    { id: 8, name: "Elante Mall PVR", location: "Industrial Area", city: "Chandigarh" },
    { id: 9, name: "Piccadily Square", location: "Sector 34", city: "Chandigarh" }
];

export const generateShows = () => {
    const baseTimes = ["10:00 AM", "01:00 PM", "04:00 PM", "07:00 PM", "10:00 PM"];
    // Randomly select some times for variety
    return baseTimes.filter(() => Math.random() > 0.3);
};

export const seedData = () => {
    if (!localStorage.getItem('movies')) {
        localStorage.setItem('movies', JSON.stringify(movies));
    }

    const storedCinemas = JSON.parse(localStorage.getItem('cinemas') || '[]');
    if (storedCinemas.length < cinemas.length) {
        localStorage.setItem('cinemas', JSON.stringify(cinemas));
        // Force regeneration of shows for new cinemas
        localStorage.removeItem('shows');
    }

    if (!localStorage.getItem('cinemas')) {
        localStorage.setItem('cinemas', JSON.stringify(cinemas));
    }
    if (!localStorage.getItem('shows')) {
        const shows = [];
        movies.forEach(movie => {
            cinemas.forEach(cinema => {
                // Randomly decide if a movie is playing at a cinema
                if (Math.random() > 0.3) {
                    const times = generateShows();
                    if (times.length > 0) {
                        shows.push({
                            id: `${movie.id}-${cinema.id}`,
                            movieId: movie.id,
                            cinemaId: cinema.id,
                            times: times
                        });
                    }
                }
            });
        });
        localStorage.setItem('shows', JSON.stringify(shows));
    }
};
