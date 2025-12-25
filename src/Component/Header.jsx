import Link from 'next/link';
import React from 'react';

const Header = () => {
    return (
        <header className="px-4 py-6 border">
            <nav className='flex items-center justify-between'>

                <Link href="/" className='flex items-center'>
                    <p className='text-6xl'>❄️</p>
                    <span className='text-2xl font-bold'>Dev-Story</span>
                </Link>

                <div className='flex gap-4'>
                    <Link className='border px-6 py-1 rounded-full' href="/">Home</Link>
                    <Link className='border px-6 py-1 rounded-full' href="/dashboard">Dashboard</Link>
                    <Link className='border px-6 py-1 rounded-full' href="/stories">Stories</Link>
                    <Link className='border px-6 py-1 rounded-full' href="/tutorials">Tutorials</Link>
                    <Link className='border px-6 py-1 rounded-full' href="/login">LogIN</Link>
                    <Link className='border px-6 py-1 rounded-full' href="/register">Register</Link>
                    <Link className='border px-6 py-1 rounded-full' href="/about">About</Link>
                </div>

            </nav>
        </header>
    );
};

export default Header;