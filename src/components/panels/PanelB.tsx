import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

interface Specie {
    name: string;
    detail: string;
    vidSrc: string | null;
    imgSrc: string | null;
    depth: string;
    scientificName: string;
}

const PanelB = ({onCanPlayThrough}: {onCanPlayThrough: () => void}) => {
    const [species] = useState<Specie[]>([
        {
            name: 'Saw Shark',
            scientificName: 'Pristiophoriformes',
            detail: 'Equipped with a unique, tooth-lined snout, this ancient species navigates the seafloor with unmatched precision.',
            depth: '40-900m',
            vidSrc: "https://res.cloudinary.com/dcyvdveuv/video/upload/v1796800208/shark_acpexu.mp4",
            imgSrc: null
        },
        {
            name: 'Vampire Squid',
            scientificName: 'Vampyroteuthis infernalis',
            detail: 'Residing in the oxygen-minimum zone, it deploys velvet-like webbing and photophores to vanish into the dark.',
            depth: '600-1200m',
            vidSrc: "https://res.cloudinary.com/dcyvdveuv/video/upload/v1796800203/squid_xktkd4.mp4",
            imgSrc: null
        }
    ]);

    const [activeSpecie, setActiveSpecie] = useState(0);
    const [isAutoPlaying, setIsAutoPlaying] = useState(true);

    useEffect(() => {
        if (!isAutoPlaying) return;

        const interval = setInterval(() => {
            setActiveSpecie((prev) => (prev < species.length - 1 ? prev + 1 : 0));
        }, 8000);

        return () => clearInterval(interval);
    }, [species.length, isAutoPlaying]);

    const current = species[activeSpecie];

    const handleDotClick = (idx: number) => {
        setActiveSpecie(idx);
        setIsAutoPlaying(!isAutoPlaying);
        // Resume autoplay after 12 seconds of inactivity
        setTimeout(() => setIsAutoPlaying(true), 12000);
    };

    return (
        <div className='bg-neutral-950 h-full relative overflow-hidden w-full text-white'>

            {/* Background Video with breathing effect */}
            <motion.video
                key="bg-video"
                initial={{ scale: 1.08 }}
                animate={{ scale: 1 }}
                transition={{ duration: 12, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
                className="absolute top-0 left-0 h-full w-full object-cover opacity-40"
                src={"https://res.cloudinary.com/dcyvdveuv/video/upload/v1796800217/deep-sea_yna3rk.mp4"}
                poster="https://res.cloudinary.com/dcyvdveuv/image/upload/v1796800686/poster_hjmb0v.jpg"
                autoPlay loop muted playsInline
                onCanPlayThrough={onCanPlayThrough}
            />

            {/* Enhanced gradient overlays */}
            <div className="absolute inset-0 bg-linear-to-b from-black/60 via-transparent to-black/80 z-0" />
            <div className="absolute inset-0 bg-linear-to-t from-cyan-950/20 to-transparent z-0" />

            <div className="relative z-10 flex flex-col items-center h-full w-full px-6 md:px-12 py-8">

                {/* Header Section */}
                <motion.div
                    initial={{ y: -30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className='text-center mb-8 md:mb-12'
                >
                    <div className="flex items-center justify-center gap-3 mb-2">
                        <div className="h-px w-12 bg-linear-to-r from-transparent to-cyan-500/50" />
                        <div className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                        </div>
                        <div className="h-px w-12 bg-linear-to-l from-transparent to-cyan-500/50" />
                    </div>

                    <h1 className='text-6xl md:text-8xl font-head tracking-tighter mb-2'>Oceania</h1>
                    <p className='text-[10px] uppercase tracking-[0.3em] text-cyan-400/80 font-medium'>
                        Deep Sea Research Station
                    </p>
                </motion.div>

                {/* Main Content */}
                <div className='flex-1 flex flex-col items-center justify-center max-w-4xl w-full'>
                    <AnimatePresence mode="wait" initial={false}>
                        <motion.div
                            key={activeSpecie}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -30 }}
                            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                            className='flex flex-col items-center w-full'
                        >
                            {/* Video/Creature Container */}
                            <div className='relative w-full'>

                                {/* Scanning grid overlay */}
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: [0, 0.15, 0] }}
                                    transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
                                    className="absolute inset-0 z-10 pointer-events-none"
                                />

                                <div className='relative h-72 md:h-96 w-full rounded-2xl border border-cyan-500/20 overflow-hidden'>
                                    <video
                                        key={current.vidSrc}
                                        src={current.vidSrc || undefined}
                                        autoPlay
                                        loop
                                        muted
                                        playsInline
                                        onCanPlayThrough={onCanPlayThrough}
                                        className='object-cover w-full h-full mix-blend-screen'
                                        style={{
                                            filter: 'brightness(1.1) contrast(1.2)'
                                        }}
                                    />
                                </div>
                            </div>

                            {/* Species Information */}
                            <div className="text-center space-y-3 max-w-2xl">

                                {/* Species name */}
                                <motion.h2
                                    initial={{ opacity: 0, y: 15 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.3 }}
                                    className='text-5xl md:text-6xl font-semibold tracking-tight text-white mb-4'
                                >
                                    {current.name}
                                </motion.h2>

                                {/* Description */}
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.5 }}
                                    className="relative"
                                >
                                    <p className='text-base md:text-lg text-center font-light leading-relaxed text-slate-300 max-w-xl mx-auto px-4'>
                                        {current.detail}
                                    </p>

                                    {/* Decorative quotes */}
                                    <span className="absolute -left-2 -top-2 text-4xl text-cyan-500/20 font-serif">"</span>
                                    <span className="absolute -right-2 -bottom-6 text-4xl text-cyan-500/20 font-serif">"</span>
                                </motion.div>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Navigation Dots */}
                <div className='flex items-center gap-6 py-6'>
                    <div className="h-px w-8 bg-linear-to-r from-transparent to-cyan-500/30" />

                    <div className='flex space-x-4'>
                        {species.map((_, idx) => (
                            <button
                                key={idx}
                                onClick={() => handleDotClick(idx)}
                                className="relative flex items-center justify-center cursor-pointer group"
                                aria-label={`View ${species[idx].name}`}
                            >
                                {idx === activeSpecie && (
                                    <>
                                        <motion.div
                                            layoutId="outline"
                                            className="absolute w-7 h-7 border border-cyan-400/60 rounded-full"
                                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                        />
                                        <motion.div
                                            className="absolute w-5 h-5 bg-cyan-500/10 rounded-full"
                                            animate={{ scale: [1, 1.3, 1] }}
                                            transition={{ duration: 2, repeat: Infinity }}
                                        />
                                    </>
                                )}
                                <div
                                    className={`w-2.5 h-2.5 rounded-full transition-all duration-500 
                                        ${idx === activeSpecie
                                            ? 'bg-cyan-400 shadow-lg shadow-cyan-400/50'
                                            : 'bg-slate-600 group-hover:bg-slate-500'
                                        }`}
                                />
                            </button>
                        ))}
                    </div>

                    <div className="h-px w-8 bg-linear-to-l from-transparent to-cyan-500/30" />
                </div>

                {/* Status indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5 }}
                    className="text-[9px] font-mono tracking-wider text-cyan-400/40 uppercase"
                >
                    Specimen {activeSpecie + 1} of {species.length} • Auto-rotate {isAutoPlaying ? 'Active' : 'Paused'}
                </motion.div>
            </div>

            {/* Scanning line effect */}
            <motion.div
                animate={{
                    y: ["0%", "100%"],
                    opacity: [0, 0.3, 0]
                }}
                transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "linear",
                    repeatDelay: 3
                }}
                className="absolute left-0 w-full h-0.5 bg-linear-to-r from-transparent via-cyan-500/50 to-transparent z-20 pointer-events-none"
            />
        </div>
    );
};

export default PanelB;