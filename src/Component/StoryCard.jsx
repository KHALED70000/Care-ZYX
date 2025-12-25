import Link from "next/link";
import React from "react";

const StoryCard = ({ developer }) => {
    const { name, role, stack, experience, location, email, id } = developer;

    return (
        <div className="group bg-gray-400 rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 hover:-translate-y-1">

            {/* Name */}
            <h2 className="text-xl font-bold text-gray-800 group-hover:text-indigo-600 transition">
                {name}
            </h2>

            {/* Role */}
            <p className="text-sm text-indigo-600 font-medium mt-1">
                {role}
            </p>

            {/* Stack */}
            <div className="flex flex-wrap gap-2 mt-4">
                {stack.map((tech, index) => (
                    <span
                        key={index}
                        className="text-xs px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 font-medium"
                    >
                        {tech}
                    </span>
                ))}
            </div>

            {/* Info */}
            <div className="mt-4 space-y-1 text-sm text-gray-600">
                <p><span className="font-medium">Experience:</span> {experience}</p>
                <p><span className="font-medium">Location:</span> {location}</p>
            </div>

            {/* Email */}
            <a
                href={`mailto:${email}`}
                className="border inline-block mt-5 text-sm font-semibold text-white bg-leanier-to-r from-indigo-500 to-purple-500 px-4 py-2 rounded-lg hover:from-indigo-600 hover:to-purple-600 transition"
            >
                Contact
            </a>
            <Link href={`/stories/${id}`}
                className="ml-4 border inline-block mt-5 text-sm font-semibold text-white bg-leanier-to-r from-indigo-500 to-purple-500 px-4 py-2 rounded-lg hover:from-indigo-600 hover:to-purple-600 transition"
            >
                Details
            </Link >

        </div>
    );
};

export default StoryCard;
