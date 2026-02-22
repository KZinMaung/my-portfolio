import Link from "next/link";
import data from "@/data/portfolio.json";

export function Footer() {
    return (
        <footer className="border-t py-6 md:py-8 mt-16">
            <div className="container mx-auto px-4 flex flex-col items-center justify-between gap-4 md:flex-row">
                <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
                    Built by{" "}
                    <Link href={data.hero.socialLinks.github} target="_blank" rel="noreferrer" className="font-medium underline underline-offset-4">
                        {data.hero.name}
                    </Link>
                    . The source code is available on GitHub.
                </p>
            </div>
        </footer>
    );
}
