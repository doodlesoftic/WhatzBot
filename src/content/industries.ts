export interface IndustryItem {
  slug: string;
  title: string;
  h1: string;
  sub: string;
  painPoints: { title: string; text: string }[];
  automations: string[];
  scenario: {
    title: string;
    messages: { from: "user" | "bot"; text: string }[];
  };
  faq: { q: string; a: string }[];
  image: string;
}

export const INDUSTRIES: IndustryItem[] = [
  {
    slug: "ecommerce",
    title: "E-commerce",
    h1: "Sell more on WhatsApp, on autopilot",
    sub: "Recover abandoned carts, convert COD orders to prepaid and send live shipping updates with Shopify and WooCommerce sync.",
    painPoints: [
      { title: "High cart abandonment", text: "Email reminders get ignored; WhatsApp messages get read in minutes." },
      { title: "RTO on COD orders", text: "Confirm cash-on-delivery orders or nudge buyers to pay via UPI." },
      { title: "Repetitive order queries", text: "Let bots answer 'Where is my order?' 24/7." },
    ],
    automations: [
      "Abandoned cart recovery",
      "COD to prepaid",
      "Order and dispatch updates",
      "Catalog browsing and checkout",
      "Re-order drips",
      "Shopify and WooCommerce sync",
    ],
    scenario: {
      title: "Abandoned Cart Recovery",
      messages: [
        { from: "bot", text: "Hi Priya, you left the Blue Kurta (Size M) in your cart. Want 15% off to complete your order?" },
        { from: "user", text: "Yes, send link" },
        { from: "bot", text: "Done! Here is your 1-tap checkout link with 15% off applied." },
      ],
    },
    faq: [
      { q: "Does it sync with Shopify and WooCommerce?", a: "Yes, direct sync is included in Go, Pro and Enterprise." },
    ],
    image: "/images/industry-ecommerce.webp",
  },
  {
    slug: "healthcare",
    title: "Health Care",
    h1: "Fewer no-shows, faster patient answers",
    sub: "Automate appointment booking, reminders, report-ready alerts and triage routing with consent-first messaging.",
    painPoints: [
      { title: "Missed appointments", text: "Automated reminders reduce no-shows without front-desk calls." },
      { title: "Overloaded reception", text: "Answer clinic timings, doctor availability and directions automatically." },
    ],
    automations: [
      "Appointment booking and reminders",
      "Report-ready alerts",
      "FAQ and triage routing to staff",
      "Follow-up care messages",
      "Consent-first messaging",
      "Phone number masking",
    ],
    scenario: {
      title: "Clinic Appointment Booking",
      messages: [
        { from: "user", text: "I want to book a dental checkup tomorrow." },
        { from: "bot", text: "Dr. Rao has slots at 11:00 AM and 4:30 PM. Which works for you?" },
        { from: "user", text: "11:00 AM" },
        { from: "bot", text: "Confirmed for tomorrow at 11:00 AM. We will send a reminder 2 hours before." },
      ],
    },
    faq: [
      { q: "Can agents see patient phone numbers?", a: "You can enable Phone Number Masking in team permissions." },
    ],
    image: "/images/industry-healthcare.webp",
  },
  {
    slug: "restaurant-cafe",
    title: "Restaurant and Cafe",
    h1: "Fill tables and deliver faster",
    sub: "Share your menu catalog, take table reservations, send order status and run loyalty broadcasts on WhatsApp.",
    painPoints: [
      { title: "Commission-heavy aggregators", text: "Take direct orders from repeat diners on WhatsApp." },
      { title: "Missed table bookings", text: "Confirm reservations instantly, even during rush hours." },
    ],
    automations: [
      "Menu and catalog",
      "Table reservations",
      "Order status",
      "Loyalty and offer broadcasts",
      "Feedback collection",
      "Festive menu drops",
    ],
    scenario: {
      title: "Table Reservation",
      messages: [
        { from: "user", text: "Table for 4 tonight at 8 PM?" },
        { from: "bot", text: "Yes, we have a table at 8:00 PM! Shall I confirm under your name?" },
        { from: "user", text: "Yes please" },
        { from: "bot", text: "Table confirmed for 4 at 8:00 PM. See you tonight!" },
      ],
    },
    faq: [
      { q: "Can I share my menu?", a: "Yes, share PDF menus or interactive WhatsApp Catalogs." },
    ],
    image: "/images/industry-restaurant.webp",
  },
  {
    slug: "spa-salons",
    title: "Spa and Salons",
    h1: "Keep your calendar full",
    sub: "Let clients browse your service menu, book slots, reschedule in one tap and receive festive offers.",
    painPoints: [
      { title: "Empty mid-week slots", text: "Send targeted offers to past clients." },
      { title: "Back-and-forth scheduling", text: "Let clients pick a service and time slot in chat." },
    ],
    automations: [
      "Service menu",
      "Slot booking and reminders",
      "Reschedule in one tap",
      "Membership and festive offers",
      "Review requests",
      "Repeat visit drips",
    ],
    scenario: {
      title: "Salon Slot Booking",
      messages: [
        { from: "bot", text: "Hi! Ready to book your haircut or spa session? Pick a service below." },
        { from: "user", text: "Haircut - Saturday 3 PM" },
        { from: "bot", text: "Booked for Saturday at 3:00 PM. Tap here anytime if you need to reschedule." },
      ],
    },
    faq: [
      { q: "Can clients reschedule?", a: "Yes, interactive buttons let clients reschedule in one tap." },
    ],
    image: "/images/industry-spa.webp",
  },
  {
    slug: "event-exhibition",
    title: "Event and Exhibition",
    h1: "Registrations, reminders and on-site help",
    sub: "Deliver tickets, share venue maps and agendas, capture exhibitor leads and send session reminders on WhatsApp.",
    painPoints: [
      { title: "Low show-up rates", text: "Send venue and session reminders on WhatsApp the morning of the event." },
      { title: "Manual attendee support", text: "Answer parking, badge and schedule questions automatically." },
    ],
    automations: [
      "Registration and ticket delivery",
      "Agenda and venue info",
      "Exhibitor lead capture",
      "Session reminders",
      "Post-event follow-up",
      "QR badge delivery",
    ],
    scenario: {
      title: "Event Ticket & Venue Info",
      messages: [
        { from: "bot", text: "You are registered for Tech Expo 2026! Here is your QR pass." },
        { from: "user", text: "Where is Hall B?" },
        { from: "bot", text: "Hall B is on Level 2, East Wing. Keynote starts at 10:00 AM." },
      ],
    },
    faq: [
      { q: "Can we send QR passes?", a: "Yes, send images and PDFs with your broadcast or webhook." },
    ],
    image: "/images/industry-events.webp",
  },
  {
    slug: "education",
    title: "Education",
    h1: "Admissions and learner support at scale",
    sub: "Capture student enquiries, share course details and fee structures, hand over to counsellors and send class reminders.",
    painPoints: [
      { title: "Slow enquiry response", text: "Students message multiple institutes; reply in seconds to win admissions." },
      { title: "Counsellor overload", text: "Qualify course interest before routing to a counsellor." },
    ],
    automations: [
      "Enquiry capture",
      "Course info and fee flows",
      "Counsellor handover",
      "Class reminders",
      "Community broadcasts",
      "Document collection",
    ],
    scenario: {
      title: "Admissions Enquiry",
      messages: [
        { from: "user", text: "Tell me about the Data Science cohort." },
        { from: "bot", text: "Our next cohort starts Monday. Here is the brochure. Want to speak with a counsellor?" },
        { from: "user", text: "Yes" },
        { from: "bot", text: "Assigned to Ananya from Admissions. She will message you shortly." },
      ],
    },
    faq: [
      { q: "Can we route by course?", a: "Yes, Automatic Agent Routing assigns enquiries by course or campus." },
    ],
    image: "/images/industry-education.webp",
  },
  {
    slug: "real-estate",
    title: "Real Estate",
    h1: "Qualify buyers before your agents call",
    sub: "Capture budget, location and BHK preferences, send brochures and floor plans, and book site visits automatically.",
    painPoints: [
      { title: "Unqualified leads", text: "Collect budget and timeline in chat before an agent calls." },
      { title: "Delayed brochure sharing", text: "Send floor plans and location pins the moment a lead enquires." },
    ],
    automations: [
      "Lead qualification (budget, location, BHK)",
      "Brochure and floor-plan delivery",
      "Site-visit booking",
      "Follow-up drips",
      "Click-to-WhatsApp ad flows",
      "CRM sync",
    ],
    scenario: {
      title: "Property Lead Qualification",
      messages: [
        { from: "bot", text: "Thanks for enquiring about Skyview Residences! Are you looking for 2 BHK or 3 BHK?" },
        { from: "user", text: "3 BHK" },
        { from: "bot", text: "Great! Here is the 3 BHK floor plan PDF. Would you like to book a site visit this weekend?" },
      ],
    },
    faq: [
      { q: "Does it work with Meta Lead Ads?", a: "Yes, connect Click-to-WhatsApp ads or webhooks from your CRM." },
    ],
    image: "/images/industry-realestate.webp",
  },
];
