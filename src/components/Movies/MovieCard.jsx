import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Calendar, MessageCircle } from 'lucide-react';
import { Button } from '../Common/Button';

export const MovieCard = ({ movie }) => {
    return (
        <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col h-full">
            <div className="relative aspect-[2/3] w-full overflow-hidden">
                <img
                    src={movie.poster}
                    alt={movie.title}
                    className="h-full w-full object-cover hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                        e.target.src = "https://placehold.co/400x600?text=No+Poster";
                    }}
                />
                <div className="absolute top-2 right-2 bg-yellow-400 text-black px-2 py-1 rounded-md text-xs font-bold flex items-center gap-1">
                    <Star className="h-3 w-3 fill-current" />
                    {movie.rating}
                </div>
            </div>
            <div className="p-4 flex flex-col flex-grow">
                <h3 className="text-lg font-bold text-gray-900 mb-1 line-clamp-1">{movie.title}</h3>
                <p className="text-sm text-gray-500 mb-2">{movie.language}</p>

                <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
                    <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {movie.year}</span>
                    <span className="px-1">•</span>
                    <span className="line-clamp-1">{movie.genre.join(", ")}</span>
                </div>

                <p className="text-sm text-gray-600 mb-4 line-clamp-2 flex-grow">{movie.description}</p>

                <Link to={`/movie/${movie.id}`} className="mt-auto">
                    <Button className="w-full">Book Tickets</Button>
                </Link>
            </div>
        </div>
    );
};
