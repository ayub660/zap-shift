import React from 'react';
import { Truck, BadgeDollarSign, MapPin, Building2 } from 'lucide-react';

const HowItWorks = () => {
    const steps = [
        {
            title: "Booking Pick & Drop",
            desc: "From personal packages to business shipments — we deliver on time. every time.",
            icon: <Truck size={32} className="text-[#134e4a]" />
        },
        {
            title: "Cash On Delivery",
            desc: "From personal packages to business shipments — we deliver on time. every time.",
            icon: <BadgeDollarSign size={32} className="text-[#134e4a]" />
        },
        {
            title: "Delivery Hub",
            desc: "From personal packages to business shipments — we deliver on time. every time.",
            icon: <MapPin size={32} className="text-[#134e4a]" />
        },
        {
            title: "Booking SME & Corporate",
            desc: "From personal packages to business shipments — we deliver on time. every time.",
            icon: <Building2 size={32} className="text-[#134e4a]" />
        }
    ];

    return (
        <section className="bg-[#f3f4f6] py-16 px-6 lg:px-20 font-sans">
            <div className="max-w-7xl mx-auto">
                {/* Title */}
                <h2 className="text-2xl font-bold text-[#134e4a] mb-10">
                    How it Works
                </h2>

                {/* Grid Container */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {steps.map((step, index) => (
                        <div
                            key={index}
                            className="card bg-white rounded-[2rem] p-8 shadow-sm border border-transparent hover:shadow-md transition-all duration-300"
                        >
                            <div className="mb-5">
                                {/* Icon wrapper */}
                                <div className="w-12 h-12 flex items-start justify-start">
                                    {step.icon}
                                </div>
                            </div>

                            <div className="card-body p-0">
                                <h3 className="card-title text-lg font-bold text-slate-800 mb-3 leading-tight">
                                    {step.title}
                                </h3>
                                <p className="text-gray-500 text-sm leading-relaxed font-medium">
                                    {step.desc}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;