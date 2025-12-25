"use client"
import { useRouter } from 'next/navigation';
import React from 'react';

const Banner = () => {
    const router = useRouter();

    const handleBtn = () => {
        const password = prompt('Type Your Password');
        if (password == '1234') {
            console.log(router)
            router.push("/dashboard")
        }
    }
    return (
        <div className='p-10 text-center space-y-5 bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-xl'>
            <h1 className='text-4xl font-bold'>Welcome to Dev-Story</h1>
            <button onClick={handleBtn} className="px-6 py-3 cursor-pointer bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition duration-300">Share Story</button>
        </div>
    );
};

export default Banner;