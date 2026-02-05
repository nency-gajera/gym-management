"use client"
import { Spotlight } from "@/components/ui/spotlight";
import { items } from "@/data/items";

export default function Shop() {
    return (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            {/* Spotlight */}
            <Spotlight
                className="-top-40 left-0 md:-top-20 md:left-60"
                fill="white"
            />

            {/* Heading */}
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
                Shop
            </h2>

            <p className="text-gray-700 dark:text-gray-400 mt-3 text-sm sm:text-base max-w-4xl">
                Take your fitness lifestyle beyond the gym with our exclusive WorldFit
                merchandise. From stylish apparel to functional accessories, our shop
                offers everything you need to represent your dedication to fitness.
            </p>

            {/* Products */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 sm:gap-6 mt-8">
                {items.map((item) => (
                    <div
                        key={item.id}
                        className="p-4 border border-[#2f3037] rounded-lg shadow-sm bg-white dark:bg-black flex flex-col "
                    >
                        {/* Product content */}
                        <div className="flex flex-col sm:flex-row gap-4">
                            <img
                                src={item.img}
                                alt={item.name}
                                className=" w-full h-48 sm:w-28 md:w-32 sm:h-32 md:h-40 object-cover rounded-md"
                            />

                            <div className="flex flex-col justify-between">
                                <div>
                                    <h3 className="font-semibold text-sm sm:text-base">
                                        {item.name}
                                    </h3>
                                    <p className="text-gray-700 dark:text-gray-400 text-sm mt-1">
                                        {item.price}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* CTA */}
                        <button
                            className="mt-4 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md text-sm transition w-full sm:w-auto self-start"
                        >
                            Add to Cart
                        </button>
                    </div>
                ))}
            </div>
        </section>
    );
}
