/* ==========================================================================
   MISSION DATA — every piece of portfolio content lives here.
   Edit this file to update projects, experience, links and copy.
   ========================================================================== */
window.SITE = {
  name: "Suryaprakash S",
  short: "SURYA",
  role: "Product & UI/UX Designer",
  location: "Bengaluru, India — working globally",
  email: "postsuryaprakash1305@gmail.com",
  phone: "+91 96554 01406",
  phoneRaw: "+919655401406",
  whatsapp: "https://wa.me/919655401406",
  resume: "https://drive.google.com/file/d/1n1Y-meJkgc0ljc2psp1ZdXpGJTWEHWAr/view?usp=sharing",
  socials: [
    { label: "LinkedIn", short: "IN", url: "https://www.linkedin.com/in/suryaprakash-s-767ba2285/" },
    { label: "Behance", short: "BE", url: "https://www.behance.net/suryaprakashs1305" },
    { label: "Dribbble", short: "DR", url: "https://dribbble.com/suryaprakash_s" },
    { label: "WhatsApp", short: "WA", url: "https://wa.me/919655401406" }
  ],

  skills: [
    { group: "User Research", items: ["Contextual interviews", "Competitive analysis", "Heuristic evaluation", "User interviews"] },
    { group: "Experience Design", items: ["Information architecture", "Journey mapping", "Wireframing", "Prototyping", "System design"] },
    { group: "Interface Design", items: ["Branding", "Vector illustration", "Data visualisation", "HTML / CSS / JS"] },
    { group: "Toolkit", items: ["Figma", "Sketch", "Framer", "Spline", "Origami Studio", "Illustrator", "Photoshop", "After Effects"] }
  ],

  projects: [
    {
      id: "aayur-care",
      image: "assets/img/aayur-care.jpg",
      imageAlt: "Astronaut performing an eye ultrasound scan aboard the ISS",
      outcomeImage: "assets/img/aayur-care-out.jpg",
      outcomeAlt: "Ultrasound eye imaging in orbit",
      code: "M-01",
      title: "Aayur Care",
      subtitle: "Reimbursement App",
      year: "2024",
      kind: "mobile",
      tags: ["Mobile App", "UX Research", "Healthcare"],
      role: "UI/UX Designer",
      duration: "Mar 2024 — Jan 2025",
      platform: "iOS & Android",
      summary: "A mobile app for clients and administrative staff that turns medical reimbursement — a paper-heavy, anxious process — into a clear, trackable flow.",
      challenge: "Claimants had no visibility into where their reimbursement stood, and admin staff juggled documents across channels. Every unanswered status question became a support call.",
      approach: [
        ["Discover", "Mapped the claim journey end-to-end from both sides — the client filing a claim and the admin verifying it — to find where trust breaks."],
        ["Define", "Reduced the claim to a small set of states anyone can read at a glance, and designed the information architecture around them."],
        ["Design", "Built the end-to-end flows: claim creation, document upload, status tracking and admin review, with vibrant but calm visuals suited to healthcare."],
        ["Deliver", "Worked closely with the development team through hand-off so the shipped flows matched the prototype."]
      ],
      outcome: "A single source of truth for every claim: clients see exactly where they are, and admins review from one queue instead of scattered threads.",
      link: null
    },
    {
      id: "yatriyoo",
      image: "assets/img/yatriyoo.jpg",
      imageAlt: "The Milky Way over Earth at night, seen from the ISS",
      outcomeImage: "assets/img/yatriyoo-out.jpg",
      outcomeAlt: "Rover tracks across Mars seen from orbit",
      code: "M-02",
      title: "Yatriyoo",
      subtitle: "Bus Booking",
      year: "2024",
      kind: "mobile",
      tags: ["Travel", "UI Design", "Conversion"],
      role: "UI/UX Designer",
      duration: "2024",
      platform: "Mobile & Web",
      summary: "UI design for a bus-booking platform, focused on the three moments that decide a sale: seat selection, fare clarity and checkout.",
      challenge: "Bus booking flows tend to bury the price and make seat choice fiddly on small screens. Travellers drop off right before paying.",
      approach: [
        ["Research", "Studied the bus-booking experience and competing apps to see where travellers hesitate."],
        ["Seat map", "Designed a touch-friendly seat layout with clear availability and gender-reserved seat states."],
        ["Fare clarity", "Kept the full fare visible and broken down from search to payment — no surprises at the last step."],
        ["Checkout", "Shortened checkout to the minimum fields with saved passengers and a persistent summary."]
      ],
      outcome: "A booking flow where the price is never hidden and the seat map works with one thumb.",
      link: null
    },
    {
      id: "khatamatrix",
      image: "assets/img/khatamatrix.jpg",
      imageAlt: "South India at night from the ISS",
      outcomeImage: "assets/img/khatamatrix-out.jpg",
      outcomeAlt: "City lights on Earth at night",
      code: "M-03",
      title: "KhataMatrix",
      subtitle: "Web Platform & App UI",
      year: "2025",
      kind: "web",
      tags: ["Web", "Front-end", "Lead Gen"],
      role: "UI/UX Designer & Web Developer",
      duration: "May 2025 — 2026",
      platform: "Responsive web + mobile app UI",
      summary: "Complete design and development of the KhataMatrix website — a Bengaluru-based service for Khata transfers and registrations across Bengaluru and Mysore — plus the mobile app UI.",
      challenge: "Property paperwork is confusing, and visitors arrive unsure which service they even need. The site had to explain, reassure and convert into a booking or lead.",
      approach: [
        ["Structure", "Organised services so a visitor can identify their exact Khata need in a few taps."],
        ["Access", "Built for accessibility and responsiveness first — readable on any phone, usable by anyone."],
        ["Convert", "Placed booking and enquiry entry points at every decision point, with WhatsApp as a direct line."],
        ["Build", "Designed and developed the site myself, then extended the system to the mobile app UI."]
      ],
      outcome: "A live, responsive, accessibility-focused site that drives bookings and leads for both cities.",
      link: "https://khatamatrix.com/"
    },
    {
      id: "intern-choice",
      image: "assets/img/intern-choice.jpg",
      imageAlt: "Connected modules of the International Space Station",
      outcomeImage: "assets/img/intern-choice-out.jpg",
      outcomeAlt: "Station robotic arm and cargo craft over Earth",
      code: "M-04",
      title: "Intern Choice",
      subtitle: "Clinic, eCommerce & Industrial",
      year: "2025",
      kind: "web",
      tags: ["Multi-product", "Design Systems", "IA"],
      role: "UI/UX Design Intern",
      duration: "Jan 2025 — Apr 2025",
      platform: "Three websites",
      summary: "End-to-end design of three different web products during my internship at Intern Choice, Maharashtra: a homeopathy clinic, an e-commerce platform and Dhanushree Crane & Engineering Works.",
      challenge: "Three audiences, three industries, one short timeline. Each site needed its own identity without rebuilding the process from zero every time.",
      approach: [
        ["Clinic", "A calm, trustworthy site for a homeopathy clinic with simple appointment paths."],
        ["Commerce", "Product discovery, listing and cart flows for an e-commerce platform."],
        ["Industrial", "A credible, capability-led site for Dhanushree Crane & Engineering Works."],
        ["System", "A shared base of grids, components and IA patterns that sped up all three."]
      ],
      outcome: "Three shipped designs from one reusable system — proof that structure scales across very different products.",
      link: null
    }
  ],

  explorations: [
    { title: "iOS eCommerce App", note: "Mobile commerce concept", url: "https://www.behance.net/gallery/189793671/IOS-Mobile-App-eCommerce" },
    { title: "Drone Rental Landing", note: "Landing page design", url: "https://www.behance.net/gallery/217649953/Drone-Rental-Landing-Page" },
    { title: "Meditation Class Booking", note: "Minimalist website", url: "https://www.behance.net/gallery/223161817/Meditation-Class-Booking-Minimalist-Website-Design" }
  ],

  experience: [
    { when: "2026 — Now", role: "Product Designer", org: "Spacemarvel.ai", url: "https://spacemarvel.ai", text: "Designing product experiences for an AI-driven platform — from flows and systems to the interface details people touch every day." },
    { when: "May 2025 — 2026", role: "UI/UX Designer & Web Developer", org: "KhataMatrix, Bengaluru", url: "https://khatamatrix.com/", text: "Designed and developed the full KhataMatrix website and the mobile app UI for Khata transfer and registration services." },
    { when: "Jan 2025 — Apr 2025", role: "UI/UX Designer (Intern)", org: "Intern Choice, Maharashtra", url: null, text: "Designed websites for a homeopathy clinic, an e-commerce platform and Dhanushree Crane & Engineering Works." },
    { when: "Mar 2024 — Jan 2025", role: "UI/UX Designer", org: "Aayur Care, Bengaluru", url: null, text: "Designed the Aayur Care reimbursement app and the Yatriyoo bus-booking experience, working closely with teams to ship." },
    { when: "Ongoing", role: "Visual Designer (Freelance)", org: "Self-employed, Bengaluru", url: null, text: "Clean, engaging designs for digital and print — turning ideas into visual stories that lift brands." }
  ],

  education: [
    { when: "Sep 2023 — Feb 2024", what: "UI/UX Bootcamp (6 months)", where: "DesignBoat UI/UX School", url: "https://www.designboatschool.in/" },
    { when: "Sep 2020 — Feb 2023", what: "B.E. Computer Science Engineering", where: "Thiagarajar College of Engineering", url: "https://www.tce.edu/" }
  ]
};
