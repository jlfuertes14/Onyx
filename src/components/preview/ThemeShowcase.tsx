"use client";

import React from "react";
import { useThemeStore } from "@/lib/theme/store";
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

export default function ThemeShowcase() {
  const { theme } = useThemeStore();

  useDynamicFont(
    theme?.typography.headingFont ?? "",
    theme?.typography.bodyFont ?? ""
  );

  if (!theme) return null;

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
