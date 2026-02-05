"use client";
import { motion } from "motion/react";
import { ImagesSlider } from "./ui/images-slider";
import Link from "next/link";
import { TypewriterEffectSmooth } from "./ui/typewriter-effect";

export default function HeroSlider() {

    const words = [
        {
            text: "Build",
        },
        {
            text: "Your",
        },
        {
            text: "Strength,",
        },
        {
            text: "Become",
        },
        {
            text: "a"
        },
        {
            text: "Legend.",
            className: "text-blue-500 dark:text-blue-500",
        },
    ];

    const images = [
        "https://images.unsplash.com/photo-1554284126-aa88f22d8b74?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
        "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z3ltfGVufDB8fDB8fHww",
        "https://png.pngtree.com/thumb_back/fh260/background/20241224/pngtree-a-fully-equipped-gym-with-dumbbells-weight-machines-and-cardio-equipment-image_16843660.jpg",
    ];

    return (
        <ImagesSlider
            images={images}
            className="h-[60vh] sm:h-[70vh] md:h-[80vh] lg:h-[40rem]"
        >
            <motion.div
                initial={{ opacity: 0, y: -80 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="z-50 flex flex-col items-center justify-center px-4 text-center"
            >
                {/* Heading */}
                <motion.div
                    className="font-bold text-2xl sm:text-3xl md:text-5xl lg:text-6xl leading-tight bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400 py-2 sm:py-4"
                >
                    <TypewriterEffectSmooth words={words} />
                </motion.div>

                {/* Button */}
                <Link href="/contact">
                    <button
                        className="mt-4 sm:mt-6 px-4 sm:px-6 py-2 sm:py-3 text-sm sm:text-base backdrop-blur-sm border border-emerald-500/20 bg-emerald-300/10 text-white rounded-full relative transition hover:bg-emerald-500/20"
                    >
                        <span>Join now →</span>
                        <div
                            className="absolute inset-x-0 -bottom-px h-px w-3/4 mx-auto bg-gradient-to-r from-transparent via-emerald-500 to-transparent"
                        />
                    </button>
                </Link>
            </motion.div>
        </ImagesSlider>
    );
}
