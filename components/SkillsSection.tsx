"use client";

import { motion } from "framer-motion";
import data from "@/data/portfolio.json";
import { Badge } from "@/components/ui/badge";

export function SkillsSection() {
    const { skills } = data;

    return (
        <section id="skills" className="py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5 }}
                    className="max-w-4xl mx-auto"
                >
                    <h2 className="text-3xl font-bold tracking-tight mb-12 text-center">Skills & Expertise</h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {Object.entries(skills).map(([category, items], index) => (
                            <motion.div
                                key={category}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: index * 0.1 }}
                                className="bg-card/50 backdrop-blur-sm border border-muted p-6 rounded-2xl shadow-sm"
                            >
                                <h3 className="text-xl font-semibold mb-6 flex items-center gap-2 text-foreground">
                                    <div className="w-2 h-6 bg-primary rounded-full"></div>
                                    {category}
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {items.map((skill) => (
                                        <Badge key={skill} variant="secondary" className="px-3 py-1 text-sm bg-secondary/60 hover:bg-secondary/80">
                                            {skill}
                                        </Badge>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
