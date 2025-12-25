import React from 'react';

const Title = ({ children }) => {
    return (
        <div className="text bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500 p-6 rounded-xl">
            <h1 className="text-5xl font-bold text-white text-center">
                {children}
            </h1>
        </div>

    );
};

export default Title;