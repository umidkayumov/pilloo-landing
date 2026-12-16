"use client";

import React from "react";
import { MotionConfig } from "framer-motion";
import { Navbar } from "@/components/sections/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { BentoFeaturesSection } from "@/components/sections/BentoFeaturesSection";
import { AppShowcaseSection } from "@/components/sections/AppShowcaseSection";
import { StoriesCarouselSection } from "@/components/sections/StoriesCarouselSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { PostsSection } from "@/components/sections/PostsSection";
import { ManifestoAndFaqSection } from "@/components/sections/ManifestoAndFaqSection";
import { FooterSection } from "@/components/sections/FooterSection";

export default function HomePage() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#050506] text-white">
        <Navbar />
        <main>
          <HeroSection />
          <BentoFeaturesSection />
          <AppShowcaseSection />
          <StoriesCarouselSection />
          <HowItWorksSection />
          <PostsSection />
          <ManifestoAndFaqSection />
        </main>
        <FooterSection />
      </div>
    </MotionConfig>
  );
}
