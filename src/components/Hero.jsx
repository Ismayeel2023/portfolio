import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { FiChevronDown, FiDownload, FiEye, FiMail } from 'react-icons/fi';

const Hero = () => {
    const [text, setText] = useState('');
    const [showCursor, setShowCursor] = useState(true);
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

    const scrollToProjects = () => {
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
    };

    const scrollToContact = () => {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    };

    const scrollToAbout = () => {
        document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section id="home" className="relative flex items-center justify-center min-h-screen overflow-hidden py-20">
            <div className="container mx-auto px-4 z-10 max-w-6xl">
                <div className="text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <motion.h1
                            className="text-8xl md:text-[10rem] lg:text-[12rem] font-black mb-8 leading-none"
                            initial={{ opacity: 0, scale: 0.5 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 1, delay: 0.3 }}
                        >
                            <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 bg-clip-text text-transparent">
                                Maheen
                            </span>
                            <br />
                            <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 bg-clip-text text-transparent">
                                Mohamed
                            </span>
                        </motion.h1>
                    </motion.div>

                    <motion.div
                        className="text-3xl md:text-5xl font-light mb-16 relative"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 1 }}
                    >
                        <div className="relative inline-block">
                            <span className="text-gray-200 relative z-10">
                                {text}
                                <span className={`${showCursor ? 'opacity-100' : 'opacity-0'} transition-opacity`}>|</span>
                            </span>
                            {/* Glow effect */}
                            <motion.div
                                className="absolute inset-0 blur-2xl bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 opacity-30"
                                animate={{
                                    opacity: [0.2, 0.4, 0.2],
                                }}
                                transition={{
                                    duration: 3,
                                    repeat: Infinity,
                                    ease: 'easeInOut',
                                }}
                            />
                        </div>
                    </motion.div>

                    <motion.div
                        className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-20"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 1.5 }}
                    >
                        {/* View Projects */}
                        <motion.button
                            onClick={scrollToProjects}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="rounded-full px-10 py-3 text-sm font-semibold transition-all duration-300
                            border border-purple-400 text-purple-200 hover:bg-purple-500/20 flex items-center gap-2"
                        >
                            <FiEye className="text-purple-200" />
                            View Projects
                        </motion.button>

                        {/* Contact */}
                        <motion.button
                            onClick={scrollToContact}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="rounded-full px-10 py-3 text-sm font-semibold transition-all duration-300
                            border border-purple-400 text-purple-200 hover:bg-purple-500/20 flex items-center gap-2"
                        >
                            <FiMail className="text-purple-200" />
                            Contact Me
                        </motion.button>



                        {/* Resume */}
                        <motion.button
                            onClick={() => window.open('/resume.pdf', '_blank')}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="rounded-full px-10 py-3 text-sm font-semibold transition-all duration-300
                            border border-purple-400 text-purple-200 hover:bg-purple-500/20 flex items-center gap-2"
                        >
                            <FiDownload className="text-purple-200" />
                            Resume
                        </motion.button>
                    </motion.div>

                    {/* Animated scroll indicator */}
                    <motion.div
                        className="mt-auto cursor-pointer"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 2 }}
                        onClick={scrollToAbout}
                    >
                        <motion.div
                            className="flex flex-col items-center gap-2"
                            animate={{ y: [0, 15, 0] }}
                            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                        >
                            <span className="text-sm text-gray-400 uppercase tracking-widest">Scroll Down</span>
                            <div className="flex flex-col gap-1">
                                <FiChevronDown className="text-3xl text-purple-400" />
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
