import React from 'react';

const About = () => {
    return (
        <section id="about" className="section-padding bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.5fr] gap-16 lg:gap-24 items-start">
                    {/* Left Column: Headline */}
                    <div className="lg:sticky lg:top-32">
                        <h4 className="text-sm font-semibold tracking-[0.2em] text-muted uppercase mb-6 font-sans">About Me</h4>
                        <h2 className="text-xl md:text-xl text- lg:text-4xl font-bold text-text leading-[1.1] font-serif">
                            Design with Intent,<br />Execute with Precision.
                        </h2>
                    </div>
                    
                    {/* Right Column: Text Content */}
                    <div className="space-y-8 text-muted text-lg md:text-xl font-sans font-light leading-relaxed">
                        <p>
                            I'm a graphic designer with a focus on creating visual solutions that are both aesthetically refined and strategically purposeful. My approach centers on the fundamentals—typography, spacing, color discipline, and visual hierarchy.
                        </p>
                        <p>
                            Every project I undertake is guided by clarity and restraint. I believe great design should communicate effortlessly, not overwhelm. Whether it's a social media campaign, brand identity, or marketing collateral, I prioritize structure and timeless appeal over fleeting trends.
                        </p>
                        <p>
                            My goal is to help brands establish visual credibility through thoughtful, disciplined design that serves both their immediate needs and long-term vision.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;