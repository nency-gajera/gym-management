"use client";

import { cn } from "@/lib/utils";
import { InfiniteMovingCards } from "./ui/infinite-moving-cards";

const testimonials = [
    {
        quote:
            "“WorldFit changed my life. I lost 20kg in 6 months and gained more confidence than ever before!”",
        name: "— Priya Sharma",
    },
    {
        quote:
            "“The trainers here are top-notch. I never thought I'd enjoy working out this much. Best decision ever!”",
        name: "— Rahul Verma",
    },
    {
        quote:
            "“I joined for the equipment, but I stayed for the community. It's like my second family now.”",
        name: "— Aisha Khan",
    },
];

export default function TestimonialCard() {
    return (
        <section
            className={cn(
                "relative w-full overflow-hidden",
                "py-16 sm:py-20",
                "[background-size:32px_32px] sm:[background-size:40px_40px]",
                "[background-image:linear-gradient(to_right,#e4e4e7_1px,transparent_1px),linear-gradient(to_bottom,#e4e4e7_1px,transparent_1px)]",
                "dark:[background-image:linear-gradient(to_right,#262626_1px,transparent_1px),linear-gradient(to_bottom,#262626_1px,transparent_1px)]"
            )}
        >
            {/* Heading */}
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-4 sm:mb-6 z-10 relative">
                What Our Members Say
            </h2>

            <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base font-medium text-center mb-8 sm:mb-10 max-w-2xl mx-auto z-10 relative px-4">
                Real stories from people who transformed their lives with WorldFit.
            </p>

            {/* Slider */}
            <div className="flex justify-center w-full overflow-hidden px-4 sm:px-6 lg:px-8">
                <div className="w-full max-w-6xl">
                    <InfiniteMovingCards
                        items={testimonials}
                        direction="right"
                        speed="slow"
                    />
                </div>
            </div>
        </section>
    );
}
