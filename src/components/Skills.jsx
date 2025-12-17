import React from 'react';

const Skills = () => {
    const designSkills = [
        'Social Media Creatives',
        'Posters & Flyers',
        'Branding & Identity',
        'POP Creatives',
        'Packaging Design',
        'Marketing Graphics'
    ];

    const tools = [
        { name: 'Canva', level: 'Advanced' },
        { name: 'Affinity', level: 'Intermediate' },
        { name: 'Adobe Photoshop', level: 'Intermediate' },
        { name: 'Adobe Illustrator', level: 'Intermediate' },
        { name: 'Figma', level: 'Intermediate' },
    ];

    return (
        <section id="skills" className="section-padding bg-background">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center mb-20">
                    <h4 className="text-sm font-semibold tracking-[0.2em] text-muted uppercase mb-3 font-sans">Skills & Tools</h4>
                    <h2 className="text-4xl font-bold text-text">What I Work With</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">
                    {/* Left Column: Design Expertise with Numbers */}
                    <div>
                        <h3 className="text-2xl font-bold mb-8 pb-4 border-b border-gray-200">Design Expertise</h3>
                        <div className="space-y-6 font-sans">
                            {designSkills.map((skill, index) => (
                                <div key={index} className="flex items-baseline group">
                                    <span className="text-accent font-serif font-bold mr-6 text-xl opacity-50 group-hover:opacity-100 transition-opacity">
                                        {String(index + 1).padStart(2, '0')}.
                                    </span>
                                    <span className="text-xl text-text font-light">{skill}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Column: Tools & Software */}
                    <div>
                        <h3 className="text-2xl font-bold mb-8 pb-4 border-b border-gray-200">Tools & Software</h3>
                        <div className="space-y-8 font-sans">
                            {tools.map((tool) => (
                                <div key={tool.name} className="flex items-center justify-between group border-b border-gray-100 pb-2">
                                    <span className="text-xl text-text font-light">{tool.name}</span>
                                    <span className="text-xs font-semibold text-muted tracking-wider uppercase group-hover:text-accent transition-colors">
                                        {tool.level}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Skills;