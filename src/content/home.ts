// All home page copy and images. Edit text here; the design lives in src/components/home/sections.

import type { AboutContent } from "@/components/home/sections/About";
import type { ContactContent } from "@/components/home/sections/Contact";
import type { ExperienceContent } from "@/components/home/sections/Experience";
import type { HeroContent } from "@/components/home/sections/Hero";
import type { ProjectsContent } from "@/components/home/sections/Projects";
import type { ReviewsContent } from "@/components/home/sections/Reviews";
import type { ServicesContent } from "@/components/home/sections/Services";
import type { ToolsContent } from "@/components/home/sections/Tools";
import type { WebsitesContent } from "@/components/home/sections/Websites";

export const hero: HeroContent = {
  badge: "Explore my",
  title: "Portfolio",
  intro:
    "I design brands, ads, websites and game interfaces that make complex things easy to understand.",
  stats: [
    { value: "8", label: "Years in games & design" },
    { value: "20", label: "Design & dev skills" },
  ],
};

export const about: AboutContent = {
  title: "About me",
  paragraphs: [
    "My name is Malik Abid Ali Awan, a graphic designer, web designer and Unity developer based in Rawalpindi, Pakistan.",
    "By day I design for MedSole RCM, a medical billing company. I create marketing materials, brand assets, ad campaigns and web graphics that help healthcare services communicate clearly, and I manage local business listings and social media pages.",
    "I also design responsive websites in Figma, WordPress and Webflow, and build game UI and interactive prototypes in Unity with C#. Working across all three taught me to start with the person on the other side of the screen.",
  ],
};

// TODO: levels are estimates (0 to 100). Set them to your own rating.
export const tools: ToolsContent = {
  title: "Tools",
  items: [
    { name: "Adobe Photoshop", level: 90 },
    { name: "Adobe Illustrator", level: 85 },
    { name: "Figma", level: 85 },
    { name: "Unity & C#", level: 90 },
    { name: "Adobe After Effects", level: 70 },
    { name: "Blender", level: 65 },
  ],
};

export const experience: ExperienceContent = {
  title: "Experience",
  items: [
    { place: "MedSole RCM", role: "Graphic Designer", dates: "2026 – Present" },
    { place: "Red Cubez Inc.", role: "Developer", dates: "2023 – 2026" },
    { place: "Al Saif Tech", role: "Game Developer", dates: "2018 – Present" },
    {
      place: "Arid Agriculture University",
      role: "Bachelor in Information Technology",
      dates: "2013 – 2017",
    },
  ],
};

export const services: ServicesContent = {
  title: "Services",
  items: [
    "Graphic design",
    "Brand identity",
    "Ad creatives",
    "Social media design",
    "Page & listing management",
    "Web design",
    "UI/UX design",
    "Unity game development",
  ],
};

// Images are in public/images/projects. Tiles open the full image, or href if you add one.
// layout: leave out for tall posts (4:5), "wide" for landscape pieces, "screens" for UI designs.
export const projects: ProjectsContent = {
  title: "Projects",
  more: "See more of my work on Pinterest",
  groups: [
    {
      title: "Designs For MedSole RCM",
      tiles: [
        { title: "Independence Day post", image: "/images/projects/medsole-independence-day.jpg" },
        { title: "Sales Executive hiring post", image: "/images/projects/medsole-hiring.jpg" },
        { title: "Eid Mubarak post", image: "/images/projects/medsole-eid-mubarak.jpg" },
        { title: "12 Rabi ul Awwal post", image: "/images/projects/medsole-rabi-ul-awwal.jpg" },
      ],
    },
    {
      title: "Designs For One O Seven RCM",
      tiles: [
        { title: "AR Specialist hiring post", image: "/images/projects/oneoseven-hiring-ar-specialist.jpg" },
        { title: "Jummah Mubarak post", image: "/images/projects/oneoseven-jummah-mubarak.jpg" },
        { title: "Assistant Manager Credentialing hiring post", image: "/images/projects/oneoseven-hiring-credentialing.jpg" },
        { title: "Rabi ul Awwal post", image: "/images/projects/oneoseven-rabi-ul-awwal.jpg" },
      ],
    },
    {
      title: "UI/UX Designs For ClaimMax RCM",
      layout: "screens",
      tiles: [
        { title: "Eight service cards", image: "/images/projects/claimmax-service-cards.jpg" },
        { title: "Feature section with photo", image: "/images/projects/claimmax-feature-section.jpg" },
        { title: "Five step process", image: "/images/projects/claimmax-five-steps.jpg" },
        { title: "Offset cards with call to action", image: "/images/projects/claimmax-offset-cards.jpg" },
      ],
    },
    {
      title: "Certificates & Packaging",
      layout: "wide",
      tiles: [
        { title: "Certificate of Appreciation, dark", image: "/images/projects/certificate-of-appreciation.jpg" },
        { title: "Annual Dinner gift bags", image: "/images/projects/annual-dinner-gift-bags.jpg" },
        { title: "Certificate of Appreciation, light", image: "/images/projects/certificate-of-appreciation-light.jpg" },
      ],
    },
    {
      title: "Award Designs",
      tiles: [
        { title: "Award of Excellence", image: "/images/projects/award-of-excellence.jpg" },
        { title: "Employee of the Year, green", image: "/images/projects/employee-of-the-year-green.jpg" },
        { title: "Employee of the Year, gold", image: "/images/projects/employee-of-the-year-gold.jpg" },
      ],
    },
  ],
};

// Live websites I designed. Screenshots are in public/images/websites (1440×1000 home page shots).
export const websites: WebsitesContent = {
  title: "Websites",
  lead: "Live websites I designed, from layout and branding to every page. Click any site to visit it.",
  badge: "Designed by me",
  visit: "Visit",
  items: [
    {
      name: "MedSole RCM",
      url: "https://medsolercm.com/",
      type: "Medical billing & revenue cycle management",
      image: "/images/websites/medsolercm.png",
    },
    {
      name: "One O Seven RCM",
      url: "https://oneosevenrcm.com/",
      type: "Full-service medical billing",
      image: "/images/websites/oneosevenrcm.png",
    },
    {
      name: "ClaimMax RCM",
      url: "https://claimmaxrcm.com/",
      type: "Medical billing for healthcare practices",
      image: "/images/websites/claimmaxrcm.png",
    },
    {
      name: "Prime Therapy Billing",
      url: "https://therapybillingcompany.com/",
      type: "Billing for PT, OT, SLP, ABA & mental health",
      image: "/images/websites/therapybillingcompany.png",
    },
    {
      name: "iDental Billing",
      url: "https://identalbilling.com/",
      type: "Dental billing & RCM",
      image: "/images/websites/identalbilling.png",
    },
  ],
};

// Add real client reviews to items: { quote, name, role }.
// While the list is empty, the section invites people to LinkedIn.
export const reviews: ReviewsContent = {
  title: "Reviews",
  items: [],
  invite: "Worked with me? I’d love to hear how it went.",
  inviteButton: "Recommend me on LinkedIn",
};

export const contact: ContactContent = {
  title: "Contact",
  lead: "Have a brand, website or game in mind? Tell me about it.",
};
