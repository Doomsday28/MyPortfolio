import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Sun, Moon, Menu, X } from 'lucide-react';
import Portfolio from '../pages/Portfolio';
import Projects from '../pages/Projects';
import Contact from '../pages/Contact';

// Planet data
const planets = [
  {
    id: 'earth',
    name: 'EARTH',
    heading: 'INTRODUCTION',
    image: 'https://images.unsplash.com/photo-1727363584291-433dcd86a0fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlYXJ0aCUyMHBsYW5ldCUyMHNwYWNlfGVufDF8fHx8MTc3MDY3Nzk5Mnww&ixlib=rb-4.1.0&q=80&w=1080',
    content: "I'm Kapil Kulkarni, a first year undergraduate currently pursuing B.Tech in Electrical Engineering.",
    color: '#4A90E2',
  },
  {
    id: 'mars',
    name: 'MARS',
    heading: 'AMBITIONS',
    image: 'https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJzJTIwcGxhbmV0JTIwcmVkfGVufDF8fHx8MTc3MDYxMzAzMnww&ixlib=rb-4.1.0&q=80&w=1080',
    content: "My personal ambitions? To learn anything and everything. But for now, it is getting well equipped with AI/ML, becoming fluent in German and getting a strong FIDE rating in chess.",
    color: '#C1440E',
  },
  {
    id: 'jupiter',
    name: 'JUPITER',
    heading: 'SKILLS',
    image: 'https://images.unsplash.com/photo-1707056790571-54d8612d6368?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqdXBpdGVyJTIwcGxhbmV0fGVufDF8fHx8MTc3MDYxOTU0M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    content: null,
    color: '#C19A6B',
    skills: [
      'Adept in Chess, FIDE rating of 1537',
      'Word, Excel and PowerPoint',
      'Da Vinci Resolve (Colour grading)',
      'C++ Coding language',
    ],
  },
  {
    id: 'saturn',
    name: 'SATURN',
    heading: 'HOBBIES AND INTERESTS',
    image: 'https://images.unsplash.com/photo-1614732414444-096e5f1122d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYXR1cm4lMjBwbGFuZXQlMjByaW5nc3xlbnwxfHx8fDE3NzA2NTAxOTh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    content: "Currently my hobbies are reading books (a lot), playing football and playing chess.",
    color: '#D4A574',
  },
];

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'portfolio' | 'projects' | 'contact'>('home');
  const [activePlanet, setActivePlanet] = useState(0);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Load dark mode preference from localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
      setIsDarkMode(false);
    }
  }, []);

  // Save dark mode preference to localStorage
  useEffect(() => {
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  // Listen for navigation events from child components (e.g., GET STARTED button)
  useEffect(() => {
    const handleNavigate = (e: Event) => {
      const customEvent = e as CustomEvent;
      const page = customEvent.detail as 'home' | 'portfolio' | 'projects' | 'contact';
      setCurrentPage(page);
      setMobileMenuOpen(false);
    };
    window.addEventListener('navigate', handleNavigate);
    return () => window.removeEventListener('navigate', handleNavigate);
  }, []);

  // Close mobile menu on page change
  const navigateTo = (page: 'home' | 'portfolio' | 'projects' | 'contact') => {
    setCurrentPage(page);
    setMobileMenuOpen(false);
  };

  const handlePrevPlanet = () => {
    setActivePlanet((prev) => (prev === 0 ? planets.length - 1 : prev - 1));
  };

  const handleNextPlanet = () => {
    setActivePlanet((prev) => (prev === planets.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className={`min-h-screen ${isDarkMode ? 'dark' : ''}`}>
      <Navbar
        currentPage={currentPage}
        navigateTo={navigateTo}
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />

      <AnimatePresence mode="wait">
        {currentPage === 'home' ? (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <PlanetSwitcher
              activePlanet={activePlanet}
              setActivePlanet={setActivePlanet}
              handlePrevPlanet={handlePrevPlanet}
              handleNextPlanet={handleNextPlanet}
            />
          </motion.div>
        ) : (
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            <PageLayout currentPage={currentPage} isDarkMode={isDarkMode} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Navbar Component
function Navbar({
  currentPage,
  navigateTo,
  isDarkMode,
  setIsDarkMode,
  mobileMenuOpen,
  setMobileMenuOpen,
}: {
  currentPage: string;
  navigateTo: (page: 'home' | 'portfolio' | 'projects' | 'contact') => void;
  isDarkMode: boolean;
  setIsDarkMode: (value: boolean) => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (value: boolean) => void;
}) {
  const navLinks: { label: string; page: 'portfolio' | 'projects' | 'contact' }[] = [
    { label: 'PORTFOLIO', page: 'portfolio' },
    { label: 'PROJECTS', page: 'projects' },
    { label: 'CONTACT ME', page: 'contact' },
  ];

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 md:px-8 py-5 flex items-center justify-between backdrop-blur-sm bg-black/10">
        <button
          onClick={() => navigateTo('home')}
          className="text-2xl font-bold tracking-wider"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          <span className="text-[#00D4FF]">KAPIL</span>
        </button>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.page}
              onClick={() => navigateTo(link.page)}
              className={`text-sm tracking-wider transition-all duration-300 relative py-1 ${currentPage === link.page
                ? 'text-[#00D4FF]'
                : 'text-white/80 hover:text-white'
                }`}
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              {link.label}
              {currentPage === link.page && (
                <motion.div
                  layoutId="nav-underline"
                  className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[#00D4FF] rounded-full"
                />
              )}
            </button>
          ))}

          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="ml-4 px-5 py-2.5 rounded-full bg-white/25 hover:bg-white/35 transition-colors flex items-center gap-2 border border-white/20 text-white font-medium shadow-lg backdrop-blur-sm"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {isDarkMode ? (
              <>
                <Moon className="w-4 h-4" />
                <span className="text-xs tracking-wider">DARK MODE</span>
              </>
            ) : (
              <>
                <Sun className="w-4 h-4" />
                <span className="text-xs tracking-wider">LIGHT MODE</span>
              </>
            )}
          </button>
        </div>

        {/* Mobile Hamburger */}
        <div className="flex md:hidden items-center gap-3">
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
          >
            {isDarkMode ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 pt-20 px-6 bg-black/90 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col items-center gap-8 pt-12">
              {navLinks.map((link) => (
                <button
                  key={link.page}
                  onClick={() => navigateTo(link.page)}
                  className={`text-xl tracking-widest transition-colors ${currentPage === link.page ? 'text-[#00D4FF]' : 'text-white/70'
                    }`}
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {link.label}
                </button>
              ))}
              <button
                onClick={() => navigateTo('home')}
                className={`text-xl tracking-widest transition-colors ${currentPage === 'home' ? 'text-[#00D4FF]' : 'text-white/70'
                  }`}
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                HOME
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// Planet Switcher Component (Home Page)
function PlanetSwitcher({
  activePlanet,
  setActivePlanet,
  handlePrevPlanet,
  handleNextPlanet,
}: {
  activePlanet: number;
  setActivePlanet: (index: number) => void;
  handlePrevPlanet: () => void;
  handleNextPlanet: () => void;
}) {
  const planet = planets[activePlanet];

  const getPrevPlanet = () => {
    const prevIndex = activePlanet === 0 ? planets.length - 1 : activePlanet - 1;
    return planets[prevIndex];
  };

  const getNextPlanet = () => {
    const nextIndex = activePlanet === planets.length - 1 ? 0 : activePlanet + 1;
    return planets[nextIndex];
  };

  const prevPlanet = getPrevPlanet();
  const nextPlanet = getNextPlanet();

  return (
    <div className="min-h-screen bg-[#0B1120] relative overflow-hidden">
      {/* Stars background */}
      <div className="absolute inset-0">
        {[...Array(150)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              width: Math.random() * 2 + 1 + 'px',
              height: Math.random() * 2 + 1 + 'px',
              top: Math.random() * 70 + '%',
              left: Math.random() * 100 + '%',
              opacity: Math.random() * 0.7 + 0.2,
            }}
          />
        ))}
      </div>

      {/* Top content area - Text */}
      <div className="relative z-20 pt-28 pb-12 px-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePlanet}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto"
          >
            {/* Planet label */}
            <p
              className="text-xs tracking-[0.3em] text-white/50 mb-6"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              PLANET
            </p>

            {/* Heading */}
            <h1
              className="text-5xl md:text-7xl lg:text-8xl font-normal text-white mb-6"
              style={{
                fontFamily: "'Georgia', serif",
                letterSpacing: '0.05em',
              }}
            >
              {planet.heading}
            </h1>

            {/* Cyan underline */}
            <div className="flex justify-center mb-8">
              <div className="w-24 h-0.5 bg-[#00D4FF]" />
            </div>

            {/* Content text */}
            {planet.content && (
              <p
                className="text-sm leading-loose text-white/70 mb-8 max-w-2xl mx-auto px-4"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {planet.content}
              </p>
            )}

            {/* Skills list */}
            {planet.skills && (
              <div className="mb-8 max-w-xl mx-auto text-left px-4">
                <ul className="space-y-2">
                  {planet.skills.map((skill, index) => (
                    <li
                      key={index}
                      className="text-sm text-white/70"
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      • {skill}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Get Started button - only show on Earth */}
            {activePlanet === 0 && (
              <button
                onClick={() => window.dispatchEvent(new CustomEvent('navigate', { detail: 'portfolio' }))}
                className="px-10 py-3 rounded-full bg-white/10 backdrop-blur-sm text-white text-sm font-medium hover:bg-white/15 transition-all border border-white/20 cursor-pointer"
                style={{ fontFamily: "'Space Grotesk', sans-serif", letterSpacing: '0.1em' }}
              >
                GET STARTED
              </button>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Planet display area — spaceedu-style layout */}
      <div className="absolute bottom-0 left-0 right-0 h-[60vh] z-10 pointer-events-none">
        <AnimatePresence mode="sync">
          {/* Left planet (previous) — small, at left edge, vertically centered */}
          <motion.div
            key={`left-${prevPlanet.id}`}
            className="absolute hidden md:flex items-center gap-3"
            style={{
              left: '-30px',
              top: '50%',
              transform: 'translateY(-50%)',
            }}
            initial={{ opacity: 0, x: -80 }}
            animate={{ opacity: 0.7, x: 0 }}
            exit={{ opacity: 0, x: -80 }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative" style={{ width: '120px', height: '120px' }}>
              <div
                className="absolute inset-0 rounded-full blur-xl opacity-30"
                style={{ backgroundColor: prevPlanet.color }}
              />
              <img
                src={prevPlanet.image}
                alt={prevPlanet.name}
                className="w-full h-full object-cover rounded-full"
              />
            </div>
            <p
              className="text-white/50 text-xs tracking-[0.2em] font-medium"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              {prevPlanet.name}
            </p>
          </motion.div>

          {/* Center planet (active) — large, rising from bottom */}
          <motion.div
            key={`center-${planet.id}`}
            className="absolute left-1/2 bottom-0"
            style={{
              width: 'min(750px, 90vw)',
              height: 'min(750px, 90vw)',
              transform: 'translateX(-50%)',
              bottom: 'min(-380px, -45vw)',
            }}
            initial={{ opacity: 0, y: 80, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 80, scale: 0.85 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <div className="relative w-full h-full">
              <div
                className="absolute inset-[-20px] rounded-full blur-3xl opacity-40"
                style={{ backgroundColor: planet.color }}
              />
              <img
                src={planet.image}
                alt={planet.name}
                className="w-full h-full object-cover rounded-full"
              />
            </div>
          </motion.div>

          {/* Right planet (next) — small, at right edge, vertically centered */}
          <motion.div
            key={`right-${nextPlanet.id}`}
            className="absolute hidden md:flex items-center flex-row-reverse gap-3"
            style={{
              right: '-30px',
              top: '50%',
              transform: 'translateY(-50%)',
            }}
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 0.7, x: 0 }}
            exit={{ opacity: 0, x: 80 }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative" style={{ width: '120px', height: '120px' }}>
              <div
                className="absolute inset-0 rounded-full blur-xl opacity-30"
                style={{ backgroundColor: nextPlanet.color }}
              />
              <img
                src={nextPlanet.image}
                alt={nextPlanet.name}
                className="w-full h-full object-cover rounded-full"
              />
            </div>
            <p
              className="text-white/50 text-xs tracking-[0.2em] font-medium"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              {nextPlanet.name}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Scroll down indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ChevronRight className="w-6 h-6 text-white/30 rotate-90" />
          </motion.div>
        </div>
      </div>

      {/* Bottom navigation bar with thumbnails */}
      <div className="fixed bottom-6 left-0 right-0 z-30 pointer-events-auto">
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={handlePrevPlanet}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            aria-label="Previous planet"
          >
            <ChevronLeft className="w-4 h-4 text-white" />
          </button>

          <div className="flex items-center gap-3">
            {planets.map((p, index) => {
              const isActive = index === activePlanet;
              return (
                <button
                  key={p.id}
                  onClick={() => setActivePlanet(index)}
                  className="relative transition-all duration-300"
                  aria-label={`Switch to ${p.name}`}
                >
                  <div
                    className={`rounded-full overflow-hidden border-2 transition-all ${isActive
                      ? 'border-[#00D4FF] w-14 h-14 md:w-16 md:h-16 opacity-100'
                      : 'border-white/20 w-10 h-10 md:w-12 md:h-12 opacity-50 hover:opacity-80'
                      }`}
                  >
                    <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                  </div>
                  {isActive && (
                    <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#00D4FF]" />
                  )}
                </button>
              );
            })}
          </div>

          <button
            onClick={handleNextPlanet}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            aria-label="Next planet"
          >
            <ChevronRight className="w-4 h-4 text-white" />
          </button>
        </div>
      </div>
    </div>
  );
}

// Page Layout Component (for Portfolio, Projects, Contact pages)
function PageLayout({ currentPage, isDarkMode }: { currentPage: string; isDarkMode: boolean }) {
  const backgroundImage = isDarkMode
    ? "url('/Dark_mode_background.png')"
    : "url('/light_mode_background.png')";

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage }}
      />

      {/* Overlay — light mode needs more opacity + slight dark tint for text readability */}
      <div
        className="absolute inset-0"
        style={{
          backgroundColor: isDarkMode ? 'rgba(0, 0, 0, 0.5)' : 'rgba(0, 0, 0, 0.35)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 min-h-screen pt-28 md:pt-32 pb-20 px-4 md:px-8">
        <div className={`max-w-[900px] mx-auto ${currentPage === 'projects' ? '!max-w-[1000px]' : ''}`}>
          <AnimatePresence mode="wait">
            {currentPage === 'portfolio' && <Portfolio key="portfolio" isDarkMode={isDarkMode} />}
            {currentPage === 'projects' && <Projects key="projects" isDarkMode={isDarkMode} />}
            {currentPage === 'contact' && <Contact key="contact" isDarkMode={isDarkMode} />}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
