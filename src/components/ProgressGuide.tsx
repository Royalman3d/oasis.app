import { motion } from "framer-motion";
import { ChevronUp, ChevronDown } from "lucide-react";

interface ProgressGuideProps {
    currentIndex: number;
    total: number;
    onNext: () => void;
    onPrev: () => void;
}
const ProgressGuide = ({ currentIndex, total, onNext, onPrev }: ProgressGuideProps) => {

    const progressHeight = ((currentIndex + 1) / total) * 100;

    return (
        <div className="fixed right-1 top-1/2 -translate-y-1/2 z-50 flex flex-col items-center gap-6">
            {/* Slim Down Arrow */}

            {currentIndex ? <motion.button
                onClick={onPrev}
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.9 }}
                className="mb-4 text-white/50 hover:text-white transition-colors"
            >
                <ChevronUp size={20} strokeWidth={1} />
            </motion.button> : null}

            {/* Minimalist Vertical Line */}
            <div className="relative w-0.5 h-32 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                    className="absolute top-0 left-0 w-full bg-sky-500"
                    initial={{ height: 0 }}
                    animate={{ height: `${progressHeight}%` }}
                    transition={{ duration: 0.8, ease: [0.45, 0, 0.55, 1] }}
                />
            </div>

            {/* Slim Down Arrow */}
            {currentIndex + 1 !== total && <motion.button
                onClick={onNext}
                whileHover={{ y: 5 }}
                whileTap={{ scale: 0.9 }}
                className="mt-4 text-white/50 hover:text-white transition-colors"
            >
                <ChevronDown size={20} strokeWidth={1} />
            </motion.button>}
        </div>
    );
};

export default ProgressGuide;