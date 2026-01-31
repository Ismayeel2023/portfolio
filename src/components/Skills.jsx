import { motion } from 'framer-motion';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { useEffect, useState } from 'react';
import { SiPhp, SiPython, SiJava, SiMysql, SiMongodb, SiLaravel, SiGit, SiGithub } from 'react-icons/si';
import { FaCode, FaBrain, FaDatabase, FaTools } from 'react-icons/fa';

const Skills = () => {
    const [ref, isVisible] = useScrollAnimation(0.2);
    const [animated, setAnimated] = useState(false);

    useEffect(() => {
        if (isVisible && !animated) {
            setAnimated(true);
        }
    }, [isVisible, animated]);

    const skillCategories = [
        {
            title: 'Languages',
            icon: <FaCode className="text-4xl" />,
            skills: [
                { name: 'PHP', level: 90, icon: <SiPhp /> },
                { name: 'Python', level: 85, icon: <SiPython /> },
                { name: 'Java', level: 85, icon: <SiJava /> },
                { name: 'SQL', level: 80, icon: <SiMysql /> },
                { name: 'HTML/CSS', level: 95 },
                { name: 'C', level: 75 },
            ],
            gradient: 'from-purple-500 to-pink-500',
        },
        {
            title: 'Frameworks',
            icon: <FaCode className="text-4xl" />,
            skills: [
                { name: 'Laravel', level: 90, icon: <SiLaravel /> },
                { name: 'Streamlit', level: 80 },
            ],
            gradient: 'from-pink-500 to-red-500',
        },
        {
            title: 'Databases',
            icon: <FaDatabase className="text-4xl" />,
            skills: [
                { name: 'MySQL', level: 85, icon: <SiMysql /> },
                { name: 'MongoDB', level: 75, icon: <SiMongodb /> },
            ],
            gradient: 'from-cyan-500 to-blue-500',
        },
        {
            title: 'Tools',
            icon: <FaTools className="text-4xl" />,
            skills: [
                { name: 'Git', level: 85, icon: <SiGit /> },
                { name: 'GitHub', level: 90, icon: <SiGithub /> },
                { name: 'VS Code', level: 95 },
            ],
            gradient: 'from-green-500 to-emerald-500',
        },
        {
            title: 'AI/ML',
            icon: <FaBrain className="text-4xl" />,
            skills: [
                { name: 'CNN', level: 80 },
                { name: 'ResNet50', level: 75 },
                { name: 'TensorFlow', level: 70 },
            ],
            gradient: 'from-orange-500 to-yellow-500',
        },
    ];

    return (
        <section id="skills" className="relative flex items-center justify-center min-h-screen py-20" ref={ref}>
            <div className="container mx-auto px-4 z-10">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={isVisible ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-6xl md:text-8xl font-black mb-20 text-center">
                        <span className="gradient-text">Skills & Expertise</span>
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                        {skillCategories.map((category, categoryIndex) => (
                            <motion.div
                                key={category.title}
                                initial={{ opacity: 0, y: 50 }}
                                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
                                className="group relative"
                            >
                                <div className="glass-strong rounded-3xl p-8 h-full hover:scale-105 transition-all duration-300 relative overflow-hidden">
                                    {/* Gradient overlay */}
                                    <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />

                                    <div className="relative z-10">
                                        {/* Category Icon & Title */}
                                        <div className="flex items-center gap-4 mb-8">
                                            <motion.div
                                                className={`text-transparent bg-gradient-to-r ${category.gradient} bg-clip-text`}
                                                whileHover={{ scale: 1.1, rotate: 5 }}
                                                transition={{ duration: 0.3 }}
                                            >
                                                {category.icon}
                                            </motion.div>
                                            <h3 className="text-3xl font-bold gradient-text">{category.title}</h3>
                                        </div>

                                        {/* Skills with Progress Bars */}
                                        <div className="space-y-6">
                                            {category.skills.map((skill, skillIndex) => (
                                                <div key={skill.name}>
                                                    <div className="flex items-center justify-between mb-3">
                                                        <div className="flex items-center gap-2">
                                                            {skill.icon && (
                                                                <span className={`text-lg text-transparent bg-gradient-to-r ${category.gradient} bg-clip-text`}>
                                                                    {skill.icon}
                                                                </span>
                                                            )}
                                                            <span className="text-gray-200 font-semibold text-lg">{skill.name}</span>
                                                        </div>
                                                    </div>
                                                    <div className="h-3 bg-gray-800/50 rounded-full overflow-hidden backdrop-blur-sm">
                                                        <motion.div
                                                            className={`h-full bg-gradient-to-r ${category.gradient} rounded-full relative`}
                                                            initial={{ width: 0 }}
                                                            animate={animated ? { width: `${skill.level}%` } : {}}
                                                            transition={{ duration: 1, delay: categoryIndex * 0.1 + skillIndex * 0.1, ease: 'easeOut' }}
                                                        >
                                                            {/* Shimmer effect */}
                                                            <motion.div
                                                                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                                                                animate={{
                                                                    x: ['-100%', '100%'],
                                                                }}
                                                                transition={{
                                                                    duration: 2,
                                                                    repeat: Infinity,
                                                                    ease: 'linear',
                                                                    delay: categoryIndex * 0.1 + skillIndex * 0.1 + 1,
                                                                }}
                                                            />
                                                        </motion.div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Glow effect */}
                                    <motion.div
                                        className={`absolute -inset-1 bg-gradient-to-r ${category.gradient} rounded-3xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-300 -z-10`}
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

export default Skills;
