"use client";

import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Star } from "lucide-react";
import { AnimatedOnScroll } from "@/components/animated-on-scroll";
import Autoplay from "embla-carousel-autoplay";

const testimonials = [
  { id: "testimonial-1", name: "Sarah Johnson", role: "CEO, Innovate Inc.", quote: "Apex Digital transformed our online presence. Their attention to detail and creative solutions are second to none. Our engagement has skyrocketed!", rating: 5 },
  { id: "testimonial-2", name: "Michael Chen", role: "Marketing Director, TechCorp", quote: "The team at Apex is incredibly talented and professional. They delivered our project on time and exceeded all our expectations. Highly recommended!", rating: 5 },
  { id: "testimonial-3", name: "David Lee", role: "Founder, StartupX", quote: "Working with Apex Digital was a game-changer for our startup. Their AI-powered analytics tool has given us invaluable insights into our market.", rating: 5 },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <AnimatedOnScroll>
            <div className="mx-auto max-w-3xl text-center">
                <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
                What Our Clients Say
                </h2>
                <p className="mt-4 text-lg text-muted-foreground">
                We're honored to have worked with amazing clients. Here's what they
                think about our partnership.
                </p>
            </div>
        </AnimatedOnScroll>

        <AnimatedOnScroll delay={200}>
            <Carousel
                opts={{
                align: "start",
                loop: true,
                }}
                plugins={[
                    Autoplay({
                      delay: 5000,
                    }),
                ]}
                className="mx-auto mt-12 w-full max-w-4xl"
            >
                <CarouselContent>
                {testimonials.map((testimonial) => {
                    const imageData = PlaceHolderImages.find(img => img.id === testimonial.id);
                    return (
                    <CarouselItem key={testimonial.name} className="md:basis-1/2 lg:basis-1/3">
                        <div className="p-1">
                            <Card className="flex h-full flex-col justify-between rounded-lg shadow-lg">
                                <CardContent className="flex flex-col items-center p-6 text-center">
                                    {imageData && (
                                        <Image
                                        src={imageData.imageUrl}
                                        alt={testimonial.name}
                                        width={80}
                                        height={80}
                                        className="mb-4 rounded-full"
                                        data-ai-hint={imageData.imageHint}
                                        />
                                    )}
                                    <p className="italic text-muted-foreground">"{testimonial.quote}"</p>
                                    <div className="mt-4">
                                        <h3 className="font-headline font-semibold">{testimonial.name}</h3>
                                        <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                                    </div>
                                    <div className="mt-4 flex items-center">
                                        {Array(testimonial.rating).fill(0).map((_, i) => (
                                            <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </CarouselItem>
                    );
                })}
                </CarouselContent>
                <CarouselPrevious className="hidden sm:flex" />
                <CarouselNext className="hidden sm:flex" />
            </Carousel>
        </AnimatedOnScroll>
      </div>
    </section>
  );
}
