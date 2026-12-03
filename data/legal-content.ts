export type LegalSection = {
  id: string;
  title: string;
  paragraphs: string[];
};

export type LegalDocument = {
  title: string;
  description: string;
  lastUpdated: string;
  sections: LegalSection[];
};

export const legalContactEmail = "support@jobmetry.com";

export const termsOfService: LegalDocument = {
  title: "Terms of Service",
  description:
    "The terms that govern your use of Jobmetry, our job search tracking platform.",
  lastUpdated: "July 14, 2026",
  sections: [
    {
      id: "acceptance",
      title: "1. Acceptance of Terms",
      paragraphs: [
        "By accessing or using Jobmetry (\"Jobmetry,\" \"we,\" \"us,\" or \"our\"), you agree to these Terms of Service (\"Terms\"). If you do not agree, do not use the service.",
        "If you use Jobmetry on behalf of an organization, you represent that you have authority to bind that organization to these Terms.",
      ],
    },
    {
      id: "service",
      title: "2. The Service",
      paragraphs: [
        "Jobmetry is a web application that helps you organize and track your job search, including applications, interview stages, reminders, and related analytics.",
        "We may update, improve, or discontinue features at any time. We try to provide reliable access to the service, but we do not guarantee uninterrupted or error-free operation.",
      ],
    },
    {
      id: "accounts",
      title: "3. Accounts and Eligibility",
      paragraphs: [
        "You must be at least 16 years old to use Jobmetry. You are responsible for maintaining the security of the account credentials associated with your sign-in method.",
        "You may sign in using Google authentication. You agree to provide accurate information and to keep your account details current.",
        "You are responsible for all activity that occurs under your account. Notify us promptly at support@jobmetry.com if you believe your account has been compromised.",
      ],
    },
    {
      id: "acceptable-use",
      title: "4. Acceptable Use",
      paragraphs: [
        "You agree not to misuse Jobmetry. This includes, without limitation: violating applicable laws; attempting to gain unauthorized access to the service or other users' data; interfering with or disrupting the service; scraping or harvesting data through automated means without our permission; uploading malicious code; or using the service to harass, abuse, or harm others.",
        "You retain ownership of the content you submit to Jobmetry, such as application notes, company names, and interview details. You grant us a limited license to host, process, and display that content solely to operate and improve the service for you.",
      ],
    },
    {
      id: "privacy",
      title: "5. Privacy",
      paragraphs: [
        "Our Privacy Policy explains how we collect, use, and protect personal information. By using Jobmetry, you also agree to our Privacy Policy.",
      ],
    },
    {
      id: "fees",
      title: "6. Fees",
      paragraphs: [
        "Jobmetry may offer free and paid features. If paid plans are introduced, we will describe pricing and billing terms before you are charged. Unless otherwise stated, fees are non-refundable except where required by law.",
      ],
    },
    {
      id: "termination",
      title: "7. Termination",
      paragraphs: [
        "You may stop using Jobmetry at any time by signing out. You can permanently delete your account from Settings → Account. You may also request account deletion by contacting support@jobmetry.com.",
        "We may suspend or terminate your access if you violate these Terms, if required by law, or if we discontinue the service. Upon termination, your right to use Jobmetry ends immediately.",
      ],
    },
    {
      id: "disclaimers",
      title: "8. Disclaimers",
      paragraphs: [
        "Jobmetry is provided on an \"as is\" and \"as available\" basis. To the fullest extent permitted by law, we disclaim all warranties, whether express or implied, including implied warranties of merchantability, fitness for a particular purpose, and non-infringement.",
        "Jobmetry is a productivity tool. We do not guarantee employment outcomes, interview results, or the accuracy of information you store in the service.",
      ],
    },
    {
      id: "liability",
      title: "9. Limitation of Liability",
      paragraphs: [
        "To the fullest extent permitted by law, Jobmetry and its operators will not be liable for any indirect, incidental, special, consequential, or punitive damages, or for any loss of profits, data, goodwill, or business opportunities arising from your use of the service.",
        "Our total liability for any claim relating to the service will not exceed the greater of the amount you paid us in the twelve months before the claim or fifty U.S. dollars (USD $50).",
      ],
    },
    {
      id: "changes",
      title: "10. Changes to These Terms",
      paragraphs: [
        "We may update these Terms from time to time. When we make material changes, we will update the \"Last updated\" date on this page and, where appropriate, provide additional notice within the app.",
        "Your continued use of Jobmetry after changes become effective constitutes acceptance of the revised Terms.",
      ],
    },
    {
      id: "contact",
      title: "11. Contact",
      paragraphs: [
        "Questions about these Terms can be sent to support@jobmetry.com.",
      ],
    },
  ],
};

export const privacyPolicy: LegalDocument = {
  title: "Privacy Policy",
  description:
    "How Jobmetry collects, uses, and protects information when you use our job search tracker.",
  lastUpdated: "July 14, 2026",
  sections: [
    {
      id: "overview",
      title: "1. Overview",
      paragraphs: [
        "This Privacy Policy describes how Jobmetry (\"Jobmetry,\" \"we,\" \"us,\" or \"our\") handles personal information when you visit our website, create an account, or use our job search tracking features.",
        "By using Jobmetry, you agree to the practices described in this policy.",
      ],
    },
    {
      id: "information-we-collect",
      title: "2. Information We Collect",
      paragraphs: [
        "Account information: When you sign in with Google, we receive information made available by your Google account, such as your name, email address, and profile image.",
        "Job search data you provide: This includes application details (company names, roles, statuses, locations, salary ranges, notes, links, and dates), interview stages, reminders, and analytics derived from your activity in the app.",
        "Technical information: We automatically collect information needed to operate the service, such as browser type, device information, IP address, session identifiers, and usage logs.",
        "Cookies and similar technologies: We use cookies and related technologies to keep you signed in, remember preferences such as theme settings, and protect the service.",
      ],
    },
    {
      id: "how-we-use",
      title: "3. How We Use Information",
      paragraphs: [
        "We use personal information to provide and maintain Jobmetry, authenticate users, store and display your job search data, send service-related communications, improve performance and reliability, detect abuse or security issues, and comply with legal obligations.",
        "We do not sell your personal information.",
      ],
    },
    {
      id: "legal-bases",
      title: "4. Legal Bases for Processing",
      paragraphs: [
        "Where applicable law requires a legal basis, we process personal information to perform our contract with you, based on your consent (for example, when you choose to sign in with Google), to comply with legal obligations, and for our legitimate interests in operating, securing, and improving Jobmetry.",
      ],
    },
    {
      id: "sharing",
      title: "5. How We Share Information",
      paragraphs: [
        "We share information with service providers that help us run Jobmetry, including Supabase for authentication, database hosting, and infrastructure, and Google for sign-in services. These providers process data on our behalf under contractual safeguards.",
        "We may disclose information if required by law, to protect the rights and safety of users or the public, or in connection with a merger, acquisition, or sale of assets, subject to appropriate protections.",
        "We do not share your private job search records with other users unless you explicitly choose to do so through a product feature we provide for that purpose.",
      ],
    },
    {
      id: "retention",
      title: "6. Data Retention",
      paragraphs: [
        "We retain account and job search data for as long as your account is active or as needed to provide the service. When you delete your account in Settings, or request deletion another way, we delete or anonymize personal information within a reasonable period, except where retention is required by law or for legitimate business needs such as security and fraud prevention.",
      ],
    },
    {
      id: "security",
      title: "7. Security",
      paragraphs: [
        "We use administrative, technical, and organizational measures designed to protect personal information, including encrypted connections and access controls. No method of transmission or storage is completely secure, and we cannot guarantee absolute security.",
      ],
    },
    {
      id: "your-rights",
      title: "8. Your Rights and Choices",
      paragraphs: [
        "Depending on where you live, you may have rights to access, correct, delete, or export personal information, or to object to or restrict certain processing.",
        "You can sign out at any time to end your active session. You can permanently delete your account and associated data from Settings → Account. To request access, correction, or deletion another way, contact support@jobmetry.com.",
        "You may be able to manage certain Google account permissions through your Google account settings.",
      ],
    },
    {
      id: "children",
      title: "9. Children's Privacy",
      paragraphs: [
        "Jobmetry is not directed to children under 16, and we do not knowingly collect personal information from children under 16. If you believe a child has provided us personal information, contact us and we will take appropriate steps to delete it.",
      ],
    },
    {
      id: "international",
      title: "10. International Users",
      paragraphs: [
        "If you access Jobmetry from outside the country where our infrastructure providers operate, your information may be processed in other jurisdictions that may have different data protection laws.",
      ],
    },
    {
      id: "changes",
      title: "11. Changes to This Policy",
      paragraphs: [
        "We may update this Privacy Policy from time to time. When we make material changes, we will update the \"Last updated\" date on this page and, where appropriate, provide additional notice within the app.",
      ],
    },
    {
      id: "contact",
      title: "12. Contact",
      paragraphs: [
        "Privacy questions or requests can be sent to support@jobmetry.com.",
      ],
    },
  ],
};
