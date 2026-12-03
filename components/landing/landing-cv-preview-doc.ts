import type { JSONContent } from "@tiptap/react";

import {
  boldParagraph,
  bulletList,
  contactLine,
  heading,
  nameHeading,
  paragraph,
} from "@/lib/cv/doc-builders";

export const LANDING_CV_PREVIEW_NAME = "Aldy Kusuma";

export const LANDING_CV_PREVIEW_DOC: JSONContent = {
  type: "doc",
  content: [
    nameHeading(LANDING_CV_PREVIEW_NAME, "left"),
    contactLine(
      "Jakarta  ·  aldy.kusuma@email.com  ·  +62 812 555 0148  ·  linkedin.com/in/aldykusuma",
      "left",
    ),
    paragraph(""),
    heading(2, "Professional Summary"),
    paragraph(
      "Software engineer with 5+ years building consumer products in Indonesia. Ships reliable TypeScript systems, partners closely with design, and measures success by user outcomes.",
    ),
    heading(2, "Work Experience"),
    boldParagraph("Senior Software Engineer"),
    paragraph("GoTo  ·  Jakarta  ·  Mar 2023 – Present"),
    bulletList(
      "Led rewrite of merchant checkout in Next.js across GoPay and GoFood entry points",
      "Cut p95 API latency 40% by introducing caching and query redesign across 3 high-traffic services",
      "Mentored 4 engineers; established review standards that reduced production incidents 25%",
    ),
    paragraph(""),
    boldParagraph("Software Engineer"),
    paragraph("Traveloka  ·  Jakarta  ·  Jan 2020 – Feb 2023"),
    bulletList(
      "Built flight-search dashboard used by 12K monthly active internal users",
      "Automated release pipeline; deployment time dropped from 45 minutes to 8 minutes",
    ),
    heading(2, "Education"),
    boldParagraph("S.Kom. Informatika"),
    paragraph("Institut Teknologi Bandung  ·  2019"),
    heading(2, "Skills"),
    paragraph(
      "TypeScript, React, Next.js, Node.js, PostgreSQL, AWS, System design, A/B testing",
    ),
  ],
};
