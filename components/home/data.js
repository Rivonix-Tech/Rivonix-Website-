// Copy for the home page (from the Cine-highlands artboard). Projects and contact details live in data/site.js.
import { CONTACT } from "@/data/site";

export const TECH = [
  ["Business Websites", "Fast, mobile-ready websites that tell customers who you are and bring in enquiries."],
  ["Website Makeovers & Optimisation", "Redesign an outdated site, speed it up and fix what stops visitors from getting in touch."],
  ["Online Stores", "Sell online with product catalogues, carts, payments and WhatsApp ordering."],
  ["Billing & POS", "Quick billing and point-of-sale for your counter, with invoices, receipts and daily sales reports."],
  ["Smart Dashboards & Analytics", "See sales, stock and performance in one place, with live charts and reports you can act on."],
  ["AI-Based Solutions", "Chatbots, automation and AI tools that answer customers and take repetitive work off your plate."],
  ["Inventory & ERP", "Track stock, purchases and orders across your business, with alerts before you run out."],
  ["Custom Software", "Have a process no off-the-shelf tool fits? We build software around the way you work."],
  ["Website Fixes & Support", "Already have a website that is broken, slow or out of date? We repair it and keep it running, even if someone else built it."],
];

export const MKT = [
  ["Branding & Logos", "Logos, brand kits and interface design that make your business look as good as it works."],
  ["Ad Posters & Banners", "Offers, launches and festival campaigns, designed to stop the scroll and the passer-by."],
  ["Social Media Creatives", "Posts, stories and reel covers in one consistent look, ready to publish."],
  ["Print Materials", "Visiting cards, flyers, menus and standees, set up correctly for the printer."],
];

export const LOOP = ["Business Websites", "Website Fixes", "Website Makeovers", "Online Stores", "Billing & POS", "Dashboards & Analytics", "AI Solutions", "Inventory & ERP", "Custom Software", "Branding & Logos", "Ad Posters & Banners", "Social Media Creatives", "Print Materials"];

export const STEPS = [
  ["Brief", "Message us on WhatsApp or email with your idea. We reply within a day with questions, a scope and a timeline."],
  ["Design", "You see how it will look before anything is built, and change what you do not like."],
  ["Build", "We develop it, test it on real phones and share a preview link as it comes together."],
  ["Launch", "Domain, hosting and go-live are handled for you. Then the marketing starts bringing people in."],
];

export const FAQS = [
  ["What services does Rivonix offer?", "Two things: development (new websites, fixes for existing ones, apps and UI/UX design) and digital marketing (branding and logos, ad posters and banners, social media creatives and print materials)."],
  ["Where is Rivonix based?", "In Bathinda, Punjab. We work with businesses in Bathinda and with clients across India and worldwide over WhatsApp, email and calls."],
  ["Can you build a website from scratch?", "Yes. We take your idea from planning and design all the way to development and launch, including domain and hosting setup."],
  ["How long does a project take?", "Most business websites take 1 to 2 weeks from brief to launch, and a poster or social creative takes a couple of days. Online stores and custom software are scoped per project. Either way, you get a clear timeline within a day of sending your idea."],
  ["How do I start a project?", `Send your idea on WhatsApp (${CONTACT.whatsappDisplay}) or email it to ${CONTACT.email}. We reply within a day with questions, a scope and a timeline.`],
];

export const NEEDS = ["Website", "Online store", "Custom software", "Marketing", "Tech and marketing"];

// [tier, badge, name, f0..f3, who]
export const PLANS = {
  tech: [
    ["Website", "", "Business website", "Fast, mobile-ready pages", "Enquiry and WhatsApp buttons", "Domain and hosting setup", "Makeover or fixes for an existing site", "For businesses that need to be found online."],
    ["Store", "Sell online", "Online store", "Product catalogue and cart", "Payments and WhatsApp ordering", "Billing and POS for the counter", "Stock tracking with alerts", "For shops ready to sell beyond the counter."],
    ["Custom", "", "Software for your business", "Dashboards and live reports", "Inventory and ERP", "AI chatbots and automation", "Tools built around your process", "For work no ready-made tool fits."],
  ],
  mkt: [
    ["Brand", "", "Logo and brand kit", "Logo design", "Colours and type", "Interface design", "Visiting cards", "For new businesses and fresh starts."],
    ["Campaign", "Print and digital", "Posters and banners", "Offer and launch posters", "Festival campaigns", "Flyers, menus and standees", "Files set up for the printer", "For sales, launches and festivals."],
    ["Social", "", "Social media creatives", "Posts and stories", "Reel covers", "One consistent look", "Ready to publish", "For staying visible every week."],
  ],
};

export const USPS = {
  tech: [
    ["Reply within a day", "With questions, a scope and a timeline."],
    ["Design first", "You see how it will look before anything is built."],
    ["Preview as we build", "Tested on real phones and shared as a link."],
    ["Launch handled", "Domain, hosting and go-live are done for you."],
  ],
  mkt: [
    ["Reply within a day", "With questions, a scope and a timeline."],
    ["See it before it ships", "You see the designs and change what you do not like."],
    ["One consistent look", "Posts, posters and print that match each other."],
    ["Ready to use", "Files set up for the printer or ready to publish."],
  ],
};
