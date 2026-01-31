import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { FiChevronDown, FiGithub, FiMail, FiLinkedin, FiCode, FiDatabase, FiTool, FiDownload, FiEye, FiLayout, FiServer, FiExternalLink } from 'react-icons/fi';

function App() {
    const [text, setText] = useState('');
    const [showCursor, setShowCursor] = useState(true);
    const [activeSection, setActiveSection] = useState('home');
    const [selectedProject, setSelectedProject] = useState(null);
    const fullText = 'Laravel Developer | Python | AI';

    useEffect(() => {
        let index = 0;
        const typingInterval = setInterval(() => {
            if (index <= fullText.length) {
                setText(fullText.slice(0, index));
                index++;
            } else {
                clearInterval(typingInterval);
            }
        }, 100);

        const cursorInterval = setInterval(() => {
            setShowCursor((prev) => !prev);
        }, 500);

        return () => {
            clearInterval(typingInterval);
            clearInterval(cursorInterval);
        };
    }, []);

    const scrollToSection = (id) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        setActiveSection(id);
    };

    return (
        <div className="bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 text-white min-h-screen">
            {/* Navbar */}
            <motion.nav
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="fixed top-5 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-6xl rounded-[22px] border border-white/[0.05] shadow-[0_12px_32px_rgba(0,0,0,0.35)] overflow-hidden"
                style={{
                    background: 'rgba(25, 20, 45, 0.30)',
                    backdropFilter: 'blur(18px)',
                    WebkitBackdropFilter: 'blur(18px)',
                }}
            >
                {/* Moving gradient background */}
                <div className="absolute inset-0 opacity-[0.08] pointer-events-none" style={{
                    background: 'linear-gradient(135deg, rgba(147, 51, 234, 0.1) 0%, rgba(236, 72, 153, 0.1) 100%)',
                    animation: 'gradientMove 15s ease infinite',
                }} />

                {/* Top highlight line */}
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />

                {/* Noise grain overlay - animated */}
                <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{
                    backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' /%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\' /%3E%3C/svg%3E")',
                    animation: 'noiseMove 8s steps(10) infinite',
                }} />

                <div className="relative h-[56px] flex items-center justify-center px-6">
                    <div className="flex items-center gap-[30px]">
                        {['home', 'about', 'skills', 'projects', 'contact'].map((section) => (
                            <button
                                key={section}
                                onClick={() => scrollToSection(section)}
                                className={`relative capitalize transition-all duration-250 px-2 py-1 group ${activeSection === section
                                    ? 'text-white font-medium drop-shadow-[0_0_8px_rgba(147,51,234,0.4)]'
                                    : 'text-[#e5e7eb] font-medium hover:text-white hover:-translate-y-[1px] hover:opacity-90'
                                    }`}
                                style={{ fontSize: '14.5px', letterSpacing: '0.3px' }}
                            >
                                {section}
                                {/* Active underline */}
                                {activeSection === section && (
                                    <motion.div
                                        layoutId="activeSection"
                                        className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-purple-400 to-pink-400"
                                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                                    />
                                )}
                                {/* Hover underline with fade */}
                                {activeSection !== section && (
                                    <span className="absolute bottom-0 left-1/2 right-1/2 h-[1px] bg-gradient-to-r from-purple-400/50 to-pink-400/50 opacity-0 group-hover:opacity-70 group-hover:left-0 group-hover:right-0 transition-all duration-250 ease-out" />
                                )}
                            </button>
                        ))}
                    </div>
                </div>
            </motion.nav>

            {/* Hero Section */}
            <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
                {/* Animated Background Particles */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    {[...Array(20)].map((_, i) => (
                        <motion.div
                            key={i}
                            className="absolute w-2 h-2 bg-purple-500/30 rounded-full"
                            initial={{
                                x: Math.random() * window.innerWidth,
                                y: Math.random() * window.innerHeight,
                            }}
                            animate={{
                                x: Math.random() * window.innerWidth,
                                y: Math.random() * window.innerHeight,
                            }}
                            transition={{
                                duration: Math.random() * 10 + 20,
                                repeat: Infinity,
                                repeatType: "reverse",
                            }}
                        />
                    ))}
                </div>

                <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
                    {/* Name with Typography Hierarchy */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1 }}
                        className="relative inline-block mb-8"
                    >
                        {/* Glow effect behind name */}
                        <div className="absolute inset-0 blur-3xl bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 opacity-30 scale-110" />

                        <h1 className="relative text-center">
                            {/* Large first name */}
                            <div className="text-7xl sm:text-8xl md:text-9xl lg:text-[10rem] font-black bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent leading-none">
                                Maheen
                            </div>
                            {/* Smaller last name with opacity */}
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3, duration: 0.8 }}
                                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent opacity-80 mt-2"
                            >
                                Mohamed Ismayeel
                            </motion.div>
                        </h1>
                    </motion.div>

                    {/* Subtitle with letter spacing */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                        className="text-xl md:text-2xl text-gray-400 mb-12 font-light tracking-wider"
                    >
                        {text}
                        <span className={`${showCursor ? 'opacity-100' : 'opacity-0'} transition-opacity`}>|</span>
                    </motion.p>

                    {/* Buttons with distinct hierarchy */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8, duration: 0.8 }}
                        className="flex flex-col sm:flex-row gap-5 justify-center items-center"
                    >
                        {/* View Projects */}
                        <button
                            onClick={() => scrollToSection('projects')}
                            className="w-52 h-14 rounded-full font-medium text-base transition-all duration-300 flex items-center justify-center gap-2.5 border-2 border-purple-400/40 text-purple-200 bg-purple-500/10 backdrop-blur-sm hover:bg-purple-500/20 hover:border-purple-400/60 hover:shadow-[0_0_20px_rgba(168,85,247,0.25)] hover:scale-105"
                        >
                            <FiEye className="text-lg" />
                            <span>View Projects</span>
                        </button>

                        {/* Contact Me */}
                        <button
                            onClick={() => scrollToSection('contact')}
                            className="w-52 h-14 rounded-full font-medium text-base transition-all duration-300 flex items-center justify-center gap-2.5 border-2 border-pink-400/40 text-pink-200 bg-pink-500/10 backdrop-blur-sm hover:bg-pink-500/20 hover:border-pink-400/60 hover:shadow-[0_0_20px_rgba(236,72,153,0.25)] hover:scale-105"
                        >
                            <FiMail className="text-lg" />
                            <span>Contact Me</span>
                        </button>

                        {/* GHOST - Cyan outline */}
                        <a
                            href="/resume.pdf"
                            download
                            className="w-52 h-14 rounded-full font-medium text-base transition-all duration-300 flex items-center justify-center gap-2.5 border-2 border-cyan-400/40 text-cyan-200 bg-cyan-500/10 backdrop-blur-sm hover:bg-cyan-500/20 hover:border-cyan-400/60 hover:shadow-[0_0_20px_rgba(34,211,238,0.25)] hover:scale-105"
                        >
                            <FiDownload className="text-lg" />
                            <span>Resume</span>
                        </a>
                    </motion.div>
                </div>
            </section>

            {/* About Section */}
            <section id="about" className="py-12 flex justify-center relative">
                <div className="max-w-[1000px] mx-auto px-6 w-full">
                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-[42px] font-bold mb-7 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent relative"
                        style={{ letterSpacing: '0.5px' }}
                    >
                        {/* Pink glow behind heading */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[140px] bg-pink-500/20 blur-[90px] -z-10" />
                        About Me
                    </motion.h2>

                    {/* Subtle glow behind cards group */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[800px] h-[300px] bg-purple-500/10 blur-[100px] -z-10 rounded-full pointer-events-none" />

                    {/* Cards Container */}
                    <div className="flex flex-wrap justify-center items-stretch gap-[22px] max-w-[1000px] mx-auto relative z-10">
                        {[
                            {
                                icon: <FiCode />,
                                title: 'Development',
                                desc: 'Expert in Laravel, Python, and modern web technologies'
                            },
                            {
                                icon: <FiDatabase />,
                                title: 'Databases',
                                desc: 'Proficient in MySQL, MongoDB, and database optimization'
                            },
                            {
                                icon: <FiTool />,
                                title: 'Problem Solving',
                                desc: 'Passionate about building efficient solutions'
                            }
                        ].map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
                                whileHover={{ y: -10, scale: 1.03, transition: { duration: 0.2, ease: "easeOut" } }}
                                className="group relative w-full max-w-[300px] rounded-[18px] shadow-[0_16px_45px_rgba(0,0,0,0.45)] border border-white/[0.08] hover:border-purple-400/70 hover:shadow-[0_20px_60px_rgba(0,0,0,0.55)] flex flex-col items-center text-center overflow-hidden"
                                style={{
                                    background: 'rgba(255, 255, 255, 0.045)',
                                    backdropFilter: 'blur(20px)',
                                    WebkitBackdropFilter: 'blur(20px)',
                                    transition: 'all 0.2s ease-out',
                                    willChange: 'transform',
                                    padding: '28px 24px',
                                }}
                            >
                                {/* Purple ambient glow behind card */}
                                <div className="absolute -inset-4 bg-purple-500/5 rounded-[18px] blur-xl -z-20" />

                                {/* Inner highlight at top */}
                                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />

                                {/* Gradient glow on hover */}
                                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 via-pink-500/0 to-purple-500/0 group-hover:from-purple-500/10 group-hover:via-pink-500/5 group-hover:to-purple-500/10 transition-all duration-500 -z-10" />

                                {/* Icon with gradient stroke */}
                                <div className="text-[32px] mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                                    {item.icon}
                                </div>

                                {/* Title */}
                                <h3 className="text-[18px] font-semibold mb-2">{item.title}</h3>

                                {/* Description */}
                                <p className="text-gray-300 opacity-70 text-sm leading-[1.4] max-w-[260px] mt-1.5">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Skills Section */}
            <section id="skills" className="py-20 flex justify-center relative">
                <div className="max-w-[1000px] mx-auto px-6 w-full">
                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-[40px] font-bold mb-[22px] text-center bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent relative"
                    >
                        {/* Cyan glow behind heading */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[120px] bg-cyan-500/20 blur-[80px] -z-10" />
                        Skills
                    </motion.h2>

                    <div className="flex flex-wrap justify-center items-stretch gap-6">
                        {[
                            {
                                category: 'Frontend',
                                icon: <FiLayout className="mb-4 text-3xl text-cyan-400" />,
                                skills: ['React', 'JavaScript', 'Tailwind CSS', 'HTML/CSS', 'Vite']
                            },
                            {
                                category: 'Backend',
                                icon: <FiServer className="mb-4 text-3xl text-blue-400" />,
                                skills: ['Laravel', 'Python', 'PHP', 'Node.js', 'MVC']
                            },
                            {
                                category: 'Database & Tools',
                                icon: <FiDatabase className="mb-4 text-3xl text-emerald-400" />,
                                skills: ['MySQL', 'MongoDB', 'Git', 'GitHub', 'Linux']
                            }
                        ].map((skillSet, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1, duration: 0.5 }}
                                whileHover={{ y: -6 }}
                                className="group relative w-full max-w-[310px] bg-[rgba(255,255,255,0.06)] backdrop-blur-[14px] rounded-[18px] shadow-[0_12px_32px_rgba(0,0,0,0.35)] border border-white/[0.1] flex flex-col items-center text-center transition-all duration-300 hover:shadow-[0_20px_45px_rgba(0,0,0,0.45)] hover:border-cyan-400/30"
                                style={{
                                    willChange: 'transform',
                                    padding: '30px 24px',
                                    transition: 'all 0.2s ease-out'
                                }}
                            >
                                {/* Subtle card hover glow */}
                                <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/0 to-cyan-500/0 group-hover:from-cyan-500/5 group-hover:to-transparent rounded-[18px] transition-all duration-300 -z-10" />
                                {/* Category Icon */}
                                {skillSet.icon}

                                <h3 className="text-xl font-semibold mb-6 text-white relative z-10">{skillSet.category}</h3>

                                <div className="flex flex-wrap justify-center gap-2 relative z-10 max-w-[200px] mx-auto">
                                    {skillSet.skills.map((skill, i) => (
                                        <motion.span
                                            key={i}
                                            whileHover={{ scale: 1.05, backgroundColor: "rgba(255, 255, 255, 0.2)", textShadow: "0 0 8px rgba(255,255,255,0.5)", boxShadow: "0 0 10px rgba(255,255,255,0.15)" }}
                                            className="px-3.5 py-1.5 bg-white/[0.1] text-gray-200 rounded-full text-xs font-medium border border-white/[0.05] transition-all cursor-default"
                                            style={{ padding: '6px 14px' }}
                                        >
                                            {skill}
                                        </motion.span>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Projects Section */}
            <section id="projects" className="py-12 flex justify-center relative">
                <div className="max-w-[1100px] mx-auto px-10 w-full">
                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-[40px] font-bold mb-10 text-center bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent relative"
                    >
                        {/* Cyan glow behind heading */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[120px] bg-blue-500/20 blur-[80px] -z-10" />
                        Projects
                    </motion.h2>

                    <div className="flex flex-wrap justify-center gap-[28px]">
                        {[
                            {
                                title: 'Student Management System',
                                desc: 'Full-stack CRUD application with authentication and MVC architecture.',
                                image: './src/images/sms.png',
                                stack: ['PHP', 'Laravel', 'MySQL'],
                                links: { github: 'https://github.com/Ismayeel2023/student-management', demo: '#' }
                            },
                            {
                                title: 'AI Tumor Detection',
                                desc: 'Deep learning model for detecting soft tissue tumors using MRI scans.',
                                image: './src/images/tumor.png',
                                stack: ['Python', 'TensorFlow', 'Deep Learning'],
                                links: { github: '#', demo: '#' }
                            },
                            {
                                title: 'Personal Portfolio',
                                desc: 'Responsive developer portfolio featuring modern glassmorphism UI.',
                                image: './src/images/portfolio.png',
                                stack: ['React', 'Tailwind', 'Framer Motion'],
                                links: { github: '#', demo: '#' }
                            },
                            {
                                title: 'Smart File Organizer',
                                desc: 'Automated script to organize files by type and date.',
                                image: './src/images/sfo.png',
                                stack: ['Python', 'Automation', 'Scripting'],
                                links: { github: '#', demo: '#' }
                            }
                        ].map((project, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1, duration: 0.5 }}
                                whileHover={{ scale: 1.01 }}
                                className={`group relative w-full md:w-[calc(50%-14px)] lg:w-[calc(33.333%-19px)] bg-[rgba(255,255,255,0.05)] backdrop-blur-[16px] rounded-[18px] shadow-[0_14px_36px_rgba(0,0,0,0.4)] border border-white/[0.06] flex flex-col hover:shadow-[0_0_40px_rgba(168,85,247,0.12)] hover:scale-[1.02] hover:border-cyan-400/30 ${index === 4 ? 'md:!w-[360px] md:shadow-[0_20px_50px_rgba(0,0,0,0.5)]' : ''
                                    }`}
                                style={{
                                    transition: 'transform 0.2s ease-out, box-shadow 0.2s ease-out',
                                    willChange: 'transform'
                                }}
                                onClick={() => setSelectedProject(project)}
                            >
                                {/* Hover background overlay */}
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 pointer-events-none z-0" />

                                {/* Content wrapper */}
                                <div className="relative z-10 flex flex-col">
                                    {/* Image Container (Height 170px) - clearly separated */}
                                    <div className="h-[170px] mx-3 mt-3 rounded-xl overflow-hidden relative bg-gray-900/50 flex items-center justify-center border border-white/[0.08] border-b-[3px] border-b-white/[0.1] shadow-md">
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent group-hover:from-black/40 transition-colors duration-300 z-10" />
                                        <img
                                            src={project.image}
                                            alt={project.title}
                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-90 group-hover:opacity-100"
                                        />
                                    </div>

                                    {/* Project Content Container - Heavy Padding & Spacing */}
                                    <div className="flex flex-col" style={{ padding: '48px 72px 20px 72px' }}>
                                        {/* Content wrapper */}
                                        <div className="relative z-20">
                                            {/* Title */}
                                            <h3 className="text-[19px] font-black text-white mb-2 leading-tight mt-6 line-clamp-2">
                                                {project.title}
                                            </h3>

                                            {/* Description */}
                                            <p className="text-gray-300 opacity-65 text-[11px] mt-2 mb-0 line-clamp-3 leading-tight">
                                                {project.desc}
                                            </p>

                                            {/* Tech Stack */}
                                            <div className="flex flex-wrap gap-2 mt-2 mb-0 justify-center max-w-[280px] mx-auto relative z-10">
                                                {project.stack.slice(0, 3).map((tech, i) => (
                                                    <span
                                                        key={i}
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

                                        {/* Actions - sits naturally under tech stack */}
                                        <div className="relative z-10 mt-3 pt-0 border-t-0">
                                            <a
                                                href={project.links.github}
                                                className="flex w-full items-center justify-center gap-2 px-8 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold text-sm shadow-lg shadow-purple-500/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-purple-500/40 border border-purple-400/30"
                                                onClick={(e) => e.stopPropagation()}
                                            >
                                                <FiGithub className="text-lg" /> View Code
                                            </a>
                                        </div>
                                    </div>
                                </div>

                            </motion.div>
                        ))}
                    </div>
                </div>
            </section >
            {/* Project Modal */}
            < AnimatePresence >
                {selectedProject && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
                        onClick={() => setSelectedProject(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="bg-[#0f0f1a] border border-white/10 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto relative"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Close Button */}
                            <button
                                onClick={() => setSelectedProject(null)}
                                className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors z-10"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>

                            {/* Modal Image */}
                            <div className="h-[300px] md:h-[400px] relative">
                                <img
                                    src={selectedProject.image}
                                    alt={selectedProject.title}
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f1a] to-transparent opacity-80" />
                                <div className="absolute bottom-0 left-0 p-8">
                                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">{selectedProject.title}</h2>
                                    <div className="flex flex-wrap gap-2">
                                        {selectedProject.stack.map((tech, i) => (
                                            <span key={i} className="px-3 py-1 bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 rounded-full text-sm">
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Modal Content */}
                            <div className="p-8">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div>
                                        <h3 className="text-xl font-semibold text-white mb-4">About Project</h3>
                                        <p className="text-gray-300 leading-relaxed">
                                            {selectedProject.desc}
                                        </p>
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-semibold text-white mb-4">Links</h3>
                                        <div className="flex gap-4">
                                            <a
                                                href={selectedProject.links.github}
                                                className="flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-white transition-colors"
                                            >
                                                <FiGithub className="text-xl" /> View Code
                                            </a>
                                            <a
                                                href={selectedProject.links.demo}
                                                className="flex items-center gap-2 px-6 py-3 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/20 text-cyan-300 rounded-xl transition-colors"
                                            >
                                                <FiExternalLink className="text-xl" /> Live Demo
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )
                }
            </AnimatePresence >

            {/* Contact Section */}
            < section id="contact" >
                <div className="max-w-6xl mx-auto px-6 py-24">
                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-6xl font-bold mb-16 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"
                    >
                        Get In Touch
                    </motion.h2>

                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 shadow-xl border border-white/10 max-w-2xl mx-auto"
                    >
                        <p className="text-gray-300 text-xl mb-8 text-center">
                            I'm always open to discussing new projects and opportunities.
                        </p>

                        <div className="flex flex-wrap justify-center gap-6">
                            {[
                                { icon: <FiMail className="text-3xl" />, label: 'Email', link: 'mailto:[EMAIL_ADDRESS]' },
                                { icon: <FiGithub className="text-3xl" />, label: 'GitHub', link: 'https://github.com/Ismayeel2023' },
                                { icon: <FiLinkedin className="text-3xl" />, label: 'LinkedIn', link: 'https://www.linkedin.com/in/maheen-mohamed-ismayeel-29b52a276/' }
                            ].map((contact, index) => (
                                <motion.a
                                    key={index}
                                    href={contact.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.2 }}
                                    whileHover={{ scale: 1.05 }}
                                    className="flex flex-col items-center gap-3 bg-white/5 backdrop-blur-lg rounded-2xl p-6 shadow-xl border border-white/10 hover:border-purple-500/50 transition min-w-[140px]"
                                >
                                    <div className="text-purple-400">{contact.icon}</div>
                                    <span className="text-white font-semibold">{contact.label}</span>
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-center mt-12 text-gray-500"
                    >
                        © 2026 Maheen Mohamed Ismayeel. Built with React, Vite & Framer Motion.
                    </motion.p>
                </div>
            </section >
        </div >
    );
}

export default App;
