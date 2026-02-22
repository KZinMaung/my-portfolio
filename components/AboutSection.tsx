"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import data from "@/data/portfolio.json";

export function AboutSection() {
    const { description, photo } = data.about;

    return (
        <section id="about" className="py-24 bg-muted/30">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5 }}
                    className="max-w-4xl mx-auto"
                >
                    <h2 className="text-3xl font-bold tracking-tight mb-8 text-center sm:text-left">About Me</h2>

                    <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
                        <div className="flex-1 space-y-4 text-lg text-muted-foreground leading-relaxed">
                            <p>{description}</p>
                        </div>

                        <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden shadow-xl shrink-0">
                            <Image
                                src={photo}
                                alt="Profile Photo"
                                fill
                                className="object-cover"
                                sizes="(max-width: 768px) 256px, 320px"
                            />
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
