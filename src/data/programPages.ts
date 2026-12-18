export type ProgramPage = {
  title: string;
  eyebrow: string;
  description: string;
  sections: {
    title: string;
    body: string;
    points?: string[];
  }[];
  links: {
    label: string;
    href: string;
    external?: boolean;
  }[];
};

export const programPages: Record<string, ProgramPage> = {
  jcop: {
    title: "JCOP",
    eyebrow: "Research · publication · clinical learning",
    description:
      "The Journal of Clinical Oncology Pakistan is PSCO’s flagship peer-reviewed publication, supporting the growth of evidence-based oncology practice in Pakistan.",
    sections: [
      {
        title: "A platform for oncology research",
        body:
          "JCOP brings locally relevant oncology research and clinical experience into a shared professional forum. Its work helps strengthen the research voice of Pakistan’s oncology community.",
        points: [
          "Original research on cancer patterns and outcomes in Pakistan",
          "Clinical protocols and evidence-based approaches for local settings",
          "Case studies that share practical clinical insights",
        ],
      },
      {
        title: "Connect research with practice",
        body:
          "Publishing and engaging with clinical research helps professionals exchange knowledge and contribute to informed cancer care.",
      },
    ],
    links: [
      { label: "Visit JCOP", href: "https://jcop.com.pk/", external: true },
      { label: "Explore PSCO education", href: "/psco-education" },
    ],
  },
  "women-for-oncology": {
    title: "Women for Oncology",
    eyebrow: "Leadership · advocacy · research",
    description:
      "PSCO’s Women for Oncology initiative celebrates women’s leadership and contribution to oncology and supports greater engagement in leadership, prevention and research.",
    sections: [
      {
        title: "Strengthening women’s leadership",
        body:
          "The initiative recognizes the expertise and leadership of women working across oncology and encourages their contribution to the profession.",
        points: [
          "Encourage leadership and mentorship in oncology",
          "Support awareness and prevention advocacy",
          "Promote research focused on women’s cancers in Pakistan",
        ],
      },
      {
        title: "A connected oncology community",
        body:
          "Through PSCO’s professional network and congress activities, Women for Oncology helps bring attention to the people and ideas advancing cancer care.",
      },
    ],
    links: [
      { label: "View ONCO committees and initiatives", href: "/onco-2026" },
      { label: "Explore PSCO education", href: "/psco-education" },
    ],
  },
  "young-oncologist": {
    title: "Young Oncologist",
    eyebrow: "Career development · skills · connection",
    description:
      "PSCO’s Young Oncologist initiative supports early-career oncology professionals as they build skills, confidence and a strong professional network.",
    sections: [
      {
        title: "Grow skills and confidence",
        body:
          "The initiative focuses on practical career development and new areas of learning that can help young oncologists contribute to a changing field.",
        points: [
          "Encourage community oncology projects",
          "Build digital and geriatric oncology skills",
          "Connect young oncologists with peers across Pakistan",
        ],
      },
      {
        title: "Learning throughout a career",
        body:
          "PSCO education and congress activities provide opportunities for oncology professionals to share knowledge and continue developing their practice.",
      },
    ],
    links: [
      { label: "Explore PSCO education", href: "/psco-education" },
      { label: "View ONCO 2026", href: "/onco-2026" },
    ],
  },
  "residents-corner": {
    title: "Residents Corner",
    eyebrow: "Training · clinical learning · career support",
    description:
      "Residents Corner is presented as a practical learning hub for residents developing their oncology careers, with a focus on clinical learning and training support.",
    sections: [
      {
        title: "Learning for residents and PG trainees",
        body:
          "PSCO’s education priorities include residents and postgraduate trainees. The education overview describes work to support more consistent oncology training and professional development.",
        points: [
          "National clinical oncology guidelines, beginning with common cancers",
          "A proposed national clinical oncology syllabus",
          "Postgraduate forums connecting faculty, supervisors and fellows",
          "Case-based learning, tumor boards and specialty guidance are identified as resident-resource priorities",
        ],
      },
      {
        title: "Explore education opportunities",
        body:
          "Visit PSCO Education for the published overview of education priorities and developing programs for oncology professionals.",
      },
    ],
    links: [
      { label: "Visit PSCO Education", href: "/psco-education" },
      { label: "Membership information", href: "/membership" },
    ],
  },
  "medical-physics": {
    title: "Medical Physics",
    eyebrow: "Precision · safety · professional development",
    description:
      "Medical physicists are part of the wider oncology care community recognized by PSCO. Their work supports the safe and precise use of radiation-based cancer treatment.",
    sections: [
      {
        title: "Part of the oncology team",
        body:
          "PSCO’s membership information includes medical physicists among the oncology-related health professionals eligible for associate membership.",
        points: [
          "Support safe and precise radiation therapy practice",
          "Collaborate with clinical and technical oncology teams",
          "Participate in PSCO’s professional network and learning opportunities",
        ],
      },
      {
        title: "Continuing professional learning",
        body:
          "PSCO’s education priorities identify physics and radiation therapy technologists as important audiences for professional development.",
      },
    ],
    links: [
      { label: "Membership information", href: "/membership" },
      { label: "Explore radiosurgery platforms", href: "/radiosurgery-platforms" },
      { label: "Visit PSCO Education", href: "/psco-education" },
    ],
  },
  "radiation-technologist": {
    title: "Radiation Technologist",
    eyebrow: "Technical expertise · teamwork · training",
    description:
      "Radiation technologists are essential members of oncology teams. PSCO recognizes their role among the health professionals connected with clinical and radiation oncology.",
    sections: [
      {
        title: "Strengthening technical expertise",
        body:
          "PSCO’s membership information includes radiation technologists and other professionals working in oncology and radiation therapy departments as associate members.",
        points: [
          "Contribute technical expertise within multidisciplinary care teams",
          "Support safe, consistent radiation therapy services",
          "Connect with the wider oncology community through PSCO",
        ],
      },
      {
        title: "Education and development",
        body:
          "PSCO’s education overview identifies physics and radiation therapy technologists as a focus group. Specific course schedules and training pathways are not detailed in the available site information.",
      },
    ],
    links: [
      { label: "Membership information", href: "/membership" },
      { label: "Visit PSCO Education", href: "/psco-education" },
      { label: "Explore radiosurgery platforms", href: "/radiosurgery-platforms" },
    ],
  },
  "funding-for-residents": {
    title: "Funding for Residents",
    eyebrow: "Research · opportunity · support",
    description:
      "PSCO’s education overview lists PSCO-Grants as a developing program, including national programs and international placements.",
    sections: [
      {
        title: "Supporting resident research",
        body:
          "Research support can help residents develop projects and build experience as oncology professionals. PSCO identifies grants among its education priorities.",
        points: [
          "PSCO-Grants are listed as a developing program",
          "The published overview names national programs",
          "International placements are also identified",
        ],
      },
      {
        title: "Funding information",
        body:
          "The available PSCO website information does not specify active funding calls, eligibility requirements, award amounts or application deadlines. Check the PSCO Education page for program updates.",
      },
    ],
    links: [
      { label: "Visit PSCO Education", href: "/psco-education" },
      { label: "Contact PSCO", href: "/contact" },
    ],
  },
};
