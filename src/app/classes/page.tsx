"use client";
import { BackgroundGradient } from "@/components/ui/background-gradient";
import { Spotlight } from "@/components/ui/spotlight";
import { CLASSES } from "@/data/classes";

export default function Classes() {
    return (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            {/* Spotlight */}
            <Spotlight
                className="-top-40 left-0 md:-top-20 md:left-60"
                fill="white"
            />

            {/* Heading */}
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
                Classes & Schedules
            </h2>

            <p className="text-gray-600 dark:text-gray-400 mt-3 text-sm sm:text-base max-w-4xl">
                Our wide range of classes are designed to keep you motivated and inspired.
                From high-energy cardio and strength training to yoga, pilates, and
                functional workouts, there's something for everyone. Whether you're a
                beginner or an advanced athlete, our flexible schedules fit your
                lifestyle.
            </p>

            {/* Classes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 sm:gap-6 mt-8">
                {CLASSES.map((c) => (
                    <BackgroundGradient
                        key={c.id}
                        className="w-full rounded-[22px] p-5 sm:p-8 bg-white dark:bg-zinc-900"
                    >
                        <h3 className="font-semibold text-base sm:text-lg">
                            {c.title}
                        </h3>

                        <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                            {c.duration} • {c.level}
                        </p>

                        <p className="mt-2 text-sm">
                            {c.desc}
                        </p>

                        <button className="mt-4 px-4 py-1.5 text-sm bg-red-500 hover:bg-red-600 text-white rounded-md transition">
                            Book Class
                        </button>
                    </BackgroundGradient>
                ))}
            </div>

            {/* Training Programs */}
            <div className="mt-12 sm:mt-16">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
                    Training Programs
                </h2>

                <p className="text-gray-600 dark:text-gray-400 mt-3 text-sm sm:text-base max-w-4xl">
                    At WorldFit, we believe training should be personal, powerful, and
                    purposeful. Our programs adapt to your unique fitness journey—whether
                    your goal is weight loss, strength building, endurance, or competition
                    prep.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 sm:gap-6 mt-8">
                    <BackgroundGradient className="w-full rounded-[22px] p-5 sm:p-8 bg-white dark:bg-zinc-900">
                        <h3 className="font-semibold text-base sm:text-lg">
                            Personal Training
                        </h3>
                        <p className="text-sm mt-2 dark:text-gray-400">
                            One-on-one coaching with customized workout and nutrition and diet plan to
                            maximize your results in this personal training.
                        </p>
                    </BackgroundGradient>

                    <BackgroundGradient className="w-full rounded-[22px] p-5 sm:p-8 bg-white dark:bg-zinc-900">
                        <h3 className="font-semibold text-base sm:text-lg">
                            Group Training
                        </h3>
                        <p className="text-sm mt-2 dark:text-gray-400">
                            High-energy group sessions with individualized attention—motivating,
                            affordable, and more fun activity with in group training.
                        </p>
                    </BackgroundGradient>

                    <BackgroundGradient className="w-full rounded-[22px] p-5 sm:p-8 bg-white dark:bg-zinc-900">
                        <h3 className="font-semibold text-base sm:text-lg">
                            Specialized Coaching
                        </h3>
                        <p className="text-sm mt-2 dark:text-gray-400">
                            Advanced programs for athletes and competitors, including strength &
                            conditioning, bodybuilding, and sport-specific training.
                        </p>
                    </BackgroundGradient>
                </div>
            </div>
        </section>
    );
}
