import React from 'react';
import { ArrowDown, Linkedin, Mail } from 'lucide-react';
import profileImg from '/public/assets/pawan-profile.png';

// Custom WhatsApp Icon Component (Lucide doesn't have a WhatsApp brand icon)
const WhatsappIcon = ({ size = 20, className }) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        width={size} 
        height={size} 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        className={className}
    >
        <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
        <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" stroke="none" />
    </svg>
);

// REPLACE THIS with your actual image path.
const profileImgPlaceholder = profileImg;

const Hero = () => {
    return (
        <section id="hero" className="relative min-h-screen flex items-center bg-background overflow-hidden pt-20">
            
            {/* === FADED BACKGROUND TYPOGRAPHY PATTERN === */}
            {/* 1. Absolute container to hold the pattern behind content (z-0) */}
            <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none z-0">
                {/* 2. Rotated Container (-30 degrees) */}
                <div className="transform -rotate-30 scale-150 opacity-[0.03] select-none leading-none">
                    {/* 3. Repeated Text Rows */}
                    <div className="whitespace-nowrap font-black text-[8vw] md:text-[6vw] text-black">
                        GRAPHIC DESIGNER GRAPHIC DESIGNER GRAPHIC DESIGNER
                    </div>
                    <div className="whitespace-nowrap font-black text-[8vw] md:text-[6vw] text-black ml-20">
                        GRAPHIC DESIGNER GRAPHIC DESIGNER GRAPHIC DESIGNER
                    </div>
                    <div className="whitespace-nowrap font-black text-[8vw] md:text-[6vw] text-black">
                        GRAPHIC DESIGNER GRAPHIC DESIGNER GRAPHIC DESIGNER
                    </div>
                    <div className="whitespace-nowrap font-black text-[8vw] md:text-[6vw] text-black ml-32">
                        GRAPHIC DESIGNER GRAPHIC DESIGNER GRAPHIC DESIGNER
                    </div>
                    <div className="whitespace-nowrap font-black text-[8vw] md:text-[6vw] text-black">
                        GRAPHIC DESIGNER GRAPHIC DESIGNER GRAPHIC DESIGNER
                    </div>
                    <div className="whitespace-nowrap font-black text-[8vw] md:text-[6vw] text-black ml-10">
                        GRAPHIC DESIGNER GRAPHIC DESIGNER GRAPHIC DESIGNER
                    </div>
                </div>
            </div>
            {/* =========================================== */}


            {/* === MAIN CONTENT (z-10) === */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 pb-12 md:pb-0">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center">

                    {/* Left Column: Text Content */}
                    <div className="order-2 md:order-1 flex flex-col justify-center animate-fade-in-up text-center md:text-left">
                        <span className="block text-accent font-semibold tracking-[0.2em] text-sm uppercase font-sans mb-4">
                            Hi, I'm
                        </span>
                        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-text mb-6 leading-[1.1] font-serif tracking-tight">
                            Pawan<br />Kushwaha<span className="text-accent">.</span>
                        </h1>
                        <h2 className="text-xl md:text-2xl font-sans font-medium text-muted mb-8">
                            Crafting visual identities with clarity & purpose.
                        </h2>
                        <p className="text-lg text-muted max-w-xl font-light font-sans leading-relaxed mb-10 mx-auto md:mx-0">
                            Specializing in branding and digital creatives. I design visual systems that connect with audiences and stand the test of time.
                        </p>

                        {/* Social Links */}
                        <div className="flex items-center justify-center md:justify-start space-x-6 text-muted">
                             <a href="https://www.linkedin.com/in/pawan-kushwaha-ai" className="hover:text-accent transition-all duration-300 p-2 border border-gray-200 rounded-full hover:border-accent">
                                <Linkedin size={20} />
                             </a>
                             <a href="mailto:contact.pawan62@gmail.com" className="hover:text-accent  transition-all duration-300 p-2 border border-gray-200 rounded-full hover:border-accent">
                                <Mail size={20} />
                             </a>
                             <a href="https://wa.me/918602236251" className="hover:text-accent  transition-all duration-300 p-2 border border-gray-200 rounded-full hover:border-accent">
                                <WhatsappIcon size={20} />
                             </a>
                        </div>
                    </div>

                    {/* Right Column: Image placed on the right side */}
                    <div className="order-1 md:order-2 flex justify-center md:justify-end animate-fade-in-up delay-200">
                        <div className="relative w-full max-w-md aspect-4/5 md:aspect-3/4">
                            {/* Simple, clean image container with shadow */}
                            <img
                                src={profileImgPlaceholder}
                                alt="Pawan Kushwaha"
                                className="w-full h-full object-cover rounded-2xl shadow-2xl"
                            />
                             {/* Optional decorative border accent */}
                            <div className="absolute inset-0 border-2 border-accent/20 rounded-2xl translate-x-4 translate-y-4 -z-10"></div>
                        </div>
                    </div>

                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted/50 animate-bounce hidden md:block z-20">
                <ArrowDown size={24} strokeWidth={1.5} />
            </div>
        </section>
    );
};

export default Hero;