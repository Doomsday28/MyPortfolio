import { motion } from 'motion/react';

interface ProjectsProps {
    isDarkMode: boolean;
}

const projects = [
    {
        title: 'CodeBuddy',
        tag: '🏆 1st Prize - Fresher\'s Track',
        tagColor: 'from-yellow-500/20 to-amber-500/20',
        tagBorder: 'border-yellow-500/40',
        description:
            "In a recent .mdg hackathon, we created a collaborative IDE which allows 5-6 people to collaborate and code together real time, with automatic code sync, voice chat and audio chat.",
        tech: ['React', 'Node.js', 'WebSockets', 'WebRTC'],
    },
    {
        title: "Beginner's Hypothesis",
        tag: '🥈 2nd Position',
        tagColor: 'from-gray-300/20 to-slate-400/20',
        tagBorder: 'border-gray-400/40',
        description:
            'Came 2nd position in the Kaggle competition held by DSG in IIT Roorkee.',
        tech: ['Python', 'Kaggle', 'Data Science'],
    },
    {
        title: 'Vikalp Movie',
        tag: '🎬 CineSec Club',
        tagColor: 'from-purple-500/20 to-pink-500/20',
        tagBorder: 'border-purple-500/40',
        description:
            "As a member of the CineSec club, I was part of the team that made a completely new movie from scratch and submitted it as the fresher's project.",
        tech: ['Da Vinci Resolve', 'Filmmaking', 'Colour Grading'],
    },
];

export default function Projects({ isDarkMode }: ProjectsProps) {
    const textPrimary = 'text-white';
    const textSecondary = isDarkMode ? 'text-white/70' : 'text-white/80';

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="max-w-[1000px] mx-auto"
        >
            {/* Page Title */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-center mb-14"
            >
                <h1
                    className={`text-4xl md:text-5xl font-bold tracking-wider mb-4 ${textPrimary}`}
                    style={{ fontFamily: "'Space Grotesk', sans-serif", letterSpacing: '2px' }}
                >
                    Projects & Achievements
                </h1>
                <div className="flex justify-center">
                    <div className="w-24 h-0.5 bg-[#00D4FF] rounded-full" />
                </div>
            </motion.div>

            {/* Project Cards */}
            <div className="space-y-8">
                {projects.map((project, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 + index * 0.15 }}
                        className={`group relative p-8 rounded-2xl overflow-hidden transition-all duration-500 cursor-default
              ${'bg-white/[0.08] border border-white/15 hover:border-[#00D4FF]/40 hover:bg-white/[0.12]'}
              backdrop-blur-lg hover:scale-[1.02] hover:shadow-xl hover:shadow-[#00D4FF]/5
            `}
                    >
                        {/* Subtle glow on hover */}
                        <div className="absolute inset-0 bg-gradient-to-r from-[#00D4FF]/0 via-[#00D4FF]/0 to-[#00D4FF]/0 group-hover:from-[#00D4FF]/[0.03] group-hover:via-transparent group-hover:to-[#00D4FF]/[0.03] transition-all duration-500 rounded-2xl" />

                        <div className="relative z-10">
                            {/* Tag */}
                            <div className="mb-4">
                                <span
                                    className={`inline-block px-4 py-1.5 rounded-full text-xs font-bold tracking-wider bg-gradient-to-r ${project.tagColor} border ${project.tagBorder}`}
                                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                                >
                                    <span className={textPrimary}>{project.tag}</span>
                                </span>
                            </div>

                            {/* Title */}
                            <h2
                                className="text-2xl md:text-3xl font-bold mb-4 text-[#00D4FF] group-hover:text-[#33DDFF] transition-colors duration-300"
                                style={{ fontFamily: "'Space Grotesk', sans-serif", letterSpacing: '1px' }}
                            >
                                {project.title}
                            </h2>

                            {/* Description */}
                            <p
                                className={`text-base leading-[1.8] mb-6 ${textSecondary}`}
                                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                            >
                                {project.description}
                            </p>

                            {/* Tech Tags */}
                            <div className="flex flex-wrap gap-2">
                                {project.tech.map((tech, i) => (
                                    <span
                                        key={i}
                                        className={`px-3 py-1 rounded-full text-xs font-medium bg-[#00D4FF]/15 text-[#00D4FF] border border-[#00D4FF]/20`}
                                        style={{ fontFamily: "'Space Mono', monospace" }}
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Decorative corner accent */}
                        <div className="absolute top-0 right-0 w-20 h-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                            <div className="absolute top-0 right-0 w-[1px] h-12 bg-gradient-to-b from-[#00D4FF]/50 to-transparent" />
                            <div className="absolute top-0 right-0 w-12 h-[1px] bg-gradient-to-l from-[#00D4FF]/50 to-transparent" />
                        </div>
                        <div className="absolute bottom-0 left-0 w-20 h-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                            <div className="absolute bottom-0 left-0 w-[1px] h-12 bg-gradient-to-t from-[#00D4FF]/50 to-transparent" />
                            <div className="absolute bottom-0 left-0 w-12 h-[1px] bg-gradient-to-r from-[#00D4FF]/50 to-transparent" />
                        </div>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
}
