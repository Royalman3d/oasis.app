import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import Vignette from "../Vignette";
import { generateMathRandom } from "../../lib/helper";

const PanelC = ({ onCanPlayThrough }: { onCanPlayThrough: () => void }) => {
    const [random, setRandom] = useState(0.765);

    useEffect(() => {
        const interval = setInterval(() => {
            setRandom(Math.random());
        }, 3000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className='bg-neutral-950 h-full relative overflow-hidden w-full text-white'>

            {/* Background Video with breathing effect */}
            <motion.div
                initial={{ scale: 1.1 }}
                animate={{ scale: 1 }}
                transition={{ duration: 12, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }}
                className="absolute inset-0"
            >
                <motion.video
                    initial={{ scale: 1.1 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 30, repeat: Infinity, repeatType: "reverse" }}
                    className="absolute top-0 left-0 h-full w-full object-cover"
                    src={"https://res.cloudinary.com/dcyvdveuv/video/upload/v1796800216/forest-view_m3dwza.mp4"}
                    autoPlay
                    loop
                    muted
                    playsInline
                    onCanPlayThrough={onCanPlayThrough}
                />
            </motion.div>

            <Vignette />

            <div className="absolute top-0 left-0 w-full p-6 md:p-8 flex justify-between items-start z-20">
                {/* TOP LEFT: Scientific Telemetry */}
                <div className="flex flex-col gap-3">
                    <div className="font-mono text-[10px] text-white/50 leading-relaxed space-y-0.5">
                        <p>TEMP: {(24 + random * 2).toFixed(1)}°C</p>
                        <p>ELEV: {(1200 + random * 50).toFixed(0)}m</p>
                        <p className="text-emerald-400/60">STATUS: ACTIVE</p>
                    </div>
                </div>
            </div>

            {/* Floating particles with improved motion */}
            {[...Array(6)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute w-1.5 h-1.5 bg-emerald-300/30 rounded-full blur-[2px]"
                    initial={{ y: -20, x: `${generateMathRandom() * 100}%`, opacity: 0 }}
                    animate={{
                        y: "110vh",
                        opacity: [0, 0.6, 0.8, 0],
                        x: `${generateMathRandom() * 100}%`
                    }}
                    transition={{
                        duration: generateMathRandom() * 8 + 12,
                        repeat: Infinity,
                        ease: "linear",
                        delay: i * 2
                    }}
                />
            ))}

            {/* Content Layer */}
            <div className="relative z-10 flex flex-col justify-end h-full w-full px-6 pb-16 md:px-20 md:pb-24">

                {/* Environment Stats */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className="flex gap-6 md:gap-10 mb-8 border-l-2 border-emerald-500/40 pl-5"
                >
                    <div>
                        <p className="text-[9px] uppercase tracking-[0.25em] text-emerald-400/80 mb-1">Oxygen</p>
                        <p className="text-2xl md:text-3xl font-light tracking-tight">24<span className="text-base text-white/50">%</span></p>
                    </div>
                    <div>
                        <p className="text-[9px] uppercase tracking-[0.25em] text-emerald-400/80 mb-1">Humidity</p>
                        <p className="text-2xl md:text-3xl font-light tracking-tight">88<span className="text-base text-white/50">%</span></p>
                    </div>
                    <div>
                        <p className="text-[9px] uppercase tracking-[0.25em] text-emerald-400/80 mb-1">Flora</p>
                        <p className="text-xl md:text-2xl font-light tracking-tight text-emerald-400">Extreme</p>
                    </div>
                </motion.div>

                {/* Main Text Content */}
                <div className='max-w-3xl'>
                    <motion.h1
                        initial={{ y: 40, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className='text-6xl md:text-8xl font-bold tracking-tighter leading-[0.88] font-head mb-6'
                    >
                        THE GREAT <br />
                        <span className="text-emerald-400 italic font-serif tracking-tight">FOREST</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 0.8 }}
                        className='text-sm md:text-lg tracking-wide font-light leading-relaxed text-white/60 max-w-xl'
                    >
                        Home to ancient biological relics and a legendary atmosphere that
                        defies modern physics. The canopy stretches beyond sight, creating
                        a self-sustaining ecosystem where time feels irrelevant.
                    </motion.p>
                </div>

                {/* Scanning line animation */}
                <motion.div
                    animate={{
                        scaleX: [0, 1, 0],
                        opacity: [0, 0.5, 0]
                    }}
                    transition={{
                        duration: 6,
                        repeat: Infinity,
                        ease: "easeInOut",
                        repeatDelay: 2
                    }}
                    className="absolute bottom-0 left-0 h-0.5 w-full bg-linear-to-r from-transparent via-emerald-500/50 to-transparent origin-left"
                />
            </div>
        </div>
    )
}

export default PanelC;