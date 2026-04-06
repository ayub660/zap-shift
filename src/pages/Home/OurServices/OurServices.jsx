import React from 'react';
import { Zap, Globe, PackageCheck, Banknote, ShieldCheck, RefreshCcw } from 'lucide-react';

const OurService = () => {
    const services = [
        {
            title: "Express & Standard Delivery",
            desc: "We deliver parcels within 24-72 hours in Dhaka, CTG, Sylhet & more.",
            icon: <Zap size={22} />,
        },
        {
            title: "Nationwide Delivery",
            desc: "Home-delivery in every district, ensuring products reach within 48-72 hours.",
            icon: <Globe size={22} />,
        },
        {
            title: "Fulfillment Solution",
            desc: "Customised services with inventory support, packaging, and after-sales support.",
            icon: <PackageCheck size={22} />,
        },
        {
            title: "Cash on Home Delivery",
            desc: "100% cash-on-delivery anywhere in Bangladesh with guaranteed safety.",
            icon: <Banknote size={22} />,
        },
        {
            title: "Corporate / Logistics",
            desc: "Customized corporate services including warehouse and inventory management.",
            icon: <ShieldCheck size={22} />,
        },
        {
            title: "Parcel Return",
            desc: "Reverse logistics facility to allow customers to return or exchange products.",
            icon: <RefreshCcw size={22} />,
        },
    ];

    return (
        // Niche gap er jonno mb-32 use kora hoyeche
        <section className="bg-[#002B2A] py-20 px-6 mb-16 rounded-b-[3rem]">
            <div className="max-w-6xl mx-auto">

                {/* Header Section */}
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-white mb-3 tracking-tight">Our Services</h2>
                    <p className="text-gray-400 text-xs max-w-lg mx-auto leading-relaxed opacity-80">
                        Enjoy fast, reliable parcel delivery with real-time tracking and zero hassle.
                    </p>
                </div>

                {/* Grid Section */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="group card w-full max-w-[320px] bg-white text-[#002B2A] shadow-xl 
                         transition-all duration-500 ease-in-out cursor-pointer
                         hover:bg-[#D1F066] hover:-translate-y-3"
                        >
                            <div className="card-body items-center text-center p-8">

                                {/* Icon Holder - Hover e color change hobe */}
                                <div className="p-4 rounded-full mb-3 bg-emerald-50 text-emerald-800 
                                transition-colors duration-500 group-hover:bg-white/50 group-hover:text-[#002B2A]">
                                    {service.icon}
                                </div>

                                {/* Title */}
                                <h3 className="card-title text-base font-bold mb-2 transition-colors duration-500">
                                    {service.title}
                                </h3>

                                {/* Description */}
                                <p className="text-[11px] leading-relaxed font-medium opacity-70 group-hover:opacity-100 transition-opacity duration-500">
                                    {service.desc}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default OurService;