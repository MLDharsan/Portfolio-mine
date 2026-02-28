import React from "react";
import { GrTechnology } from "react-icons/gr";

export const projects = [
    {
        id: 1,
        title: "Project 1",
        description: "Description of Project 1",
        image: "/images/projects/project1.png",
        category: "Web Development",
        technology: ['React', 'Node.js', 'MongoDB'],
        githubUrl: 'https://github.com/example/project1'
    },
    {
        id: 2,
        title: "Project 2", 
        description: "Description of Project 2",
        image: "/images/projects/project2.png",
        category: "Mobile Development",
        technology: ['React Native', 'Firebase'],
        githubUrl: 'https://github.com/example/project2'
    },
    {
        id: 3,
        title: "Project 3",
        description: "Description of Project 3",
        image: "/images/projects/project3.png",
        category: "Destop Application",
        technology: ['Python', 'Pandas', 'Scikit-learn'],
        githubUrl: 'https://github.com/example/project3'
    }
];

export const categories = ['All', 'Web Development', 'Mobile Development', 'Data Science'];