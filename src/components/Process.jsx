import React from 'react';

const Process = () => {
    const steps = [
        {
            id: "01",
            title: "Requirement Understanding",
            description: "Thorough briefing to understand your goals, target audience, brand guidelines, and project specifications."
        },
        {
            id: "02",
            title: "Concept & Layout Planning",
            description: "Developing initial concepts and layout structures that align with your objectives and brand identity."
        },
        {
            id: "03",
            title: "Design Execution",
            description: "Crafting the visual elements with attention to typography, color, spacing, and overall composition."
        },
        {
            id: "04",
            title: "Review & Refinement",
            description: "Collaborative feedback sessions to refine and perfect the design to meet your expectations."
        },
        {
            id: "05",
            title: "Final Delivery",
            description: "Delivering final files in all required formats, optimized for their intended use—print or digital."
        }
    ];

    return (
        <section id="process" className="section-padding bg-accent text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-24">
                    <h4 className="text-sm font-semibold tracking-[0.2em] text-blue-200 uppercase mb-3 font-sans">Work Process</h4>
                    <h2 className="text-5xl font-bold font-serif">How I Work</h2>
                </div>

                {/* Grid Layout matching the image */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-20">
                    {steps.map((step) => (
                        <div key={step.id} className="relative">
                            {/* Large Number Number */}
                            <div className="text-6xl font-serif font-bold text-blue-400/20 mb-6">
                                {step.id}
                            </div>
                            
                            {/* Content */}
                            <div className="relative z-10">
                                <h3 className="text-2xl font-bold mb-4 font-serif text-white">
                                    {step.title}
                                </h3>
                                <p className="text-blue-100 font-light leading-relaxed font-sans text-base">
                                    {step.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Process;