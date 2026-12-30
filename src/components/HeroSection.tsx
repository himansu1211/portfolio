"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, FileText, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { FloatingTechBackground } from "@/components/FloatingTechBackground";
import { PROFILE } from "@/data/profile";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#111318] text-white"
    >
      <FloatingTechBackground variant="hero" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-12 lg:gap-10 lg:py-28">
        {/* Left column: primary text, roles, CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <div className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-xl border border-white/15 bg-[#191C23] px-3.5 py-1.5 text-xs font-medium text-[#C8CDD8] sm:rounded-full">
            <span className="h-2 w-2 rounded-full bg-[#647FEA]" aria-hidden="true" />
            <span>Open to internships &amp; freelance projects</span>
            <span className="text-white/25">·</span>
            <span className="inline-flex items-center gap-1 text-[#A1A6B3]">
              <MapPin className="h-3 w-3" />
              {PROFILE.location}
            </span>
          </div>

          <h1 className="mt-6 font-heading text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
            {PROFILE.name}
          </h1>

          <p className="mt-3 font-heading text-xl font-medium text-[#647FEA] sm:text-2xl">
            {PROFILE.headline}
          </p>

          <p className="mt-2 text-sm text-[#A1A6B3]">
            {PROFILE.secondaryTitles.join(" · ")}
          </p>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#C8CDD8] sm:text-lg">
            {PROFILE.heroSummary}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-[#647FEA] px-5 py-3 text-sm font-medium text-white shadow-sm transition-colors hover:bg-[#526de0]"
            >
              Explore Projects
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-[#191C23] px-5 py-3 text-sm font-medium text-white transition-colors hover:border-[#8974C9] hover:bg-[#191C23]/80"
            >
              Get in Touch
            </Link>

            <Link
              href="/resume"
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-4 py-3 text-sm font-medium text-[#C8CDD8] transition-colors hover:border-white/25 hover:text-white"
            >
              <FileText className="h-4 w-4" />
              Resume
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-white/10 pt-6 text-sm text-[#A1A6B3]">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-white"
            >
              <Github className="h-4 w-4 text-[#647FEA]" />
              github.com/{PROFILE.githubHandle}
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-white"
            >
              <Linkedin className="h-4 w-4 text-[#647FEA]" />
              LinkedIn
            </a>
            <a
              href={PROFILE.mailto}
              className="inline-flex items-center gap-2 transition-colors hover:text-white"
            >
              <Mail className="h-4 w-4 text-[#8974C9]" />
              {PROFILE.email}
            </a>
          </div>
        </motion.div>

        {/* Right column: single approved 4:5 portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto w-full max-w-[360px] lg:col-span-5 lg:max-w-[400px] lg:justify-self-end"
        >
          <div className="relative rounded-2xl border border-white/15 bg-[#191C23] p-2.5 shadow-2xl">
            <div
              className="pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-br from-[#647FEA]/25 via-transparent to-[#8974C9]/25 opacity-60"
              aria-hidden="true"
            />
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#111318]">
              <Image
                src={PROFILE.portrait.src}
                alt={PROFILE.portrait.alt}
                fill
                priority
                sizes="(max-width: 1024px) 360px, 400px"
                className="object-cover object-[50%_15%]"
              />
            </div>
            <div className="relative mt-2.5 flex items-center justify-between px-1.5 pb-0.5 text-xs text-[#A1A6B3]">
              <span>B.Tech CSE (AI-ML) · Batch of &apos;30</span>
              <span className="font-mono text-[#647FEA]">Quad AI · BLR</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
