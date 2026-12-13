import { useMotionValue, useTransform, motion } from "framer-motion";
import { useState, useEffect } from "react";
import { generateMathRandom } from "../../lib/helper";
import Vignette from "../Vignette";

const PanelD = ({ onCanPlayThrough }: { onCanPlayThrough: () => void }) => {
    const [currentTime, setCurrentTime] = useState(new Date());
    const [glitchActive, setGlitchActive] = useState(false);

    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const rotateX = useTransform(mouseY, [0, window.innerHeight], [5, -5]);
    const rotateY = useTransform(mouseX, [0, window.innerWidth], [-5, 5]);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            mouseX.set(e.clientX);
            mouseY.set(e.clientY);
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, [mouseX, mouseY]);

    useEffect(() => {
        const timeInterval = setInterval(() => {
            setCurrentTime(new Date());
        }, 1000);

        const glitchInterval = setInterval(() => {
            setGlitchActive(true);
            setTimeout(() => setGlitchActive(false), 150);
        }, 8000);

        return () => {
            clearInterval(timeInterval);
            clearInterval(glitchInterval);
        };
    }, []);

    const timeString = currentTime.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
    });

    return (
        <div className='bg-neutral-950 relative overflow-hidden h-full w-full text-white'>

            {/* Background Video - Your Original */}
            <motion.video
                animate={{ scale: glitchActive ? 1.02 : 1 }}
                transition={{ duration: 0.1 }}
                className="absolute top-0 left-0 h-full w-full object-cover"
                src={"https://res.cloudinary.com/dcyvdveuv/video/upload/v1796800201/shrine-view_rarpqz.mp4"}
                autoPlay
                loop
                muted
                playsInline
                onCanPlayThrough={onCanPlayThrough}
            />

            {/* Scanline Effect */}
            <motion.div
                animate={{ y: ['0%', '100%'] }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 pointer-events-none z-10"
                style={{
                    background: 'linear-gradient(transparent 0%, rgba(255,255,255,0.03) 50%, transparent 100%)',
                    height: '200px'
                }}
            />

            {/* Grid Overlay */}
            <div
                className="absolute inset-0 pointer-events-none opacity-5"
                style={{
                    backgroundImage: `
                        linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
                    `,
                    backgroundSize: '50px 50px'
                }}
            />

            {/* Top Right - Live Status */}
            <div className="absolute top-[1%] right-[4%] z-index">
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 }}
                    className="flex flex-row items-center gap-2"
                >
                    <div className="flex items-center gap-2">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
                        </span>
                    </div>
                    <p className="text-[11px] font-mono text-amber-600/40">{timeString}</p>
                </motion.div>
            </div>

            {/* Vignette */}
            <Vignette />

            {/* Floating Particles - Mystical Feel */}
            {[...Array(5)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute w-1 h-1 bg-amber-600/40 rounded-full blur-px"
                    initial={{ y: -20, x: generateMathRandom() * 100 + "%", opacity: 0 }}
                    animate={{
                        y: "100vh",
                        opacity: [0, 1, 0],
                        x: (generateMathRandom() * 100 + 5) + "%"
                    }}
                    transition={{
                        duration: generateMathRandom() * 10 + 10,
                        repeat: Infinity,
                        ease: "linear",
                        delay: generateMathRandom() * 10
                    }}
                />
            ))}

            {/* Glitch Effect Overlay */}
            {glitchActive && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 0.3, 0] }}
                    transition={{ duration: 0.15 }}
                    className="absolute inset-0 z-30 pointer-events-none"
                    style={{
                        background: 'repeating-linear-gradient(0deg, rgba(255,255,255,0.1) 0px, transparent 2px, transparent 4px)',
                    }}
                />
            )}

            {/* Main Content */}
            <motion.div
                className="relative z-20 flex flex-col justify-center items-center h-full w-full px-8 md:px-20"
                style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
            >
                <div className="max-w-5xl w-full">

                    {/* Sacred Symbol */}
                    <motion.div
                        initial={{ scale: 0, rotate: -180, opacity: 0 }}
                        animate={{ scale: 1, rotate: 0, opacity: 1 }}
                        transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
                        className="flex justify-center mb-12"
                    >
                        <div className="relative">
                            {/* Rotating Outer Ring */}
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
                                className="absolute inset-0 w-32 h-32 border border-amber-500/30 rounded-full"
                            />

                            {/* Counter-Rotating Inner Ring */}
                            <motion.div
                                animate={{ rotate: -360 }}
                                transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                                className="absolute inset-2 w-28 h-28 border border-amber-400/40 rounded-full"
                            />

                            {/* Center Icon */}
                            <div className="relative w-32 h-32 flex items-center justify-center">
                                <motion.div
                                    animate={{
                                        scale: [1, 1.1, 1],
                                        opacity: [0.6, 1, 0.6]
                                    }}
                                    transition={{ duration: 3, repeat: Infinity }}
                                    className="w-16 h-16 border-2 border-amber-500/60 rounded-full flex items-center justify-center"
                                >
                                    <div className="w-8 h-8 bg-linear-to-br from-amber-500/40 to-amber-600/20 rounded-full" />
                                </motion.div>
                            </div>

                            {/* Orbital dots */}
                            {[0, 120, 240].map((angle, i) => (
                                <motion.div
                                    key={i}
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 20, repeat: Infinity, ease: 'linear', delay: i * 0.5 }}
                                    className="absolute inset-0 w-32 h-32"
                                    style={{ transformOrigin: 'center' }}
                                >
                                    <div
                                        className="absolute w-2 h-2 bg-amber-400 rounded-full"
                                        style={{
                                            top: '50%',
                                            left: '50%',
                                            transform: `rotate(${angle}deg) translateY(-70px)`
                                        }}
                                    />
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Title Section */}
                    <motion.div
                        initial={{ y: 50, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.8, duration: 1 }}
                        className="text-center mb-8"
                    >
                        <motion.div
                            animate={{ opacity: [0.5, 1, 0.5] }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="flex items-center justify-center gap-4 mb-4"
                        >
                            <div className="h-px w-20 bg-linear-to-r from-transparent via-amber-500/50 to-amber-500/50" />
                            <div className="w-1.5 h-1.5 bg-amber-500 rounded-full shadow-lg shadow-amber-500/50" />
                            <div className="h-px w-20 bg-linear-to-l from-transparent via-amber-500/50 to-amber-500/50" />
                        </motion.div>

                        <h1 className="text-7xl md:text-9xl font-bold tracking-tighter mb-2">
                            <span className="bg-linear-to-b from-amber-200 via-amber-400 to-amber-600 bg-clip-text text-transparent">
                                聖域
                            </span>
                        </h1>

                        <p className="text-3xl md:text-5xl font-light tracking-[0.2em] text-amber-400/80 mb-6 font-head">
                            SANCTUARY
                        </p>

                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1.2 }}
                            className="text-sm md:text-base text-white/50 font-light tracking-wide max-w-2xl mx-auto leading-relaxed"
                        >
                            A place where ancient spirits dwell, guarded by time itself.
                            The veil between worlds grows thin, and whispers of the old gods
                            echo through the sacred grounds.
                        </motion.p>
                    </motion.div>

                    {/* Sacred Metrics */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.5 }}
                        className="flex items-center justify-around"
                    >
                        <div className="text-center">
                            <motion.p
                                className="text-3xl md:text-4xl font-light text-amber-400 mb-1"
                                animate={{ opacity: [0.6, 1, 0.6] }}
                                transition={{ duration: 3, repeat: Infinity }}
                            >
                                1247
                            </motion.p>
                            <p className="text-[10px] uppercase tracking-[0.3em] text-white/40">Years Standing</p>
                        </div>

                        <div className="w-px bg-linear-to-b from-transparent via-amber-500/30 to-transparent" />

                        <div className="text-center">
                            <motion.p
                                className="text-3xl md:text-4xl font-light text-amber-400 mb-1"
                                animate={{ opacity: [0.6, 1, 0.6] }}
                                transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
                            >
                                ∞
                            </motion.p>
                            <p className="text-[10px] uppercase tracking-[0.3em] text-white/40">Spiritual Energy</p>
                        </div>

                        <div className="w-px bg-linear-to-b from-transparent via-amber-500/30 to-transparent" />

                        <div className="text-center">
                            <motion.p
                                className="text-3xl md:text-4xl font-light text-amber-400 mb-1"
                                animate={{ opacity: [0.6, 1, 0.6] }}
                                transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                            >
                                3
                            </motion.p>
                            <p className="text-[10px] uppercase tracking-[0.3em] text-white/40">Guardian Deities</p>
                        </div>
                    </motion.div>
                </div>
            </motion.div>

            {/* Atmospheric Light Rays */}
            <div className="absolute inset-0 pointer-events-none z-5 overflow-hidden">
                {[...Array(3)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute h-full w-1 bg-linear-to-b from-amber-500/0 via-amber-500/10 to-amber-500/0"
                        initial={{ x: `${20 + i * 30}%`, opacity: 0 }}
                        animate={{
                            opacity: [0, 0.3, 0],
                            x: `${20 + i * 30 + 5}%`
                        }}
                        transition={{
                            duration: 10,
                            repeat: Infinity,
                            delay: i * 3,
                            ease: 'linear'
                        }}
                        style={{ transform: 'skewX(-15deg)' }}
                    />
                ))}
            </div>
        </div>
    );
};

export default PanelD;