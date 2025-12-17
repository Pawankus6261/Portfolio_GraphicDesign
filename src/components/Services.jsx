import React from 'react';

const Services = () => {
    const services = [
        {
            id: '01',
            title: 'Social Media Creative Design',
            description: 'Engaging visuals for Instagram, Facebook, LinkedIn, and other platforms. Consistent brand presence across all channels.'
        },
        {
            id: '02',
            title: 'Posters & Flyers',
            description: 'Eye-catching promotional materials for events, campaigns, and announcements. Print-ready and digital formats.'
        },
        {
            id: '03',
            title: 'POP & Marketing Creatives',
            description: 'Point-of-purchase displays, banners, and marketing collateral that drive engagement and conversions.'
        },
        {
            id: '04',
            title: 'Email Campaign Graphics',
            description: 'Professional email headers, banners, and visual elements that enhance your communication.'
        },
        {
            id: '05',
            title: 'Basic Branding Kits',
            description: 'Logo refinement, color palette development, typography guidelines, and essential brand elements.'
        }
    ];

    return (
        <section id="services" className="section-padding bg-background">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-20">
                    <h4 className="text-sm font-semibold tracking-[0.2em] text-muted uppercase mb-3 font-sans">Services</h4>
                    <h2 className="text-4xl font-bold text-text">What I Offer</h2>
                </div>

                <div className="max-w-6xl mx-auto">
                    {/* Top Border */}
                    <div className="border-t border-gray-200"></div>
                    
                    {services.map((service) => (
                        <div key={service.id} className="group py-12 border-b border-gray-200 grid grid-cols-1 md:grid-cols-12 gap-6 items-baseline transition-colors hover:bg-gray-50/50">
                            {/* Number */}
                            <div className="md:col-span-1 text-sm font-serif text-muted/60 font-medium">
                                {service.id}
                            </div>
                            
                            {/* Title */}
                            <div className="md:col-span-4">
                                <h3 className="text-2xl font-serif font-bold text-text group-hover:text-accent transition-colors">
                                    {service.title}
                                </h3>
                            </div>
                            
                            {/* Description */}
                            <div className="md:col-span-7">
                                <p className="text-muted font-light leading-relaxed font-sans text-lg">
                                    {service.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;