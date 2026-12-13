import { motion } from "framer-motion";

const PanelA = ({onCanPlayThrough}: {onCanPlayThrough: () => void}) => {
    return (
        <div className='bg-neutral-950 h-full relative overflow-hidden w-full'>
            <motion.video
                initial={{ scale: 1.2 }}
                animate={{ scale: 1 }}
                transition={{ duration: 20, repeat: Infinity, repeatType: "reverse" }}
                className="absolute top-0 left-0 h-full w-full object-cover opacity-40"
                src={"https://res.cloudinary.com/dcyvdveuv/video/upload/v1796800234/waterfall_gbi7vy.mp4"}
                poster="https://res.cloudinary.com/dcyvdveuv/image/upload/v1796800439/waterfall_gbi7vy_gllekc.jpg"
                autoPlay loop muted playsInline
                onCanPlayThrough={onCanPlayThrough}
            />

            <div className="absolute inset-0 bg-linear-to-t from-black via-black/20 to-transparent" />

            <div className='relative z-10 flex flex-col items-center justify-between text-white h-full w-full p-12'>
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="text-center mt-20"
                >
                    <h1 className='uppercase tracking-[0.2em] font-head text-[5rem] font-black leading-none bg-clip-text text-transparent bg-linear-to-b from-white to-white/20'>
                        Oasis
                    </h1>
                </motion.div>

                <div className="w-full max-w-5xl flex flex-col md:flex-row justify-between items-end gap-8 mb-20">
                    <motion.p
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                        className='max-w-md text-sm leading-relaxed font-light tracking-wide text-slate-400'
                    >
                        Experience the untouched serenity of the deep wild. Where the water meets the soul and time stands perfectly still.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.7 }}
                        className='text-right'
                    >
                        <h2 className='uppercase text-4xl font-light tracking-tighter text-sky-400'>Lake Beach</h2>
                        <div className="h-px w-24 bg-sky-500 ml-auto my-2" />
                        <p className='text-[10px] uppercase tracking-widest text-white/50'>Latitude 4.2N • Longitude 11.5E</p>
                    </motion.div>
                </div>
            </div>
        </div>
    )
}

export default PanelA;