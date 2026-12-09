/* =========================================================
   RIVONIX: EDIT YOUR CONTENT HERE
   Projects – for each website:
     name, tag   – project name and short label
     type        – category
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
