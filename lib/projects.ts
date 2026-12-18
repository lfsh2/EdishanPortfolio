import type { StaticImageData } from "next/image";

import aiCanvasRouting from "@/assets/work/ai-lead-qualification/canvas-routing.png";
import aiCanvasEnrichment from "@/assets/work/ai-lead-qualification/canvas-enrichment.png";
import aiForm from "@/assets/work/ai-lead-qualification/automation1.png";
import jacksonBuyerList from "@/assets/work/jackson/buyer-list.png";
import jacksonCrm from "@/assets/work/jackson/crm-pipeline.png";
import jacksonIntake from "@/assets/work/jackson/intake-form.png";
import jacksonCalculator from "@/assets/work/jackson/offer-calculator.png";
import jacksonServiceArea from "@/assets/work/jackson/service-area.png";
import jacksonSite from "@/assets/work/jackson/site-hero.png";
import teethlyCover from "@/assets/work/teethly/cover.jpg";
import teethlyClinicHero from "@/assets/work/teethly/2-clinic-hero.png";
import teethlyChannels from "@/assets/work/teethly/3-patient-channels.png";
import teethlyClinicOs from "@/assets/work/teethly/4-clinic-os.png";
import teethlyPricing from "@/assets/work/teethly/5-pricing.png";
import teethlyComparison from "@/assets/work/teethly/6-comparison.png";
import meepleHome from "@/assets/work/meeplecrate/1.png";
import meepleCredits from "@/assets/work/meeplecrate/5.png";
import meepleVoting from "@/assets/work/meeplecrate/9.png";
import meepleDashboard from "@/assets/work/meeplecrate/10.png";
import meepleLocations from "@/assets/work/meeplecrate/12.png";
import meepleGames from "@/assets/work/meeplecrate/15.png";
import meepleInventory from "@/assets/work/meeplecrate/16.png";
import meepleLedger from "@/assets/work/meeplecrate/18.png";
import meepleGameDetail from "@/assets/work/meeplecrate/v21.png";
import vantrippersCover from "@/assets/work/vantrippers/cover.png";
import cozyCover from "@/assets/work/cozy-crave/cover.png";
import echoCover from "@/assets/work/echo/cover.png";
import heygenPodcastCover from "@/assets/work/heygen-podcast/cover.png";
import teamBotCover from "@/assets/work/ai-team-bot/cover.png";
import smsOutboundCover from "@/assets/work/sms-outbound/cover.png";
import ghlSmsCover from "@/assets/work/ghl-sms-outbound/cover.png";
import inmCover from "@/assets/work/inm/cover.png";
import gymCover from "@/assets/work/gym/cover.png";
import jkkCover from "@/assets/work/jkk/cover.png";
import hoaCover from "@/assets/work/hoa/cover.png";

export type Discipline = "automation" | "full-stack";

export const disciplineLabel: Record<Discipline, string> = {
  automation: "Automation & CRM",
  "full-stack": "Custom Software",
};

export interface Shot {
  src: StaticImageData;
  alt: string;
  caption?: string;
}

export interface Metric {
  value: string;
  label: string;
}

/** One stage of a system diagram. Stages render left→right (desktop) / top→bottom (mobile). */
export interface Stage {
  label: string;
  title: string;
  nodes: string[];
}

export interface CaseStudy {
  kind: string;
  headline: string;
  metrics: Metric[];
  problem: string[];
  role: { title: string; scope: string[] };
  architecture: { intro: string; stages: Stage[]; crossCutting?: string[] };
  implementation: { title: string; body: string }[];
  outcome: string[];
  /** Screenshots. Can be empty when there is nothing public to show. */
  gallery: Shot[];
  /** "Build one like it": a step-by-step guide for readers. */
  guide?: { intro: string; steps: { title: string; body: string }[] };
  faq?: { q: string; a: string }[];
  related?: { label: string; href: string }[];
}

/** A numbered callout on a screenshot; x/y are percentages of the image box. */
export interface Note {
  x: number;
  y: number;
  label: string;
}

/** Short, outcome-led copy for the homepage flagship cards. */
export interface Pitch {
  eyebrow: string;
  headline: string;
  sub: string;
  features: string[];
  stack: string[];
}

export interface Project {
  slug: string;
  title: string;
  shortTitle: string;
  client: string;
  /** Leave empty when unknown rather than guessing; the UI hides it. */
  year: string;
  disciplines: Discipline[];
  /** Deployed and in use by the client. */
  live?: boolean;
  summary: string;
  stack: string[];
  cover: Shot;
  liveUrl?: string;
  /** Search title (site name appended) and meta description, kept within SERP limits. */
  seo?: { title: string; description: string };
  /** Homepage flagship card copy (flagship projects only). */
  pitch?: Pitch;
  /** Callouts drawn on the cover screenshot. */
  notes?: Note[];
  /** Headline result for the Work index. */
  result?: string;
  /** Last time this project's page content changed (YYYY-MM-DD). Feeds dateModified and the sitemap. */
  updated?: string;
  /** Only featured projects get a dedicated route at /work/[slug]. */
  caseStudy?: CaseStudy;
  /** Where an archive entry links when it has no page of its own. */
  href?: string;
}

export const projects: Project[] = [
  {
    slug: "ai-lead-qualification",
    updated: "2026-10-11",
    title: "AI Lead Qualification & CRM Automation",
    shortTitle: "AI Lead Qualification",
    seo: {
      title: "AI Lead Qualification Automation (n8n)",
      description:
        "n8n + OpenAI lead qualification: 200+ leads a week scored, routed and synced to the CRM, cutting first response from 4–6 hours to under 5 minutes.",
    },
    client: "Service business (name withheld)",
    year: "2026",
    disciplines: ["automation"],
    live: true,
    summary:
      "200+ inbound leads a week, qualified by AI, routed by priority and synced to the CRM. Manual review dropped from 20 hours a week to 3, and first response from 4–6 hours to under 5 minutes.",
    stack: ["n8n", "OpenAI", "GoHighLevel", "Webhooks", "Gmail", "Google Calendar", "Google Sheets"],
    pitch: {
      eyebrow: "AI Lead Engine",
      headline: "Turn 200+ leads a week into a system that never sleeps.",
      sub: "AI Lead Qualification & CRM Automation",
      features: ["200+ leads/week", "20 hrs → 3 hrs manual review", "4–6 hrs → <5 min response"],
      stack: ["n8n", "OpenAI", "GoHighLevel", "APIs"],
    },
    notes: [
      { x: 6, y: 50, label: "Webhook intake from web forms" },
      { x: 25, y: 50, label: "AI agent returns typed score + priority" },
      { x: 38, y: 55, label: "Router splits high / medium / low" },
      { x: 79, y: 50, label: "Single CRM upsert, then analytics log" },
    ],
    cover: {
      src: aiCanvasRouting,
      alt: "n8n workflow canvas: a lead webhook feeds an AI qualification agent, a priority router splits into high, medium and low branches, and all branches converge on a CRM upsert and an analytics log.",
    },
    result: "Lead response cut from 4–6 hours to under 5 minutes",
    caseStudy: {
      kind: "Flagship automation",
      headline: "Every lead qualified, routed and answered before anyone opens the CRM.",
      metrics: [
        { value: "200+", label: "Inbound leads processed per week" },
        { value: "20 → 3", label: "Hours of manual review per week" },
        { value: "<5 min", label: "First response, down from 4–6 hours" },
      ],
      problem: [
        "A service business was manually reviewing 200+ inbound leads every week. Initial qualification alone took three to four hours a day.",
        "Each lead was typed into three separate systems (the CRM, the scheduling tool and the email platform), then routed to a sales rep by hand. Response times stretched to four to six hours, and data entry errors crept in at every hop.",
      ],
      role: {
        title: "Automation engineer, design through deployment",
        scope: [
          "Mapped the existing intake and qualification process",
          "Designed the workflow architecture and routing rules",
          "Built the AI qualification step with a typed output schema",
          "Integrated CRM, calendar, email and reporting",
          "Added logging and failure alerts for every run",
        ],
      },
      architecture: {
        intro:
          "A single n8n workflow replaces the manual chain. Business rules live in one configuration node, so thresholds and routing can change without touching the pipeline.",
        stages: [
          {
            label: "01 Intake",
            title: "Lead data webhook",
            nodes: ["Web forms (POST)", "Workflow configuration", "Contact enrichment APIs"],
          },
          {
            label: "02 Qualify",
            title: "AI qualification agent",
            nodes: ["OpenAI chat model", "Structured output parser", "Score + priority"],
          },
          { label: "03 Route", title: "Route by priority", nodes: ["High", "Medium", "Low"] },
          {
            label: "04 Act",
            title: "Per-priority follow-up",
            nodes: ["Calendar event (high)", "Tailored email sequence", "Rep assignment"],
          },
          {
            label: "05 Record",
            title: "CRM sync & logging",
            nodes: ["Create / update contact", "Analytics sheet log", "Failure notifications"],
          },
        ],
      },
      implementation: [
        {
          title: "Rules as configuration, not buried logic",
          body: "Scoring thresholds, territories and routing rules sit in a dedicated configuration node at the top of the workflow. The business can retune qualification without anyone editing the pipeline itself.",
        },
        {
          title: "Typed AI output the router can trust",
          body: "The qualification agent returns a structured object (score, priority, reasoning) validated by an output parser. Downstream nodes branch on fields, never on free text.",
        },
        {
          title: "Three paths, one write",
          body: "High, medium and low priority leads each get their own payload and follow-up. High-priority leads get a calendar event created automatically. All three paths converge on a single create-or-update contact step, so the CRM never sees duplicates.",
        },
        {
          title: "Observable by default",
          body: "Every run is appended to an analytics sheet, and failed steps raise a notification instead of failing silently. The team can see what happened to any lead, and when.",
        },
      ],
      outcome: [
        "Manual lead review reduced from 20 hours a week to 3",
        "Lead response time improved from 4–6 hours to under 5 minutes",
        "Data entry errors across systems eliminated through automated syncing",
        "Sales team freed to focus on high-value conversations instead of admin",
      ],
      gallery: [
        {
          src: aiCanvasRouting,
          alt: "n8n canvas of the lead qualification and routing workflow.",
          caption:
            "Production canvas: webhook intake → AI qualification → priority routing → CRM upsert, email, calendar and analytics log.",
        },
        {
          src: aiCanvasEnrichment,
          alt: "n8n canvas of a lead enrichment and call-booking workflow.",
          caption:
            "Related build: form intake → raw-data store → company enrichment → AI qualifier with schema → score check → calendar slots → call invitation.",
        },
        {
          src: aiForm,
          alt: "An n8n-hosted 'Request a demo' form with name, work email, company, job title, company size, challenges and timeline fields.",
          caption: "Intake form feeding the enrichment pipeline. Every field maps to a qualification signal.",
        },
      ],
    },
  },
  {
    slug: "jackson-properties",
    updated: "2026-10-22",
    title: "Jackson Properties: Real Estate Platform & Built-in CRM",
    shortTitle: "Jackson Properties",
    seo: {
      title: "Jackson Properties: Real Estate Platform & CRM",
      description:
        "Live real estate platform: a 3D seller site with an offer calculator, property-file intake, a buyer list and a built-in CRM with a 7-stage deal pipeline.",
    },
    client: "Jackson Investment Group",
    year: "2026",
    disciplines: ["full-stack", "automation"],
    live: true,
    summary:
      "A direct-purchase real estate platform for a Cedar Park, Texas team: a seller site that shows the offer math up front and turns wary homeowners into structured leads, a homes page with a buyer list, and a built-in CRM where every lead is nurtured and tracked to closing.",
    stack: ["Next.js", "Laravel", "Three.js", "REST API", "Workflow automation", "Microsoft Clarity"],
    liveUrl: "https://jacksonproperties.us/",
    pitch: {
      eyebrow: "Jackson Properties",
      headline: "From a homeowner's first click to a signed contract.",
      sub: "Seller site, buyer list + built-in CRM",
      features: ["Offer calculator", "Property-file intake", "Buyer list", "7-stage deal pipeline"],
      stack: ["Next.js", "Laravel", "Three.js"],
    },
    notes: [
      { x: 33.5, y: 14.5, label: "Pipeline health: totals, new this week, under contract, due today" },
      { x: 47.5, y: 31.4, label: "Seven stages, from new lead to closed or dead" },
      { x: 37, y: 56, label: "Drag-and-drop kanban to move deals between stages" },
      { x: 9.5, y: 66, label: "Leads segmented by source and quality" },
      { x: 88.5, y: 43.4, label: "Priority sort by lead quality and contact signals" },
    ],
    cover: {
      src: jacksonCrm,
      alt: "Jackson Properties CRM: pipeline summary cards, stage filters, and a kanban board with New, Contacted, Appointment set, Offer made, Under contract and Closed columns. Lead details are blurred for privacy.",
    },
    result: "Seller acquisition, buyer list and deal pipeline in one system",
    caseStudy: {
      kind: "Full-stack product + automation",
      headline: "From a homeowner's first click to a signed contract, in one system.",
      metrics: [
        { value: "4 steps", label: "Seller intake, about 90 seconds" },
        { value: "7", label: "Pipeline stages, new lead to closed" },
        { value: "1", label: "System for sellers, buyers and the pipeline" },
      ],
      problem: [
        "A direct-purchase team wins deals on speed and trust. Sellers in a hurry don't wait, so every lead has to be answered fast, followed up consistently, and tracked until the house either closes or the lead goes cold.",
        'The "we buy houses" category has earned homeowners\' distrust: lowball offers, black-box numbers, pressure to sign. The site had to win a property file from people who are wary by default, and the business needed a second side too, a way to line up buyers for the homes it renovates. Generic CRMs model sales pipelines, not property deals.',
      ],
      role: {
        title: "Full-stack engineer, public site, CRM and automation",
        scope: [
          "Seller site with a 3D hero, offer calculator and service-area map",
          "Multi-step property-file intake",
          "Homes for sale page and buyer list",
          "Laravel backend and lead data model",
          "Internal CRM: pipeline, kanban and filters",
          "Lead nurture and follow-up automation",
        ],
      },
      architecture: {
        intro:
          "The public site is built to load fast and earn trust: a Three.js hero, then small, focused pieces for the offer math, the map and the intake. Behind it, one Laravel API owns the lead record, so a seller's property file, a researched list entry and a buyer sign-up all land in the same system the team works from.",
        stages: [
          {
            label: "01 Attract",
            title: "Seller site",
            nodes: ["3D house hero, local pitch", "Offer formula you can check", "Service-area map, foreclosure help"],
          },
          {
            label: "02 Capture",
            title: "Property file intake",
            nodes: ["4-step form, ~90 seconds", "Live seller-record preview", "Lead created via API"],
          },
          {
            label: "03 Nurture",
            title: "Built-in automation",
            nodes: ["Lead ID + source tagging", "Follow-ups and due actions", "Priority by quality + contact"],
          },
          { label: "04 Close", title: "CRM pipeline", nodes: ["7-stage kanban", "Offers and contracts tracked", "Archive and CSV export"] },
          {
            label: "05 Resell",
            title: "Homes + buyer list",
            nodes: ["Renovated homes page", "Buyer-list sign-up", "Buying method + wish list captured"],
          },
        ],
        crossCutting: ["Laravel REST API", "Authenticated CRM", "Three.js hero", "Form input hidden from analytics"],
      },
      implementation: [
        {
          title: "Show the math, not a black box",
          body: "The homepage puts the offer formula on screen: value after repairs, times the ratio, minus repairs. Sellers change the numbers and watch the cash offer move, then compare it with what fixing and listing would cost them in commission, closing costs, repairs and holding costs. It is labeled as an illustration, not an offer.",
        },
        {
          title: "A form that feels like opening a file",
          body: 'Instead of a generic contact form, sellers open a "property file": four short steps that start with just the street address. A seller-intake record fills in beside the form as they type, so they can see exactly what they\'re sharing.',
        },
        {
          title: "Local, and able to prove it",
          body: 'An interactive service-area map is centered on Cedar Park: hover a town to see how far it is. County lists, the neighborhoods the team knows, a foreclosure and bankruptcy section, and a plain "when you shouldn\'t sell to us" section all answer the questions wary sellers actually have.',
        },
        {
          title: "One lead model, every source",
          body: "Website inquiries and researched property lists land in the same Laravel-backed lead record, each with a market-coded ID (AUS-2026-…) and a source tag, so the team can filter direct inquiries, scraped lists and high-quality leads.",
        },
        {
          title: "A pipeline built around how deals move",
          body: "Seven stages from New to Closed or Dead, as a drag-and-drop kanban or a board view. Quick filters surface what's due today, what's mine and what's under contract, and built-in automation tracks follow-ups and ranks leads by quality and contact signals.",
        },
        {
          title: "Both sides of the business",
          body: "A homes-for-sale page lists renovated houses with what was fixed, and a buyer list captures each buyer's contact, how they're buying and what they're looking for, so the team can reach them before a home is listed.",
        },
      ],
      outcome: [
        "Live at jacksonproperties.us, based in Cedar Park and serving Travis, Williamson and Hays counties",
        "Seller acquisition, the buyer list and deal management run in one system the team owns",
        "Every lead visible in a single pipeline, from intake to closing",
        "Follow-ups and due actions surfaced automatically instead of tracked by hand",
      ],
      gallery: [
        {
          src: jacksonCrm,
          alt: "Jackson Properties CRM pipeline with lead details blurred.",
          caption: "Built-in CRM. Lead details are blurred to protect the client's sellers.",
        },
        {
          src: jacksonSite,
          alt: "Jackson Properties homepage: 'Sell your house as-is, on your date, with a number you can check,' beside a 3D low-poly house, with 0% commission, $0 repairs and 10–14 days to close.",
          caption: "Seller site: a Three.js house and a promise sellers can check.",
        },
        {
          src: jacksonCalculator,
          alt: "Offer calculator: value after repairs times 70% minus repairs equals a rough cash offer, beside a fix-and-list cost breakdown with sliders.",
          caption: "The offer formula, live. The figures are the site's own illustration.",
        },
        {
          src: jacksonServiceArea,
          alt: "Service-area section: Cedar Park home base, same-week walkthrough areas, neighborhood chips and an interactive map of nearby towns.",
          caption: "Interactive service-area map, centered on Cedar Park.",
        },
        {
          src: jacksonIntake,
          alt: "Four-step 'Open a property file' form beside a seller intake record filling in as the seller types.",
          caption: "Property file intake: the record fills in as the seller types.",
        },
        {
          src: jacksonBuyerList,
          alt: "Buyer list form: name, buying with, email, phone and what the buyer is looking for.",
          caption: "Buyer list: buyers hear about each home before it's listed.",
        },
      ],
    },
  },
  {
    slug: "teethly",
    updated: "2026-10-11",
    title: "Teethly: Dental Marketplace & Clinic Platform",
    shortTitle: "Teethly",
    seo: {
      title: "Teethly: Dental Marketplace & Clinic OS",
      description:
        "Teethly.ph: a live dental marketplace plus clinic OS for scheduling, patient records, billing and revenue, built in Next.js and TypeScript.",
    },
    client: "Teethly.ph",
    year: "2026",
    disciplines: ["full-stack"],
    live: true,
    summary:
      "A two-sided platform for the Philippines: a patient marketplace for finding verified dentists, and a clinic operating system for scheduling, records, billing and revenue, plus iOS and Android apps.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "Vercel"],
    liveUrl: "https://www.teethly.ph/",
    pitch: {
      eyebrow: "Teethly",
      headline: "From fragmented clinic tools to one operating system.",
      sub: "Marketplace + clinic operating platform",
      features: ["Scheduling", "Patient records", "Billing", "Revenue intelligence", "Automated reminders"],
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    },
    notes: [
      { x: 19.5, y: 33.5, label: "Scheduling with SMS reminders" },
      { x: 43, y: 33.5, label: "Patient CRM with odontogram" },
      { x: 66.5, y: 33.5, label: "E-prescription PDF generation" },
      { x: 43, y: 61.5, label: "Revenue analytics in pesos" },
    ],
    cover: {
      src: teethlyClinicOs,
      alt: "Teethly's clinic operating system page showing smart scheduling, patient records, e-prescriptions, billing, revenue intelligence and automated reviews.",
    },
    result: "Replaces four clinic tools with one system",
    caseStudy: {
      kind: "Flagship full-stack product",
      headline: "One platform for patients finding care and clinics running on it.",
      metrics: [
        { value: "4 → 1", label: "Clinic tools replaced by one system" },
        { value: "3", label: "Patient channels: chat, video call, booking" },
        { value: "4", label: "Surfaces from one codebase and design system" },
      ],
      problem: [
        "Patients in the Philippines had no reliable way to find a verified dentist nearby, compare options and get in touch without phone tag.",
        "Clinics, meanwhile, ran on legacy desktop software with no online presence and no online booking. They lost hours to manual scheduling, no-shows and paper records, and had no channel for attracting new patients.",
      ],
      role: {
        title: "Full-stack product engineering",
        scope: [
          "Marketing site and patient web app",
          "Clinic dashboard and operating system",
          "Pricing and lead-fee business logic",
          "Shared component library and design system",
          "Deployment and production on Vercel",
        ],
      },
      architecture: {
        intro:
          "Two products share one codebase: a public marketplace that generates patient demand, and a clinic OS that turns that demand into booked, billed appointments.",
        stages: [
          {
            label: "01 Discover",
            title: "Patient marketplace",
            nodes: ["Search by location & service", "PRC-verified profiles", "Real reviews"],
          },
          { label: "02 Connect", title: "Three channels", nodes: ["Chat", "Video call", "Booking"] },
          {
            label: "03 Operate",
            title: "Clinic OS",
            nodes: ["Scheduling + SMS reminders", "Patient CRM + odontogram", "Immutable clinical notes"],
          },
          {
            label: "04 Grow",
            title: "Revenue & retention",
            nodes: ["E-prescription PDFs", "Billing in pesos", "Automated review requests"],
          },
        ],
        crossCutting: ["Role-based staff access", "Per-clinic data isolation", "Encrypted records", "RA 10173 compliance"],
      },
      implementation: [
        {
          title: "Two-sided by design",
          body: "Patients search by location and service (toothache, cleaning, braces, whitening, kids, wisdom tooth) and reach a clinic by chat, video call or booking, free of charge. Every clinic in the OS gets a public profile in the marketplace.",
        },
        {
          title: "A clinic OS that removes double work",
          body: "Smart scheduling with SMS reminders and double-booking prevention; a patient CRM with an interactive odontogram and immutable clinical notes; e-prescription PDF generation; billing and revenue tracking in pesos; role-based staff access.",
        },
        {
          title: "The business model, in code",
          body: "A free clinic tier, a Pro tier with a 30-day no-card trial, and a pay-per-new-patient fee that only charges when the platform actually delivers a lead.",
        },
        {
          title: "Privacy as architecture",
          body: "Encrypted records, per-clinic data isolation with access controls, and compliance with the Philippine Data Privacy Act (RA 10173), designed in from the first schema.",
        },
      ],
      outcome: [
        "Live at teethly.ph. Launched in Davao, rolling out to Cebu, Metro Manila and more cities",
        "Replaces four separate clinic tools: marketplace listing, booking, patient records and billing",
        "Founding-clinic programme live: the first 20 clinics get new-patient leads free for a year",
        "Shipped as marketing site, patient web app, clinic dashboard and mobile apps from one codebase",
      ],
      gallery: [
        {
          src: teethlyCover,
          alt: "Teethly patient homepage: 'Find a dentist near you' with search.",
          caption: "Patient marketplace: search by service and location.",
        },
        {
          src: teethlyClinicHero,
          alt: "Teethly clinic landing page: 'Get found by new patients. Run your clinic in one place.'",
          caption: "Clinic acquisition page with the founding-clinic offer.",
        },
        {
          src: teethlyChannels,
          alt: "Teethly page explaining chat, video call and booking channels.",
          caption: "Three ways patients reach a clinic.",
        },
        {
          src: teethlyClinicOs,
          alt: "Teethly clinic OS feature grid.",
          caption: "Clinic OS: scheduling, records, e-prescriptions, billing, revenue, reviews.",
        },
        {
          src: teethlyPricing,
          alt: "Teethly pricing: Free, Pro at ₱1,500 per month, and a per-new-patient fee.",
          caption: "Pricing encoded in product logic: free, Pro, pay-per-new-patient.",
        },
        {
          src: teethlyComparison,
          alt: "Feature comparison table of Teethly versus legacy dental software.",
          caption: "Teethly vs legacy software.",
        },
      ],
    },
  },
  {
    slug: "meeplecrate",
    updated: "2026-10-11",
    title: "MeepleCrate: Rental & Delivery Platform",
    shortTitle: "MeepleCrate",
    seo: {
      title: "MeepleCrate: Rental & Delivery Platform",
      description:
        "Board-game rental and delivery platform in Colorado: credit subscriptions, BoardGameGeek catalog sync, QR-tracked inventory and a 12-module admin.",
    },
    client: "MeepleCrate",
    year: "2024–25",
    disciplines: ["full-stack"],
    live: true,
    summary:
      "A board-game rental and delivery platform serving Colorado and neighboring states: a credit-based subscription storefront on top of a twelve-module operations back office for catalog, physical inventory, service areas, bookings and credits.",
    stack: ["Java Spring Boot", "Laravel", "Next.js", "TypeScript", "PostgreSQL", "Stripe", "BoardGameGeek API", "AWS"],
    notes: [
      { x: 16.5, y: 45, label: "Twelve-module operations sidebar" },
      { x: 37, y: 29, label: "Live stock: total, available, rented, maintenance" },
      { x: 37.5, y: 66, label: "Every copy tracked by serial and condition" },
      { x: 75, y: 66, label: "Generated QR code per copy" },
    ],
    cover: {
      src: meepleInventory,
      alt: "MeepleCrate admin inventory screen listing physical game copies with serial numbers, condition, warehouse location, component checks and QR codes.",
    },
    result: "Twelve-module back office for rentals, inventory and credits",
    caseStudy: {
      kind: "Complex business application",
      headline: "Rentals are not e-commerce. So the back office had to be built, not bought.",
      metrics: [
        { value: "12", label: "Operations modules in the admin portal" },
        { value: "178", label: "Titles synced into catalog & inventory" },
        { value: "5", label: "Credit tiers mapped to box size" },
      ],
      problem: [
        "A rental business has problems a storefront never models: physical copies that leave and come back, deliveries limited to specific ZIP codes, a credit economy tied to game size, and a catalog of hundreds of titles whose metadata nobody wants to type by hand.",
        "Off-the-shelf e-commerce and subscription tools could take payments, but none of them could track a specific copy of a specific game through delivery, play and return.",
      ],
      role: {
        title: "Full-stack engineer, customer site, admin portal, APIs",
        scope: [
          "Customer storefront, plans and onboarding",
          "Backend APIs and business rules",
          "BoardGameGeek and Stripe integrations",
          "Location and service-area logic",
          "Admin portal and cloud deployment",
        ],
      },
      architecture: {
        intro:
          "A public storefront and an operations portal share one API. Integrations handle the parts nobody should do by hand: catalog metadata, payments and service-area checks.",
        stages: [
          { label: "01 Acquire", title: "Customer site", nodes: ["Plans & credits", "Waitlist / pre-registration", "Game & city voting"] },
          { label: "02 Decide", title: "API & business rules", nodes: ["Auth & subscriptions", "Credit ledger", "Bookings & returns"] },
          { label: "03 Integrate", title: "External systems", nodes: ["BoardGameGeek sync", "Stripe payments", "ZIP-code service areas"] },
          { label: "04 Operate", title: "Admin portal", nodes: ["Inventory + QR codes", "Bookings & credits", "CMS & settings"] },
        ],
        crossCutting: ["Restricted admin access with logging", "Maintenance & debug modes", "Cloud deployment"],
      },
      implementation: [
        {
          title: "Catalog sync, not data entry",
          body: "Titles are pulled from the BoardGameGeek API with players, play time, weight and ratings attached. Admins sync from BGG in one action, and customers requesting a new game search BGG directly from the vote form.",
        },
        {
          title: "A credit economy with a ledger",
          body: "Five tiers by box size, from Mini at 0.25 up to Exclusive at 3 credits, sit underneath monthly plans of 2, 3 or 5 credits. A dedicated credits module tracks circulation, balances and transactions.",
        },
        {
          title: "Every physical copy is an entity",
          body: "Each copy carries a serial number, condition grade, warehouse location, component check and maintenance flag, with a generated QR code for scanning at pick, pack and return.",
        },
        {
          title: "Service areas and demand-led expansion",
          body: "Locations are modelled by city and state with ZIP-code coverage and priority: Boulder, Denver, Aurora. City and game requests from the public site feed a pre-registration pipeline that drives where the service goes next.",
        },
        {
          title: "Operators control the product",
          body: "A content module edits the hero, features, pricing, credit tiers and testimonials without a deploy. System settings expose maintenance and debug modes, and admin sign-in is restricted and logged.",
        },
      ],
      outcome: [
        "Live in production, serving Colorado and neighboring states with weekly Monday deliveries",
        "One back office covering catalog, physical inventory, service areas, bookings and credits",
        "Catalog maintained through BoardGameGeek sync instead of manual entry",
        "Expansion decisions driven by in-app city and game voting",
      ],
      gallery: [
        {
          src: meepleHome,
          alt: "MeepleCrate homepage: 'Board games, delivered to your door.'",
          caption: "Customer site, live in production.",
        },
        {
          src: meepleDashboard,
          alt: "MeepleCrate admin dashboard with users, bookings, available games and revenue.",
          caption: "Admin portal: twelve modules in one sidebar.",
        },
        {
          src: meepleInventory,
          alt: "Inventory table with serials, condition, location and QR codes.",
          caption: "Physical inventory: every copy tracked with a serial and QR code.",
        },
        { src: meepleGames, alt: "Game management screen with a 'Sync from BGG' action.", caption: "Catalog synced from BoardGameGeek." },
        {
          src: meepleLocations,
          alt: "Locations screen listing Boulder, Denver and Aurora with ZIP-code counts and priority.",
          caption: "Service areas modelled by city, ZIP codes and priority.",
        },
        {
          src: meepleLedger,
          alt: "Credit management system with credits in circulation and average balance.",
          caption: "Credit ledger: circulation, balances, transactions.",
        },
        {
          src: meepleCredits,
          alt: "Table explaining credit cost per game size, from Mini at 0.25 to Exclusive at 3 credits.",
          caption: "Credit tiers by box size.",
        },
        {
          src: meepleVoting,
          alt: "Forms for voting on a new game via BoardGameGeek search and voting for a new city.",
          caption: "Demand capture: game and city voting.",
        },
        {
          src: meepleGameDetail,
          alt: "Game detail modal for Civilization showing credits, availability and BGG metadata.",
          caption: "Game detail with live availability and BGG metadata.",
        },
      ],
    },
  },
  {
    slug: "echo-call-solutions",
    title: "Echo Call Solutions: AI Receptionist & Website",
    shortTitle: "Echo Call Solutions",
    client: "Echo Call Solutions",
    year: "",
    disciplines: ["automation", "full-stack"],
    live: true,
    summary:
      'A 24/7 AI receptionist service for small businesses. I built the voice agent on Vapi, which answers calls in a natural voice, books appointments and sends a summary after every call. I also built the React marketing site, now redesigned with a recorded demo call visitors can play, a live "Talk with AI" agent they can speak to from the browser, pricing plans and Calendly demo booking.',
    stack: ["Vapi", "Voice AI", "React", "Vite", "Calendly"],
    cover: {
      src: echoCover,
      alt: "Redesigned Echo Call Solutions homepage: 'Never miss a call. Ever again.' on a dark background, with a recorded demo call player and a Talk with AI button.",
    },
    liveUrl: "https://www.echocallsolutions.com/",
    result: "AI receptionist that answers, books and summarises calls 24/7",
  },
  {
    slug: "lead-enrichment-agent",
    title: "AI Lead Enrichment & Call-Booking Agent",
    shortTitle: "Lead Enrichment Agent",
    client: "Sales automation client",
    year: "2026",
    disciplines: ["automation"],
    live: true,
    summary:
      "Form intake, raw-data storage, company enrichment and AI qualification against a schema. Qualified leads get available calendar slots and a call invitation automatically.",
    stack: ["n8n", "OpenAI", "Enrichment API", "Google Calendar", "Email"],
    cover: { src: aiCanvasEnrichment, alt: "n8n canvas of the lead enrichment and call-booking workflow." },
    result: "Qualified leads get a booking link without a human in the loop",
    href: "/work/ai-lead-qualification#screens",
  },
  {
    slug: "ai-team-bot",
    title: "AI Team Bot: A Multi-Agent Workforce on OpenClaw & Paperclip",
    shortTitle: "AI Team Bot",
    client: "Private client",
    year: "",
    disciplines: ["automation"],
    summary:
      'A team of AI agents for one client. I built the agents on OpenClaw and staffed them into Paperclip, which runs them like a company: each agent has its own role, such as HR, AI Developer and QA, with its own instructions and tools, so the client runs a whole AI team instead of a single chatbot. Their shared "brain" is an Obsidian vault I filled with the client\'s knowledge, which they query through GraphQL and RAG to pull the right context before they answer or act.',
    stack: ["OpenClaw", "Paperclip", "AI agents", "Obsidian", "GraphQL", "RAG", "LLMs"],
    cover: {
      src: teamBotCover,
      alt: "Diagram: the client sends work to a Paperclip org of OpenClaw agents, which routes it to HR, AI Developer, QA and other role agents. All agents pull context from a shared Obsidian brain through GraphQL and RAG.",
    },
    result: "A full AI team with a shared Obsidian brain: HR, AI Developer, QA and more",
    seo: {
      title: "AI Team Bot: Multi-Agent AI with OpenClaw & Paperclip",
      description:
        "How I built a multi-agent AI team for a client: role agents on OpenClaw, organised in Paperclip, sharing an Obsidian brain queried through GraphQL and RAG.",
    },
    updated: "2026-11-13",
    caseStudy: {
      kind: "Multi-agent AI system",
      headline: "Not one chatbot. A whole AI team with a shared brain.",
      metrics: [
        { value: "3+", label: "Role agents: HR, AI Developer, QA and more" },
        { value: "1", label: "Shared Obsidian brain every agent reads from" },
        { value: "2", label: "Ways to pull context: GraphQL and RAG" },
      ],
      problem: [
        "One general-purpose chatbot tries to be everything at once and ends up good at nothing. Its instructions grow long, its answers drift, and it has no idea what the business already knows.",
        "The client wanted AI that works like a team: separate roles with clear jobs, all drawing on the same company knowledge instead of starting from zero in every conversation.",
      ],
      role: {
        title: "AI automation engineer, agent design, setup and knowledge base",
        scope: [
          "Mapping the client's roles to AI agents",
          "Building the agents on OpenClaw",
          "Staffing the agents into a Paperclip org",
          "Building and filling the Obsidian knowledge vault",
          "Connecting retrieval through GraphQL and RAG",
          "Testing the agents and handing over",
        ],
      },
      architecture: {
        intro:
          "Work comes in from the client, Paperclip routes it to the agent whose role fits, and every agent pulls what it needs from the same Obsidian brain before it answers or acts.",
        stages: [
          { label: "01 Request", title: "Client", nodes: ["Tasks & questions", "Sent to a team, not one bot"] },
          { label: "02 Route", title: "Paperclip org", nodes: ["Agents organised by role", "Work goes to the agent that owns it"] },
          { label: "03 Act", title: "OpenClaw agents", nodes: ["HR", "AI Developer", "QA", "+ more roles"] },
          { label: "04 Know", title: "Obsidian brain", nodes: ["Client knowledge vault", "GraphQL lookups", "RAG search"] },
        ],
        crossCutting: ["Each agent has its own instructions and tools", "One shared source of truth for every role"],
      },
      implementation: [
        {
          title: "One agent per role",
          body: "Each agent is built on OpenClaw with its own instructions and tools, scoped to a single job such as HR, AI Developer or QA. Narrow roles keep the instructions short and the answers on-topic.",
        },
        {
          title: "Paperclip as the org chart",
          body: "The agents are staffed into Paperclip, which runs them like a company. Every agent has a role and a place in the team, so work goes to whoever owns it instead of to one catch-all bot.",
        },
        {
          title: "An Obsidian vault as the brain",
          body: "I filled an Obsidian vault with the client's knowledge as linked notes. Because it is plain Markdown, the client can read and edit what the AI knows without touching code.",
        },
        {
          title: "GraphQL and RAG for retrieval",
          body: "Agents query the brain through GraphQL to pull specific notes, and through RAG to search it by meaning, so each one has the relevant context before it answers or acts.",
        },
      ],
      outcome: [
        "A working AI team for one client, with HR, AI Developer, QA and more roles",
        "Every agent answers from the client's own knowledge instead of guessing",
        "What the AI knows stays readable and editable as plain Obsidian notes",
        "New roles can join the Paperclip org without rebuilding the others",
      ],
      guide: {
        intro: "The same pattern works for any business that wants more than one chatbot. This is the order I follow.",
        steps: [
          {
            title: "List the roles first",
            body: "Write down the jobs you want covered, such as HR, development or QA, and what each one should and shouldn't do. That list becomes each agent's instructions.",
          },
          {
            title: "Build one agent per role",
            body: "Set up each agent in an agent framework such as OpenClaw, with its own instructions and only the tools that role needs.",
          },
          {
            title: "Give the team a structure",
            body: "Use an orchestration layer such as Paperclip to organise the agents into a team, so every task has an owner.",
          },
          {
            title: "Write the knowledge down",
            body: "Put the business's processes, policies and FAQs into an Obsidian vault as short, linked notes. Clean notes matter more than clever prompts.",
          },
          {
            title: "Connect retrieval",
            body: "Let agents pull exact notes through an API such as GraphQL, and search by meaning with RAG, so answers come from your knowledge rather than the model's guesses.",
          },
          {
            title: "Test with real tasks",
            body: "Run each agent against real requests from the business, fix the notes and instructions where it goes wrong, then roll it out one role at a time.",
          },
        ],
      },
      faq: [
        {
          q: "What is a multi-agent AI team?",
          a: "A set of AI agents where each one has a single role, such as HR, AI Developer or QA, with its own instructions and tools. A coordinating layer routes each task to the right agent, instead of one chatbot trying to do everything.",
        },
        {
          q: "Why use Obsidian as the knowledge base?",
          a: "Obsidian stores knowledge as plain Markdown notes that link to each other. That makes it easy for the client to read and update what the AI knows, and easy for the agents to retrieve.",
        },
        {
          q: "What do GraphQL and RAG do here?",
          a: "GraphQL lets an agent request exactly the notes or fields it needs. RAG (retrieval-augmented generation) searches the knowledge by meaning and passes the most relevant passages to the model, so its answer is grounded in the client's own information.",
        },
        {
          q: "Can you build an AI team like this for my business?",
          a: "Yes. I start by mapping the roles you need and the knowledge they should share, then build and test the agents one role at a time. Book a call or message me on WhatsApp to talk it through.",
        },
      ],
      related: [
        { label: "AI automation services", href: "/services/ai-automation" },
        { label: "AI Podcast Avatar: another AI build", href: "/work/heygen-podcast-avatar" },
        { label: "AI Lead Qualification Engine", href: "/work/ai-lead-qualification" },
        { label: "Automation workflow breakdowns", href: "/automations" },
      ],
      gallery: [],
    },
  },
  {
    slug: "outbound-sms-marketing",
    title: "Outbound SMS Marketing System: A2P-Approved, Automated",
    shortTitle: "Outbound SMS Marketing",
    client: "Private client",
    year: "",
    disciplines: ["automation"],
    summary:
      "A custom system for large-batch outbound SMS marketing. I built the system and the automation workflows behind it: it has its own pipeline and management for contacts and campaigns, and the workflows send messages in large batches through A2P-approved (10DLC-registered) numbers, so high-volume marketing goes out compliantly instead of being filtered as spam. I've also built the same kind of system on GoHighLevel; this one is a separate build with its own pipeline and management.",
    stack: ["Custom system", "A2P 10DLC", "Bulk SMS", "Pipeline management", "Automation workflows", "Webhooks"],
    cover: {
      src: smsOutboundCover,
      alt: "Diagram: contact lists and a campaign feed automation workflows, which send large batches through A2P-approved 10DLC numbers to recipients. The custom system holds the pipeline and management.",
    },
    result: "Large-batch outbound SMS through A2P-approved numbers, fully automated",
    seo: {
      title: "Outbound SMS Marketing System with A2P 10DLC",
      description:
        "How I built a custom outbound SMS system that sends large batches through A2P-approved 10DLC numbers, with its own pipeline and management, separate from GoHighLevel.",
    },
    updated: "2026-12-18",
    caseStudy: {
      kind: "Outbound SMS automation",
      headline: "Thousands of texts, sent by a system, on numbers carriers trust.",
      metrics: [],
      problem: [
        "Sending marketing texts by hand doesn't scale past a small list, and blasting large volumes from unregistered numbers gets messages filtered or blocked by the carriers.",
        "The client needed outbound SMS marketing that could run at volume, from approved numbers, without someone pressing send on every batch.",
      ],
      role: {
        title: "Automation engineer, system and workflow build",
        scope: [
          "Building the custom system, with its own pipeline and management",
          "Building the automation workflows that send the batches",
          "Sending through A2P-approved (10DLC-registered) numbers",
          "Testing the sends end to end",
        ],
      },
      architecture: {
        intro:
          "Contacts and campaigns are managed in the system's own pipeline. Automation workflows pick up a campaign, split the audience into large batches and send them through the A2P-approved numbers.",
        stages: [
          { label: "01 Audience", title: "Contact lists", nodes: ["Stored in the system", "Grouped for each campaign"] },
          { label: "02 Campaign", title: "Message + audience", nodes: ["What to send", "Who receives it"] },
          { label: "03 Automate", title: "Workflows", nodes: ["Large batches", "Sent on schedule"] },
          { label: "04 Deliver", title: "A2P-approved numbers", nodes: ["10DLC-registered senders", "Outbound marketing SMS"] },
        ],
        crossCutting: ["Its own pipeline and management, not a GoHighLevel setup", "Approved numbers keep high-volume sends compliant"],
      },
      implementation: [
        {
          title: "Its own pipeline and management",
          body: "The system has its own pipeline and management for contacts and campaigns, so the audience for each send is picked from data that is already there instead of exported and re-uploaded.",
        },
        {
          title: "Built separately from GoHighLevel",
          body: "I've also built the same kind of large-batch SMS system on GoHighLevel. This one is a separate build: the pipeline and management are part of the system itself rather than GoHighLevel's.",
        },
        {
          title: "Workflows that send in large batches",
          body: "Automation workflows take a campaign and send it out in large batches, so a big list goes out without anyone sending messages by hand.",
        },
        {
          title: "A2P-approved numbers",
          body: "Every message goes out from A2P-approved, 10DLC-registered numbers. Carriers treat registered business traffic as legitimate, which is what keeps high-volume marketing from being filtered as spam.",
        },
      ],
      outcome: [
        "Outbound SMS marketing that runs at volume without manual sending",
        "Every batch goes out from A2P-approved numbers",
        "Its own pipeline and management for contacts and campaigns",
      ],
      faq: [
        {
          q: "What is A2P 10DLC?",
          a: "A2P (application-to-person) 10DLC is the US carrier registration for businesses that send text messages from regular 10-digit numbers. Registering the brand and campaign is what lets high-volume business texts get delivered instead of filtered.",
        },
        {
          q: "Can you build an outbound SMS system like this for my business?",
          a: "Yes, either as a custom system like this one or on GoHighLevel, which I've also built it on. I can set up the system, the automation workflows and the A2P registration for your numbers. Book a call or message me on WhatsApp to talk it through.",
        },
      ],
      related: [
        { label: "The same system on GoHighLevel", href: "/work/ghl-outbound-sms" },
        { label: "AI automation services", href: "/services/ai-automation" },
        { label: "AI Lead Qualification Engine", href: "/work/ai-lead-qualification" },
        { label: "Automation workflow breakdowns", href: "/automations" },
      ],
      gallery: [],
    },
  },
  {
    slug: "ghl-outbound-sms",
    title: "GoHighLevel Outbound SMS System: A2P-Approved Bulk Marketing",
    shortTitle: "GoHighLevel Outbound SMS",
    client: "Private client",
    year: "",
    disciplines: ["automation"],
    summary:
      "The GoHighLevel version of my large-batch outbound SMS system. Contacts and campaigns are managed in GoHighLevel's pipelines, and GHL workflows send the marketing texts in large batches through A2P-approved (10DLC-registered) numbers. It's the same kind of system as my custom build, set up inside GoHighLevel instead of with its own pipeline and management.",
    stack: ["GoHighLevel", "GHL workflows", "GHL pipelines", "A2P 10DLC", "Bulk SMS"],
    cover: {
      src: ghlSmsCover,
      alt: "Diagram: GoHighLevel contacts and a campaign feed GHL workflows, which send large batches through A2P-approved 10DLC numbers to recipients. GoHighLevel holds the pipelines and contact management.",
    },
    result: "Large-batch outbound SMS from A2P-approved numbers, run inside GoHighLevel",
    seo: {
      title: "GoHighLevel Bulk SMS System with A2P 10DLC",
      description:
        "How I built a large-batch outbound SMS marketing system on GoHighLevel: GHL pipelines and workflows sending through A2P-approved 10DLC numbers.",
    },
    updated: "2026-12-18",
    caseStudy: {
      kind: "GoHighLevel SMS automation",
      headline: "Bulk SMS marketing, built inside GoHighLevel.",
      metrics: [],
      problem: [
        "Large marketing sends can't be done by hand, and high-volume texts from unregistered numbers get filtered or blocked by the carriers.",
        "This client wanted the outbound SMS system to run inside GoHighLevel, the platform where they already work.",
      ],
      role: {
        title: "GoHighLevel automation engineer",
        scope: [
          "Setting up the GoHighLevel pipelines and contact management",
          "Building the GHL workflows that send the batches",
          "Sending through A2P-approved (10DLC-registered) numbers",
          "Testing the sends end to end",
        ],
      },
      architecture: {
        intro:
          "Contacts and campaigns are managed in GoHighLevel's pipelines. GHL workflows pick up a campaign and send it in large batches through the A2P-approved numbers.",
        stages: [
          { label: "01 Audience", title: "GoHighLevel contacts", nodes: ["Managed in GHL", "Grouped for each campaign"] },
          { label: "02 Campaign", title: "Message + audience", nodes: ["What to send", "Who receives it"] },
          { label: "03 Automate", title: "GHL workflows", nodes: ["Large batches", "Sent on schedule"] },
          { label: "04 Deliver", title: "A2P-approved numbers", nodes: ["10DLC-registered senders", "Outbound marketing SMS"] },
        ],
        crossCutting: ["Runs inside GoHighLevel", "Approved numbers keep high-volume sends compliant"],
      },
      implementation: [
        {
          title: "GoHighLevel pipelines and contacts",
          body: "The pipeline and contact management are GoHighLevel's own, so the client manages audiences and campaigns in a platform they already use.",
        },
        {
          title: "GHL workflows for large batches",
          body: "GHL workflows take a campaign and send it out in large batches, so a big list goes out without anyone sending messages by hand.",
        },
        {
          title: "A2P-approved numbers",
          body: "Every message goes out from A2P-approved, 10DLC-registered numbers, which is what keeps high-volume marketing from being filtered as spam.",
        },
      ],
      outcome: [
        "Outbound SMS marketing at volume, run from inside GoHighLevel",
        "Every batch goes out from A2P-approved numbers",
        "Audiences and campaigns managed in GoHighLevel's pipelines",
      ],
      faq: [
        {
          q: "GoHighLevel or a custom system: which should I use?",
          a: "I've built this system both ways. GoHighLevel suits a business that already runs on it and wants everything in one platform. A custom system, with its own pipeline and management, suits a business that needs the system to work its own way.",
        },
        {
          q: "Can you set this up in my GoHighLevel account?",
          a: "Yes. I can build the pipelines and workflows and help with the A2P registration for your numbers. Book a call or message me on WhatsApp to talk it through.",
        },
      ],
      related: [
        { label: "The custom-built version of this system", href: "/work/outbound-sms-marketing" },
        { label: "AI automation services", href: "/services/ai-automation" },
        { label: "Automation workflow breakdowns", href: "/automations" },
      ],
      gallery: [],
    },
  },
  {
    slug: "heygen-podcast-avatar",
    title: "AI Podcast Host: Custom HeyGen Avatar",
    shortTitle: "AI Podcast Avatar",
    client: "SoftlinkIQ client",
    year: "",
    disciplines: ["automation"],
    summary:
      "A custom HeyGen AI avatar that hosts the client's podcast, created with the client's approval, so episodes are produced without the client recording on camera.",
    stack: ["HeyGen", "AI avatar", "AI video"],
    cover: {
      src: heygenPodcastCover,
      alt: "Diagram: an episode script goes to a custom HeyGen avatar, which presents it as a podcast episode ready to publish.",
    },
    result: "Podcast episodes without a camera session",
    seo: {
      title: "AI Podcast Host: Custom HeyGen Avatar Case Study",
      description:
        "How I set up a custom HeyGen AI avatar to host a client's podcast, with the client's approval: script in, finished episode out, no camera session.",
    },
    updated: "2026-11-13",
    caseStudy: {
      kind: "AI video production",
      headline: "A podcast that keeps publishing, without anyone in front of a camera.",
      metrics: [
        { value: "0", label: "Camera sessions needed per episode" },
        { value: "1", label: "Custom HeyGen avatar hosting the show" },
      ],
      problem: [
        "A video podcast needs the host on camera for every episode: setting up, recording, re-takes and editing. For a busy client, that time is usually why episodes stop coming out.",
        "The client wanted to keep the show going without booking recording time for each episode.",
      ],
      role: {
        title: "AI automation specialist, avatar setup and episode production",
        scope: [
          "Getting the client's approval for an AI host",
          "Creating the custom avatar in HeyGen",
          "Preparing episode scripts",
          "Generating episodes with the avatar",
          "Getting episodes ready to publish",
        ],
      },
      architecture: {
        intro:
          "Each episode starts as a script, the custom avatar presents it in HeyGen, and the finished video goes out as a podcast episode.",
        stages: [
          { label: "01 Approve", title: "Client approval", nodes: ["Sign-off on an AI host", "Before anything is built"] },
          { label: "02 Write", title: "Episode script", nodes: ["Topic & talking points", "Written to be spoken"] },
          { label: "03 Present", title: "HeyGen avatar", nodes: ["Custom AI presenter", "Script rendered to video"] },
          { label: "04 Publish", title: "Podcast episode", nodes: ["Video, ready to publish", "No camera session"] },
        ],
      },
      implementation: [
        {
          title: "Approval before anything else",
          body: "An avatar that hosts a show speaks for the client, so the project started with their approval to use one. Nothing about the avatar went ahead without it.",
        },
        {
          title: "A custom avatar, not a stock one",
          body: "The host is a custom avatar created in HeyGen for this podcast, so the show has the same presenter from episode to episode.",
        },
        {
          title: "Scripts written to be spoken",
          body: "Episodes start as scripts. Writing for the ear, with short sentences and clear transitions, is what makes an AI presenter sound natural instead of read aloud.",
        },
        {
          title: "Script in, episode out",
          body: "HeyGen renders the script with the avatar, and the result is a finished episode: no studio, no camera and no re-takes.",
        },
      ],
      outcome: [
        "The client's podcast is hosted by a custom AI avatar",
        "New episodes no longer depend on a camera session",
        "Built with the client's approval from the start",
      ],
      guide: {
        intro: "You can run a show the same way. This is the process, step by step.",
        steps: [
          {
            title: "Get consent first",
            body: "Only create an avatar of a real person with their clear permission. HeyGen also asks for the person's consent when you build a custom avatar from their footage.",
          },
          {
            title: "Create the avatar",
            body: "Build a custom avatar in HeyGen. If it is based on a real presenter, record clean footage with good light and steady framing for the most natural result.",
          },
          {
            title: "Write for the ear",
            body: "Script each episode as spoken language: short sentences, one idea at a time and natural transitions.",
          },
          {
            title: "Generate and review",
            body: "Generate the video in HeyGen and watch it all the way through. Fix pronunciation or pacing in the script and regenerate where needed.",
          },
          {
            title: "Publish",
            body: "Export the episode and publish it where your audience watches or listens, such as YouTube or your podcast host.",
          },
        ],
      },
      faq: [
        {
          q: "What is a HeyGen AI avatar?",
          a: "HeyGen is an AI video platform that creates talking avatars. You give it a script, and the avatar presents it on video with a matching voice and lip movement.",
        },
        {
          q: "Is it okay to use an AI avatar for a podcast?",
          a: "Yes, when the person it represents has agreed and the audience isn't misled. This avatar was created with the client's approval.",
        },
        {
          q: "Do you still need to record anything?",
          a: "Not for each episode. Once the avatar exists, new episodes are made from a script, without a camera session.",
        },
        {
          q: "Can you set this up for my show?",
          a: "Yes. I can set up the avatar, the script format and the production steps for your show. Book a call or message me on WhatsApp to talk it through.",
        },
      ],
      related: [
        { label: "SoftlinkIQ, where I built this", href: "/about" },
        { label: "AI automation services", href: "/services/ai-automation" },
        { label: "AI Team Bot: another AI build", href: "/work/ai-team-bot" },
      ],
      gallery: [],
    },
  },
  {
    slug: "vantrippers",
    title: "Vantrippers: Travel & Tours Management",
    shortTitle: "Vantrippers",
    client: "Vantrippers Travel and Tours",
    year: "2024",
    disciplines: ["full-stack"],
    live: true,
    summary:
      "Public site with an integrated CRM for bookings, scheduling, appointments and van-rental management with real-time availability.",
    stack: ["Next.js", "TypeScript", "Laravel", "MySQL", "AWS", "Payment gateway"],
    cover: { src: vantrippersCover, alt: "Vantrippers Travel and Tours homepage." },
    liveUrl: "https://vantripperstravelandtours.com/",
    result: "Booking, scheduling and fleet in one CRM",
  },
  {
    slug: "cozy-crave",
    title: "Cozy Crave Finder",
    shortTitle: "Cozy Crave",
    client: "Cozy Crave Finder",
    year: "2024",
    disciplines: ["full-stack"],
    live: true,
    summary:
      "A revenue-generating food and cafe discovery app: a preference quiz and swipe interface matched with location-based recommendations.",
    stack: ["Next.js", "TypeScript", "shadcn/ui", "Geolocation API", "Vercel"],
    cover: { src: cozyCover, alt: "Cozy Crave Finder swipe-based food discovery interface." },
    liveUrl: "https://cozy-crave-finder.vercel.app/",
    result: "Location-aware matching from a swipe interface",
  },
  {
    slug: "inm-audio",
    title: "INM Audio: 3D Product Customizer & Store",
    shortTitle: "INM Audio",
    client: "INM Audio",
    year: "2023",
    disciplines: ["full-stack"],
    live: true,
    summary:
      "E-commerce with real-time 3D in-ear monitor customization in Three.js and PayMongo payments, plus admin inventory and order management.",
    stack: ["CodeIgniter", "Three.js", "PayMongo", "PHP", "MySQL"],
    cover: { src: inmCover, alt: "INM Audio storefront homepage." },
    liveUrl: "https://www.inmaudio.com/designer",
    result: "35% reduction in cart abandonment",
  },
  {
    slug: "foreverlife-gym",
    title: "ForeverLife Gym Management System",
    shortTitle: "ForeverLife Gym",
    client: "ForeverLife Gym",
    year: "2025",
    disciplines: ["full-stack", "automation"],
    summary: "Member management, class scheduling, automated billing and real-time analytics with role-based access.",
    stack: ["Laravel", "Vue.js", "PHP", "MySQL"],
    cover: { src: gymCover, alt: "ForeverLife Gym management system landing page." },
    result: "50% reduction in admin overhead",
  },
  {
    slug: "jkk-construction",
    title: "JKK Construction: Site & Appointment System",
    shortTitle: "JKK Construction",
    client: "JKK Construction Services",
    year: "2024",
    disciplines: ["full-stack"],
    summary:
      "Company site with portfolio, testimonials and an appointment booking system with automated email notifications and an admin dashboard.",
    stack: ["PHP", "MySQL", "PHPMailer"],
    cover: { src: jkkCover, alt: "JKK Construction Services homepage." },
    result: "40% increase in client inquiries",
  },
  {
    slug: "hoa-management",
    title: "HOA Management System",
    shortTitle: "HOA Management",
    client: "Pagsibol Village HOA",
    year: "2024",
    disciplines: ["full-stack"],
    summary: "Homeowners-association operations: member communication, document management and dues payment processing.",
    stack: ["CodeIgniter", "PHP", "MySQL"],
    cover: { src: hoaCover, alt: "HOA management system sign-in screen." },
  },
];

export const caseStudies = projects.filter((p): p is Project & { caseStudy: CaseStudy } => Boolean(p.caseStudy));

/** The three systems featured on the homepage, in display order. */
export const flagships = ["ai-lead-qualification", "jackson-properties", "teethly"].map((slug) =>
  caseStudies.find((p) => p.slug === slug)!,
);

export function getCaseStudy(slug: string) {
  return caseStudies.find((p) => p.slug === slug);
}

/** "https://www.teethly.ph/" → "teethly.ph" */
export function liveDomain(url: string) {
  return url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
}

export function projectHref(p: Project) {
  return p.caseStudy ? `/work/${p.slug}` : (p.href ?? p.liveUrl);
}
