"use client";

import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "@/components/ui/button";
import { ArrowDown, PlayCircle, Rocket } from "lucide-react";
import Link from "next/link";

const heroVideoData = PlaceHolderImages.find(img => img.id === 'hero-video');

export function Hero() {
  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden p-0">
      <div className="absolute inset-0 z-0 ken-burns">
        {heroVideoData && (
          <video
            className="h-full w-full object-cover"
            src={heroVideoData.imageUrl}
            autoPlay
            loop
            muted
            playsInline
            data-ai-hint={heroVideoData.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-primary/70"></div>
      </div>
      <div className="container relative z-10 flex h-full flex-col items-center justify-center text-center text-primary-foreground">
        <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
          Drive. Innovate. Excel.
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-primary-foreground/80 md:text-xl">
          We craft world-class digital experiences and AI-powered solutions that
          propel your business into the future.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="#contact" onClick={(e) => handleScrollTo(e, '#contact')}>
              <Rocket className="mr-2 h-5 w-5" />
              Get Started
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-transparent hover:border-primary-foreground/70 hover:text-primary-foreground/70">
            <Link href="#portfolio" onClick={(e) => handleScrollTo(e, '#portfolio')}>
              <PlayCircle className="mr-2 h-5 w-5" />
              Our Work
            </Link>
          </Button>
        </div>
      </div>
      <Link
        href="#services"
        onClick={(e) => handleScrollTo(e, '#services')}
        className="absolute bottom-10 left-1/2 z-20 -translate-x-1/2 cursor-pointer"
        aria-label="Scroll to next section"
      >
        <ArrowDown className="h-8 w-8 text-primary-foreground scroll-down-arrow" />
      </Link>
    </section>
  );
}
