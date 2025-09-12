import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ArrowRight, ExternalLink } from "lucide-react";
import { AnimatedOnScroll } from "@/components/animated-on-scroll";
import { Badge } from "@/components/ui/badge";

const projects = [
  { id: "portfolio-1", title: "Project Alpha", category: "Web Application", description: "A comprehensive dashboard for enterprise resource planning, featuring real-time data analytics and a modular interface.", tags: ["React", "Node.js", "Data Viz"] },
  { id: "portfolio-2", title: "Project Beta", category: "Mobile App", description: "A cross-platform social networking app designed to connect local communities through events and activities.", tags: ["Flutter", "Firebase", "Social"] },
  { id: "portfolio-3", title: "Project Gamma", category: "E-Commerce", description: "A bespoke e-commerce platform for a luxury fashion brand, with a focus on high-quality visuals and a seamless checkout experience.", tags: ["Shopify", "UI/UX", "Fashion"] },
  { id: "portfolio-4", title: "Project Delta", category: "Branding", description: "Complete brand identity overhaul for a tech startup, including logo design, style guides, and marketing collateral.", tags: ["Branding", "Graphic Design"] },
  { id: "portfolio-5", title: "Project Epsilon", category: "Data Science", description: "An interactive data visualization tool that helps researchers explore complex scientific datasets.", tags: ["D3.js", "Python", "Big Data"] },
  { id: "portfolio-6", title: "Project Zeta", category: "UX Research", description: "An immersive virtual reality experience for architectural visualization, allowing clients to walk through buildings before they are built.", tags: ["Unreal Engine", "VR", "3D"] },
];

const parallaxBg = PlaceHolderImages.find(img => img.id === 'parallax-bg');

export function Portfolio() {
  return (
    <section id="portfolio" className="bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <AnimatedOnScroll>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
              Our Work
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              We're proud of the work we do. Here’s a selection of projects that
              showcase our skills and creativity.
            </p>
          </div>
        </AnimatedOnScroll>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => {
            const imageData = PlaceHolderImages.find(img => img.id === project.id);
            return (
              <AnimatedOnScroll key={project.id} delay={index * 100}>
                <Dialog>
                  <DialogTrigger asChild>
                    <Card className="group relative h-full cursor-pointer overflow-hidden rounded-lg shadow-lg transition-all duration-300 hover:shadow-2xl">
                      {imageData && (
                        <Image
                          src={imageData.imageUrl}
                          alt={project.title}
                          width={600}
                          height={400}
                          className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          data-ai-hint={imageData.imageHint}
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                      <CardContent className="absolute bottom-0 w-full p-6 text-white">
                        <h3 className="font-headline text-2xl font-bold">{project.title}</h3>
                        <p className="text-sm text-white/80">{project.category}</p>
                        <div className="mt-4 flex items-center text-sm font-semibold text-accent">
                          View Project <ArrowRight className="ml-2 h-4 w-4" />
                        </div>
                      </CardContent>
                    </Card>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl">
                    <DialogHeader>
                      <DialogTitle className="font-headline text-3xl">{project.title}</DialogTitle>
                      <DialogDescription className="text-base">{project.category}</DialogDescription>
                    </DialogHeader>
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                        {imageData && (
                            <Image
                                src={imageData.imageUrl}
                                alt={project.title}
                                width={800}
                                height={600}
                                className="rounded-lg object-cover"
                                data-ai-hint={imageData.imageHint}
                            />
                        )}
                        <div className="flex flex-col">
                            <p className="text-muted-foreground">{project.description}</p>
                            <div className="mt-4 flex flex-wrap gap-2">
                                {project.tags.map(tag => <Badge key={tag} variant="secondary">{tag}</Badge>)}
                            </div>
                            <Button className="mt-auto self-start" asChild>
                                <a href="#" target="_blank" rel="noopener noreferrer">
                                    Visit Website <ExternalLink className="ml-2 h-4 w-4" />
                                </a>
                            </Button>
                        </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </AnimatedOnScroll>
            );
          })}
        </div>
      </div>
       {parallaxBg && (
        <div className="mt-24 h-[400px] w-full bg-cover bg-fixed bg-center" style={{ backgroundImage: `url(${parallaxBg.imageUrl})` }} data-ai-hint={parallaxBg.imageHint}>
            <div className="flex h-full w-full items-center justify-center bg-primary/70">
                <AnimatedOnScroll>
                    <h3 className="text-center font-headline text-3xl font-bold text-primary-foreground sm:text-4xl">
                        Let's build your next big idea.
                    </h3>
                </AnimatedOnScroll>
            </div>
        </div>
      )}
    </section>
  );
}
