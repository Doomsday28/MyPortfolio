import { motion } from 'motion/react';
import { GraduationCap, Award, BookOpen, Trophy } from 'lucide-react';

interface PortfolioProps {
    isDarkMode: boolean;
}

export default function Portfolio({ isDarkMode }: PortfolioProps) {
    // Both modes now use light text since the page overlay is dark-tinted
    const textPrimary = 'text-white';
    const textSecondary = isDarkMode ? 'text-white/70' : 'text-white/80';
    const cardBg = 'bg-white/[0.08] border border-white/15 backdrop-blur-md';
    const cardBgHover = 'bg-white/[0.08] border border-white/15 hover:bg-white/[0.12] backdrop-blur-md';

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="space-y-12"
        >
            {/* Profile Header */}
            <section className="flex flex-col md:flex-row gap-8 items-start">
                {/* Profile Photo */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="flex-shrink-0"
                >
                    <div
                        className="w-[200px] h-[250px] rounded-xl overflow-hidden border-2 border-[#00D4FF]/40 shadow-lg shadow-[#00D4FF]/10"
                    >
                        <img
                            src="/Kapil_Photo.jpeg"
                            alt="Kapil Kulkarni"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </motion.div>

                {/* Name & Subtitle */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="flex-1"
                >
                    <h1
                        className={`text-4xl md:text-5xl font-bold tracking-wider mb-3 ${textPrimary}`}
                        style={{ fontFamily: "'Space Grotesk', sans-serif", letterSpacing: '2px' }}
                    >
                        Kapil Kulkarni
                    </h1>
                    <p
                        className="text-[#00D4FF] text-lg font-medium tracking-wide mb-6"
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                        Electrical Engineering Undergraduate | IIT Roorkee
                    </p>
                    <div className="w-20 h-0.5 bg-[#00D4FF] rounded-full" />
                </motion.div>
            </section>

            {/* About Me */}
            <motion.section
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
            >
                <div className="flex items-center gap-3 mb-4">
                    <BookOpen className="w-5 h-5 text-[#00D4FF]" />
                    <h2
                        className={`text-2xl font-bold tracking-wider ${textPrimary}`}
                        style={{ fontFamily: "'Space Grotesk', sans-serif", letterSpacing: '2px' }}
                    >
                        About Me
                    </h2>
                </div>
                <div className="w-16 h-0.5 bg-[#00D4FF] rounded-full mb-6 ml-8" />
                <div
                    className={`p-6 rounded-2xl ${isDarkMode
                        ? 'bg-white/[0.06] border border-white/10'
                        : 'bg-black/[0.04] border border-black/10'
                        } backdrop-blur-md`}
                >
                    <p
                        className={`text-base leading-[1.8] ${textSecondary}`}
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                        I'm an electrical engineering undergraduate student. To say a little about me, I am a
                        connoisseur. I love playing chess and reading literatures, novels and exhaust the
                        remaining of my intellect on contemplating about them. I also recently started exploring
                        the domain of Machine Learning and have found that very interesting as well.
                    </p>
                </div>
            </motion.section>

            {/* Educational Qualifications */}
            <motion.section
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
            >
                <div className="flex items-center gap-3 mb-4">
                    <GraduationCap className="w-5 h-5 text-[#00D4FF]" />
                    <h2
                        className={`text-2xl font-bold tracking-wider ${textPrimary}`}
                        style={{ fontFamily: "'Space Grotesk', sans-serif", letterSpacing: '2px' }}
                    >
                        Educational Qualifications
                    </h2>
                </div>
                <div className="w-16 h-0.5 bg-[#00D4FF] rounded-full mb-6 ml-8" />

                {/* Timeline */}
                <div className="relative ml-4">
                    {/* Timeline line */}
                    <div className="absolute left-4 top-0 bottom-0 w-[2px] bg-[#00D4FF]/30" />

                    {[
                        {
                            period: 'Upto 10th Standard',
                            institution: 'Sri Sri Ravishankar Vidya Mandir',
                            location: 'Borivali East, Mumbai',
                            icon: '🏫',
                        },
                        {
                            period: '11th and 12th Standard',
                            institution: 'Pace Institute',
                            location: 'Borivali, Mumbai',
                            icon: '📚',
                        },
                        {
                            period: 'B.Tech (Currently Pursuing)',
                            institution: 'IIT Roorkee',
                            location: 'Electrical Engineering',
                            icon: '🎓',
                            current: true,
                        },
                    ].map((edu, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.4, delay: 0.6 + index * 0.15 }}
                            className="relative pl-12 pb-8 last:pb-0"
                        >
                            {/* Timeline dot */}
                            <div
                                className={`absolute left-[9px] top-1 w-[14px] h-[14px] rounded-full border-2 ${edu.current
                                    ? 'bg-[#00D4FF] border-[#00D4FF] shadow-[0_0_12px_rgba(0,212,255,0.5)]'
                                    : 'bg-transparent border-[#00D4FF]/60'
                                    }`}
                            />

                            <div
                                className={`p-5 rounded-xl ${cardBgHover} transition-all duration-300`}
                            >
                                <div className="flex items-center gap-2 mb-1">
                                    <span className="text-lg">{edu.icon}</span>
                                    <h3
                                        className="text-[#00D4FF] font-semibold text-base"
                                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                                    >
                                        {edu.period}
                                    </h3>
                                    {edu.current && (
                                        <span className="ml-2 px-2 py-0.5 rounded-full bg-[#00D4FF]/20 text-[#00D4FF] text-[10px] font-bold tracking-wider">
                                            CURRENT
                                        </span>
                                    )}
                                </div>
                                <p
                                    className={`font-medium ${textPrimary}`}
                                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                                >
                                    {edu.institution}
                                </p>
                                <p
                                    className={`text-sm ${textSecondary}`}
                                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                                >
                                    {edu.location}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.section>

            {/* Technical Skills */}
            <motion.section
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.7 }}
            >
                <div className="flex items-center gap-3 mb-4">
                    <Award className="w-5 h-5 text-[#00D4FF]" />
                    <h2
                        className={`text-2xl font-bold tracking-wider ${textPrimary}`}
                        style={{ fontFamily: "'Space Grotesk', sans-serif", letterSpacing: '2px' }}
                    >
                        Technical Skills
                    </h2>
                </div>
                <div className="w-16 h-0.5 bg-[#00D4FF] rounded-full mb-6 ml-8" />

                <div className="flex flex-wrap gap-3">
                    {[
                        { skill: 'Chess', detail: 'FIDE rating: 1537', icon: '♟️' },
                        { skill: 'Microsoft Office', detail: 'Word, Excel, PowerPoint', icon: '📊' },
                        { skill: 'Da Vinci Resolve', detail: 'Colour grading', icon: '🎬' },
                        { skill: 'C++ Programming', detail: null, icon: '💻' },
                    ].map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.3, delay: 0.8 + index * 0.1 }}
                            className={`px-5 py-3 rounded-full bg-[#00D4FF]/10 border border-[#00D4FF]/30 hover:bg-[#00D4FF]/20 transition-all duration-300 cursor-default group`}
                        >
                            <span className="mr-2">{item.icon}</span>
                            <span
                                className={`font-medium text-sm ${textPrimary}`}
                                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                            >
                                {item.skill}
                            </span>
                            {item.detail && (
                                <span
                                    className={`ml-2 text-xs ${textSecondary}`}
                                    style={{ fontFamily: "'Space Mono', monospace" }}
                                >
                                    ({item.detail})
                                </span>
                            )}
                        </motion.div>
                    ))}
                </div>
            </motion.section>

            {/* Achievements */}
            <motion.section
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.9 }}
            >
                <div className="flex items-center gap-3 mb-4">
                    <Trophy className="w-5 h-5 text-[#00D4FF]" />
                    <h2
                        className={`text-2xl font-bold tracking-wider ${textPrimary}`}
                        style={{ fontFamily: "'Space Grotesk', sans-serif", letterSpacing: '2px' }}
                    >
                        Achievements
                    </h2>
                </div>
                <div className="w-16 h-0.5 bg-[#00D4FF] rounded-full mb-6 ml-8" />

                <div
                    className={`p-6 rounded-2xl ${isDarkMode
                        ? 'bg-white/[0.06] border border-white/10'
                        : 'bg-black/[0.04] border border-black/10'
                        } backdrop-blur-md`}
                >
                    <ul className="space-y-4">
                        {[
                            { text: 'AIR 2024 in JEE Advanced Examination, 2025', icon: '🏅' },
                            { text: 'AIR 2079 in JEE Mains Examination, 2025', icon: '🏅' },
                            { text: 'Silver Medalist in Homi Bhabha Balvaidnyanik Competition, 2021', icon: '🥈' },
                            { text: 'AIR 366 in MHCET Exam, 2025', icon: '🏅' },
                            { text: '7th rank in District Chess Tournament, Taluka Mumbai', icon: '♟️' },
                        ].map((achievement, index) => (
                            <motion.li
                                key={index}
                                initial={{ opacity: 0, x: -15 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.3, delay: 1.0 + index * 0.1 }}
                                className={`flex items-start gap-4 py-2 ${index < 4 ? 'border-b border-white/10' : ''
                                    }`}
                            >
                                <span className="text-xl mt-0.5 flex-shrink-0">{achievement.icon}</span>
                                <span
                                    className={`text-base leading-relaxed ${textSecondary}`}
                                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                                >
                                    {achievement.text}
                                </span>
                            </motion.li>
                        ))}
                    </ul>
                </div>
            </motion.section>
        </motion.div>
    );
}
