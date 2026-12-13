import { motion } from "framer-motion";
import { Mail, Github, MessageSquare } from "lucide-react";
import ContactForm from "../ContactForm";

const ClosePanel = () => {
    return (
        <div className='bg-black h-full relative overflow-hidden w-full text-white flex flex-col justify-center items-center px-8'>

            <motion.div
                animate={{
                    opacity: [0.3, 0.5, 0.3],
                    scale: [1, 1.1, 1]
                }}
                transition={{ duration: 8, repeat: Infinity }}
                className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--tw-gradient-stops))] from-neutral-900 via-black to-black"
            />

            {/* 2. Content Container */}
            <div className="relative z-10 max-w-xl w-full flex flex-col items-center">

                {/* Header: The "Quiet" Title */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="text-center mb-12"
                >
                    <h2 className="text-[10px] tracking-[0.5em] uppercase text-neutral-500 mb-4">Final Fantasy</h2>
                    <h1 className="text-4xl font-extralight tracking-tighter">Send Me A Message</h1>
                </motion.div>

                <ContactForm />

                {/* Footer: Creator Contact */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    className="flex flex-col items-center gap-8"
                >
                    <div className="flex gap-12">
                        <a href="mailto:royalman3355@gmail.com" className="group flex flex-col items-center gap-2">
                            <Mail size={18} className="text-neutral-600 group-hover:text-white transition-all" />
                            <span className="text-[8px] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all">Email</span>
                        </a>
                        <a href="https://github.com/Royalman3d" target='_blank' rel='noopener' className="group flex flex-col items-center gap-2">
                            <Github size={18} className="text-neutral-600 group-hover:text-white transition-all" />
                            <span className="text-[8px] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all">Github</span>
                        </a>
                        <a href="https://x.com/royalManSage" rel='noopener' target='_blank' className="group flex flex-col items-center gap-2">
                            <MessageSquare size={18} className="text-neutral-600 group-hover:text-white transition-all" />
                            <span className="text-[8px] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all">Social</span>
                        </a>
                    </div>

                    <p className="text-[10px] text-neutral-600 tracking-[0.2em] uppercase mt-4">
                        Designed & Created by Royal Man // Oasis 2025
                    </p>
                </motion.div>

            </div>

            {/* 3. Subtle Animated Grain Overlay */}
            <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
        </div>
    );
}

export default ClosePanel;