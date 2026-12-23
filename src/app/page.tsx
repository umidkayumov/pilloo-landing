"use client";

import React from "react";
import { MotionConfig } from "framer-motion";
import { Navbar } from "@/components/sections/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { BentoFeaturesSection } from "@/components/sections/BentoFeaturesSection";
import { AppShowcaseSection } from "@/components/sections/AppShowcaseSection";
import { SampleStacksSection } from "@/components/sections/SampleStacksSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { PrivacyAndSourcesSection } from "@/components/sections/PrivacyAndSourcesSection";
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
          <SampleStacksSection />
          <HowItWorksSection />
          <PricingSection />
          <PrivacyAndSourcesSection />
          <PostsSection />
          <ManifestoAndFaqSection />
        </main>
        <FooterSection />
      </div>
    </MotionConfig>
  );
}
