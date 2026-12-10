// Everything a visitor reads lives here, so Precious can update her
// portfolio without touching the components. Lines marked TODO need her input.

export const profile = {
  name: "Precious Imogu",
  firstName: "Precious",
  role: "Web Developer",
  tagline: "I design and build websites that feel as good as they look.",
  intro:
    "Front-end developer and designer working in React, Python and Three.js. I take a brand from a blank page to a live shop that people actually buy from.",
  // TODO: Precious to confirm or rewrite in her own words.
  about: [
    "I care about the whole journey: how a brand looks, how a page moves, and how quickly someone can find what they came for and check out.",
    "My flagship project is Silverline Atelier, a live fashion store I designed and built on the front end, from the logo and stationery to every screen customers and the shop owner use.",
    "I work in React and Next.js on the front end, Python for scripting and back-end work, and Three.js when a page deserves a little depth.",
  ],
  location: "Nigeria", // TODO: confirm city
  email: "hello@example.com", // TODO: Precious's email
  links: [
    { label: "GitHub", href: "https://github.com/" }, // TODO: her GitHub profile
    { label: "LinkedIn", href: "https://www.linkedin.com/" }, // TODO: her LinkedIn
  ],
  available: true,
};

export const featured = {
  slug: "silverline-atelier",
  name: "Silverline Atelier",
  url: "https://silverlineatelier.com",
  year: "2026",
  kind: "E-commerce · Brand identity · Web app",
  summary:
    "A fashion boutique's complete online home: brand identity, storefront, checkout and the owner's back office, live at silverlineatelier.com.",
  role: "Design and front-end development",
  credit: "Back end built in collaboration with Randalf Osabuohien.",
  stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Three.js", "Netlify"],
  challenge:
    "Silverline needed more than a template shop. The owner wanted a brand that felt like an atelier, a store that works well on a phone over a slow connection, and a back office she could run herself without a developer.",
  approach: [
    {
      title: "A brand first",
      text: "Wordmark, monogram and a maroon-and-silver palette, then carried through invoices, receipts and the letterhead so the shop feels the same online and on paper.",
    },
    {
      title: "Mobile before desktop",
      text: "Most customers arrive from social media on a phone. Every page was designed at phone size first, with responsive images sized per device so pages stay fast.",
    },
    {
      title: "Made for the owner, too",
      text: "The admin side is an installable app: orders, products, promotions and customers in plain language, so the owner runs the shop day to day on her own.",
    },
  ],
  features: [
    { title: "Storefront & shop", text: "Hero carousel, collections, product pages and a shopping bag, all tuned for phones." },
    { title: "Checkout & delivery", text: "Local and international delivery with clear steps and order updates by email." },
    { title: "Promotions", text: "A hanging-tag pop-up for the current offer, shown in the shop and in the bag so nobody misses it." },
    { title: "AI shopper", text: "A shopping assistant the owner names herself, helping customers find the right piece." },
    { title: "Owner's back office", text: "An installable admin app for orders, vendors, riders, promotions and email offers." },
    { title: "Stationery", text: "Matching invoice, receipt and letterhead, so every touchpoint carries the brand." },
  ],
  images: [
    { src: "/work/silverline-home.jpg", alt: "Silverline Atelier home page with the hero carousel" },
    { src: "/work/silverline-offer.jpg", alt: "The hanging-tag pop-up announcing the current offer", shot: true },
    { src: "/work/silverline-shop.jpg", alt: "The shop page with the offer banner and product grid", shot: true },
    { src: "/work/silverline-logos.png", alt: "Logo sheet in four colourways" },
    { src: "/work/silverline-invoice.png", alt: "Branded invoice from the stationery set" },
  ],
};

export const skills = [
  {
    group: "Front end",
    items: ["React", "Next.js", "TypeScript", "JavaScript", "HTML & CSS", "Tailwind CSS", "Responsive design", "Accessibility"],
  },
  {
    group: "Python & back end",
    items: ["Python", "REST APIs", "PostgreSQL", "Prisma", "Authentication", "Automation scripts"],
  },
  {
    group: "3D & motion",
    items: ["Three.js", "WebGL shaders", "Scroll & hover animation", "Performance tuning"],
  },
  {
    group: "Design & tools",
    items: ["Brand identity", "UI design", "Figma", "Git & GitHub", "Netlify", "Vite"],
  },
];

export const process = [
  { n: "01", title: "Listen", text: "Who buys, on what phone, and what the owner needs to do every day." },
  { n: "02", title: "Design", text: "Brand and screens together, so the site looks like the business it serves." },
  { n: "03", title: "Build", text: "Clean React components, fast images and pages that work on slow networks." },
  { n: "04", title: "Hand over", text: "A site the owner can run herself, with someone to call when she wants more." },
];
