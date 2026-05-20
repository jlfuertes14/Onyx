"use client";

import React from "react";
import { useThemeStore, Block } from "@/lib/theme/store";
import { useDynamicFont } from "@/lib/theme/utils";
import GenericTemplate from "@/components/templates/GenericTemplate";
import PortfolioTemplate from "@/components/templates/PortfolioTemplate";
import SaaSTemplate from "@/components/templates/SaaSTemplate";
import EcommerceTemplate from "@/components/templates/EcommerceTemplate";
import AgencyTemplate from "@/components/templates/AgencyTemplate";
import StartupTemplate from "@/components/templates/StartupTemplate";
import EditorialTemplate from "@/components/templates/EditorialTemplate";
import RestaurantTemplate from "@/components/templates/RestaurantTemplate";
import RealEstateTemplate from "@/components/templates/RealEstateTemplate";
import EventTemplate from "@/components/templates/EventTemplate";
import EducationTemplate from "@/components/templates/EducationTemplate";
import HealthcareTemplate from "@/components/templates/HealthcareTemplate";
import NonProfitTemplate from "@/components/templates/NonProfitTemplate";
import PhotographyTemplate from "@/components/templates/PhotographyTemplate";
import LegalTemplate from "@/components/templates/LegalTemplate";
import CommunityTemplate from "@/components/templates/CommunityTemplate";
import DocsTemplate from "@/components/templates/DocsTemplate";
import ProductLaunchTemplate from "@/components/templates/ProductLaunchTemplate";
import MusicTemplate from "@/components/templates/MusicTemplate";

import NavMinimal from "@/components/blocks/NavMinimal";
import HeroCinematic from "@/components/blocks/HeroCinematic";
import BentoGrid from "@/components/blocks/BentoGrid";
import TextStatement from "@/components/blocks/TextStatement";
import FooterMinimal from "@/components/blocks/FooterMinimal";
import ProductGallery from "@/components/blocks/ProductGallery";
import PricingTable from "@/components/blocks/PricingTable";
import FeatureShowcase from "@/components/blocks/FeatureShowcase";
import MetricDisplay from "@/components/blocks/MetricDisplay";
import ContactSection from "@/components/blocks/ContactSection";

function renderBlock(block: Block, theme: any, index: number) {
  switch (block.type) {
    case "NavMinimal":
      return <NavMinimal key={block.id || index} theme={theme} content={block.content} />;
    case "HeroCinematic":
      return <HeroCinematic key={block.id || index} theme={theme} content={block.content} />;
    case "BentoGrid":
      return <BentoGrid key={block.id || index} theme={theme} content={block.content} />;
    case "TextStatement":
      return <TextStatement key={block.id || index} theme={theme} content={block.content} />;
    case "ProductGallery":
      return <ProductGallery key={block.id || index} theme={theme} content={block.content} />;
    case "PricingTable":
      return <PricingTable key={block.id || index} theme={theme} content={block.content} />;
    case "FeatureShowcase":
      return <FeatureShowcase key={block.id || index} theme={theme} content={block.content} />;
    case "MetricDisplay":
      return <MetricDisplay key={block.id || index} theme={theme} content={block.content} />;
    case "ContactSection":
      return <ContactSection key={block.id || index} theme={theme} content={block.content} />;
    case "FooterMinimal":
      return <FooterMinimal key={block.id || index} theme={theme} content={block.content} />;
    default:
      return null;
  }
}

export default function ThemeShowcase() {
  const { theme, currentPage } = useThemeStore();

  useDynamicFont(
    theme?.typography.headingFont ?? "",
    theme?.typography.bodyFont ?? ""
  );

  if (!theme) return null;

  if (theme.layout?.template === "custom" && theme.pages) {
    // Normalize page keys to lowercase to match the NavMinimal lowercased links
    const normalizedPages = Object.fromEntries(
      Object.entries(theme.pages).map(([k, v]) => [k.toLowerCase(), v])
    );
    
    // If we have a custom block layout, render the blocks for the current page
    // Fallback to "home", or the first available page key
    const pageBlocks = normalizedPages[currentPage] || normalizedPages["home"] || Object.values(theme.pages)[0] || [];
    
    const filteredBlocks = pageBlocks.filter(block => 
      currentPage !== "home" || 
      ((block.type as string) !== "BentoGrid" && (block.type as string) !== "bento" && (block.type as string) !== "Bento")
    );

    return (
      <div style={{ backgroundColor: theme.colors.background, minHeight: "100vh" }}>
        {filteredBlocks.length > 0 ? (
          filteredBlocks.map((block, index) => renderBlock(block, theme, index))
        ) : (
          currentPage === "home" ? (
            <div className="px-8 py-32 text-center" style={{ color: theme.colors.foreground }}>
              <div className="max-w-2xl mx-auto">
                <h2 className="text-3xl font-black mb-4" style={{ fontFamily: theme.typography.headingFont }}>Welcome to {theme.name}</h2>
                <p className="text-sm leading-relaxed" style={{ color: theme.colors.foreground, opacity: 0.6, fontFamily: theme.typography.bodyFont }}>{theme.content.hero.subheadline}</p>
              </div>
            </div>
          ) : null
        )}
      </div>
    );
  }

  switch (theme.layout?.template) {
    case "portfolio":
      return <PortfolioTemplate theme={theme} />;
    case "saas":
      return <SaaSTemplate theme={theme} />;
    case "ecommerce":
      return <EcommerceTemplate theme={theme} />;
    case "agency":
      return <AgencyTemplate theme={theme} />;
    case "startup":
      return <StartupTemplate theme={theme} />;
    case "editorial":
      return <EditorialTemplate theme={theme} />;
    case "restaurant":
      return <RestaurantTemplate theme={theme} />;
    case "realestate":
      return <RealEstateTemplate theme={theme} />;
    case "event":
      return <EventTemplate theme={theme} />;
    case "education":
      return <EducationTemplate theme={theme} />;
    case "healthcare":
      return <HealthcareTemplate theme={theme} />;
    case "nonprofit":
      return <NonProfitTemplate theme={theme} />;
    case "photography":
      return <PhotographyTemplate theme={theme} />;
    case "legal":
      return <LegalTemplate theme={theme} />;
    case "community":
      return <CommunityTemplate theme={theme} />;
    case "docs":
      return <DocsTemplate theme={theme} />;
    case "productlaunch":
      return <ProductLaunchTemplate theme={theme} />;
    case "music":
      return <MusicTemplate theme={theme} />;
    default:
      return <GenericTemplate theme={theme} />;
  }
}
