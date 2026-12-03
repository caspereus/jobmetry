import type { JSONContent } from "@tiptap/react";

import {
  boldParagraph,
  bulletList,
  contactLine,
  heading,
  nameHeading,
  paragraph,
} from "@/lib/cv/doc-builders";
import type { CvContent } from "@/types/cv";

export const CV_TEMPLATE_SLUGS = [
  "harvard",
  "chronological",
  "hybrid",
  "minimal",
  "blank",
] as const;

export type CvTemplateSlug = (typeof CV_TEMPLATE_SLUGS)[number];

export type CvTemplateCategory = "classic" | "ats" | "flexible" | "simple";

export type CvTemplateMeta = {
  slug: CvTemplateSlug;
  category: CvTemplateCategory;
};

/**
 * Resume formats based on Harvard MCS + 2026 ATS guidance:
 * reverse-chronological remains the default recruiter/ATS expectation;
 * hybrid suits career changers; functional-only formats are avoided.
 */
export const CV_TEMPLATE_CATALOG: readonly CvTemplateMeta[] = [
  { slug: "harvard", category: "classic" },
  { slug: "chronological", category: "ats" },
  { slug: "hybrid", category: "flexible" },
  { slug: "minimal", category: "simple" },
  { slug: "blank", category: "simple" },
] as const;

export const DEFAULT_CV_TEMPLATE_SLUG: CvTemplateSlug = "harvard";

export function isCvTemplateSlug(value: unknown): value is CvTemplateSlug {
  return (
    typeof value === "string" &&
    (CV_TEMPLATE_SLUGS as readonly string[]).includes(value)
  );
}

function createHarvardDoc(): JSONContent {
  return {
    type: "doc",
    content: [
      nameHeading("ALEX RIVERA", "center"),
      contactLine(
        "Cambridge, MA  ·  (617) 555-0142  ·  alex.rivera@email.com  ·  linkedin.com/in/alexrivera",
        "center",
      ),
      paragraph(""),
      heading(2, "Education"),
      boldParagraph("Harvard University, Cambridge, MA"),
      paragraph("A.B. in Economics  ·  Expected May 2026"),
      bulletList(
        "GPA: 3.82/4.00",
        "Honors: Dean’s List (2024, 2025); John Harvard Scholar",
        "Relevant Coursework: Financial Modeling, Corporate Strategy, Econometrics",
      ),
      heading(2, "Experience"),
      boldParagraph("Goldman Sachs, New York, NY"),
      paragraph("Investment Banking Analyst Intern  ·  June 2025 – August 2025"),
      bulletList(
        "Built financial model for $800M LBO, identifying 3 valuation risks that shaped deal structure",
        "Analyzed comparable transactions across 12 industries to support pitch books for 5 M&A mandates",
        "Prepared client presentations delivered to C-suite executives at 3 Fortune 500 companies",
      ),
      paragraph(""),
      boldParagraph("McKinsey & Company, Boston, MA"),
      paragraph("Business Analyst Intern  ·  January 2025 – May 2025"),
      bulletList(
        "Conducted market sizing for healthcare client; recommendations targeted $2.4M cost reduction over 18 months",
        "Synthesized findings from 45 stakeholder interviews into a framework presented to senior partners",
      ),
      heading(2, "Leadership & Activities"),
      boldParagraph("Harvard Undergraduate Investment Club"),
      paragraph("Vice President, Finance  ·  2024 – Present"),
      bulletList(
        "Managed $250K portfolio; generated 12% annual return versus 8% benchmark over 18 months",
        "Led weekly pitch sessions for 30 members; mentored 8 first-year analysts on modeling",
      ),
      heading(2, "Skills"),
      paragraph(
        "Technical: Excel (advanced), Python, SQL, Bloomberg Terminal, Capital IQ, PowerPoint",
      ),
      paragraph(
        "Languages: English (native), Mandarin (professional working proficiency)",
      ),
    ],
  };
}

/** Reverse-chronological — Experience first; strongest ATS/recruiter default. */
function createChronologicalDoc(): JSONContent {
  return {
    type: "doc",
    content: [
      nameHeading("Jordan Lee", "left"),
      contactLine(
        "Jakarta, Indonesia  ·  jordan.lee@email.com  ·  +62 812 555 0199  ·  jordanlee.dev",
        "left",
      ),
      paragraph(""),
      heading(2, "Professional Summary"),
      paragraph(
        "Product-minded software engineer with 5+ years building web apps. Ships reliable TypeScript systems, partners closely with design, and measures success by user outcomes.",
      ),
      heading(2, "Work Experience"),
      boldParagraph("Senior Software Engineer"),
      paragraph("Nimbus Labs  ·  Jakarta  ·  Mar 2023 – Present"),
      bulletList(
        "Led rewrite of checkout flow in Next.js; raised conversion from 3.1% to 4.8% (~$3.6M incremental annual revenue)",
        "Cut p95 API latency 40% by introducing caching and query redesign across 3 high-traffic services",
        "Mentored 4 engineers; established review standards that reduced production incidents 25%",
      ),
      paragraph(""),
      boldParagraph("Software Engineer"),
      paragraph("Harbor Digital  ·  Bandung  ·  Jan 2020 – Feb 2023"),
      bulletList(
        "Built customer dashboard used by 12K monthly active users",
        "Automated release pipeline; deployment time dropped from 45 minutes to 8 minutes",
      ),
      heading(2, "Education"),
      boldParagraph("B.S. Computer Science"),
      paragraph("Institut Teknologi Bandung  ·  2019"),
      heading(2, "Skills"),
      paragraph(
        "TypeScript, React, Next.js, Node.js, PostgreSQL, AWS, System design, A/B testing",
      ),
    ],
  };
}

/** Hybrid — skills/competencies first, then dated experience. */
function createHybridDoc(): JSONContent {
  return {
    type: "doc",
    content: [
      nameHeading("Sam Okonkwo", "left"),
      contactLine(
        "Singapore  ·  sam.okonkwo@email.com  ·  +65 8123 4567  ·  linkedin.com/in/samokonkwo",
        "left",
      ),
      paragraph(""),
      heading(2, "Professional Summary"),
      paragraph(
        "Operations lead transitioning into product management. Combines process design, stakeholder facilitation, and data storytelling to ship clearer roadmaps and measurable outcomes.",
      ),
      heading(2, "Core Competencies"),
      paragraph(
        "Product discovery  ·  Roadmapping  ·  Stakeholder management  ·  SQL analytics  ·  Experiment design  ·  Cross-functional leadership",
      ),
      paragraph(""),
      boldParagraph("Selected achievements"),
      bulletList(
        "Translated warehouse ops pain points into a product brief adopted by engineering; cut ticket backlog 35%",
        "Facilitated discovery with 20+ frontline users; prioritized 3 bets that improved on-time fulfillment 18%",
        "Built Looker dashboard used weekly by leadership to track SLA and cost per order",
      ),
      heading(2, "Experience"),
      boldParagraph("Operations Manager"),
      paragraph("BrightPath Logistics  ·  Singapore  ·  2022 – Present"),
      bulletList(
        "Owned SLA performance for 40-person ops team across 2 hubs",
        "Partnered with product/engineering on tooling that reduced manual reconciliation 12 hours/week",
      ),
      paragraph(""),
      boldParagraph("Operations Analyst"),
      paragraph("BrightPath Logistics  ·  Singapore  ·  2019 – 2022"),
      bulletList(
        "Modeled staffing scenarios that informed hiring plan for peak season",
      ),
      heading(2, "Education & Certifications"),
      boldParagraph("B.A. Business Administration"),
      paragraph("National University of Singapore  ·  2019"),
      paragraph("Additional: Google PM Certificate · 2025"),
      heading(2, "Technical Skills"),
      paragraph("SQL, Looker, Excel, Figma (wireframes), Jira, Notion, basic Python"),
    ],
  };
}

/** Sparse one-pager — fewer prompts, same essential sections. */
function createMinimalDoc(): JSONContent {
  return {
    type: "doc",
    content: [
      nameHeading("Taylor Kim", "left"),
      contactLine(
        "taylor.kim@email.com  ·  +1 415 555 0177  ·  San Francisco  ·  taylorkim.design",
        "left",
      ),
      paragraph(""),
      heading(2, "Experience"),
      boldParagraph("Product Designer  ·  Northwind"),
      paragraph("2023 – Present"),
      bulletList(
        "Designed onboarding that improved day-7 retention 14%",
        "Shipped design system components used across 6 product surfaces",
      ),
      paragraph(""),
      boldParagraph("UI Designer  ·  Studio Peak"),
      paragraph("2021 – 2023"),
      bulletList("Led visual refresh for mobile app with 200K downloads"),
      heading(2, "Education"),
      boldParagraph("BFA Graphic Design  ·  RISD"),
      paragraph("2021"),
      heading(2, "Skills"),
      paragraph("Figma, Prototyping, Design systems, User interviews, Webflow"),
    ],
  };
}

function createBlankDoc(): JSONContent {
  return {
    type: "doc",
    content: [
      nameHeading("Your Name", "left"),
      contactLine("email@domain.com  ·  phone  ·  city", "left"),
      paragraph(""),
      paragraph("Start writing — add your own section headings as needed."),
    ],
  };
}

const TEMPLATE_BUILDERS: Record<CvTemplateSlug, () => JSONContent> = {
  harvard: createHarvardDoc,
  chronological: createChronologicalDoc,
  hybrid: createHybridDoc,
  minimal: createMinimalDoc,
  blank: createBlankDoc,
};

export function createCvDocFromTemplate(slug: CvTemplateSlug): JSONContent {
  return TEMPLATE_BUILDERS[slug]();
}

export function createCvContentFromTemplate(slug: CvTemplateSlug): CvContent {
  return {
    version: 2,
    templateSlug: slug,
    doc: createCvDocFromTemplate(slug),
  };
}
