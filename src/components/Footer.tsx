"use client"
import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-gray-800 text-gray-300 mt-12">
            {/* Main footer */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
                    {/* Brand */}
                    <div className="text-center sm:text-left">
                        <h3 className="font-bold text-lg">WorldFit</h3>
                        <p className="mt-2 text-sm text-gray-400">
                            Next generation of legends in fitness.
                        </p>
                    </div>

                    {/* Links */}
                    <div className="text-center sm:text-left">
                        <h4 className="font-semibold">Quick Links</h4>
                        <ul className="mt-3 text-sm space-y-2">
                            <li>
                                <Link href="/locator" className="hover:text-white transition">
                                    Find Gym
                                </Link>
                            </li>
                            <li>
                                <Link href="/classes" className="hover:text-white transition">
                                    Classes
                                </Link>
                            </li>
                            <li>
                                <Link href="/about" className="hover:text-white transition">
                                    About
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Subscribe */}
                    <div className="text-center sm:text-left">
                        <h4 className="font-semibold">Subscribe</h4>

                        <input
                            type="email"
                            className="w-full mt-3 px-3 py-2 rounded-md bg-gray-900 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500"
                            placeholder="Email address"
                        />

                        <button
                            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 mt-3 rounded-md w-full transition"
                        >
                            Subscribe
                        </button>
                    </div>
                </div>
            </div>

            {/* Bottom bar */}
            <div className="bg-gray-900 text-center py-3 text-xs sm:text-sm text-gray-400">
                © {new Date().getFullYear()} WorldFit — All rights reserved
            </div>
        </footer>
    );
}
