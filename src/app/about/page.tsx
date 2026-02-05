"use client";
import { Spotlight } from "@/components/ui/spotlight";
export default function About() {
    return (
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            {/* Spotlight */}
            <Spotlight
                className="-top-40 left-0 md:-top-20 md:left-60"
                fill="white"
            />

            {/* Heading */}
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
                About WorldFit
            </h2>

            <p className="text-gray-700 dark:text-gray-400 mt-4 text-sm sm:text-base leading-relaxed">
                Founded with a vision to create more than just gyms, WorldFit is a movement
                that empowers individuals to become the best version of themselves. With
                a legacy of excellence and innovation in fitness, WorldFit has grown into
                an international brand trusted by thousands of members around the globe.
            </p>

            {/* Mission */}
            <h3 className="text-xl sm:text-2xl font-semibold mt-8">
                Our Mission
            </h3>

            <p className="text-gray-700 dark:text-gray-400 mt-2 text-sm sm:text-base leading-relaxed">
                To provide world-class training facilities, expert guidance, and a
                supportive community that inspires transformation. We believe fitness is
                not just about looking good, but about living stronger, healthier, and
                happier.
            </p>

            {/* Values */}
            <h3 className="text-xl sm:text-2xl font-semibold mt-8">
                Our Values
            </h3>

            <ul className="list-disc pl-5 sm:pl-6 mt-3 space-y-2 text-sm sm:text-base text-gray-700 dark:text-gray-400">
                <li>Empower members through fitness.</li>
                <li>Promote health and wellness for all levels.</li>
                <li>Create a supportive and motivating community.</li>
            </ul>
        </section>
    );
}
