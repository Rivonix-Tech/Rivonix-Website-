/* =========================================================
   RIVONIX: EDIT YOUR CONTENT HERE
   Projects – for each website:
     name, tag   – project name and short label
     type        – category for the filter buttons (see FILTERS below)
     url         – live link
     image       – homepage screenshot (in /public/assets)
     screenshot  – full-page screenshot, or a list of parts shown one under
                   another; scrolls inside the laptop in "See it in action"
     blurb       – one or two sentences about the project
     features    – a few key things the site does (shown as small tags)
   ========================================================= */

export const CONTACT = {
  email: "rivonixtech@gmail.com",
  whatsapp: "917986294705",          // digits only, with country code
  whatsappDisplay: "+91 79862 94705",
};

export const PROJECTS = [
  {
    name: "Navkar Agencies", tag: "E-commerce", type: "retail",
    url: "https://navkaragencies.in", image: "/assets/navkar-hero.jpg",
    screenshot: ["/assets/navkar-part1.jpg", "/assets/navkar-part2.jpg"],
    blurb: "Website for a Bathinda computer store serving customers since 1997: laptops, custom PCs, CCTV and more.",
    features: ["Product catalogue", "Custom PC builder", "WhatsApp enquiries", "Brand showcase"],
  },
  {
    name: "GNEXT Biofuel", tag: "Business Website", type: "industry",
    url: "https://gnextbiofuel.com", image: "/assets/gnext-hero.jpg",
    screenshot: "/assets/gnext-full.jpg",
    blurb: "Website for a biomass pellet manufacturer in Punjab, selling to industries across India.",
    features: ["Products & pricing", "Quote request form", "FAQ section"],
  },
  {
    name: "Urban Realities", tag: "Web Platform", type: "realestate",
    url: "https://urbanrealities.in", image: "/assets/urban-hero.jpg",
    screenshot: "/assets/urban-full.jpg",
    blurb: "A property platform for finding PGs, shops and rental homes in Bathinda, listed directly by owners.",
    features: ["Property search & filters", "Featured rentals & PGs", "Owner listings"],
  },
  {
    name: "Manoj Sweets", tag: "Online Store", type: "food",
    url: "https://manojsweets.com", image: "/assets/manoj-hero.jpg",
    screenshot: "/assets/manoj-full.jpg",
    blurb: "Online store for a Bathinda sweet shop running since 2002: mithai, dry fruit sweets, savouries and festive gift hampers.",
    features: ["Shop by category", "Gift boxes & hampers", "Delivery across India", "WhatsApp ordering"],
  },
];

export const FILTERS = [
  ["all", "All"],
  ["retail", "Retail"],
  ["industry", "Industry"],
  ["realestate", "Real Estate"],
  ["food", "Food & Sweets"],
];

/* Development services (the "Services" section) */
export const SERVICES = [
  { icon: "</>", title: "Web Development", text: "Fast, responsive, business-ready websites: landing pages, portfolios and online stores." },
  { icon: "▢▢", title: "App Development", text: "Custom mobile & web apps that turn your idea into something people use daily." },
  { icon: "◫", title: "UI / UX Design", text: "Clean, easy-to-use screens designed around your customers before a line of code." },
];

/* Digital marketing services (the "Digital Marketing" section) */
export const MARKETING = [
  { icon: "logo", title: "Branding & Logo", text: "Logo, colours and fonts: a brand kit that makes your business recognisable everywhere." },
  { icon: "poster", title: "Ad Posters & Banners", text: "Eye-catching posters and banners for offers, launches and events." },
  { icon: "social", title: "Social Media Creatives", text: "Scroll-stopping posts and stories for Instagram, Facebook and WhatsApp." },
  { icon: "print", title: "Print Materials", text: "Flyers, brochures and visiting cards that match your brand." },
];

export const PROCESS = [
  { icon: "⌕", title: "Discover", text: "We understand your goals, audience and vision." },
  { icon: "◇", title: "Plan", text: "We shape the right strategy, sitemap and look." },
  { icon: "✎", title: "Create", text: "We design and develop, sharing progress with you." },
  { icon: "➤", title: "Deliver", text: "We launch, refine and help you grow." },
];

export const FAQS = [
  { q: "What services does Rivonix offer?", a: "Two things: development (websites, apps and UI/UX design) and digital marketing (branding and logos, ad posters and banners, social media creatives and print materials)." },
  { q: "Can you build a website from scratch?", a: "Yes. We take your idea from planning and design all the way to development and launch, including domain and hosting setup." },
  { q: "How long does a project take?", a: "It depends on the scope. A poster can take a couple of days while a full website or app takes longer. Share your idea and we'll give you a clear timeline." },
  { q: "How do I start a project?", a: "Message us on WhatsApp or email us with your idea. Use the brief builder below and we'll get back to you within a day." },
];
