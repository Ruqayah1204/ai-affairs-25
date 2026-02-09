"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

interface TimelineEvent {
  year: number;
  title: string;
  image: string
  description: string;
}
const events: TimelineEvent[] = [
  {
    year: 2015,
    title: "Under the Tree",
    image: "/images/bride.jpg",
    description:
      "Our story began in secondary school. Through a close friend, he asked to see me after school. Under the tree by the school bell, he spoke with certainty — not asking me to be his girlfriend, but his wife. It sounded bold, almost funny — but he meant every word.",
  },
  {
    year: 2018,
    title: "Seasons of Patience",
    image: "/images/bride.jpg",
    description:
      "Years passed, yet he remained constant. From choosing my tutorial just to see me, to patiently waiting through my hesitation, distance, and even our breakups — his love never faded. Between 2018 and 2020, we grew through seasons of long distance, when time and space rarely allowed us to be together.",
  },
  {
    year: 2025,
    title: "The Aqd Nikkah",
    image: "/images/ring-.png",
    description:
      "We solemnized our blessed Aqd Nikkah and fulfilled the Islamic rites. Patience carried us, and love stayed. Alhamdulillah — all praise is to Allah.",
  },
  {
    year: 2026,
    title: "Our Wedding Day",
    image: "/images/bride.jpg",
    description:
      "Today, with grateful hearts, we prepare for the final step of our journey together. We celebrate our love surrounded by family and friends.",
  },
];

export function TimelineSection() {
    const [visibleItems, setVisibleItems] = useState<number[]>([]);
    const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        const observers = itemRefs.current.map((ref, index) => {
        if (!ref) return null;
            const observer = new IntersectionObserver(
                ([entry]) => {
                if (entry.isIntersecting) {
                    setVisibleItems((prev) => [...new Set([...prev, index])]);
                }
                },
                { threshold: 0.5 },
            );
            observer.observe(ref);
            return observer;
        });

        return () => {
            observers.forEach((observer) => observer?.disconnect());
        };
    }, []);

  return (
    <section className="py-20 px-4 bg-linear-to-b from-[#f7e9ce5b] via-40% to-white">
        <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
                <h2 className="font-playfair text-5xl md:text-6xl text-primary font-light mb-4">
                    Our Love Story
                </h2>
                <p className="font-montserrat text-muted-foreground text-lg">
                    From first meeting to forever
                </p>
            </div>

            <div className="relative">
                {/* Timeline line - hidden on mobile */}
                <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-linear-to-b from-accent via-primary to-secondary opacity-40" />

                {/* Timeline items */}
                <div className="space-y-12">
                    {events.map((event, index) => (
                        <div
                            key={index}
                            ref={(el) => {
                            itemRefs.current[index] = el;
                            }}
                            className={`relative transition-all duration-700 ${
                            visibleItems.includes(index)
                                ? "opacity-100 translate-y-0"
                                : "opacity-0 translate-y-8"
                            }`}
                        >
                            {/* Mobile layout - stacked */}
                            <div className="md:hidden">
                                <div className="flex gap-4">
                                    {/* Love symbol */}
                                    <div className="flex justify-center">
                                        <div className="text-muted-foreground text-3xl font-light leading-none mt-1 ">
                                            ♡
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div className="flex-1">
                                        <div className="w-full aspect-video relative overflow-hidden rounded mb-4">
                                            <Image
                                                src={event.image}
                                                fill
                                                className="object-cover object-top scale-110 hover:scale-100 transition-transform duration-300"
                                                alt="the bride picture"
                                            />
                                        </div>
                                        <div className="bg-card border border-border/50 rounded-lg p-5 hover:border-accent/50 transition-colors">
                                            <span className="font-playfair text-2xl text-muted-foreground/80 font-light">
                                                {event.year}
                                            </span>
                                            <h3 className="font-playfair text-xl text-primary font-light mt-2 mb-3">
                                                {event.title}
                                            </h3>
                                            <p className="font-montserrat text-muted-foreground text-sm leading-relaxed">
                                                {event.description}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Desktop layout - alternating */}
                            <div className="hidden md:block">
                                <div
                                    className={`flex gap-8 ${index % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}
                                >
                                    {/* Content */}
                                    <div className="flex-1">
                                        <div className="w-full h-64 relative overflow-hidden rounded mb-4">
                                            <Image
                                                src={event.image}
                                                fill
                                                className="object-cover object-top scale-110 hover:scale-100 transition-transform duration-300"
                                                alt="the bride picture"
                                            />
                                        </div>
                                        <div className="bg-card border border-border/50 rounded-lg p-6 hover:border-accent/50 transition-colors">
                                            <span className="font-playfair text-3xl text-muted-foreground/80 font-light">
                                                {event.year}
                                            </span>
                                            <h3 className="font-playfair text-2xl text-primary font-light mt-2 mb-3">
                                                {event.title}
                                            </h3>
                                            <p className="font-montserrat text-muted-foreground leading-relaxed">
                                                {event.description}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Center love symbol */}
                                    <div className="flex justify-center">
                                        <div className="text-accent text-4xl font-light leading-none mt-6 ring-4 ring-muted-foreground relative z-10 bg-muted-foreground rounded-full w-12 h-12 flex items-center justify-center">
                                            ♡
                                        </div>
                                    </div>

                                    {/* Spacer */}
                                    <div className="flex-1" />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </section>
  );
}
