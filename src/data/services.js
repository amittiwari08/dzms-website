import { AppWindow, Smartphone, Boxes, Plane, Megaphone, Search, PenTool, Workflow, Cloud, Compass, Wrench, Globe } from "lucide-react";

export const SERVICE_GROUPS = [
  {
    title: "Build",
    desc: "New websites and software, or a proper repair of what you have.",
    items: [
      { name: "Websites and web apps", icon: AppWindow, desc: "Company websites, customer portals and internal tools that run in a browser." },
      { name: "Mobile apps", icon: Smartphone, desc: "Android and iPhone apps, usually from one shared codebase to keep costs down." },
      { name: "ERP and business systems", icon: Boxes, desc: "Stock, orders, billing and staff records in one place instead of many spreadsheets." },
      { name: "Travel websites", icon: Plane, desc: "Destination pages, tour listings and enquiry forms for travel companies." }
    ]
  },
  {
    title: "Grow",
    desc: "Help the right customers find you and understand what you offer.",
    items: [
      { name: "Digital marketing", icon: Megaphone, desc: "Social media and paid campaigns with a set budget and a regular review of results." },
      { name: "SEO", icon: Search, desc: "Technical fixes, page structure and Search Console setup so Google can read your site." },
      { name: "UI and UX design", icon: PenTool, desc: "Screens and page layouts you can review before any code is written." },
      { name: "AI and automation", icon: Workflow, desc: "Less copying and pasting: document search, form handling and routine replies." }
    ]
  },
  {
    title: "Run",
    desc: "Keep everything online, updated and looked after.",
    items: [
      { name: "Cloud setup", icon: Cloud, desc: "Moving applications to the cloud, with backups and deployment set up properly." },
      { name: "IT consulting", icon: Compass, desc: "A second opinion on tools, suppliers and costs before you commit to them." },
      { name: "IT support", icon: Wrench, desc: "Updates, user access, fault finding and routine maintenance." },
      { name: "Domains and hosting", icon: Globe, desc: "Domain names, DNS, SSL certificates and business email, set up in your name." }
    ]
  }
];
export const SERVICE_NAMES = SERVICE_GROUPS.flatMap((g) => g.items.map((s) => s.name));
