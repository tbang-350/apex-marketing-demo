"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { useEffect, useRef } from "react";
import { submitContactForm } from "@/app/actions/contact";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { CheckCircle, Loader2, Send } from "lucide-react";
import { AnimatedOnScroll } from "../animated-on-scroll";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? (
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
      ) : (
        <Send className="mr-2 h-4 w-4" />
      )}
      Send Message
    </Button>
  );
}

export function Contact() {
  const initialState = { message: null, errors: {}, success: false };
  const [state, dispatch] = useActionState(submitContactForm, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.success) {
      toast({
        title: "Message Sent!",
        description: state.message,
        action: <CheckCircle className="text-green-500" />,
      });
      formRef.current?.reset();
    } else if (state.message && state.errors) {
      toast({
        variant: "destructive",
        title: "Uh oh! Something went wrong.",
        description: state.message,
      });
    }
  }, [state, toast]);

  return (
    <section id="contact" className="bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <AnimatedOnScroll>
          <Card className="mx-auto max-w-2xl shadow-lg">
            <CardHeader className="text-center">
              <CardTitle className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
                Get In Touch
              </CardTitle>
              <CardDescription className="mt-4 text-lg">
                Have a project in mind? We'd love to hear about it.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form ref={formRef} action={dispatch} className="space-y-6">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" name="name" placeholder="Your Name" />
                    <div className="h-4 text-sm font-medium text-destructive">
                      {state.errors?.name && state.errors.name[0]}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" name="email" type="email" placeholder="your@email.com" />
                     <div className="h-4 text-sm font-medium text-destructive">
                      {state.errors?.email && state.errors.email[0]}
                     </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="subject">Subject</Label>
                  <Input id="subject" name="subject" placeholder="Project Idea" />
                  <div className="h-4 text-sm font-medium text-destructive">
                    {state.errors?.subject && state.errors.subject[0]}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" name="message" placeholder="Tell us about your project..." rows={5} />
                  <div className="h-4 text-sm font-medium text-destructive">
                    {state.errors?.message && state.errors.message[0]}
                  </div>
                </div>
                <SubmitButton />
              </form>
            </CardContent>
          </Card>
        </AnimatedOnScroll>
      </div>
    </section>
  );
}
