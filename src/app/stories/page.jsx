import StoryCard from '@/Component/StoryCard';
import Title from '@/Component/Title';
import React from 'react';

const Stories = () => {
    const Developers = [
        {
            id: 1,
            name: "Arafat Hossain",
            role: "Frontend Developer",
            stack: ["React", "Tailwind", "JavaScript"],
            experience: "2 years",
            location: "Dhaka",
            email: "arafat.dev@gmail.com"
        },
        {
            id: 2,
            name: "Nafis Rahman",
            role: "Backend Developer",
            stack: ["Node.js", "Express", "MongoDB"],
            experience: "3 years",
            location: "Chattogram",
            email: "nafis.backend@gmail.com"
        },
        {
            id: 3,
            name: "Sadia Islam",
            role: "Full Stack Developer",
            stack: ["React", "Node.js", "MongoDB"],
            experience: "2.5 years",
            location: "Dhaka",
            email: "sadia.fullstack@gmail.com"
        },
        {
            id: 4,
            name: "Tanvir Ahmed",
            role: "Frontend Developer",
            stack: ["Next.js", "Tailwind", "TypeScript"],
            experience: "1.5 years",
            location: "Sylhet",
            email: "tanvir.next@gmail.com"
        },
        {
            id: 5,
            name: "Mehedi Hasan",
            role: "MERN Developer",
            stack: ["MongoDB", "Express", "React", "Node"],
            experience: "3 years",
            location: "Rajshahi",
            email: "mehedi.mern@gmail.com"
        },
        {
            id: 6,
            name: "Nusrat Jahan",
            role: "UI Developer",
            stack: ["HTML", "CSS", "Tailwind", "Figma"],
            experience: "2 years",
            location: "Dhaka",
            email: "nusrat.ui@gmail.com"
        },
        {
            id: 7,
            name: "Riyad Mahmud",
            role: "Backend Developer",
            stack: ["Node.js", "PostgreSQL", "JWT"],
            experience: "4 years",
            location: "Khulna",
            email: "riyad.api@gmail.com"
        },
        {
            id: 8,
            name: "Farhan Kabir",
            role: "Full Stack Developer",
            stack: ["Next.js", "Prisma", "PostgreSQL"],
            experience: "3 years",
            location: "Dhaka",
            email: "farhan.full@gmail.com"
        },
        {
            id: 9,
            name: "Tasnim Akter",
            role: "Frontend Developer",
            stack: ["React", "Redux", "Tailwind"],
            experience: "2 years",
            location: "Barishal",
            email: "tasnim.react@gmail.com"
        },
        {
            id: 10,
            name: "Shakil Ahmed",
            role: "DevOps Engineer",
            stack: ["Docker", "AWS", "Nginx"],
            experience: "5 years",
            location: "Dhaka",
            email: "shakil.devops@gmail.com"
        },
        {
            id: 11,
            name: "Imran Hossain",
            role: "Backend Developer",
            stack: ["Laravel", "MySQL"],
            experience: "4 years",
            location: "Cumilla",
            email: "imran.laravel@gmail.com"
        },
        {
            id: 12,
            name: "Jannatul Ferdous",
            role: "Frontend Developer",
            stack: ["Vue.js", "CSS", "Bootstrap"],
            experience: "1.5 years",
            location: "Dhaka",
            email: "jannatul.vue@gmail.com"
        },
        {
            id: 13,
            name: "Rakibul Islam",
            role: "MERN Developer",
            stack: ["React", "Node", "Firebase"],
            experience: "2 years",
            location: "Rangpur",
            email: "rakibul.mern@gmail.com"
        },
        {
            id: 14,
            name: "Sabbir Khan",
            role: "Software Engineer",
            stack: ["Java", "Spring Boot"],
            experience: "6 years",
            location: "Dhaka",
            email: "sabbir.java@gmail.com"
        },
        {
            id: 15,
            name: "Anika Rahman",
            role: "Frontend Developer",
            stack: ["React", "Framer Motion"],
            experience: "1 year",
            location: "Dhaka",
            email: "anika.ui@gmail.com"
        },
        {
            id: 16,
            name: "Hasan Ali",
            role: "Backend Developer",
            stack: ["Node.js", "Redis", "MongoDB"],
            experience: "4 years",
            location: "Bogura",
            email: "hasan.server@gmail.com"
        },
        {
            id: 17,
            name: "Zahid Hasan",
            role: "Mobile App Developer",
            stack: ["React Native", "Expo"],
            experience: "3 years",
            location: "Dhaka",
            email: "zahid.mobile@gmail.com"
        },
        {
            id: 18,
            name: "Puja Das",
            role: "QA Engineer",
            stack: ["Manual Testing", "Jest"],
            experience: "2 years",
            location: "Khulna",
            email: "puja.qa@gmail.com"
        },
        {
            id: 19,
            name: "Ashikur Rahman",
            role: "Full Stack Developer",
            stack: ["Next.js", "Node", "MongoDB"],
            experience: "3.5 years",
            location: "Dhaka",
            email: "ashik.full@gmail.com"
        },
        {
            id: 20,
            name: "Sifat Mahmud",
            role: "Junior Developer",
            stack: ["JavaScript", "React"],
            experience: "6 months",
            location: "Mymensingh",
            email: "sifat.jr@gmail.com"
        }
    ];

    return (
        <div>
            <Title>Stories</Title>
            <div className='px-4 py-10 grid grid-cols-4 gap-4 max-w-350 mx-auto'>
                {Developers.map(dev => (
                    <StoryCard key={dev.id} developer={dev}></StoryCard>
                ))}
                
            </div>
        </div>
    );
};

export default Stories;