import Title from '@/Component/Title';
import Link from 'next/link';
import React from 'react';

const About = () => {
    return (
        <div>
            <Title>Welcome to About</Title>
            <nav className='mt-6 flex justify-center gap-4 border p-2'>
                <Link className='border p-2' href="/about/contact">Contact</Link>
                <Link className='border p-2' href="/about/teams">Team</Link>
            </nav>
        </div>
    );
};

export default About;