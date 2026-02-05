"use client"
import { Input } from "@/components/ui/input";
import { Spotlight } from "@/components/ui/spotlight";
import { Textarea } from "@/components/ui/textarea";

export default function Contact() {
    return (
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <Spotlight
                className="-top-40 left-0 md:-top-20 md:left-60"
                fill="white"
            />
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
                Contact Us
            </h2>

            <p className="text-gray-700 dark:text-gray-400 mt-3 text-sm sm:text-base max-w-3xl">
                We’re here to help! Whether you have a question about memberships, classes,
                franchise opportunities, or just want to say hello, our team is ready to
                assist you. Fill out the form below and a WorldFit representative will get
                back to you as soon as possible.
            </p>

            <form className="mt-8 grid gap-4 w-full max-w-md">
                <Input
                    placeholder="Full Name"
                    className="px-3 py-2"
                />

                <Input
                    placeholder="Email Address"
                    className="px-3 py-2 border border-[#2f3037]"
                />

                <Input
                    placeholder="Phone Number"
                    className="px-3 py-2 border border-[#2f3037]"
                />

                <Textarea
                    placeholder="Your message..."
                    className="px-3 py-2 border border-[#2f3037] rounded-md h-28 sm:h-32 text-sm sm:text-base"
                />

                <button
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md text-sm sm:text-base transition w-full sm:w-auto"
                >
                    Send
                </button>
            </form>
        </section>
    );
}
