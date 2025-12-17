import React from 'react';

const Projects = () => {
    // Placeholder images matching the style in the screenshot
    const projects = [
        {
            id: 1,
            title: "Digital Marketing Awareness Post",
            category: "Social Media Creative",
            image: "/assets/Digital.png",
            description: "A visually engaging social media design highlighting essential digital marketing components such as SEO, content, keywords, and traffic. Created with a clean layout, bold typography, and consistent spacing to ensure readability and visual balance across platforms."
        },
        {
            "id": 2,
            "title": "Minimalist Furniture Collection",
            "category": "Social Media Creative",
            "image": "/assets/interior-furniture.png",
            "description": "A modern social media creative designed to promote a minimalist furniture collection. The layout emphasizes clean typography, balanced composition, and premium lifestyle imagery to convey simplicity, elegance, and comfort. Created for brand promotion and visual storytelling across digital platforms."
        }
        ,
        {
            "id": 3,
            "title": "Studio Shodwe – Photography Logo Design",
            "category": "Branding",
            "image": "/assets/studio-shodwe-logo.png",
            "description": "A clean and minimal logo design created for a photography studio. The concept uses a camera illustration combined with modern typography to reflect creativity, professionalism, and visual storytelling. Designed to be versatile across digital, print, and branding applications."
        }
        ,
        {
            "id": 4,
            "title": "Toast & Bliss Coffee – Promotional Poster Design",
            "category": "Posters & Flyers",
            "image": "/assets/toast-and-bliss-coffee.png",
            "description": "A bold and playful promotional poster designed for a coffee brand. The design features strong typography, warm color tones, and an illustrated character to create a friendly and engaging brand message. Optimized for both digital promotion and print use."
        }

    ];

    return (
        <section id="work" className="section-padding bg-white">
            <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-20">
                    <h4 className="text-sm font-semibold tracking-[0.2em] text-muted uppercase mb-3 font-sans">Featured Work</h4>
                    <h2 className="text-4xl font-bold text-text">Selected Projects</h2>
                </div>

                {/* Grid changed to 4 columns on large screens (lg:grid-cols-4) */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {projects.map((project) => (
                        <div key={project.id} className="group cursor-pointer">
                            {/* Image Container - Adjusted aspect ratio for 4-col layout */}
                            <div className="overflow-hidden bg-gray-100 mb-4 rounded-sm">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="object-cover w-full h-[350px] transform group-hover:scale-105 transition-transform duration-700 ease-in-out grayscale-[20%] group-hover:grayscale-0"
                                />
                            </div>
                            {/* Content */}
                            <div className="px-1">
                                <div className="text-[10px] font-bold text-accent uppercase tracking-wider mb-2 font-sans">{project.category}</div>
                                {/* Reduced font size slightly to fit narrow columns */}
                                <h3 className="text-xl font-bold text-text mb-2 group-hover:text-accent transition-colors">{project.title}</h3>
                                <p className="text-muted font-light text-sm font-sans leading-relaxed line-clamp-3">{project.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;