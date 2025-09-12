"use client";

import { cn } from "@/lib/utils";
import React, { useEffect, useRef, useState } from "react";

interface AnimatedOnScrollProps {
  children: React.ReactNode;
  className?: string;
  animation?: "fade-in" | "slide-in-from-bottom" | "slide-in-from-left" | "slide-in-from-right";
  delay?: number;
  triggerOnce?: boolean;
  as?: React.ElementType;
}

export const AnimatedOnScroll: React.FC<AnimatedOnScrollProps> = ({
  children,
  className,
  animation = "slide-in-from-bottom",
  delay = 0,
  triggerOnce = true,
  as: Tag = 'div',
  ...props
}) => {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (triggerOnce) {
            observer.unobserve(element);
          }
        } else if (!triggerOnce) {
          setInView(false);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [triggerOnce]);

  const animationClasses = {
    "fade-in": "data-[in-view=false]:opacity-0 data-[in-view=true]:opacity-100",
    "slide-in-from-bottom": "data-[in-view=false]:opacity-0 data-[in-view=false]:translate-y-8 data-[in-view=true]:opacity-100 data-[in-view=true]:translate-y-0",
    "slide-in-from-left": "data-[in-view=false]:opacity-0 data-[in-view=false]:-translate-x-8 data-[in-view=true]:opacity-100 data-[in-view=true]:translate-x-0",
    "slide-in-from-right": "data-[in-view=false]:opacity-0 data-[in-view=false]:translate-x-8 data-[in-view=true]:opacity-100 data-[in-view=true]:translate-x-0",
  };
  
  return (
    <Tag
      ref={ref}
      data-in-view={inView}
      style={{ transitionDelay: `${delay}ms` }}
      className={cn(
        "transition-all duration-700 ease-out",
        animationClasses[animation],
        className
      )}
      {...props}
    >
      {children}
    </Tag>
  );
};
