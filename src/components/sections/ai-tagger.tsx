"use client";

import React, { useState, useTransition } from "react";
import { suggestPortfolioTags } from "@/ai/flows/ai-suggest-portfolio-tags";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AnimatedOnScroll } from "@/components/animated-on-scroll";
import { Loader2, Sparkles } from "lucide-react";

export function AiTagger() {
  const [description, setDescription] = useState(
    "A responsive e-commerce dashboard built with Next.js, Tailwind CSS, and Chart.js for visualizing sales data. It includes features for order management and customer tracking."
  );
  const [tags, setTags] = useState<string[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [isPending, startTransition] = useTransition();

  const handleSuggestTags = () => {
    if (!description) return;
    startTransition(async () => {
      const result = await suggestPortfolioTags({ projectDescription: description });
      setTags(result.tags);
      setCategories(result.categories);
    });
  };

  return (
    <section id="ai-tagger" className="bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <AnimatedOnScroll>
            <Card className="max-w-4xl mx-auto shadow-lg">
                <CardHeader className="text-center">
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                        <Sparkles className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
                        AI-Powered Content Tagging
                    </CardTitle>
                    <CardDescription className="mt-4 text-lg">
                        Our smart AI analyzes your project description to suggest relevant tags and categories instantly. Try it out below!
                    </CardDescription>
                </CardHeader>
                <CardContent className="p-6">
                    <div className="grid gap-4">
                        <Textarea
                        placeholder="Enter your project description here..."
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        rows={5}
                        className="text-base"
                        />
                        <Button onClick={handleSuggestTags} disabled={isPending || !description}>
                        {isPending ? (
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        ) : (
                            <Sparkles className="mr-2 h-4 w-4" />
                        )}
                        Generate Suggestions
                        </Button>

                        {(tags.length > 0 || categories.length > 0) && (
                        <div className="mt-4 grid gap-4 rounded-lg border bg-background/50 p-4">
                            {categories.length > 0 && (
                            <div>
                                <h4 className="font-headline font-semibold mb-2">Suggested Categories:</h4>
                                <div className="flex flex-wrap gap-2">
                                {categories.map((cat) => (
                                    <Badge key={cat} variant="default">{cat}</Badge>
                                ))}
                                </div>
                            </div>
                            )}
                            {tags.length > 0 && (
                            <div>
                                <h4 className="font-headline font-semibold mb-2">Suggested Tags:</h4>
                                <div className="flex flex-wrap gap-2">
                                {tags.map((tag) => (
                                    <Badge key={tag} variant="secondary">{tag}</Badge>
                                ))}
                                </div>
                            </div>
                            )}
                        </div>
                        )}
                    </div>
                </CardContent>
            </Card>
        </AnimatedOnScroll>
      </div>
    </section>
  );
}
