"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, MagnifyingGlass } from "@phosphor-icons/react/ssr";
import RevealSection from "./RevealSection";
import SkillBadges from "./SkillBadges";

type CertCategory =
  | "All"
  | "Google & Cloud"
  | "Infosys Springboard"
  | "MongoDB"
  | "Hackathons & CTFs"
  | "Automation & Celonis"
  | "Forage & Coursera"
  | "Other";

interface Certification {
  id: number;
  title: string;
  issuer: string;
  category: Exclude<CertCategory, "All">;
  issued?: string;
  credentialId?: string;
  credentialUrl?: string;
  skills?: string[];
}

const CATEGORIES: CertCategory[] = [
  "All",
  "Google & Cloud",
  "Infosys Springboard",
  "MongoDB",
  "Hackathons & CTFs",
  "Automation & Celonis",
  "Forage & Coursera",
  "Other",
];

const CERTIFICATIONS: Certification[] = [
  {
    id: 1,
    title: "Arcade Adventure: Cloud Infrastructure & App Scale",
    issuer: "Google",
    category: "Google & Cloud",
    issued: "Issued Nov 2026",
    credentialId: "29869456",
    credentialUrl:
      "https://www.skills.google/public_profiles/c4a140f7-d8f3-4d46-ab35-b8fca192fa81/badges/29869456",
  },
  {
    id: 2,
    title: "Arcade Voyage: Python Apps & Data Analytics",
    issuer: "Google",
    category: "Google & Cloud",
    issued: "Issued Nov 2026",
    credentialId: "29837185",
    credentialUrl:
      "https://www.skills.google/public_profiles/c4a140f7-d8f3-4d46-ab35-b8fca192fa81/badges/29837185",
  },
  {
    id: 3,
    title: "Arcade Base Camp November 2026",
    issuer: "Google",
    category: "Google & Cloud",
    issued: "Issued Nov 2026",
    credentialId: "29835275",
    credentialUrl:
      "https://www.skills.google/public_profiles/c4a140f7-d8f3-4d46-ab35-b8fca192fa81/badges/29835275",
  },
  {
    id: 4,
    title: "Arcade Trail: Cloud Security & GKE Cost Control",
    issuer: "Google",
    category: "Google & Cloud",
    issued: "Issued Nov 2026",
    credentialId: "29814171",
    credentialUrl:
      "https://www.skills.google/public_profiles/c4a140f7-d8f3-4d46-ab35-b8fca192fa81/badges/29814171",
  },
  {
    id: 5,
    title: "Arcade Simulator: Cloud Infrastructure Engineer",
    issuer: "Google",
    category: "Google & Cloud",
    issued: "Issued Nov 2026",
    credentialId: "29636837",
    credentialUrl:
      "https://www.skills.google/public_profiles/c4a140f7-d8f3-4d46-ab35-b8fca192fa81/badges/29636837",
  },
  {
    id: 6,
    title: "Diwali in the Cloud",
    issuer: "Google",
    category: "Google & Cloud",
    issued: "Issued Nov 2026",
    credentialId: "29717300",
    credentialUrl:
      "https://www.skills.google/public_profiles/c4a140f7-d8f3-4d46-ab35-b8fca192fa81/badges/29717300",
  },
  {
    id: 7,
    title: "Verified Frontend Internship",
    issuer: "DevConnect",
    category: "Other",
  },
  {
    id: 8,
    title: "Implement Speech and Language Solutions with Pre-trained APIs",
    issuer: "Google",
    category: "Google & Cloud",
    issued: "Issued Aug 2026",
    credentialUrl:
      "https://www.credly.com/badges/fe333db7-4ec1-4e7b-b488-cddeec86e79f/linked_in_profile",
  },
  {
    id: 9,
    title: "Using the Google Cloud Speech API",
    issuer: "Google",
    category: "Google & Cloud",
    issued: "Issued Aug 2026",
    credentialUrl:
      "https://www.credly.com/badges/c73ecc78-4896-4e7b-b6cd-7352362b0e51/linked_in_profile",
  },
  {
    id: 10,
    title: "Explore Generative AI with the Vertex AI Gemini API Skill Badge",
    issuer: "Google",
    category: "Google & Cloud",
    issued: "Issued Aug 2026",
    credentialUrl:
      "https://www.credly.com/badges/8cdda3cb-6339-4585-b026-ae92d3d8ef40/linked_in_profile",
  },
  {
    id: 11,
    title:
      "Configure Service Accounts and IAM Roles for Google Cloud Skill Badge",
    issuer: "Google",
    category: "Google & Cloud",
    issued: "Issued Aug 2026",
    credentialUrl:
      "https://www.credly.com/badges/8254dc62-c8f6-4fb0-aa76-88aedc8df0de/linked_in_profile",
  },
  {
    id: 12,
    title: "Build a Website on Google Cloud Skill Badge",
    issuer: "Google",
    category: "Google & Cloud",
    issued: "Issued Aug 2026",
    credentialUrl:
      "https://www.credly.com/badges/c25c6eb8-7a20-4fa0-a5e7-b445d534727f/linked_in_profile",
  },
  {
    id: 13,
    title: "Build Real World AI Applications with Gemini and Imagen Skill Badge",
    issuer: "Google",
    category: "Google & Cloud",
    issued: "Issued Aug 2026",
    credentialUrl:
      "https://www.credly.com/badges/c1d19eeb-ef90-41e6-899e-b995122da332/linked_in_profile",
  },
  {
    id: 14,
    title: "The Basics of Google Cloud Compute Skill Badge",
    issuer: "Google",
    category: "Google & Cloud",
    issued: "Issued Aug 2026",
    credentialUrl:
      "https://www.credly.com/badges/11cb74aa-51c5-4557-b7f6-2eba53daf508/linked_in_profile",
  },
  {
    id: 15,
    title: "Create Your First Gemini Enterprise Application",
    issuer: "Google",
    category: "Google & Cloud",
    issued: "Issued Aug 2026",
    credentialUrl:
      "https://www.credly.com/badges/b69de9de-fd42-411c-9cc4-b40f5da05bf4/linked_in_profile",
  },
  {
    id: 16,
    title: "Develop AI-Powered Prototypes in Google AI Studio",
    issuer: "Google",
    category: "Google & Cloud",
    issued: "Issued Aug 2026",
    credentialUrl:
      "https://www.credly.com/badges/a902a368-5f09-409b-8b5f-f8d49572b25c/linked_in_profile",
  },
  {
    id: 17,
    title: "Automation Developer Career Quest - Start Phase",
    issuer: "Automation Anywhere",
    category: "Automation & Celonis",
    issued: "Issued Aug 2026",
    credentialId: "192153422",
    credentialUrl:
      "https://certificates.automationanywhere.com/8957417b-2e03-451d-ab6d-a0fa61e5829f",
  },
  {
    id: 18,
    title: "Essentials Automation Certification",
    issuer: "Automation Anywhere",
    category: "Automation & Celonis",
    issued: "Issued Aug 2026 · Expires Aug 2028",
    credentialId: "192152446",
    credentialUrl:
      "https://certificates.automationanywhere.com/47d50945-4d42-481e-a01f-064abd0bc67b",
  },
  {
    id: 19,
    title: "Citizen Developer Career Quest - Start Phase",
    issuer: "Automation Anywhere",
    category: "Automation & Celonis",
    issued: "Issued Aug 2026",
    credentialId: "192151617",
    credentialUrl:
      "https://certificates.automationanywhere.com/d75b411c-cbb7-499c-9ba1-0e48acf01293",
  },
  {
    id: 20,
    title: "Celonis Foundations",
    issuer: "Celonis",
    category: "Automation & Celonis",
    issued: "Issued Aug 2026",
    credentialUrl:
      "https://www.credly.com/badges/ecca695f-b94b-41d7-a177-7627d3baebf3/linked_in_profile",
  },
  {
    id: 21,
    title: "Citizen Developer Career Quest - Accelerate Phase",
    issuer: "Automation Anywhere",
    category: "Automation & Celonis",
    issued: "Issued Jan 2025",
    credentialId: "128923918",
    credentialUrl:
      "https://certificates.automationanywhere.com/38652c5a-8732-45d1-9e71-d52151db4f5d",
  },
  {
    id: 22,
    title: "AI Data Strategy with MongoDB",
    issuer: "MongoDB",
    category: "MongoDB",
    issued: "Issued Aug 2026",
    credentialId: "MDBvx4tzg0kym",
    credentialUrl: "https://learn.mongodb.com/c/XJ0Zerg7RyCxufLLQqXzKg",
  },
  {
    id: 23,
    title: "Schema Design Patterns and Anti-patterns",
    issuer: "MongoDB",
    category: "MongoDB",
    issued: "Issued Aug 2026",
    credentialId: "MDBt9pw96ednx",
    credentialUrl: "https://learn.mongodb.com/c/K87aZr91QS-WTwC7hFtstQ",
  },
  {
    id: 24,
    title: "MongoDB Overview",
    issuer: "MongoDB",
    category: "MongoDB",
    issued: "Issued Aug 2026",
    credentialId: "MDBp8y71n50o1",
    credentialUrl: "https://learn.mongodb.com/c/pUrhDWIWRNitDdszqdt_oA",
  },
  {
    id: 25,
    title: "Schema Design Optimization",
    issuer: "MongoDB",
    category: "MongoDB",
    issued: "Issued Aug 2026",
    credentialId: "MDB3yqs542agc",
    credentialUrl: "https://learn.mongodb.com/c/Jcfi1dt9QBG38lyoxckW2Q",
  },
  {
    id: 26,
    title: "Advanced Schema Design Patterns and Anti-patterns",
    issuer: "MongoDB",
    category: "MongoDB",
    issued: "Issued Aug 2026",
    credentialId: "MDB7zhkbuwzg0",
    credentialUrl: "https://learn.mongodb.com/c/kgG6H5ERQRqGfzO6x0icmA",
  },
  {
    id: 27,
    title: "Building an App with Code Agents and MongoDB",
    issuer: "MongoDB",
    category: "MongoDB",
    issued: "Issued Aug 2026",
    credentialId: "MDBw2kji7c69a",
    credentialUrl: "https://learn.mongodb.com/c/MQ0td_EGQSqSafrL2m8kTg",
  },
  {
    id: 28,
    title: "NxtWave Institute of Advanced Technology (XPM 4.0 Fundamentals)",
    issuer: "NxtWave",
    category: "Other",
    credentialId: "AQPNOQLWBN",
    credentialUrl:
      "https://certificates.ccbp.in/academy/xpm-4-0-fundamentals?id=AQPNOQLWBN",
    skills: [
      "Creating Personal Identity",
      "Integrity",
      "Setting Goals & Priorities",
    ],
  },
  {
    id: 29,
    title: "Relational to Document Model",
    issuer: "MongoDB",
    category: "MongoDB",
    issued: "Issued Aug 2026",
    credentialId: "MDB2q9q8fvr7x",
    credentialUrl: "https://learn.mongodb.com/c/LOtsHWB0RceiZvyKEkm42g",
  },
  {
    id: 30,
    title: "Prompt Engineering",
    issuer: "Infosys Springboard",
    category: "Infosys Springboard",
  },
  {
    id: 31,
    title: "Generative AI Unleashing",
    issuer: "Infosys Springboard",
    category: "Infosys Springboard",
  },
  {
    id: 32,
    title: "Artificial Intelligence",
    issuer: "Infosys Springboard",
    category: "Infosys Springboard",
  },
  {
    id: 33,
    title: "Principles of Generative AI Certification",
    issuer: "Infosys Springboard",
    category: "Infosys Springboard",
  },
  {
    id: 34,
    title: "Agile Scrum in Practice",
    issuer: "Infosys Springboard",
    category: "Infosys Springboard",
  },
  {
    id: 35,
    title: "Deep Learning for Developers",
    issuer: "Infosys Springboard",
    category: "Infosys Springboard",
  },
  {
    id: 36,
    title: "Generative Models for Developers",
    issuer: "Infosys Springboard",
    category: "Infosys Springboard",
  },
  {
    id: 37,
    title: "OpenAI Generative Pre-trained Transformer 3 (GPT-3) for Developers",
    issuer: "Infosys Springboard",
    category: "Infosys Springboard",
  },
  {
    id: 38,
    title: "Introduction to OpenAI GPT Models",
    issuer: "Infosys Springboard",
    category: "Infosys Springboard",
  },
  {
    id: 39,
    title: "Artificial Intelligence Primer Certification",
    issuer: "Infosys Springboard",
    category: "Infosys Springboard",
  },
  {
    id: 40,
    title: "Introduction to Robotic Process Automation",
    issuer: "Infosys Springboard",
    category: "Infosys Springboard",
  },
  {
    id: 41,
    title: "Computer Vision 101",
    issuer: "Infosys Springboard",
    category: "Infosys Springboard",
  },
  {
    id: 42,
    title: "Introduction to Deep Learning",
    issuer: "Infosys Springboard",
    category: "Infosys Springboard",
  },
  {
    id: 43,
    title: "Introduction to Artificial Intelligence",
    issuer: "Infosys Springboard",
    category: "Infosys Springboard",
  },
  {
    id: 44,
    title: "Introduction to Natural Language Processing",
    issuer: "Infosys Springboard",
    category: "Infosys Springboard",
  },
  {
    id: 45,
    title: "Introduction to Data Science",
    issuer: "Infosys Springboard",
    category: "Infosys Springboard",
  },
  {
    id: 46,
    title: "Certificate of Participation in Launch Rush (OSDHack'26)",
    issuer: "Unstop",
    category: "Hackathons & CTFs",
    issued: "Issued Apr 2026",
    credentialId: "08012182-3aca-44d7-874d-4700d3d5a495",
    credentialUrl:
      "https://unstop.com/certificate-preview/08012182-3aca-44d7-874d-4700d3d5a495",
  },
  {
    id: 47,
    title: "Campus Ambassador Intern",
    issuer: "Macky's Tech | Software Development Company",
    category: "Other",
    issued: "Issued Jul 2026",
    credentialId: "MTS-2026-0343",
  },
  {
    id: 48,
    title: "Google Play Academy - Store Listing Certificate",
    issuer: "Google Play",
    category: "Google & Cloud",
    issued: "Issued Jun 2026 · Expires Jun 2029",
    credentialId: "186616390",
    credentialUrl:
      "https://www.credential.net/8cf66212-cad3-4933-9d59-5e28f17c5098",
    skills: ["App Growth Marketing", "Mobile Marketing"],
  },
  {
    id: 49,
    title: "Deloitte Australia - Data Analytics Job Simulation",
    issuer: "Forage",
    category: "Forage & Coursera",
    issued: "Issued Jun 2026",
    credentialId: "6dFaCnMNf3Dgk9AzP",
    credentialUrl:
      "https://www.theforage.com/completion-certificates/9PBTqmSxAf6zZTseP/io9DzWKe3PTsiS6GG_9PBTqmSxAf6zZTseP_69cb3654cc1b1634577d9012_1782460642858_completion_certificate.pdf",
    skills: ["Python", "Web Application Security"],
  },
  {
    id: 50,
    title: "Deloitte Australia - Cyber Job Simulation",
    issuer: "Forage",
    category: "Forage & Coursera",
    issued: "Issued Jun 2026",
    credentialId: "W5EXriBCEaMAdWb4N",
    credentialUrl:
      "https://www.theforage.com/completion-certificates/9PBTqmSxAf6zZTseP/E9pA6qsdbeyEkp3ti_9PBTqmSxAf6zZTseP_69cb3654cc1b1634577d9012_1782456454291_completion_certificate.pdf",
    skills: ["Computer Networking", "Data Analysis"],
  },
  {
    id: 51,
    title: "Deloitte Australia - Technology Job Simulation",
    issuer: "Forage",
    category: "Forage & Coursera",
    issued: "Issued Jun 2026",
    credentialId: "i9RMTb3BRb7vkn7WT",
    credentialUrl:
      "https://www.theforage.com/completion-certificates/9PBTqmSxAf6zZTseP/udmxiyHeqYQLkTPvf_9PBTqmSxAf6zZTseP_69cb3654cc1b1634577d9012_1782458373666_completion_certificate.pdf",
    skills: ["Data Structures", "Software Development"],
  },
  {
    id: 52,
    title: "Build a Free Website with WordPress",
    issuer: "Coursera",
    category: "Forage & Coursera",
    issued: "Issued May 2026",
    credentialId: "XIPME9XCH0KA",
    credentialUrl:
      "https://www.coursera.org/account/accomplishments/records/XIPME9XCH0KA",
  },
  {
    id: 53,
    title: "Getting Started with Microsoft Excel",
    issuer: "Coursera",
    category: "Forage & Coursera",
    issued: "Issued May 2026",
    credentialId: "AQD1H08UFI3T",
    credentialUrl:
      "https://www.coursera.org/account/accomplishments/records/AQD1H08UFI3T",
  },
  {
    id: 54,
    title: "Certificate of Participation in Dev Heat Hackathon of Spring Fiesta",
    issuer: "Unstop",
    category: "Hackathons & CTFs",
    issued: "Issued Feb 2026",
    credentialId: "eee06836-c9c3-4cb8-b044-293248c040e2",
    credentialUrl:
      "https://unstop.com/certificate-preview/eee06836-c9c3-4cb8-b044-293248c040e2",
  },
  {
    id: 55,
    title: "Certificate of Participation in WIEgnite 3.0",
    issuer: "Unstop",
    category: "Hackathons & CTFs",
    issued: "Issued Feb 2026",
    credentialId: "9473512d-8b9d-4069-9504-62ee683c9522",
    credentialUrl:
      "https://unstop.com/certificate-preview/9473512d-8b9d-4069-9504-62ee683c9522",
  },
  {
    id: 56,
    title:
      "Certificate of Participation in Policy Hackathon of Policy Conclave'26 - Annual Flagship Event PPOC (IIT Kanpur)",
    issuer: "Unstop",
    category: "Hackathons & CTFs",
    issued: "Issued Feb 2026",
    credentialId: "7eb7caf9-3c7e-4cc3-b519-d752c0851627",
    credentialUrl:
      "https://unstop.com/certificate-preview/7eb7caf9-3c7e-4cc3-b519-d752c0851627",
  },
  {
    id: 57,
    title:
      "Certificate of Participation in Changethon of National Social Summit 2026",
    issuer: "Unstop",
    category: "Hackathons & CTFs",
    issued: "Issued Feb 2026",
    credentialId: "003707cd-7c85-42d3-b167-1dcea6c3d197",
    credentialUrl:
      "https://unstop.com/certificate-preview/003707cd-7c85-42d3-b167-1dcea6c3d197",
  },
  {
    id: 58,
    title: "Certificate of Participation in Opencode'25 of OpenCode 2025",
    issuer: "Unstop",
    category: "Hackathons & CTFs",
    issued: "Issued Feb 2026",
    credentialId: "322ef3b8-eaf5-4d89-ae42-899fa1e5857e",
    credentialUrl:
      "https://unstop.com/certificate-preview/322ef3b8-eaf5-4d89-ae42-899fa1e5857e",
  },
  {
    id: 59,
    title:
      "Certificate of Participation in Convolve 4.0 - A Pan-IIT AI/ML Hackathon (Unstop Holiday Fest 2025)",
    issuer: "Unstop",
    category: "Hackathons & CTFs",
    issued: "Issued Feb 2026",
    credentialId: "b1076624-6a69-485c-b3d4-6f029dbd0924",
    credentialUrl:
      "https://unstop.com/certificate-preview/b1076624-6a69-485c-b3d4-6f029dbd0924",
  },
  {
    id: 60,
    title: "Convolve 4.0 - A Pan-IIT AI/ML Hackathon",
    issuer: "GiveMyCertificate",
    category: "Hackathons & CTFs",
    issued: "Issued Jan 2026",
    credentialId: "685d0a03-c3e1-483b-ba10-50df690575e9",
    credentialUrl:
      "https://certificate.givemycertificate.com/c/685d0a03-c3e1-483b-ba10-50df690575e9",
  },
  {
    id: 61,
    title:
      "Certificate of Participation in Online Round of Digital CyberHunt CTF",
    issuer: "Unstop",
    category: "Hackathons & CTFs",
    issued: "Issued Feb 2026",
    credentialId: "2544e441-29a7-4125-aed3-ccf28e6f2297",
    credentialUrl:
      "https://unstop.com/certificate-preview/2544e441-29a7-4125-aed3-ccf28e6f2297",
  },
  {
    id: 62,
    title: "Certificate of Participation in Code Clash",
    issuer: "Unstop",
    category: "Hackathons & CTFs",
    issued: "Issued Jan 2026",
    credentialId: "439b15df-15f3-4df5-843c-1040d6f6af4f",
    credentialUrl:
      "https://unstop.com/certificate-preview/439b15df-15f3-4df5-843c-1040d6f6af4f",
    skills: ["Full stack developer"],
  },
  {
    id: 63,
    title: "Certificate of Participation in niteCTF 2025",
    issuer: "Unstop",
    category: "Hackathons & CTFs",
    issued: "Issued Dec 2025",
    credentialId: "681c5fde-f645-48ca-86c7-c7691a46a21b",
    credentialUrl:
      "https://unstop.com/certificate-preview/681c5fde-f645-48ca-86c7-c7691a46a21b",
    skills: ["Full stack developer"],
  },
  {
    id: 64,
    title: "Build Your Own Static Website",
    issuer: "NxtWave",
    category: "Other",
    issued: "Issued Feb 2018 · Expired May 2020",
    credentialId: "RGCZQHRXVI",
    credentialUrl:
      "https://s3-ap-south-1.amazonaws.com/nkb-backend-ccbp-media-static/certificates/share/RGCZQHRXVI.png",
    skills: ["Full stack developer"],
  },
];

const INITIAL_ALL_LIMIT = 6;

export default function Certifications(): React.JSX.Element {
  const [selectedCategory, setSelectedCategory] = useState<CertCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [showAllInAllTab, setShowAllInAllTab] = useState(false);

  const counts = useMemo(() => {
    const map: Record<CertCategory, number> = {
      All: CERTIFICATIONS.length,
      "Google & Cloud": 0,
      "Infosys Springboard": 0,
      MongoDB: 0,
      "Hackathons & CTFs": 0,
      "Automation & Celonis": 0,
      "Forage & Coursera": 0,
      Other: 0,
    };
    for (const cert of CERTIFICATIONS) {
      map[cert.category] += 1;
    }
    return map;
  }, []);

  const filteredCerts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CERTIFICATIONS.filter((c) => {
      const matchesCategory =
        selectedCategory === "All" || c.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        c.title.toLowerCase().includes(q) ||
        c.issuer.toLowerCase().includes(q) ||
        (c.credentialId ? c.credentialId.toLowerCase().includes(q) : false)
      );
    });
  }, [selectedCategory, searchQuery]);

  const displayedCerts =
    selectedCategory === "All" && !searchQuery.trim() && !showAllInAllTab
      ? filteredCerts.slice(0, INITIAL_ALL_LIMIT)
      : filteredCerts;

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="py-16 md:py-24 px-4 md:px-6 bg-transparent"
    >
      <div className="container mx-auto max-w-5xl">
        <RevealSection>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div className="flex flex-col gap-3 max-w-[680px]">
              <p className="caption-1 text-[#9B9B9B]">Verified credentials</p>
              <h2
                id="certifications-heading"
                className="heading-4 md:heading-3 text-white"
              >
                {CERTIFICATIONS.length} licenses and technical certifications
              </h2>
            </div>

            <div className="relative w-full md:w-64">
              <MagnifyingGlass
                size={16}
                weight="regular"
                aria-hidden="true"
                className="text-[#9B9B9B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search credentials"
                aria-label="Search credentials"
                className="w-full pl-10 pr-3 py-2 rounded-lg bg-[#181818]/90 backdrop-blur-sm border border-[#272727] body-6 text-white placeholder:text-[#9B9B9B] focus:border-white transition-colors duration-300"
              />
            </div>
          </div>

          <div
            role="group"
            aria-label="Filter certifications by category"
            className="flex flex-wrap gap-2 mb-8"
          >
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => {
                    setSelectedCategory(category);
                    setShowAllInAllTab(false);
                  }}
                  className={`py-2 px-3 rounded-lg button-xsm md:button-sm cursor-pointer border active:scale-[0.98] transition-[transform,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive
                      ? "bg-[#313131] border-[#313131] text-white"
                      : "bg-[#181818]/90 border-[#272727] text-[#9B9B9B] hover:bg-[#272727] hover:text-white"
                  }`}
                >
                  {category} ({counts[category]})
                </button>
              );
            })}
          </div>

          {displayedCerts.length === 0 ? (
            <div className="bg-[#181818]/90 backdrop-blur-sm border border-[#272727] rounded-2xl p-8 flex flex-col items-start gap-4">
              <h3 className="title-2 text-white">
                No matching certifications found
              </h3>
              <p className="body-6 text-[#9B9B9B]">
                Clear your search or category filter to view all{" "}
                {CERTIFICATIONS.length} verified credentials.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchQuery("");
                }}
                className="py-2 px-3 rounded-lg bg-[#313131] hover:bg-[#272727] active:scale-[0.98] button-sm text-white cursor-pointer transition-[transform,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {displayedCerts.map((cert) => (
                <article
                  key={cert.id}
                  className="min-w-0 bg-[#181818]/90 backdrop-blur-sm hover:bg-[#1F1F1F] border border-[#272727] rounded-2xl p-4 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] flex flex-col justify-between gap-3"
                >
                  <div className="min-w-0 flex flex-col gap-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="caption-3 text-white">{cert.issuer}</span>
                      {cert.issued && (
                        <span className="caption-5 text-[#9B9B9B] font-mono">
                          {cert.issued}
                        </span>
                      )}
                    </div>
                    <h3 className="title-3 text-white break-words">
                      {cert.title}
                    </h3>
                    {cert.credentialId && (
                      <p className="caption-5 text-[#9B9B9B] font-mono [overflow-wrap:anywhere]">
                        ID {cert.credentialId}
                      </p>
                    )}
                    <SkillBadges skills={cert.skills} className="mt-1" />
                  </div>

                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-fit inline-flex items-center gap-1 caption-3 text-white hover:opacity-80 transition-opacity duration-300"
                    >
                      <span>Verify credential</span>
                      <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
                    </a>
                  )}
                </article>
              ))}
            </div>
          )}

          {selectedCategory === "All" &&
            !searchQuery.trim() &&
            filteredCerts.length > INITIAL_ALL_LIMIT && (
              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => setShowAllInAllTab((prev) => !prev)}
                  className="py-2 px-3 rounded-lg bg-[#181818] hover:bg-[#272727] active:scale-[0.98] border border-[#272727] button-sm text-white cursor-pointer transition-[transform,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                >
                  {showAllInAllTab
                    ? "Show fewer certifications"
                    : `Show all ${filteredCerts.length} certifications`}
                </button>
              </div>
            )}
        </RevealSection>
      </div>
    </section>
  );
}
