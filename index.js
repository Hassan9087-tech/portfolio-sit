
"use client"; // Required for using hooks like useState and useEffect

import React, { useState, useRef, useEffect } from 'react';

// --- Custom Hooks and Animated Components for Framer Motion Simulation ---
const useInView = (options) => {
    const ref = useRef(null);
    const [inView, setInView] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setInView(true);
                observer.unobserve(entry.target); // Stop observing once in view
            }
        }, options);

        if (ref.current) observer.observe(ref.current);
        return () => {
            if (ref.current) observer.disconnect();
        };
    }, [options]);

    return [ref, inView];
};

const AnimatedDiv = ({ children, className = '', delay = 0 }) => {
    const [ref, inView] = useInView({ threshold: 0.1 });

    const baseClasses = 'opacity-0 transform translate-y-8';
    const animationClasses = 'opacity-100 translate-y-0 transition duration-700 ease-out';

    return (
        <div
            ref={ref}
            className={`${className} ${inView ? animationClasses : baseClasses}`}
            style={{ transitionDelay: `${delay * 100}ms` }}
        >
            {children}
        </div>
    );
};

// --- Icons (Inline SVG) ---
const CodeIcon = (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
    </svg>
);

// --- Section Title Component ---
const SectionTitle = ({ children, icon: Icon }) => (
    <AnimatedDiv delay={0} className="flex items-center space-x-3 mb-8">
        <Icon className="w-6 h-6 text-indigo-500" />
        <h2 className="text-3xl font-extrabold text-gray-800 border-b-2 border-indigo-500 pb-1">
            {children}
        </h2>
    </AnimatedDiv>
);

// --- TimelineItem (Education and Experience Items) ---
const TimelineItem = ({ title, institution, duration, notes, isCurrent, delay }) => (
    <AnimatedDiv delay={delay} className="relative pl-6 sm:pl-8 group">
        <div className={`absolute left-0 top-1.5 w-3 h-3 rounded-full ${isCurrent ? 'bg-indigo-600 animate-pulse' : 'bg-gray-400'} ring-4 ring-indigo-100 transition-all duration-300 group-hover:bg-indigo-700`} />
        <p className="text-sm font-semibold text-indigo-600 mb-0.5">{duration}</p>
        <h3 className="text-xl font-bold text-gray-900 leading-snug">{title}</h3>
        <p className="text-md text-gray-700 mb-2">{institution}</p>
        {notes && <p className="text-sm text-gray-500 italic">{notes}</p>}
    </AnimatedDiv>
);

// --- ProjectCard (Projects Section) ---
const ProjectCard = ({ project, delay }) => {
    const { title, subtitle, techStack, overview, link } = project;
    return (
        <AnimatedDiv delay={delay} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100">
            <h3 className="text-xl font-bold text-gray-800 mb-1">{title}</h3>
            <p className="text-sm font-medium text-indigo-600 mb-3">{subtitle}</p>
            <p className="text-gray-600 mb-4 text-sm">{overview}</p>
            <div className="flex flex-wrap gap-2 mb-4">
                {techStack.map(tech => (
                    <span key={tech} className="px-3 py-1 text-xs font-medium bg-gray-100 text-gray-700 rounded-full transition-colors duration-200 hover:bg-indigo-100 hover:text-indigo-700">
                        {tech}
                    </span>
                ))}
            </div>
            <a href={link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-sm font-semibold text-indigo-600 hover:text-indigo-800 transition-colors duration-200">
                View on GitHub
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 ml-1">
                    <path d="M11 3a1 1 0 100 2h4a1 1 0 001-1V6a1 1 0 10-2 0V4.414l-8.293 8.293a1 1 0 001.414 1.414L16 5.414V8a1 1 0 102 0V4a1 1 0 00-1-1h-4z" />
                    <path d="M10.828 10.828a1 1 0 00-1.414 0L5.914 14.243a1 1 0 00.707 1.707H16a1 1 0 001-1v-8a1 1 0 10-2 0v5.586l-3.536-3.536z" />
                </svg>
            </a>
        </AnimatedDiv>
    );
};

// --- Main Page Component ---
export default function Page() {
    return (
        <div className="min-h-screen bg-gray-50 font-sans antialiased text-gray-800">
            <main>
                {/* Your header, education, projects sections, etc., here */}
            </main>
        </div>
    );
}
    