
import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";

import { MotionConfig } from "framer-motion";
import SmoothScroll from "./components/utils/SmoothScroll";
import AppShell from "./components/utils/AppShell";

import "./index.css";

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />

        <Meta />
        <Links />

        <link
          rel="icon"
          type="image/svg+xml"
          href="/images/logo/tuii-logo.svg"
        />

        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />

        <link
          rel="preload"
          as="style"
          href="https://fonts.googleapis.com/css2?family=Fira+Sans+Extra+Condensed:wght@400;500;600;700;800;900&display=swap"
        />

        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Fira+Sans+Extra+Condensed:wght@400;500;600;700;800;900&display=swap"
          media="print"
        />

        <noscript>
          <link
            rel="stylesheet"
            href="https://fonts.googleapis.com/css2?family=Fira+Sans+Extra+Condensed:wght@400;500;600;700;800;900&display=swap"
          />
        </noscript>
      </head>

      <body className="bg-cream text-darkblue antialiased selection:bg-[#39B8F2] selection:text-white">
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export function meta() {
  return [
    {
      title: "TUII — Custom Branded Hydration | Bottles Built to be Remembered",
    },
    {
      name: "description",
      content:
        "Custom bottles and branded hydration experiences designed around your identity. Turn everyday hydration into an unforgettable brand touchpoint.",
    },
    {
      name: "keywords",
      content:
        "custom water bottles, branded hydration, aluminum water bottles, custom packaging, corporate branding",
    },
    {
      name: "theme-color",
      content: "#F5F4EF",
    },
    {
      property: "og:type",
      content: "website",
    },
    {
      property: "og:image",
      content: "https://tuii.in/images/logo/tuii-social.png",
    },
    {
      name: "twitter:card",
      content: "summary_large_image",
    },
    {
      name: "twitter:image",
      content: "https://tuii.in/images/logo/tuii-social.png",
    },
  ];
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll>
        <AppShell>
          <Outlet />
        </AppShell>
      </SmoothScroll>
    </MotionConfig>
  );
}

export function HydrateFallback() {
  return <div className="min-h-screen bg-cream" />;
}
