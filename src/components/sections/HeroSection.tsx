"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Briefcase,
  CheckCircle2,
  Download,
  MapPin,
  Sparkles,
  Star,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MagneticButton } from "@/components/animations/MagneticButton";

export function HeroSection({ onOpenBrochure }: { onOpenBrochure?: () => void }) {
  return (
    <section className="relative overflow-hidden mesh-gradient grain-bg pt-10 pb-16 sm:pt-14 sm:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Copy */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="flex flex-wrap items-center gap-2.5"
            >
              <Badge variant="default">
                <MapPin className="h-3.5 w-3.5" /> Chitragupta Nagar, Patna • Classroom + Live
              </Badge>
              <Badge variant="violet">
                <Sparkles className="h-3.5 w-3.5" /> AI-First 2026 Curriculum
              </Badge>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="mt-5 text-4xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl lg:text-[54px] lg:leading-[1.08]"
            >
              Best <span className="text-[#0057E7]">AI &amp; Digital Marketing</span> Course in Patna
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="mt-5 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg"
            >
              At <strong className="text-[#0F172A]">Digital Developer Infinite Solution Academy (DDIS)</strong>,{" "}
              <em>Learn • Develop • Grow</em> across Digital Marketing, Web Development, Graphic Designing,
              Video Editing &amp; Content Creation with{" "}
              <strong className="text-[#0F172A]">live ad-budget projects</strong>,{" "}
              <strong className="text-[#0F172A]">internship</strong>, and{" "}
              <strong className="text-[#0F172A]">100% placement support</strong>.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <MagneticButton>
                <Link href="/book-demo">
                  <Button size="lg">
                    Book Free Demo Class <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </MagneticButton>

              {onOpenBrochure ? (
                <Button size="lg" variant="outline" onClick={onOpenBrochure}>
                  <Download className="h-4 w-4 text-[#0057E7]" /> Download Brochure
                </Button>
              ) : (
                <Link href="/courses">
                  <Button size="lg" variant="outline">
                    <Download className="h-4 w-4 text-[#0057E7]" /> Explore Syllabus
                  </Button>
                </Link>
              )}
            </motion.div>

            {/* Trust bullets */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.34 }}
              className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold text-[#475569]"
            >
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#16A34A]" /> ₹50,000 Live Ad Budget Lab
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#16A34A]" /> 12+ Global Certifications
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Star className="h-4 w-4 fill-[#F59E0B] text-[#F59E0B]" /> 4.9/5 (480+ Google Reviews)
              </span>
            </motion.div>
          </div>

          {/* Right Floating Interactive Visual Cluster */}
          <div className="relative lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="relative rounded-[32px] border border-[#D9E5F7] bg-white p-5 elevated-shadow"
            >
              <div className="overflow-hidden rounded-[24px]">
                <Image
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=900&h=700&fit=crop"
                  alt="Students learning AI and digital marketing at DDIS Academy Patna"
                  width={900}
                  height={700}
                  priority
                  className="h-72 sm:h-80 w-full object-cover"
                />
              </div>

              {/* Floating Stat Chips */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-5 -left-4 rounded-2xl border border-[#D9E5F7] bg-white px-4 py-3 soft-shadow"
              >
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EAF2FF] text-[#0057E7]">
                    <Users className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-stat text-lg font-extrabold text-[#0F172A]">2,850+</p>
                    <p className="text-[11px] font-medium text-[#64748B]">Students Trained</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-5 -right-3 rounded-2xl border border-[#D9E5F7] bg-white px-4 py-3 soft-shadow"
              >
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#16A34A]/15 text-[#16A34A]">
                    <Briefcase className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-stat text-lg font-extrabold text-[#0F172A]">450+ Placed</p>
                    <p className="text-[11px] font-medium text-[#64748B]">120+ Hiring Partners</p>
                  </div>
                </div>
              </motion.div>

              <div className="mt-4 flex items-center justify-between rounded-2xl bg-[#F8FAFF] border border-[#D9E5F7] px-4 py-3">
                <div className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-[#1D4ED8]" />
                  <span className="text-xs font-bold text-[#0F172A]">
                    Next Patna Batch Starts Monday
                  </span>
                </div>
                <span className="font-stat rounded-full bg-[#0057E7] px-2.5 py-1 text-[11px] font-bold text-white">
                  4 Seats Left
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
