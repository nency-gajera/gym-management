"use client"
import Link from "next/link";

export default function StartJourney() {
    return (
        <section className="bg-red-600 dark:bg-black mt-20 sm:mt-28 md:mt-32 text-white py-12 sm:py-16 px-4 text-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold leading-tight">
                Ready to Start Your Journey?
            </h2>

            <p className="mt-3 sm:mt-4 text-sm sm:text-base md:text-lg dark:text-gray-400 max-w-2xl mx-auto">
                Take the first step toward a healthier, stronger you. Join WorldFit today
                and unlock your true potential.
            </p>

            <div className="mt-6 sm:mt-8">
                <Link
                    href="/contact"
                    className="inline-block bg-white text-red-500 px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg font-semibold text-sm sm:text-base transition hover:bg-gray-100"
                >
                    Join Now
                </Link>
            </div>
        </section>
    );
}
