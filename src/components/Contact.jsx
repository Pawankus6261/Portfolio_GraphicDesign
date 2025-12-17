import React from 'react';
import { Mail, Phone, Linkedin, ExternalLink } from 'lucide-react';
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

const Contact = () => {
    return (
        <section id="contact" className="section-padding bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
                    {/* Left Column: Text */}
                    <div>
                        <h4 className="text-sm font-semibold tracking-[0.2em] text-muted uppercase mb-6 font-sans">Contact</h4>
                        <h2 className="text-5xl md:text-6xl font-bold text-text mb-8 leading-tight font-serif">
                            Let's Work<br />Together
                        </h2>
                        <p className="text-xl text-muted font-light leading-relaxed font-sans max-w-lg">
                            Have a project in mind? I'd love to hear about it. Whether you need social media creatives, branding materials, or marketing graphics, I'm here to help bring your vision to life with clarity and purpose.
                        </p>
                    </div>

                    {/* Right Column: Contact Details */}
                    <div className="w-full space-y-10 lg:pl-10 lg:pt-10 ">
                        {/* Email */}
                        <div className="flex items-start border-b border-gray-100 pb-8 group">
                            <Mail className="w-6 h-6 text-muted mt-1 mr-6 group-hover:text-accent transition-colors" />
                            <div>
                                <div className="text-xs font-bold text-muted tracking-wider uppercase mb-2 font-sans">Email</div>
                                <a href="mailto:contact.pawan62@gmail.com" className="text-xl md:text-xl text-text font-sans hover:text-accent transition-colors font-light">
                                    contact.pawan62@gmail.com
                                </a>
                            </div>
                        </div>

                        {/* Phone */}
                        <div className="flex items-start border-b border-gray-100 pb-8 group">
                            <WhatsappIcon className="w-6 h-6 text-muted mt-1 mr-6 group-hover:text-accent transition-colors" />
                            <div>
                                <div className="text-xs font-bold text-muted tracking-wider uppercase mb-2 font-sans">Whatsapp</div>
                                <a href="https://wa.me/918602236251" className="text-xl md:text-xl text-text font-sans hover:text-accent transition-colors font-light">
                                    +91 86022 36251
                                </a>
                            </div>
                        </div>

                        {/* LinkedIn */}
                        <div className="flex items-start border-b border-gray-100 pb-8 group relative">
                            <Linkedin className="w-6 h-6 text-muted mt-1 mr-6 group-hover:text-accent transition-colors" />
                            <div className="flex-grow">
                                <div className="text-xs font-bold text-muted tracking-wider uppercase mb-2 font-sans">Linkedin</div>
                                <a href="https://www.linkedin.com/in/pawan-kushwaha-ai" target="_blank" className="text-xl md:text-xl text-text font-sans hover:text-accent transition-colors block pr-8">
                                    Pawan Kushwaha
                                </a>
                            </div>
                            <ExternalLink className="w-5 h-5 text-gray-300 absolute right-0 top-4" />
                        </div>
                    </div>
                </div>
                
            </div>
        </section>
    );
};

export default Contact;