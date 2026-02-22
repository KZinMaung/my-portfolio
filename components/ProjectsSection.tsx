"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import data from "@/data/portfolio.json";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";

export function ProjectsSection() {
    const { projects } = data;

    return (
        <section id="projects" className="py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5 }}
                >
                    <h2 className="text-3xl font-bold tracking-tight mb-12 text-center">Featured Projects</h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {projects.map((project, index) => (
                            <motion.div
                                key={project.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                            >
                                <Card className="h-full flex flex-col overflow-hidden group hover:shadow-lg transition-all border-muted/60 bg-card/50 backdrop-blur-sm">
                                    <div className="relative h-48 w-full overflow-hidden bg-muted">
                                        <Image
                                            src={project.thumbnail}
                                            alt={project.title}
                                            fill
                                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                        />
                                    </div>
                                    <CardHeader>
                                        <CardTitle className="text-xl">{project.title}</CardTitle>
                                        <CardDescription className="line-clamp-2">{project.description}</CardDescription>
                                    </CardHeader>
                                    <CardContent className="flex-1">
                                        <div className="flex flex-wrap gap-2">
                                            {project.techStack.map((tech) => (
                                                <Badge key={tech} variant="secondary" className="font-normal bg-secondary/50 hover:bg-secondary/70">{tech}</Badge>
                                            ))}
                                        </div>
                                    </CardContent>
                                    <CardFooter className="gap-4">
                                        <Button asChild variant="default" size="sm" className="w-full">
                                            <Link href={project.liveDemo} target="_blank">
                                                <ExternalLink className="mr-2 h-4 w-4" /> Live Demo
                                            </Link>
                                        </Button>
                                        <Button asChild variant="outline" size="sm" className="w-full">
                                            <Link href={project.githubLink} target="_blank">
                                                <Github className="mr-2 h-4 w-4" /> Source
                                            </Link>
                                        </Button>
                                    </CardFooter>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
