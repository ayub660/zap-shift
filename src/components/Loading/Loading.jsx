import React from 'react';

const Loading = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen gap-3">
            <span className="loading loading-spinner loading-lg text-primary"></span>
            <p className="text-sm font-medium text-gray-500">Loading...</p>
        </div>
    );
};

export default Loading;