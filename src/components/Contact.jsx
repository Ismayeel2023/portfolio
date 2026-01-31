import { motion } from 'framer-motion';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { useState } from 'react';
import { FiMail, FiGithub, FiSend } from 'react-icons/fi';

const Contact = () => {
    const [ref, isVisible] = useScrollAnimation(0.2);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
    });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // In a real application, you would send this data to a backend
        console.log('Form submitted:', formData);
        setSubmitted(true);
        setTimeout(() => {
            setSubmitted(false);
            setFormData({ name: '', email: '', message: '' });
        }, 3000);
    };

    return (
        <section id="contact" className="relative flex items-center justify-center min-h-screen" ref={ref}>
            <div className="container mx-auto px-4 z-10">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={isVisible ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-5xl md:text-7xl font-bold mb-16 text-center">
                        <span className="gradient-text">Get In Touch</span>
                    </h2>

                    <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Contact Info */}
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={isVisible ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="space-y-6"
                        >
                            <div className="glass-strong rounded-2xl p-8">
                                <h3 className="text-2xl font-bold mb-6 gradient-text">Let's Connect</h3>
                                <p className="text-gray-300 mb-8 leading-relaxed">
                                    I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
                                </p>

                                <div className="space-y-4">
                                    <a
                                        href="mailto:maheen@example.com"
                                        className="flex items-center gap-4 text-gray-300 hover:text-purple-400 transition-colors duration-300 group"
                                    >
                                        <div className="p-3 glass rounded-lg group-hover:scale-110 transition-transform duration-300">
                                            <FiMail className="text-2xl" />
                                        </div>
                                        <span>maheen@example.com</span>
                                    </a>

                                    <a
                                        href="https://github.com/maheen"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-4 text-gray-300 hover:text-purple-400 transition-colors duration-300 group"
                                    >
                                        <div className="p-3 glass rounded-lg group-hover:scale-110 transition-transform duration-300">
                                            <FiGithub className="text-2xl" />
                                        </div>
                                        <span>github.com/maheen</span>
                                    </a>
                                </div>
                            </div>
                        </motion.div>

                        {/* Contact Form */}
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            animate={isVisible ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: 0.8, delay: 0.4 }}
                        >
                            <form onSubmit={handleSubmit} className="glass-strong rounded-2xl p-8">
                                <div className="space-y-6">
                                    <div>
                                        <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                                            Name
                                        </label>
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 bg-gray-900/50 border border-purple-500/30 rounded-lg focus:outline-none focus:border-purple-500 transition-colors duration-300 text-white"
                                            placeholder="Your Name"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                                            Email
                                        </label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 bg-gray-900/50 border border-purple-500/30 rounded-lg focus:outline-none focus:border-purple-500 transition-colors duration-300 text-white"
                                            placeholder="your.email@example.com"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                                            Message
                                        </label>
                                        <textarea
                                            id="message"
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            required
                                            rows="4"
                                            className="w-full px-4 py-3 bg-gray-900/50 border border-purple-500/30 rounded-lg focus:outline-none focus:border-purple-500 transition-colors duration-300 text-white resize-none"
                                            placeholder="Your message..."
                                        />
                                    </div>

                                    <motion.button
                                        type="submit"
                                        disabled={submitted}
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        className="w-full px-6 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg font-semibold text-lg flex items-center justify-center gap-2 hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 disabled:opacity-50"
                                    >
                                        {submitted ? (
                                            'Message Sent! ✓'
                                        ) : (
                                            <>
                                                Send Message
                                                <FiSend />
                                            </>
                                        )}
                                    </motion.button>
                                </div>
                            </form>
                        </motion.div>
                    </div>

                    {/* Footer */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={isVisible ? { opacity: 1 } : {}}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        className="text-center mt-16 text-gray-500"
                    >
                        <p>© 2026 Maheen Mohamed Ismayeel. Built with React, Vite & Framer Motion.</p>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default Contact;
