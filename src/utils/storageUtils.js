export const getStoredUser = () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
};

export const setStoredUser = (user) => {
    localStorage.setItem('user', JSON.stringify(user));
};

export const removeStoredUser = () => {
    localStorage.removeItem('user');
};

export const getStoredMovies = () => {
    const movies = localStorage.getItem('movies');
    return movies ? JSON.parse(movies) : [];
};

export const getStoredCinemas = () => {
    const cinemas = localStorage.getItem('cinemas');
    return cinemas ? JSON.parse(cinemas) : [];
};

export const getStoredBookings = () => {
    const bookings = localStorage.getItem('bookings');
    return bookings ? JSON.parse(bookings) : [];
};

export const getStoredShows = () => {
    const shows = localStorage.getItem('shows');
    return shows ? JSON.parse(shows) : [];
};

export const addBooking = (booking) => {
    const bookings = getStoredBookings();
    const newBooking = { ...booking, id: Date.now(), timestamp: new Date().toISOString() };
    bookings.push(newBooking);
    localStorage.setItem('bookings', JSON.stringify(bookings));
    return newBooking;
};

export const registerUser = (userData) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const existingUser = users.find(u => u.email === userData.email);
    if (existingUser) {
        throw new Error("User already exists");
    }
    users.push(userData);
    localStorage.setItem('users', JSON.stringify(users));
    return userData;
};

export const loginUser = (email, password) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) {
        throw new Error("Invalid credentials");
    }
    return user;
};
