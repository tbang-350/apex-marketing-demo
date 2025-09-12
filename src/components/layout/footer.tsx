import Link from "next/link";
import { Mountain, Twitter, Linkedin, Github } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-secondary">
      <div className="container mx-auto px-4 py-12 md:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="flex flex-col items-start gap-4">
            <Link href="/" className="flex items-center gap-2 font-headline text-2xl font-bold">
                <Mountain className="h-7 w-7 text-primary" />
                <span>Apex Digital</span>
            </Link>
            <p className="max-w-xs text-muted-foreground">
              Drive. Innovate. Excel. We build digital experiences that matter.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-2">
            <div className="flex flex-col gap-4">
              <h3 className="font-headline font-semibold">Quick Links</h3>
              <Link href="#services" className="text-muted-foreground hover:text-primary">Services</Link>
              <Link href="#portfolio" className="text-muted-foreground hover:text-primary">Portfolio</Link>
              <Link href="#about" className="text-muted-foreground hover:text-primary">About Us</Link>
            </div>
            <div className="flex flex-col gap-4">
              <h3 className="font-headline font-semibold">Contact</h3>
              <Link href="#contact" className="text-muted-foreground hover:text-primary">Contact Form</Link>
              <a href="mailto:hello@apexdigital.dev" className="text-muted-foreground hover:text-primary">hello@apexdigital.dev</a>
            </div>
            <div className="flex flex-col gap-4">
              <h3 className="font-headline font-semibold">Follow Us</h3>
              <div className="flex gap-4">
                <Link href="#" aria-label="Twitter">
                  <Twitter className="h-6 w-6 text-muted-foreground hover:text-primary" />
                </Link>
                <Link href="#" aria-label="LinkedIn">
                  <Linkedin className="h-6 w-6 text-muted-foreground hover:text-primary" />
                </Link>
                <Link href="#" aria-label="GitHub">
                  <Github className="h-6 w-6 text-muted-foreground hover:text-primary" />
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Apex Digital. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
