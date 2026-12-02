import React from "react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import PillButton from "../components/ui/PillButton";
import SEO from "../components/seo/SEO";

const images = "/images";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex flex-col justify-between bg-cream text-darkblue font-fira selection:bg-cyanglow selection:text-darkblue">
      <SEO
        title="Page Not Found | TUII"
        description="The page you're looking for could not be found. Visit TUII's homepage to explore custom branded packaged drinking water bottles."
        noindex={true}
      />

      <Navbar />

      {/* Main Content with Universal Top & Bottom Clearance */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 sm:px-8 lg:px-12 pt-20 sm:pt-24 lg:pt-28 pb-8 sm:pb-12 text-center my-auto">
        {/* 404 Water Droplet Graphic */}
        <div
          className="flex items-center justify-center gap-1 sm:gap-3 md:gap-5 font-fira font-black text-darkblue text-[100px] sm:text-[150px] md:text-[200px] lg:text-[240px] leading-none select-none tracking-tighter"
          aria-label="404 Error - Page Not Found"
        >
          <span>4</span>
          <img
            alt="TUII Logo"
            src={`${images}/logo/tuii-logo.svg`}
            className="h-[0.65em] w-auto brightness-0 object-contain shrink-0 mx-1 sm:mx-2"
          />
          <span>4</span>
        </div>

        {/* Subtitle using pre-built typography */}
        <p className="heading-small text-darkblue/80 max-w-sm sm:max-w-xl mt-3 sm:mt-6 tracking-wide normal-case font-normal">
          This page has run dry.
          <br />
          Please go back to TUII Home Page.
        </p>

        {/* Home CTA Button */}
        <div className="mt-8 sm:mt-12">
          <PillButton
            to="/"
            variant="dark"
            size="lg"
            logo={`${images}/logo/back-logo.svg`}
            iconSize={32}
            className="!px-8 !py-3.5"
          >
            BACK HOME
          </PillButton>
        </div>
      </main>

      <Footer />
    </div>
  );
}
