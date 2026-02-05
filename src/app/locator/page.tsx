"use client";
import { Spotlight } from "@/components/ui/spotlight";
import { WorldMapDemo } from "@/components/WorldMap";
import { GYMS } from "@/data/gyms";
import React, { useMemo, useState } from "react";

export default function Locator() {
    const [query, setQuery] = useState("");

    const gyms = useMemo(() => {
        if (!query) return GYMS;
        const q = query.toLowerCase();
        return GYMS.filter(
            (g) =>
                g.city.toLowerCase().includes(q) ||
                g.name.toLowerCase().includes(q) ||
                g.address.toLowerCase().includes(q)
        );
    }, [query]);

    return (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            {/* Spotlight */}
            <Spotlight
                className="-top-40 left-0 md:-top-20 md:left-60"
                fill="white"
            />

            {/* Heading */}
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
                Find a Gym Near You
            </h2>

            <p className="text-gray-600 dark:text-gray-400 mt-3 text-sm sm:text-base max-w-4xl">
                WorldFit is constantly expanding with new gyms worldwide. Use our
                locator to find the closest WorldFit facility in your city—whether
                you're at home, traveling, or on vacation. Each gym is equipped with
                world-class equipment, certified trainers, and a welcoming community.
            </p>

            {/* Search */}
            <div className="mt-6">
                <input
                    placeholder="Search gyms..."
                    className="w-full px-3 py-2 sm:py-2.5 border border-[#2f3037] rounded-md bg-white dark:bg-black text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-gray-500"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />   
            </div>

            {/* Gym list */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mt-8">
                {gyms.map((g) => (
                    <div
                        key={g.id}
                        className="p-4 sm:p-5 border border-[#2F3037] rounded-lg shadow-sm bg-white dark:bg-black"
                    >
                        <h3 className="font-semibold text-base sm:text-lg">
                            {g.name}
                        </h3>

                        <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                            {g.address}, {g.city}
                        </p>

                        <p className="text-xs sm:text-sm mt-1">
                            Hours: {g.hours}
                        </p>

                        <p className="text-xs sm:text-sm">
                            Phone: {g.phone}
                        </p>

                        <button
                            className=" mt-3 px-3 py-1.5 text-sm bg-red-500 hover:bg-red-600 text-white rounded-md transition"
                            onClick={() => {
                                document
                                    .getElementById("world-map")
                                    ?.scrollIntoView({ behavior: "smooth" });
                            }}
                        >
                            Get Directions
                        </button>
                    </div>
                ))}
            </div>

            {/* Map
            <div
                id="world-map"
                className="mt-12 sm:mt-16 w-full overflow-hidden rounded-lg"
            >
                <WorldMapDemo />
            </div> */}
        </section>
    );
}
