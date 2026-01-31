import { motion } from 'framer-motion';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { useState } from 'react';
import { FiGithub, FiExternalLink } from 'react-icons/fi';

const Projects = () => {
    const [ref, isVisible] = useScrollAnimation(0.2);
    const [hoveredIndex, setHoveredIndex] = useState(null);

    const projects = [
        {
            title: 'Student Management System',
            description: 'A comprehensive web application built with Laravel and MySQL featuring full CRUD operations, MVC architecture, and secure database management for automated student records.',
            tech: ['Laravel', 'PHP', 'MySQL', 'MVC', 'Bootstrap'],
            gradient: 'from-purple-600 to-pink-600',
            icon: '🎓',
        },
        {
            title: 'Tumor Detection Using Deep Learning',
            description: 'An AI-powered medical imaging system using Python, CNN, and TensorFlow with ResNet50 feature extraction for accurate MRI classification and tumor detection.',
            tech: ['Python', 'TensorFlow', 'CNN', 'ResNet50', 'Deep Learning'],
            gradient: 'from-cyan-600 to-blue-600',
            icon: '🧠',
        },
    ];

    return (
        <section id="projects" className="relative flex items-center justify-center min-h-screen py-20" ref={ref}>
            {/* Subtle background particles */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {[...Array(20)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-1 h-1 bg-purple-500/30 rounded-full"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                        }}
                        animate={{
                            y: [0, -30, 0],
                            opacity: [0.2, 0.5, 0.2],
                        }}
                        transition={{
                            duration: 3 + Math.random() * 2,
                            repeat: Infinity,
                            delay: Math.random() * 2,
                        }}
                    />
                ))}
            </div>

            <div className="container mx-auto px-4 z-10">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={isVisible ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-6xl md:text-8xl font-black mb-20 text-center">
                        <span className="gradient-text">Featured Projects</span>
                    </h2>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-7xl mx-auto">
                        {projects.map((project, index) => (
                            <motion.div
                                key={project.title}
                                initial={{ opacity: 0, y: 50 }}
                                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.8, delay: index * 0.2 }}
                                onMouseEnter={() => setHoveredIndex(index)}
                                onMouseLeave={() => setHoveredIndex(null)}
                                className="group relative"
                            >
                                <div className="project-card glass-strong rounded-3xl flex flex-col transition-all duration-300 hover:shadow-[0_0_40px_rgba(168,85,247,0.12)] hover:scale-[1.02] relative">
                                    {/* Hover background overlay */}
                                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 pointer-events-none z-0" />

                                    {/* Content wrapper */}
                                    <div className="relative z-10 flex flex-col">

                                        {/* Project Image Section */}
                                        <div className="project-image relative h-64 overflow-hidden rounded-t-3xl border-b-2 border-white/[0.08] shadow-sm">
                                            <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-20 group-hover:opacity-30 transition-all duration-500`} />
                                            <div className="absolute inset-0 flex items-center justify-center">
                                                <motion.div
                                                    className="text-8xl"
                                                    animate={{
                                                        scale: hoveredIndex === index ? 1.1 : 1,
                                                        rotate: hoveredIndex === index ? [0, 5, -5, 0] : 0,
                                                    }}
                                                    transition={{ duration: 0.4 }}
                                                >
                                                    {project.icon}
                                                </motion.div>
                                            </div>
                                        </div>

                                        {/* Project Content Section */}
                                        <div className="project-content flex flex-col" style={{ padding: '48px 72px 20px 72px' }}>

                                            {/* Content wrapper */}
                                            <div className="relative z-20">
                                                <h3 className="text-3xl font-black gradient-text mt-6 mb-2 line-clamp-2">
                                                    {project.title}
                                                </h3>

                                                <p className={`text-gray-300 opacity-65 text-[11px] mt-2 mb-0 line-clamp-3 leading-tight`}>
                                                    {project.description}
                                                </p>

                                                <div className="tech-stack flex flex-wrap gap-2 mt-2 mb-0 justify-center max-w-[280px] mx-auto relative z-10">
                                                    {project.tech.map((tech) => (
                                                        <span
                                                            key={tech}
                                                            className={`px-3 py-1 rounded-full text-[12px] font-semibold border backdrop-blur-sm transition-all duration-200 opacity-95 ${tech === 'Laravel'
                                                                ? 'bg-gradient-to-r from-purple-600/30 to-pink-600/30 border-purple-400/50 text-purple-200 shadow-md shadow-purple-500/20'
                                                                : tech === 'PHP' || tech === 'Python' || tech === 'MySQL' || tech === 'TensorFlow' ? 'bg-white/[0.15] border-white/[0.3] text-gray-100 shadow-sm shadow-white/10' : 'bg-white/[0.1] border-white/[0.22] text-gray-200 shadow-sm shadow-white/5'
                                                                }`}
                                                        >
                                                            {tech}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Button - sits naturally under tech stack */}
                                            <div className="project-actions relative z-10 mt-3 pt-0 border-t-0">
                                                <button className="flex items-center justify-center gap-2 px-8 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 w-full shadow-lg shadow-purple-500/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-purple-500/40 border border-purple-400/30">
                                                    <FiGithub className="w-5 h-5 text-white" />
                                                    <span className="font-semibold text-white text-sm">View Code</span>
                                                </button>
                                            </div>
                                        </div>

                                    </div>
                                    {/* End content wrapper */}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div >
        </section >
    );
};

export default Projects;
