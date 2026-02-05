"use client";
import React from "react";
import { Dumbbell, HeartPulse, Users } from "lucide-react";

export default function WhyChooseUs() {
    return (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20 mt-24 sm:mt-32">
            {/* Heading */}
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center">
                Why Choose WorldFit?
            </h2>

            <p className="text-gray-600 dark:text-gray-400 text-center mt-3 text-sm sm:text-base max-w-2xl mx-auto">
                We're more than just a gym — we're a movement. Here's what makes us stand
                out and why thousands trust us with their fitness journey.
            </p>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 mt-10">
                <FeatureCard
                    icon={<Dumbbell />}
                    title="State-of-the-Art Equipment"
                    desc="Train with premium machines and free weights designed for peak performance."
                />
                <FeatureCard
                    icon={<HeartPulse />}
                    title="Holistic Health"
                    desc="Our programs combine fitness, recovery, and nutrition for total wellness."
                />
                <FeatureCard
                    icon={<Users />}
                    title="Supportive Community"
                    desc="Surround yourself with motivated people who push you to succeed."
                />
            </div>
        </section>
    );
}

interface FeatureCardProps {
    icon: React.ReactNode;
    title: string;
    desc: string;
}

const FeatureCard = ({ icon, title, desc }: FeatureCardProps) => {
    return (
        <div className="p-6 border dark:border-black rounded-2xl shadow-md bg-white dark:bg-black hover:shadow-xl transition">

            <div className="text-red-500 text-3xl sm:text-4xl mb-3 sm:mb-4 flex justify-center sm:justify-start">
                {icon}
            </div>

            <h3 className="text-lg sm:text-xl font-semibold">
                {title}
            </h3>

            <p className="text-gray-600 dark:text-gray-400 mt-2 text-sm sm:text-base">
                {desc}
            </p>
        </div>
    );
};
