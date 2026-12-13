import { motion, AnimatePresence } from "framer-motion";
import { Loader2, Send, CheckCircle2 } from "lucide-react";
import { useState } from "react";

const ContactForm = () => {
    const [message, setMessage] = useState("");
    const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

    const handleTransmit = async () => {
        if (!message.trim()) return;

        setStatus("sending");

        try {
            const response = await fetch("https://formspree.io/f/mnjnaqpn", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ message: message, _subject: "New Oasis Feedback" }),
            });

            if (response.ok) {
                setStatus("success");
                setMessage(""); // Clear the box
            } else {
                setStatus("error");
            }
        } catch (error) {
            setStatus("error");
            console.log(error)
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="w-full bg-white/3 border border-white/10 rounded-sm p-6 backdrop-blur-sm mb-12 relative overflow-hidden"
        >
            <AnimatePresence mode="wait">
                {status !== "success" ? (
                    <motion.div key="form" exit={{ opacity: 0, y: -10 }}>
                        <p className="text-[11px] font-mono text-emerald-500/60 mb-4 uppercase tracking-widest">
                            // {status === "error" ? "Transmission Failed - Retry?" : "Drop a feedback or recommendation"}
                        </p>
                        <textarea
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            disabled={status === "sending"}
                            placeholder="Type your message here..."
                            className="w-full bg-transparent border-none outline-none text-sm font-light leading-relaxed placeholder:text-neutral-700 h-24 resize-none text-white disabled:opacity-50"
                        />
                        <div className="flex justify-end mt-2">
                            <button
                                onClick={handleTransmit}
                                disabled={status === "sending" || !message.trim()}
                                className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-neutral-400 hover:text-white transition-colors disabled:cursor-not-allowed"
                            >
                                {status === "sending" ? (
                                    <>Transmitting <Loader2 size={12} className="animate-spin" /></>
                                ) : (
                                    <>Transmit <Send size={12} /></>
                                )}
                            </button>
                        </div>
                    </motion.div>
                ) : (
                    <motion.div
                        key="success"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="h-32 flex flex-col items-center justify-center text-center"
                    >
                        <CheckCircle2 size={24} className="text-emerald-500 mb-2 opacity-80" />
                        <p className="text-[10px] font-mono text-emerald-500 uppercase tracking-[0.3em]">Signal Received</p>
                        <button
                            onClick={() => setStatus("idle")}
                            className="mt-4 text-[8px] text-neutral-600 hover:text-neutral-400 uppercase tracking-widest"
                        >
                            Send another
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

export default ContactForm;