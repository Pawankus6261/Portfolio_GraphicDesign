import React, { useEffect, useState } from 'react';

const Preloader = ({ onComplete }) => {
    const [count, setCount] = useState(0);
    const [isExiting, setIsExiting] = useState(false);

    useEffect(() => {
        // Counter Logic
        const duration = 2000; // 2 seconds total load time
        const steps = 100;
        const intervalTime = duration / steps;

        const timer = setInterval(() => {
            setCount((prev) => {
                if (prev >= 100) {
                    clearInterval(timer);
                    // Start exit animation
                    setIsExiting(true);
                    // Tell App we are done after animation finishes
                    setTimeout(() => {
                        onComplete();
                    }, 800); // Wait for slide-up animation
                    return 100;
                }
                return prev + 1;
            });
        }, intervalTime);

        return () => clearInterval(timer);
    }, [onComplete]);

    return (
        <div 
            className={`fixed inset-0 z-[9999] flex items-end justify-end bg-black text-white px-8 pb-8 md:px-12 md:pb-12 transition-transform duration-800 ease-in-out ${
                isExiting ? '-translate-y-full' : 'translate-y-0'
            }`}
        >
            {/* Main Counter */}
            <div className="relative z-10 text-right">
                <div className="text-[15vw] md:text-[12vw] font-black font-sans leading-none tracking-tighter">
                    {count}%
                </div>
                <div className="text-sm md:text-base font-sans font-medium tracking-[0.2em] text-gray-400 mt-2 uppercase">
                    Loading Experience
                </div>
            </div>

            {/* Optional: Background decorative pattern matching Hero */}
            <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none opacity-10">
                <div className="transform -rotate-[30deg] scale-150 select-none">
                     <div className="whitespace-nowrap font-black text-[10vw] text-white/20">
                        PAWAN KUSHWAHA PAWAN KUSHWAHA
                    </div>
                    <div className="whitespace-nowrap font-black text-[10vw] text-white/20 ml-20">
                        PAWAN KUSHWAHA PAWAN KUSHWAHA
                    </div>
                     <div className="whitespace-nowrap font-black text-[10vw] text-white/20">
                        PAWAN KUSHWAHA PAWAN KUSHWAHA
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Preloader;