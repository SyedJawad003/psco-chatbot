export const navigation = [
  { number: "01", label: "Home", href: "#home" },
  { number: "02", label: "About PSCO", href: "#about" },
  { number: "03", label: "Research", href: "#research" },
  { number: "04", label: "Programs", href: "#programs" },
  { number: "05", label: "Events", href: "#events" },
  { number: "06", label: "Leadership", href: "#leadership" },
];

export type SidebarNavigationEntry =
  | { label: string; href: string }
  | { label: string; children: SidebarNavigationEntry[] };

type SidebarNavigationItem =
  | SidebarNavigationEntry
  | { label: string; comingSoon: true };

export const sidebarNavigation: SidebarNavigationItem[] = [
  { label: "Home", href: "#home" },
  {
    label: "About",
    children: [
      { label: "About Us", href: "/about-us" },
      { label: "Executive Council", href: "/executive-council" },
      { label: "Annual Audit Reports", href: "/annual-audit-reports" },
    ],
  },
  {
    label: "R & D wing",
    children: [
      { label: "R & D Wing", href: "/research-development" },
      { label: "PSCO Relationship", href: "/psco-relationship" },
      { label: "PSCO Education", href: "/psco-education" },
      { label: "Cancer Vaccination", href: "/cancer-vaccination" },
      { label: "Cancer Prevention", href: "/cancer-prevention" },
      { label: "Research and Clinical Trials", href: "/research-and-clinical-trials" },
      { label: "Radiosurgical Platform", href: "/radiosurgery-platforms" },
      { label: "Media cell", href: "/media-cell" },
    ],
  },
  {
    label: "Membership",
    children: [
      { label: "Membership", href: "/membership" },
      { label: "Annual Review Report", href: "/annual-review-report" },
      { label: "Become A Member", href: "/become-a-member" },
      { label: "Doctors", href: "/doctors" },
    ],
  },
  {
    label: "ONCO",
    children: [
      { label: "ONCO 2027", href: "/onco-2027" },
      {
        label: "Previous ONCO Conferences",
        children: [
          { label: "ONCO 2026", href: "/onco-2026" },
          { label: "ONCO 2025 Media", href: "/onco-2025-media" },
          { label: "ONCO 2024", href: "/onco-2024" },
          { label: "ONCO 2024 Media", href: "/onco-2024-media" },
          { label: "ONCO 2023", href: "/onco-2023" },
          { label: "ONCO 2017", href: "/onco-2017" },
          { label: "ONCO 2015", href: "/onco-2015" },
          { label: "ONCO 2013", href: "/onco-2013" },
          { label: "ONCO 2011", href: "/onco-2011" },
          { label: "ONCO 2001", href: "/onco-2001" },
        ],
      },
      { label: "Sponsorship Opportunities", href: "/sponsorship-opportunities" },
    ],
  },
  {
    label: "PSCO Past Events",
    children: [
      {
        label: "ONCO 2026: 27th Annual Cancer Congress",
        href: "/onco-2026",
      },
      {
        label: "ONCO 2025: 26th Annual Cancer Congress",
        href: "/onco-2025",
      },
      {
        label: "ONCO 2024: 25th Annual Cancer Congress",
        href: "/onco-2024",
      },
      {
        label: "ONCO 2023: 24th Annual Cancer Congress",
        href: "/onco-2023",
      },
      { label: "ONCO 2017", href: "/onco-2017" },
      { label: "ONCO 2015", href: "/onco-2015" },
      { label: "ONCO 2013", href: "/onco-2013" },
      { label: "ONCO 2011", href: "/onco-2011" },
      { label: "ONCO 2001", href: "/onco-2001" },
    ],
  },
  {
    label: "Past Events",
    children: [
      {
        label: "23rd Shaukat Khanum Cancer Symposium (Hybrid Meeting)",
        href: "/shaukat-khanum-symposium",
      },
      {
        label: "Managing Breast Cancer in Young Women",
        href: "/managing-breast-cancer-young-women",
      },
      {
        label: "25th FARO Webinar: Winning the Fight Against Cancer",
        href: "/faro-webinar-2023",
      },
      {
        label: "FARO Webinar: Re-irradiation of Medulloblastoma",
        href: "/faro-medulloblastoma-2023",
      },
      {
        label: "5th FARO Webinar: Recurrent Head and Neck Cancer",
        href: "/faro-webinar-2021",
      },
      {
        label: "2020 KALC International Conference Virtual",
        href: "/kalc-2020-virtual",
      },
    ],
  },
  {
    label: "PSCO Election",
    children: [
      { label: "PSCO Election", href: "/psco-election" },
      { label: "Constitution", href: "/documents/PSCO-Constitution.pdf" },
      { label: "Constitution Amendment", href: "/constitution-amendment-committee" },
      { label: "Election Commissioner", href: "/election-commissioner" },
      { label: "Past Election Results", href: "/past-election-results" },
      { label: "Past Elections Contestants", href: "/past-elections-contestants" },
      { label: "Past Election Commissioners", href: "/past-election-commissioners" },
      { label: "Next Elections Date", href: "/next-elections-date" },
    ],
  },
  { label: "Contact", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Login", href: "https://members.psco.com.pk/login/" },
  { label: "Dashboard", href: "/dashboard" },
];

export const pscoChatKnowledge = [
  {
    topic: "About PSCO",
    details:
      "PSCO means Pakistan Society of Clinical Oncology. It serves and promotes clinical oncology and allied sciences, supports community service using diagnostic, therapeutic and research expertise, promotes education and research, supports members, and raises awareness about cancer prevention and early detection.",
    href: "/about-us",
  },
  {
    topic: "Membership",
    details:
      "PSCO offers full and associate membership. Full membership is for qualified clinical or radiation oncologists who meet recognized qualification and active-practice requirements; associate membership is for professionals in oncology-related disciplines and allied healthcare. The website lists benefits including a membership number and certificate, discounted annual-conference registration, professional development opportunities, and voting rights for full members. The membership page currently says there is no membership fee. The application guide asks applicants to submit the application form, updated CV, primary qualification degree, current appointment letter, two references, and a recent photograph.",
    href: "/membership",
  },
  {
    topic: "Membership application",
    details:
      "Applicants can read the application guide and complete the form at the Become a Member page.",
    href: "/become-a-member",
  },
  {
    topic: "Contact PSCO",
    details:
      "General email: info@psco.com.pk. Islamabad contact: +92 51 9260611, NORI Hospital G-8/3 Hanna Road, Islamabad. National head office: KIRAN Hospital, Gulzar e Hijri, Scheme 33, Karachi; telephone +92 331 4682979 and +92 21 99261614. ONCO Secretariat email: onco@psco.com.pk.",
    href: "/contact",
  },
  {
    topic: "ONCO 2027",
    details:
      "The 28th Annual Cancer Congress is listed for January 29–31, 2027 at Pearl Continental Hotel, Lahore. The page lists an abstract-submission deadline of November 15, 2026 and provides a Submit an Abstract link to the PSCO conference portal. For current registration, submission, accommodation, sponsorship, and industry-participation details, contact the ONCO Secretariat at onco@psco.com.pk.",
    href: "/onco-2027",
  },
  {
    topic: "ONCO 2026",
    details:
      "The ONCO 2026 page lists the 27th Annual Cancer Congress for January 23–25, 2026 at Karachi Marriott. For current questions, contact onco@psco.com.pk.",
    href: "/onco-2026",
  },
  {
    topic: "ONCO archive",
    details:
      "The site has PSCO ONCO conference pages and archives, including ONCO 2025 in Multan, ONCO 2024, ONCO 2023, and earlier conferences. Open the relevant event page from the ONCO or PSCO Past Events navigation for its available program and archive information.",
    href: "/onco-2025",
  },
  {
    topic: "Other event archives",
    details:
      "The Past Events menu includes the Shaukat Khanum Cancer Symposium, Managing Breast Cancer in Young Women, FARO webinars, and the 2020 KALC International Conference Virtual. These are separate from PSCO's own ONCO conference archive.",
    href: "/onco-2023",
  },
  {
    topic: "UCPOMIG",
    details:
      "The current PSCO website content does not contain confirmed information about an event or organization named UCPOMIG. Do not infer event dates, registration instructions, or affiliations. Ask the visitor to clarify the name or contact PSCO at info@psco.com.pk.",
    href: "/contact",
  },
];

export const products = [
  {
    title: "JCOP Journal",
    description: "Clinical oncology journal",
    image: "/images/noticeboard/psco%20prod%20images/jcop.png",
    imageAlt: "JCOP — Journal of Clinical Oncology Pakistan",
    href: "https://jcop.com.pk/",
    external: true,
    action: "Visit JCOP",
  },
  {
    title: "PSCO Event Portal",
    description: "Meetings & activities",
    image: "/images/noticeboard/psco%20prod%20images/event%20portal.png",
    imageAlt: "Pakistan Society of Clinical Oncology logo",
    href: "https://conference.psco.com.pk/",
    external: true,
  },
  {
    title: "PSCO Mobile App",
    description: "Available on Google Play",
    image: "/images/noticeboard/psco%20prod%20images/mobile%20app.png",
    imageAlt: "PSCO Official logo",
    imageClassName: "product-image-psco",
    href: "https://play.google.com/store/apps/details?id=com.webpsco.psco&hl=en-US&pli=1",
    external: true,
  },
];

export const statistics = [
  { value: "178,000+", label: "new cancer cases annually" },
  { value: "2,500+", label: "oncology specialists" },
  { value: "120+", label: "hospitals contributing" },
  { value: "450+", label: "next-generation oncologists" },
  { value: "45%", label: "of Pakistan’s cancer burden from preventable causes" },
];

export const programs = [
  { slug: "jcop", title: "JCOP", description: "Clinical education" },
  { slug: "women-for-oncology", title: "Women for Oncology", description: "Leadership" },
  { slug: "young-oncologist", title: "Young Oncologist", description: "Career growth" },
  { slug: "residents-corner", title: "Residents Corner", description: "Support & learning" },
  { slug: "medical-physics", title: "Medical Physics", description: "Professional development" },
  { slug: "radiation-technologist", title: "Radiation Technologist", description: "Training" },
  { slug: "funding-for-residents", title: "Funding for Residents", description: "Research support" },
];

export const spotlightInitiatives = [
  {
    title: "JCOP",
    category: "Research & publication",
    image: "/images/slides/slide1-jcop-white.png",
    imageAlt: "JCOP logo in white with its red emblem",
    description: "PSCO’s flagship peer-reviewed publication advances evidence-based cancer care nationwide.",
    highlights: [
      ["Original Research", "Pakistan-specific cancer patterns and outcomes"],
      ["Clinical Protocols", "Evidence-based care for local settings"],
      ["Case Studies", "Clinical insights from cancer centers"],
    ],
    action: "Visit JCOP",
    href: "https://jcop.com.pk/",
    external: true,
  },
  {
    title: "International Collaborations",
    category: "Global oncology network",
    image: "/images/slides/slide%202.png",
    imageAlt: "Slide 2 image for international collaborations",
    description: "PSCO builds international connections to share expertise and strengthen oncology practice.",
    highlights: [
      ["Shared expertise", "Exchange knowledge with oncology peers"],
      ["Research links", "Encourage cross-border scientific collaboration"],
      ["Stronger practice", "Bring global learning to local care"],
    ],
    action: "Explore Research",
    href: "#research",
    external: false,
  },
  {
    title: "Women for Oncology",
    category: "Leadership & advocacy",
    image: "/images/slides/slide%203.png",
    imageAlt: "Slide 3 image for Women for Oncology",
    description: "PSCO’s initiative supports women in oncology through leadership, prevention and research.",
    highlights: [
      ["Leadership development", "Mentorship for women pursuing oncology careers"],
      ["Prevention advocacy", "Awareness of breast and cervical cancers"],
      ["Research focus", "Support studies on women’s cancers in Pakistan"],
    ],
    action: "Read More",
    href: "/onco-2025-media",
    external: false,
  },
  {
    title: "Young Oncologist",
    category: "Career development",
    image: "/images/slides/slide%204.png",
    imageAlt: "Slide 4 image for the Young Oncologist initiative",
    description: "Helping early-career oncologists build skills, confidence and a strong professional network.",
    highlights: [
      ["Innovation", "Encourage community oncology projects"],
      ["Skill mastery", "Build digital and geriatric oncology skills"],
      ["National network", "Connect with peers across Pakistan"],
    ],
    action: "Read More",
    href: "/onco-2025-media",
    external: false,
  },
  {
    title: "Residents Corner",
    category: "Training & clinical learning",
    image: "/images/slides/slide%205.png",
    imageAlt: "Slide 5 image for Residents Corner",
    description: "A practical learning hub to support residents as they develop their oncology careers.",
    highlights: [
      ["Clinical toolkit", "Fellowship roadmaps and specialty guides"],
      ["Learning platform", "Case-based learning and tumor boards"],
      ["Career gateway", "Explore training opportunities nationwide"],
    ],
    action: "Explore Programs",
    href: "#programs",
    external: false,
  },
  {
    title: "CDC Guidelines",
    category: "Vaccination guidance",
    image: "/images/slides/slide%206.jpeg",
    imageAlt: "Slide 6 image showing the adult vaccination schedule",
    description: "Access the CDC’s current adult vaccination schedule and related guidance for clinical practice.",
    highlights: [
      ["Adult schedule", "Review vaccine recommendations by age"],
      ["Clinical reference", "Check notes and special situations"],
    ],
    action: "View Guidelines",
    href: "/cancer-prevention",
    external: false,
  },
];

export const presidentInitiatives = [
  { title: "JCOP", description: "Elevating Pakistan’s research voice" },
  { title: "Women for Oncology", description: "Advancing female leadership" },
  { title: "Young Oncologist", description: "Career acceleration programs" },
  { title: "Residents Corner", description: "Clinical training resources" },
  { title: "Medical Physics", description: "Enhancing precision and safety in radiation therapy" },
  { title: "Radiation Technologist", description: "Strengthening technical expertise for better treatment outcomes" },
  { title: "Funding for Residents", description: "Supporting research projects" },
  { title: "Event Portal", description: "Meetings and activities" },
  { title: "Mobile App", description: "PSCO resources on the go" },
];

export const pscoAtAGlance = [
  {
    question: "Why We Exist",
    answer:
      "PSCO brings oncology professionals together to strengthen cancer care, education, research and collaboration across Pakistan.",
  },
  {
    question: "Why Pakistan Needs a Cancer Registry?",
    answer:
      "Reliable, locally relevant cancer data helps clinicians, researchers and health leaders understand needs and plan better services.",
  },
  {
    question: "Why Invest in Young Oncologists?",
    answer:
      "Mentorship, practical education and research opportunities help early-career professionals build the skills to lead future cancer care.",
  },
  {
    question: "Why Prevention Over Reaction?",
    answer:
      "Awareness, risk reduction, vaccination and timely screening can help prevent some cancers or identify disease earlier.",
  },
];

export const events = [
  {
    title: "ONCO 2027: 28th Annual Cancer Congress",
    author: "Admin",
    image: "/images/noticeboard/finalcall.png",
    imageAlt: "ONCO 2027 final call for abstracts poster",
    href: "/onco-2027",
    external: false,
  },
  {
    title: "International Cancer Research Conference",
    author: "Admin",
    image: "/images/slides/slide%202.png",
    imageAlt: "International oncology research collaboration",
    href: "/international-cancer-research-conference",
    external: false,
  },
  {
    title: "ESMO Congress 2027",
    author: "September 17–21, 2027 · Fira Barcelona Gran Via, Barcelona, Spain",
    image: "/images/slides/slide%204.png",
    imageAlt: "ESMO Congress 2027",
    href: "https://www.esmo.org/meeting-calendar/esmo-congress-2027",
    external: true,
  },
  {
    title: "ESMO AI & Digital Oncology Congress 2025: Abstracts",
    author: "Admin",
    image: "/images/slides/slide%205.png",
    imageAlt: "Clinical team collaborating in a modern medical setting",
    href: "https://www.esmo.org/meeting-calendar/esmo-ai-digital-oncology-congress-2026/abstracts",
    external: true,
  },
];

export const oncoMemories = [
  {
    year: "2026",
    image: "/images/onco%20memories/ONCO%202026.jpg",
    alt: "PSCO oncology specialists gather for a ribbon-cutting ceremony",
    note: "Opening new horizons together",
  },
  {
    year: "2025",
    image: "/images/onco%20memories/ONCO%202015.webp",
    alt: "PSCO leaders and oncology colleagues at ONCO 2015",
    note: "Our oncology community",
  },
  {
    year: "2024",
    image: "/images/onco%20memories/ONCO%202024.webp",
    alt: "PSCO members gathered at ONCO 2024",
    note: "People coming together",
  },
  {
    year: "2023",
    image: "/images/onco%20memories/ONCO%202023.webp",
    alt: "ONCO 2023 conference opening ceremony",
    note: "A memorable opening",
  },
];

export const executiveDirectors = [
  {
    name: "Prof. Syed Hassan Manzoor Zaidi",
    role: "Executive Director",
    image: "/images/executive%20directors/HassanManzoor%20ED.jpg",
  },
  {
    name: "Dr. Mohammad Faheem",
    role: "Executive Director",
    image: "/images/executive%20directors/dr%20muhamad%20faheem%20ED.webp",
  },
  {
    name: "Dr. Asghar H Asghar",
    role: "Executive Director",
    image: "/images/executive%20directors/Dr%20Asghar%20H%20Asghar%20updated.jpg",
  },
];

export const chiefAdvisor = {
  name: "Dr. Shahid Hameed",
  role: "Chief Advisor",
  image: "/images/chief%20advisor/Dr%20shahid%20haneed%20CA.jpg",
};

export const executiveCouncil = [
  {
    name: "Dr. Azhar Rashid",
    role: "President",
    image: "/images/executives%20images/president%20image.jpg",
  },
  {
    name: "Dr. Humera",
    role: "Senior Vice President",
    image: "/images/executives%20images/Dr-Humera-Sr.vpjpg.jpg",
  },
  {
    name: "Dr. Nasir Ali",
    role: "Vice President",
    image: "/images/executives%20images/DrNasir-Ali-VP-jpg.jpg",
  },
  {
    name: "Dr. Rab Nawaz",
    role: "General Secretary",
    image: "/images/executives%20images/dr%20rab%20nawaz%20General%20seceratary.jpg",
  },
  {
    name: "Dr. Abdul Mateen",
    role: "Joint Secretary",
    image: "/images/executives%20images/dr-abdul-mateen-joint%20seceratry%20jpg.jpg",
  },
  {
    name: "Dr. Salman",
    role: "R&D Secretary",
    image: "/images/executives%20images/Dr-salman-r%26d%20secerataryjpg.jpg",
  },
  {
    name: "Dr. Asif Masood",
    role: "Regional Councillor · Punjab",
    image: "/images/executives%20images/Dr-Asif-Masood-regional%20councilor%20punjabjpg.jpg",
  },
  {
    name: "Dr. Ameen Abbasi",
    role: "Regional Councillor · Sindh",
    image: "/images/executives%20images/Dr-Ameen-Abasi-regional%20councilor%20sindhjpg.jpg",
  },
  {
    name: "Dr. Irfan",
    role: "Regional Councillor · KPK",
    image: "/images/executives%20images/Dr-Irfan-regional%20councilor%20kpkjpg.jpg",
  },
  {
    name: "Dr. Feroz Achakzai",
    role: "Regional Councillor · Balochistan",
    image: "/images/executives%20images/Dr-Feroz-achakzai-regional%20councilor%20balochistanjpg.jpg",
  },
  {
    name: "Dr. Waqas",
    role: "Overseas Councillor",
    image: "/images/executives%20images/Dr-Waqas-overseas%20cousilor%20jpg.jpg",
  },
];

export const footerNavigation = [
  { label: "About", href: "#about" },
  { label: "Research", href: "#research" },
  { label: "Programs", href: "#programs" },
  { label: "Events", href: "#events" },
  { label: "Leadership", href: "#leadership" },
];

export const footerResources = [
  { label: "CME", href: "#events" },
  { label: "Publications", href: "#research" },
  { label: "Protocols", href: "#research" },
  { label: "Residents Corner", href: "#programs" },
  { label: "Privacy Policy", href: "/privacy-policy" },
];
