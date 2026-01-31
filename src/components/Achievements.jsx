import { motion } from 'framer-motion';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { FiAward, FiBookOpen, FiTrendingUp } from 'react-icons/fi';

const Achievements = () => {
    const [ref, isVisible] = useScrollAnimation(0.2);

    const achievements = [
        {
            icon: <FiAward className="text-4xl" />,
            title: 'IEEE Conference Paper',
            description: 'Published research paper on tumor detection using deep learning at IEEE conference',
            color: 'from-yellow-500 to-orange-500',
        },
        {
            icon: <FiBookOpen className="text-4xl" />,
            title: 'Final Year Project',
            description: 'Developed comprehensive deep learning project for medical image classification',
            color: 'from-purple-500 to-pink-500',
        },
        {
            icon: <FiTrendingUp className="text-4xl" />,
            title: 'Continuous Learning',
            description: 'Actively mastering Laravel, MySQL, and modern web development technologies',
            color: 'from-cyan-500 to-blue-500',
        },
    ];

    return (
        <section id="achievements" className="relative flex items-center justify-center min-h-screen" ref={ref}>
            <div className="container mx-auto px-4 z-10">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={isVisible ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-5xl md:text-7xl font-bold mb-16 text-center">
                        <span className="gradient-text">Achievements</span>
                    </h2>

                    <div className="max-w-4xl mx-auto space-y-8">
                        {achievements.map((achievement, index) => (
                            <motion.div
                                key={achievement.title}
                                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                                animate={isVisible ? { opacity: 1, x: 0 } : {}}
                                transition={{ duration: 0.8, delay: index * 0.2 }}
                                className="relative"
                            >
                                <div className="glass-strong rounded-2xl p-8 hover:scale-105 transition-all duration-300 group">
                                    <div className="flex items-start gap-6">
                                        <motion.div
                                            className={`text-transparent bg-gradient-to-r ${achievement.color} bg-clip-text`}
                                            whileHover={{ scale: 1.2, rotate: 360 }}
                                            transition={{ duration: 0.5 }}
                                        >
                                            {achievement.icon}
                                        </motion.div>
                                        <div className="flex-1">
                                            <h3 className="text-2xl font-bold mb-2 gradient-text">
                                                {achievement.title}
                                            </h3>
                                            <p className="text-gray-300 leading-relaxed">
                                                {achievement.description}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Glow effect on hover */}
                                    <motion.div
                                        className={`absolute -inset-1 bg-gradient-to-r ${achievement.color} rounded-2xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-300 -z-10`}
                                    />
                                </div>

                                {/* Timeline connector */}
                                {index < achievements.length - 1 && (
                                    <div className="absolute left-8 top-full h-8 w-0.5 bg-gradient-to-b from-purple-500 to-transparent" />
                                )}
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Achievements;
