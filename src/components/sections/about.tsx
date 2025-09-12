import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { AnimatedOnScroll } from "@/components/animated-on-scroll";
import { Briefcase, Flag, Rocket } from "lucide-react";

const timelineEvents = [
  { year: "2018", title: "The Genesis", description: "Apex Digital was founded with a mission to build beautiful, effective digital products.", icon: <Flag className="h-5 w-5 text-white" /> },
  { year: "2020", title: "First Major Project", description: "Landed our first enterprise-level client, building a scalable e-commerce platform.", icon: <Briefcase className="h-5 w-5 text-white" /> },
  { year: "2023", title: "Expanding Horizons", description: "Introduced AI integration services, pushing the boundaries of what's possible on the web.", icon: <Rocket className="h-5 w-5 text-white" /> },
];

const teamMembers = [
  { id: "team-1", name: "Jane Doe", role: "Founder & CEO" },
  { id: "team-2", name: "John Smith", role: "Lead Designer" },
  { id: "team-3", name: "Alex Ray", role: "Lead Engineer" },
];

export function About() {
  return (
    <section id="about" className="bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <AnimatedOnScroll>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
              The Story of Apex
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Driven by passion and innovation, we've grown from a small startup to a leading digital agency.
            </p>
          </div>
        </AnimatedOnScroll>

        <div className="relative mt-16">
          <div className="absolute left-1/2 top-0 h-full w-0.5 -translate-x-1/2 bg-border"></div>
          {timelineEvents.map((event, index) => (
            <div key={event.year} className="relative mb-12">
              <AnimatedOnScroll as="div" className={`w-full flex ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
                <div className={`relative w-full md:w-5/12 ${index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'}`}>
                  <Card className="p-6 shadow-lg">
                    <p className="text-sm font-semibold text-accent">{event.year}</p>
                    <h3 className="font-headline text-xl font-bold mt-1">{event.title}</h3>
                    <p className="mt-2 text-muted-foreground">{event.description}</p>
                  </Card>
                </div>
              </AnimatedOnScroll>
              <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary">
                  {event.icon}
              </div>
            </div>
          ))}
        </div>

        <AnimatedOnScroll as="div" className="mt-24 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            Meet the Innovators
          </h2>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
            Our team is a blend of creative designers, sharp-witted engineers, and visionary leaders.
          </p>
        </AnimatedOnScroll>

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {teamMembers.map((member, index) => {
            const imageData = PlaceHolderImages.find(img => img.id === member.id);
            return (
              <AnimatedOnScroll key={member.name} delay={index * 150}>
                <Card className="group overflow-hidden text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
                  {imageData && (
                    <Image
                      src={imageData.imageUrl}
                      alt={member.name}
                      width={400}
                      height={400}
                      className="w-full object-cover"
                      data-ai-hint={imageData.imageHint}
                    />
                  )}
                  <CardContent className="p-6">
                    <h3 className="font-headline text-xl font-bold">{member.name}</h3>
                    <p className="text-accent font-semibold">{member.role}</p>
                  </CardContent>
                </Card>
              </AnimatedOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
