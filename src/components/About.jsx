import { motion } from 'framer-motion';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { FiAward, FiUsers, FiCode } from 'react-icons/fi';

const About = () => {
    const [ref, isVisible] = useScrollAnimation(0.2);

    const highlights = [
        {
            icon: <FiCode className="text-5xl" />,
            title: 'Full Stack Development',
            description: 'Laravel-focused developer building scalable web apps with clean MVC architecture, REST APIs, and MySQL-backed systems.',
            gradient: 'from-purple-500 to-pink-500',
        },
        {
            icon: <FiUsers className="text-5xl" />,
            title: 'Databases & Backend',
            description: 'Hands-on experience with MySQL and MongoDB, designing efficient schemas and optimizing queries for performance.',
            gradient: 'from-pink-500 to-red-500',
        },
        {
            icon: <FiAward className="text-5xl" />,
            title: 'AI & Problem Solving',
            description: 'Built deep learning projects using Python, CNN, and TensorFlow. Strong problem-solving mindset with real academic projects.',
            gradient: 'from-cyan-500 to-blue-500',
        },
    ];

    return (
        <section id="about" className="relative flex items-center justify-center min-h-screen py-20" ref={ref}>
            <div className="container mx-auto px-4 z-10">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={isVisible ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                    className="max-w-7xl mx-auto"
                >
                    <h2 className="text-6xl md:text-8xl font-black mb-20 text-center">
                        <span className="gradient-text">About Me</span>
                    </h2>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={isVisible ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="glass-strong rounded-3xl p-10 md:p-16 mb-12 relative overflow-hidden"
                    >
                        {/* Background gradient */}
                        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-transparent to-cyan-500/10 pointer-events-none" />

                        <div className="relative z-10">
                            <p className="text-2xl md:text-3xl text-gray-200 leading-relaxed mb-8">
                                I'm a <span className="gradient-text-alt font-bold">Computer Science & Engineering</span> student
                                with a CGPA of <span className="text-purple-400 font-bold text-4xl">8.09</span>, passionate about building
                                scalable web applications and AI-powered solutions.
                            </p>
                            <p className="text-xl md:text-2xl text-gray-300 leading-relaxed">
                                My expertise spans <span className="text-pink-400 font-semibold">Full Stack Development</span> with
                                Laravel and <span className="text-cyan-400 font-semibold">Artificial Intelligence</span>, where I combine
                                robust backend systems with cutting-edge machine learning technologies.
                            </p>
                        </div>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-8xl mx-auto">
                        {highlights.map((item, index) => (
                            <motion.div
                                key={item.title}
                                initial={{ opacity: 0, y: 50 }}
                                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.8, delay: 0.3 + index * 0.1 }}
                                className="group relative"
                            >
                                <div className="glass-strong rounded-3xl p-10 h-full hover:scale-[1.02] hover:-translate-y-2 transition-all duration-300 relative overflow-hidden">
                                    {/* Gradient overlay */}
                                    <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />

                                    <div className="relative z-10">
                                        <motion.div
                                            className={`text-transparent bg-gradient-to-r ${item.gradient} bg-clip-text mb-6`}
                                            whileHover={{ scale: 1.1, rotate: 5 }}
                                            transition={{ duration: 0.3 }}
                                        >
                                            {item.icon}
                                        </motion.div>
                                        <h3 className="text-3xl font-bold mb-4 gradient-text">{item.title}</h3>
                                        <p className="text-gray-300 text-xl leading-relaxed">{item.description}</p>
                                    </div>

                                    {/* Glow effect */}
                                    <motion.div
                                        className={`absolute -inset-1 bg-gradient-to-r ${item.gradient} rounded-3xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-300 -z-10`}
                                    />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
