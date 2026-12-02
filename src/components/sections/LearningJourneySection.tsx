"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BookOpen, Briefcase, Flame, Rocket } from "lucide-react";

const STEPS = [
  {
    step: "01",
    title: "Learn",
    subtitle: "Months 1–2",
    desc: "Classroom + interactive hybrid sessions on SEO, AI Prompts, Design & Web Funnels.",
    icon: BookOpen,
    color: "bg-[#F97316]",
  },
  {
    step: "02",
    title: "Practice",
    subtitle: "Months 3–4",
    desc: "Deploy live Google Ads, Meta Ads & automation flows using DDIS-sponsored ad budgets.",
    icon: Flame,
    color: "bg-[#7C3AED]",
  },
  {
    step: "03",
    title: "Internship",
    subtitle: "Months 5–6",
    desc: "Work on real Patna & pan-India agency accounts and publish your verified ID Pass portfolio.",
    icon: Rocket,
    color: "bg-[#14B8A6]",
  },
  {
    step: "04",
    title: "Placement",
    subtitle: "Career Launch",
    desc: "1:1 mock interviews, resume branding & direct placement drives with 120+ hiring partners.",
    icon: Briefcase,
    color: "bg-[#16A34A]",
  },
];

export function LearningJourneySection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !containerRef.current) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".journey-step", {
        y: 30,
        opacity: 0,
        duration: 0.65,
        stagger: 0.14,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          once: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-widest text-[#F97316]">
            Your 4-Stage Transformation
          </p>
          <h2 className="mt-2 text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
            Learn &rarr; Practice &rarr; Internship &rarr; Placement
          </h2>
        </div>

        <div className="relative mt-12 grid gap-6 md:grid-cols-4">
          {/* Connector Line (Desktop) */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-11 left-[12%] right-[12%] h-1 rounded-full bg-gradient-to-r from-[#F97316] via-[#7C3AED] to-[#16A34A] opacity-25"
          />

          {STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="journey-step relative rounded-[28px] border border-[#F1E4D6] bg-white p-6 soft-shadow"
              >
                <div className="flex items-center justify-between">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow ${item.color}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-stat text-2xl font-extrabold text-[#F1E4D6]">
                    {item.step}
                  </span>
                </div>
                <p className="mt-4 text-xs font-bold uppercase tracking-wider text-[#F97316]">
                  {item.subtitle}
                </p>
                <h3 className="mt-1 text-xl font-extrabold text-[#0F172A]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
