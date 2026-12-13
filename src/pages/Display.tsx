import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion';
import ClosePanel from '../components/panels/ClosePanel';
import PanelA from '../components/panels/PanelA';
import PanelB from '../components/panels/PanelB';
import PanelC from '../components/panels/PanelC';
import PanelD from '../components/panels/PanelD';
import ProgressGuide from '../components/ProgressGuide';

const panels = [PanelD, PanelA, PanelB, PanelC, ClosePanel]

const Display = ({ onCanPlayThrough }: { onCanPlayThrough: () => void }) => {
    const [activeIndex, setActiveIndex] = useState(0);
    const isTransitioning = useRef(false);

    const movePanel = (direction: "next" | "prev") => {
        if (isTransitioning.current) return;

        setActiveIndex((prev) => {
            if (direction === "next") {
                return prev < panels.length - 1 ? prev + 1 : prev; // Stops at end
            } else {
                return prev > 0 ? prev - 1 : prev; // Stops at start
            }
        });

        isTransitioning.current = true;
        setTimeout(() => { isTransitioning.current = false; }, 800);
    };

    useEffect(() => {
        const touchStart = { y: 0 };

        // 1. Desktop Wheel Event
        const handleWheel = (e: WheelEvent) => {

            if (Math.abs(e.deltaY) < 30 || isTransitioning.current) return;

            if (e.deltaY > 0) {
                movePanel("next");
            } else {
                movePanel("prev");
            }
        };

        // 2. Desktop Keyboard Event (Arrows)
        const handleKeyDown = (e: KeyboardEvent) => {
            if (isTransitioning.current) return;

            if (e.key === "ArrowDown" || e.key === "PageDown") {
                movePanel("next");
            } else if (e.key === "ArrowUp" || e.key === "PageUp") {
                movePanel("prev");
            }
        };

        // 3. Mobile/Tablet Touch Events
        const handleTouchStart = (e: TouchEvent) => {
            touchStart.y = e.touches[0].clientY;
        };

        const handleTouchEnd = (e: TouchEvent) => {
            if (isTransitioning.current) return;

            const touchEnd = e.changedTouches[0].clientY;
            const distance = touchStart.y - touchEnd;

            if (Math.abs(distance) > 70) {
                // eslint-disable-next-line @typescript-eslint/no-unused-expressions
                distance > 0 ? movePanel("next") : movePanel("prev");
            }
        };

        // --- Attach Events ---

        window.addEventListener("wheel", handleWheel, { passive: true });
        window.addEventListener("keydown", handleKeyDown);
        window.addEventListener("touchstart", handleTouchStart, { passive: true });
        window.addEventListener("touchend", handleTouchEnd, { passive: true });

        // 4. Cleanup Phase
        return () => {
            window.removeEventListener("wheel", handleWheel);
            window.removeEventListener("keydown", handleKeyDown);
            window.removeEventListener("touchstart", handleTouchStart);
            window.removeEventListener("touchend", handleTouchEnd);
        };
    }, [activeIndex]);

    return (
        <div className="h-dvh w-full overflow-hidden bg-black relative">
            <motion.div
                className="flex flex-col h-full w-full"
                animate={{ y: `-${activeIndex * 100}%` }}
                transition={{ duration: 0.8, ease: [0.45, 0, 0.55, 1] }}
            >
                <section className="h-dvh w-screen shrink-0"><PanelA onCanPlayThrough={onCanPlayThrough} /></section>
                <section className="h-dvh w-screen shrink-0"><PanelC onCanPlayThrough={onCanPlayThrough} /></section>
                <section className="h-dvh w-screen shrink-0"><PanelD onCanPlayThrough={onCanPlayThrough} /></section>
                <section className="h-dvh w-screen shrink-0"><PanelB onCanPlayThrough={onCanPlayThrough} /></section>
                <section className="h-dvh w-screen shrink-0"><ClosePanel /></section>
            </motion.div>

            <ProgressGuide
                currentIndex={activeIndex}
                total={panels.length}
                onNext={() => movePanel("next")}
                onPrev={() => movePanel("prev")}
            />
        </div>
    );
};

export default Display