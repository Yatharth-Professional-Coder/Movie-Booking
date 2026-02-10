import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/Common/Button';

const NotFound = () => {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center">
            <h1 className="text-6xl font-bold text-gray-900">404</h1>
            <p className="mt-4 text-xl text-gray-600">Page not found</p>
            <Link to="/" className="mt-8">
                <Button>Go Home</Button>
            </Link>
        </div>
    );
};

export default NotFound;
