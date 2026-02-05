"use client";
import { CheckCircle2 } from "lucide-react";

export default function MembershipPlan() {
    return (
        <section className="bg-gray-50 dark:bg-black py-16 sm:py-20">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
                {/* Heading */}
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
                    Membership Plans
                </h2>

                <p className="text-gray-600 dark:text-gray-400 mt-3 text-sm sm:text-base max-w-2xl mx-auto">
                    Choose a plan that fits your lifestyle. All memberships include access
                    to equipment, locker rooms, and community events.
                </p>

                {/* Plans */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 mt-10 sm:mt-12">
                    {/* Basic */}
                    <div className="bg-white dark:bg-black border border-[#2F3037] rounded-xl shadow-sm p-6 sm:p-8 hover:shadow-xl transition">
                        <h3 className="text-xl sm:text-2xl font-bold">Basic</h3>
                        <p className="text-gray-600 dark:text-gray-400 mt-2 text-sm">
                            Perfect for beginners
                        </p>

                        <p className="text-3xl sm:text-4xl font-bold mt-4">
                            $29<span className="text-base sm:text-lg">/mo</span>
                        </p>

                        <ul className="mt-6 space-y-3 text-left text-sm sm:text-base">
                            <li className="flex items-center gap-2">
                                <CheckCircle2 className="text-red-500" />
                                Access to gym equipment
                            </li>
                            <li className="flex items-center gap-2">
                                <CheckCircle2 className="text-red-500" />
                                Locker room access
                            </li>
                            <li className="flex items-center gap-2">
                                <CheckCircle2 className="text-red-500" />
                                1 group class / month
                            </li>
                        </ul>

                        <button className="mt-6 bg-red-500 dark:bg-gray-800 text-white dark:text-red-500 px-6 py-2 rounded-lg w-full text-sm sm:text-base">
                            Get Started
                        </button>
                    </div>

                    {/* Standard (Featured) */}
                    <div className="bg-red-600 dark:bg-gray-800 text-white rounded-xl shadow-lg p-6 sm:p-8 sm:scale-105">
                        <h3 className="text-xl sm:text-2xl font-bold">Standard</h3>
                        <p className="mt-2 text-sm sm:text-base">
                            Most popular plan
                        </p>

                        <p className="text-3xl sm:text-4xl font-bold mt-4">
                            $49<span className="text-base sm:text-lg">/mo</span>
                        </p>

                        <ul className="mt-6 space-y-3 text-left text-sm sm:text-base">
                            <li className="flex items-center gap-2">
                                <CheckCircle2 className="dark:text-red-500" />
                                Unlimited gym access
                            </li>
                            <li className="flex items-center gap-2">
                                <CheckCircle2 className="dark:text-red-500" />
                                Unlimited group classes
                            </li>
                            <li className="flex items-center gap-2">
                                <CheckCircle2 className="dark:text-red-500" />
                                Free fitness assessment
                            </li>
                        </ul>

                        <button className="mt-6 bg-white dark:bg-black text-red-500 dark:text-white px-6 py-2 rounded-lg w-full text-sm sm:text-base">
                            Join Now
                        </button>
                    </div>

                    {/* Premium */}
                    <div className="bg-white dark:bg-black border border-[#2F3037] rounded-xl shadow-sm p-6 sm:p-8 hover:shadow-xl transition">
                        <h3 className="text-xl sm:text-2xl font-bold">Premium</h3>
                        <p className="text-gray-600 dark:text-gray-400 mt-2 text-sm">
                            For serious athletes
                        </p>

                        <p className="text-3xl sm:text-4xl font-bold mt-4">
                            $79<span className="text-base sm:text-lg">/mo</span>
                        </p>

                        <ul className="mt-6 space-y-3 text-left text-sm sm:text-base">
                            <li className="flex items-center gap-2">
                                <CheckCircle2 className="text-red-500" />
                                All Standard benefits
                            </li>
                            <li className="flex items-center gap-2">
                                <CheckCircle2 className="text-red-500" />
                                4 personal training sessions / month
                            </li>
                            <li className="flex items-center gap-2">
                                <CheckCircle2 className="text-red-500" />
                                Nutrition & meal planning
                            </li>
                        </ul>

                        <button className="mt-6 bg-red-500 dark:bg-gray-800 text-white dark:text-red-500 px-6 py-2 rounded-lg w-full text-sm sm:text-base">
                            Become Premium
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
