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
      `PSCO means Pakistan Society of Clinical Oncology. The About page describes it as a national body representing specialists involved in cancer care, including clinical, radiation, medical, surgical and pediatric oncologists; hematologists; nuclear physicians; medical physicists; radiotherapy technologists; and specialist oncology nurses. Its mission is to serve and promote clinical oncology and allied sciences involved in cancer treatment.

PSCO's vision is to improve cancer-care quality, promote cost-effective clinical oncology in resource-restricted settings, share cancer-care information with patients and the public, support prevention and screening, strengthen postgraduate training, and promote innovation, research and scientific exchange.

Its stated objectives include community service through diagnostic, therapeutic and research expertise; academic education at undergraduate and postgraduate levels; support for members; radiation awareness; cancer research; prevention and early detection awareness; trainee courses and continuing professional education; and collaboration to improve education and training standards.

Past presidents listed on the About page: Prof. Ghulam Sarwar (1999–2002); Prof. Abrar Ahmed (2002–2008); Prof Ahmed Usman (2008–2010); Prof Dr Shaharyar (2010–2014); Dr Arif Jamshed (2014–2016); Dr. Muhammad Faheem (2016–2024).`,
    href: "/about-us",
  },
  {
    topic: "Executive Council and leadership",
    details:
      `The Executive Council page lists:
- Patron in Chief: Prof. S. Hassan Manzoor Zaidi
- Patron: Prof. Abrar Ahmed Javed
- Board of Directors: Dr. Muhammad Faheem and Dr. Asghar H Asghar
- President: Dr. Azhar Rashid
- Senior Vice President: Dr. Humera Mehmood
- Vice President: Dr. Nasir Ali
- General Secretary: Dr. Rab Nawaz Maken
- Joint Secretary: Dr. Abdul Mateen
- R&D Secretary: Dr. Salman Arif
- Regional Councilor, Punjab: Dr. Asif Masood
- Regional Councilor, Sindh: Dr. Ameen Abbasi
- Regional Councilor, KPK: Dr. Irfan Haider
- Regional Councilor, Balochistan: Dr. Feroz Khan Achakzai
- Regional Councilor, Overseas: Dr. Waqas Ishtiaq Ali`,
    href: "/executive-council",
  },
  {
    topic: "Membership",
    details:
      `PSCO offers full and associate memberships. Full membership is for qualified clinical or radiation oncologists who hold FCPS Radiotherapy, FRCR Clinical Oncology, M.D Oncology, DMRT, MCPS Radiotherapy, a Diploma from the American Board of Radiation Oncology, or an equivalent qualification recognized by PMDC; applicants must be in active practice and have credentials approved by the Membership Committee.

Associate membership is for people qualified in other oncology-related disciplines, including medical oncology, hematology, pediatric oncology, radiology, nuclear medicine, and interested physicians in gynecology, medicine, surgery, ENT, pediatrics, urology, psychiatry and pathology. Medical physicists, radiation technologists and nurses working in chemotherapy or radiotherapy departments are also included.

Benefits listed: PSCO representation, a membership number and certificate, discounted annual-conference registration, opportunity to apply for travel grants and professional-development sponsorships, participation in PSCO task forces, and voting rights for full members. The page currently says there is no membership fee; it may be reviewed in future.

The Membership page lists these general application documents: completed form, updated CV, primary qualification degree, current appointment letter, two professional references and a recent photograph. In the actual online form, the photograph, updated resume and primary degree are marked required; the appointment letter and references are optional.`,
    href: "/membership",
  },
  {
    topic: "Membership application",
    details:
      `The application page is /become-a-member. Its form requests name, designation, speciality, qualification, residential/hospital/clinic addresses and phone numbers, a required phone number, a required email, and a reference. Required uploads are a recent photograph, complete updated resume and primary qualification degree. A current appointment letter and two field references are optional in the form.

Important: the website explicitly says the form is not connected to PSCO's application service. Submitting it does not upload or save the visitor's information or files. Do not tell visitors that an application has been received or submitted.`,
    href: "/become-a-member",
  },
  {
    topic: "Contact PSCO",
    details:
      `General PSCO email: info@psco.com.pk. Islamabad contact address: NORI Hospital, G-8/3 Hanna Road, Islamabad. Islamabad phone: +92 51 9260611.

National head office: Pakistan Society of Clinical Oncology, KIRAN Hospital, Gulzar e Hijri, Scheme 33, Karachi. Karachi phones: +92 331 4682979 and +92 21 99261614.

ONCO Secretariat email: onco@psco.com.pk. Use this for congress registration, submission, accommodation and industry-participation questions.`,
    href: "/contact",
  },
  {
    topic: "ONCO 2027",
    details:
      `ONCO 2027 is the 28th Annual Cancer Congress. The page lists the theme "Evidence Based Precision in Oncology", dates January 29–31, 2027, and venue Pearl Continental Hotel, Lahore. The published abstract-submission deadline is November 15, 2026. The abstract link is https://conference.psco.com.pk/login.

Do not claim registration or abstract submission is currently open based on the posted page. Give the published dates and deadline, then advise visitors to confirm current status with the ONCO Secretariat at onco@psco.com.pk. The page also links to the ONCO 2027 sponsorship-opportunities page.`,
    href: "/onco-2027",
  },
  {
    topic: "ONCO 2027 registration and attendance",
    details:
      `The ONCO 2027 Sponsorship Opportunities page lists these registration fees:
- Consultants / GPs: PKR 20,000
- PGs / Residents: PKR 10,000; a letter of PGship from the concerned HOD is required
- Foreign delegates: USD 250
- Accompanying person: PKR 10,000; no bag, meals only
- Pharma delegates: PKR 10,000; no bag, meals only

The ONCO 2027 industry-participation procedures say industry representatives and sponsored participants must complete the registration process communicated by the Secretariat before attending congress activities. Meal arrangements and access instructions are shared by organizers according to registration category. Confirm current fees, availability, access and instructions with onco@psco.com.pk before making plans.`,
    href: "/sponsorship-opportunities",
  },
  {
    topic: "ONCO 2027 industry SOPs and sponsorship",
    details:
      `The ONCO 2027 Standard Operating Procedures say:
- Follow Secretariat deadlines for submissions, registrations, sponsorship and industry participation; confirm final schedules and requirements with the Secretariat.
- Sponsored speakers should be relevant subject experts. Submit speaker profiles and proposed talk titles for Secretariat review; scientific content is reviewed.
- Coordinate proposed faculty and delegate participation with the Secretariat; selections depend on congress approval and availability.
- Coordinate sponsorship for residents and medical officers in advance and follow the registration and sponsorship process.
- Industry engagement must respect the scientific program and not disrupt sessions; coordinate suitable times with the congress team.
- Industry representatives and sponsored participants must register before attending congress activities.
- Organizers provide meal arrangements and access instructions for each registration category.
- Exhibition stalls are allocated by the Secretariat according to confirmed sponsorship and venue availability.
- Contact the Secretariat for accommodation and room allocation.
- Sponsors must confirm exhibition representative names and numbers and follow venue access requirements.
- Sponsors should nominate one focal person to coordinate with the ONCO 2027 team.

The sponsorship page lists Platinum at PKR 9.5 million + tax (10 pharma registrations); Gold at PKR 8 million + tax (8); Silver at PKR 7 million + tax (6); and Bronze at PKR 6 million + tax (4). Each tier includes its named suite and corresponding room allocation; sponsors pay suite fabrication and allocated hotel-room costs.

Other listed opportunities include Hospitality Suite PKR 3 million + tax; Deluxe Stall PKR 2.5 million + tax; Standard Stall PKR 2 million + tax (each includes 3 pharma registrations); Registration Desk PKR 3 million + tax; Inaugural Dinner PKR 1.5 million + tax; Audio Visuals PKR 4 million + tax; Gala Dinner PKR 2 million + tax; Scientific Sessions PKR 3 million + tax; Printing PKR 1 million + tax; Transport PKR 1 million + tax; Shields PKR 1 million + tax. Lunch and tea sponsorship are listed as actual cost. Confirm package availability and full terms with onco@psco.com.pk.`,
    href: "/sponsorship-opportunities",
  },
  {
    topic: "ONCO 2026",
    details:
      "ONCO 2026 was the 27th Annual Cancer Congress, listed for January 23–25, 2026 at Karachi Marriott. The website's industry procedures require vendors to meet Secretariat deadlines, submit sponsored-speaker profiles and talk preferences for scientific review, coordinate faculty selections and resident/medical-officer sponsorship in advance, register sponsored participants before attending, and confirm exhibition representatives. For the archived program or any remaining questions, contact onco@psco.com.pk.",
    href: "/onco-2026",
  },
  {
    topic: "ONCO archive",
    details:
      `PSCO's ONCO archive is separate from the other Past Events menu.
- ONCO 2026 was the 27th Annual Cancer Congress, January 23–25, 2026 at Karachi Marriott.
- ONCO 2025 was the 26th Annual Cancer Congress, February 21–23, 2025 at DHA Rumanza, PC Hotel, Multan. Its tagline was "Hope in the face of adversity." The page lists international faculty, pre-conference workshops, state-of-the-art lectures, scientific exhibitions and social events.
- ONCO 2024 was the 25th Annual Cancer Congress, March 1–3, 2024. Its poster theme was "Pursuing Horizons in Oncology".
- ONCO 2023 was the 24th Annual Cancer Congress, February 24–26, 2023 at Nishat Hotel, Johar Town, Lahore. The page lists Congress Chair Dr. Abubaker Shahid and PSCO President Dr. Mohammad Faheem.

The site also has pages for ONCO 2017, 2015, 2013, 2011 and 2001. Available scientific programs and media are linked from the relevant archive pages.`,
    href: "/onco-2025",
  },
  {
    topic: "Past Events archive",
    details:
      `The separate Past Events menu contains:
- 23rd Shaukat Khanum Cancer Symposium: November 6–8, 2026, Lahore, hybrid meeting.
- Managing Breast Cancer in Young Women: Young Women's Forum, virtual, September 20, 2023. It brought experts, survivors, caregivers and advocates together to discuss young women's breast-cancer challenges, multidisciplinary care, difficult cases and current guidelines.
- 25th FARO Webinar, "Winning the Fight Against Cancer": online, August 31, 2023; hosted by IROS and IRORA; no registration fee. Speakers included Cherian Varghese (WHO South-East Asia Regional Office) and Soehartati Gondhowiardjo (Indonesian Radiation Oncology Society).
- FARO webinar on re-irradiation of medulloblastoma: July 31, 2023; featured pediatric radiation-oncology experts from Asia.
- 5th FARO Webinar on recurrent head and neck cancer and brachytherapy: online, April 22, 2021, 20:00–22:00 Beijing time.
- 2020 Korean Association for Lung Cancer (KALC) International Conference Virtual: November 19–20, 2020; English-language virtual e-conference hosted by KALC.

These are separate from PSCO's ONCO conference archive.`,
    href: "/shaukat-khanum-symposium",
  },
  {
    topic: "R&D Wing",
    details:
      `The PSCO Research & Development Wing brings oncology professionals together to advance learning, exchange ideas and build partnerships that strengthen cancer care. Its page describes a diverse community of clinical and radiation oncologists, medical oncologists, medical physicists and other healthcare professionals sharing scientific and research information.

Sections linked from the wing: PSCO Relationship (/psco-relationship), PSCO Education (/psco-education), Cancer Vaccination (/cancer-vaccination), Cancer Prevention (/cancer-prevention), Radiosurgical Platform (/radiosurgery-platforms), Research and Clinical Trials (/research-and-clinical-trials), and Media Cell (/media-cell).

PSCO Relationship focuses on international knowledge-sharing, training opportunities and collaboration; listed partners include FARO and SFO as member societies, ESMO-Asia and MESTRO as endorsing societies, and IROS (Indonesian Radiation Oncology Society) and JASTRO (Japanese Society for Radiation Oncology) as strong collaborators. IROS and IRORA hosted the 25th FARO Webinar. Research and Clinical Trials describes PSCO support for Pakistan-relevant research, region-specific data, evidence-based protocols, affordability and ethical, transparent trials. PSCO Education supports learning and professional development for oncology teams and trainees.`,
    href: "/research-development",
  },
  {
    topic: "UCPOMIG",
    details:
      "If asked about UCPOMIG, say briefly and politely: \"I couldn't verify information about UCPOMIG on the PSCO website. Could you share the full name, or contact info@psco.com.pk?\" Do not guess what the acronym means or invent event details.",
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
