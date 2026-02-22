"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import data from "@/data/portfolio.json";
import { Button } from "@/components/ui/button";
import { Github, Linkedin, Mail } from "lucide-react";

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1 },
    },
};

const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
        y: 0,
        opacity: 1,
        transition: { type: "spring" as const, stiffness: 100 },
    },
};

export function HeroSection() {
    const { name, title, bio, socialLinks } = data.hero;

    return (
        <section id="hero" className="min-h-[calc(100vh-4rem)] flex flex-col justify-center items-center text-center px-4 py-20">
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="max-w-3xl space-y-8"
            >
                <motion.div variants={itemVariants} className="space-y-4">
                    <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight">
                        Hi, I&apos;m <span className="text-primary">{name}</span>
                    </h1>
                    <h2 className="text-2xl sm:text-3xl text-muted-foreground font-semibold">
                        {title}
                    </h2>
                </motion.div>

                <motion.p variants={itemVariants} className="text-lg sm:text-xl text-muted-foreground/80 max-w-2xl mx-auto">
                    {bio}
                </motion.p>

                <motion.div variants={itemVariants} className="flex flex-wrap justify-center gap-4 pt-4">
                    <Button asChild size="lg" className="rounded-full px-8">
                        <Link href="#projects">View Work</Link>
                    </Button>
                    <Button asChild variant="outline" size="lg" className="rounded-full px-8">
                        <Link href="#contact">Contact Me</Link>
                    </Button>
                </motion.div>

                <motion.div variants={itemVariants} className="flex justify-center gap-6 pt-8">
                    <Link href={socialLinks.github} target="_blank" className="text-muted-foreground hover:text-foreground transition-colors">
                        <Github className="h-6 w-6" />
                        <span className="sr-only">GitHub</span>
                    </Link>
                    <Link href={socialLinks.linkedin} target="_blank" className="text-muted-foreground hover:text-foreground transition-colors">
                        <Linkedin className="h-6 w-6" />
                        <span className="sr-only">LinkedIn</span>
                    </Link>
                    <Link href={`mailto:${socialLinks.email}`} className="text-muted-foreground hover:text-foreground transition-colors">
                        <Mail className="h-6 w-6" />
                        <span className="sr-only">Email</span>
                    </Link>
                </motion.div>
            </motion.div>
        </section>
    );
}
