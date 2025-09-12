import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Code, Brush, Bot } from "lucide-react";
import { AnimatedOnScroll } from "@/components/animated-on-scroll";

const services = [
  {
    icon: <Code className="h-10 w-10 text-accent" />,
    title: "Web Development",
    description: "Building robust, scalable, and high-performance web applications tailored to your business needs. From marketing sites to complex enterprise platforms.",
  },
  {
    icon: <Brush className="h-10 w-10 text-accent" />,
    title: "UI/UX Design",
    description: "Creating intuitive, beautiful, and user-centric designs that not only look good but also provide a seamless user experience and drive engagement.",
  },
  {
    icon: <Bot className="h-10 w-10 text-accent" />,
    title: "AI Integration",
    description: "Leveraging the power of artificial intelligence to build smarter applications, automate processes, and unlock data-driven insights for your business.",
  },
];

export function Services() {
  return (
    <section id="services" className="bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <AnimatedOnScroll>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
              Our Expertise
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              We deliver end-to-end digital solutions, combining cutting-edge
              technology with creative design to solve your most complex challenges.
            </p>
          </div>
        </AnimatedOnScroll>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <AnimatedOnScroll key={service.title} delay={index * 150}>
                <Card className="h-full transform-gpu overflow-hidden rounded-lg border-transparent shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:border-accent">
                    <CardHeader className="p-8">
                        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-accent/10">
                            {service.icon}
                        </div>
                        <CardTitle className="font-headline text-xl font-bold">
                            {service.title}
                        </CardTitle>
                        <CardDescription className="pt-2 text-base text-muted-foreground">
                            {service.description}
                        </CardDescription>
                    </CardHeader>
                </Card>
            </AnimatedOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
