import Link from 'next/link';
import React from 'react';

const DashBoardLayout = ({ children }) => {
    return (
        <div className='grid grid-cols-12 gap-5'>
            <div className='border p-4 text-center col-span-12'>
                Dash Board
            </div>
            <div className='col-span-3 border p-4'>
                <div className='flex flex-col gap-3'>
                    <Link className='px-4 py-1 rounded-full border' href="/dashboard/add-story">Add Atory</Link>
                    <Link className='px-4 py-1 rounded-full border' href="/dashboard/my-profile">My Profile</Link>
                    <Link className='px-4 py-1 rounded-full border' href="/dashboard/settings">Settings</Link>
                </div>
            </div>
            <div className='col-span-9 border p-4'>{children}</div>
        </div>
    );
};

export default DashBoardLayout;