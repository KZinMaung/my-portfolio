"use client";

import { motion } from "framer-motion";
import data from "@/data/portfolio.json";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function ExperienceSection() {
    const { experience } = data;

    return (
        <section id="experience" className="py-24 bg-muted/30">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5 }}
                    className="max-w-4xl mx-auto"
                >
                    <h2 className="text-3xl font-bold tracking-tight mb-12 text-center text-foreground">Work Experience</h2>

                    <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
                        {experience.map((job, index) => (
                            <motion.div
                                key={job.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
                            >
                                <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-background bg-muted shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 text-primary z-10">
                                    <div className="w-2.5 h-2.5 bg-primary rounded-full"></div>
                                </div>

                                <Card className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] hover:shadow-md transition-shadow bg-card/50 backdrop-blur-sm border-muted">
                                    <CardHeader>
                                        <div className="flex flex-col xl:flex-row xl:justify-between xl:items-center gap-2 mb-2">
                                            <CardTitle className="text-xl text-foreground">{job.role}</CardTitle>
                                            <span className="text-sm font-medium text-muted-foreground bg-muted/80 px-3 py-1 rounded-full w-fit whitespace-nowrap">
                                                {job.duration}
                                            </span>
                                        </div>
                                        <p className="text-primary font-medium">{job.company}</p>
                                    </CardHeader>
                                    <CardContent>
                                        <ul className="list-disc pl-5 space-y-2 text-muted-foreground/90">
                                            {job.responsibilities.map((resp, i) => (
                                                <li key={i}>{resp}</li>
                                            ))}
                                        </ul>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
