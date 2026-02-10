import { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Github, Linkedin, Send, User, AtSign, MessageSquare } from 'lucide-react';

interface ContactProps {
    isDarkMode: boolean;
}

export default function Contact({ isDarkMode }: ContactProps) {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const textPrimary = 'text-white';
    const textSecondary = isDarkMode ? 'text-white/70' : 'text-white/80';

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const subject = encodeURIComponent(`Message from ${formData.name} via Portfolio`);
        const body = encodeURIComponent(
            `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
        );
        window.location.href = `mailto:kapil_vk@ee.iitr.ac.in?subject=${subject}&body=${body}`;
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const inputBaseClass = `w-full px-5 py-3.5 rounded-xl text-base outline-none transition-all duration-300 bg-white/[0.05] border border-[#00D4FF]/30 text-white placeholder-white/30 focus:border-[#00D4FF] focus:bg-white/[0.08] focus:shadow-[0_0_15px_rgba(0,212,255,0.1)]`;

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="max-w-[800px] mx-auto"
        >
            {/* Heading */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-center mb-6"
            >
                <h1
                    className={`text-4xl md:text-5xl font-bold tracking-wider mb-4 ${textPrimary}`}
                    style={{ fontFamily: "'Space Grotesk', sans-serif", letterSpacing: '2px' }}
                >
                    Get In Touch
                </h1>
                <div className="flex justify-center mb-6">
                    <div className="w-24 h-0.5 bg-[#00D4FF] rounded-full" />
                </div>
                <p
                    className={`text-base leading-relaxed max-w-lg mx-auto ${textSecondary}`}
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                    Feel free to reach out for collaborations, questions, or just to say hello!
                </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 mt-10">
                {/* Contact Form */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="lg:col-span-3"
                >
                    <div
                        className={`p-8 rounded-2xl backdrop-blur-lg bg-white/[0.08] border border-white/15`}
                    >
                        <form onSubmit={handleSubmit} className="space-y-5">
                            {/* Name */}
                            <div>
                                <label
                                    className={`flex items-center gap-2 text-xs font-bold tracking-wider mb-2 ${textSecondary}`}
                                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                                >
                                    <User className="w-3.5 h-3.5 text-[#00D4FF]" />
                                    NAME
                                </label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Your name"
                                    required
                                    className={inputBaseClass}
                                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                                />
                            </div>

                            {/* Email */}
                            <div>
                                <label
                                    className={`flex items-center gap-2 text-xs font-bold tracking-wider mb-2 ${textSecondary}`}
                                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                                >
                                    <AtSign className="w-3.5 h-3.5 text-[#00D4FF]" />
                                    EMAIL
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="your.email@example.com"
                                    required
                                    className={inputBaseClass}
                                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                                />
                            </div>

                            {/* Message */}
                            <div>
                                <label
                                    className={`flex items-center gap-2 text-xs font-bold tracking-wider mb-2 ${textSecondary}`}
                                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                                >
                                    <MessageSquare className="w-3.5 h-3.5 text-[#00D4FF]" />
                                    MESSAGE
                                </label>
                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Write your message here..."
                                    required
                                    rows={5}
                                    className={`${inputBaseClass} resize-none`}
                                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                                />
                            </div>

                            {/* Submit Button */}
                            <motion.button
                                type="submit"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className="w-full py-4 rounded-xl bg-[#00D4FF] hover:bg-[#00B8E0] text-[#0A0A0A] font-bold text-sm tracking-wider transition-all duration-300 flex items-center justify-center gap-3 shadow-lg shadow-[#00D4FF]/20 hover:shadow-[#00D4FF]/30"
                                style={{ fontFamily: "'Space Grotesk', sans-serif", letterSpacing: '2px' }}
                            >
                                <Send className="w-4 h-4" />
                                SEND MESSAGE
                            </motion.button>
                        </form>
                    </div>
                </motion.div>

                {/* Social Links */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="lg:col-span-2 space-y-4"
                >
                    <h3
                        className={`text-xs font-bold tracking-wider mb-4 ${textSecondary}`}
                        style={{ fontFamily: "'Space Grotesk', sans-serif", letterSpacing: '3px' }}
                    >
                        CONNECT WITH ME
                    </h3>

                    {/* Email Link */}
                    <a
                        href="mailto:kapil_vk@ee.iitr.ac.in"
                        className={`group flex items-center gap-4 p-5 rounded-xl transition-all duration-300 bg-white/[0.08] border border-white/15 hover:border-[#00D4FF]/40 hover:bg-white/[0.12] backdrop-blur-md`}
                    >
                        <div className="w-10 h-10 rounded-lg bg-[#00D4FF]/15 flex items-center justify-center group-hover:bg-[#00D4FF]/25 transition-colors duration-300">
                            <Mail className="w-5 h-5 text-[#00D4FF]" />
                        </div>
                        <div>
                            <p
                                className={`font-semibold text-sm ${textPrimary}`}
                                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                            >
                                Email
                            </p>
                            <p
                                className={`text-xs ${textSecondary}`}
                                style={{ fontFamily: "'Space Mono', monospace" }}
                            >
                                kapil_vk@ee.iitr.ac.in
                            </p>
                        </div>
                    </a>

                    {/* LinkedIn */}
                    <a
                        href="https://www.linkedin.com/in/kapil-kulkarni-ab53a6339/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`group flex items-center gap-4 p-5 rounded-xl transition-all duration-300 ${isDarkMode
                            ? 'bg-white/[0.06] border border-white/10 hover:border-[#00D4FF]/40 hover:bg-white/[0.1]'
                            : 'bg-black/[0.04] border border-black/10 hover:border-[#00D4FF]/50 hover:bg-black/[0.07]'
                            } backdrop-blur-md`}
                    >
                        <div className="w-10 h-10 rounded-lg bg-[#0077B5]/15 flex items-center justify-center group-hover:bg-[#0077B5]/25 transition-colors duration-300">
                            <Linkedin className="w-5 h-5 text-[#0077B5]" />
                        </div>
                        <div>
                            <p
                                className={`font-semibold text-sm ${textPrimary}`}
                                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                            >
                                LinkedIn
                            </p>
                            <p
                                className={`text-xs ${textSecondary}`}
                                style={{ fontFamily: "'Space Mono', monospace" }}
                            >
                                Kapil Kulkarni
                            </p>
                        </div>
                    </a>

                    {/* GitHub */}
                    <a
                        href="https://github.com/Doomsday28"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`group flex items-center gap-4 p-5 rounded-xl transition-all duration-300 ${isDarkMode
                            ? 'bg-white/[0.06] border border-white/10 hover:border-[#00D4FF]/40 hover:bg-white/[0.1]'
                            : 'bg-black/[0.04] border border-black/10 hover:border-[#00D4FF]/50 hover:bg-black/[0.07]'
                            } backdrop-blur-md`}
                    >
                        <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors duration-300">
                            <Github className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <p
                                className={`font-semibold text-sm ${textPrimary}`}
                                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                            >
                                GitHub
                            </p>
                            <p
                                className={`text-xs ${textSecondary}`}
                                style={{ fontFamily: "'Space Mono', monospace" }}
                            >
                                @Doomsday28
                            </p>
                        </div>
                    </a>

                    {/* Decorative element */}
                    <div
                        className={`mt-6 p-5 rounded-xl bg-[#00D4FF]/[0.08] border border-[#00D4FF]/20`}
                    >
                        <p
                            className={`text-xs leading-relaxed ${textSecondary}`}
                            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                        >
                            💡 <span className="text-[#00D4FF] font-medium">Currently open to:</span> Project
                            collaborations, hackathon teams, and conversations about chess, books, or AI/ML.
                        </p>
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
}
