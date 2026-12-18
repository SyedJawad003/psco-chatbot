// ONCO 2023 scientific agenda, transcribed from the original congress program.
export type Onco2023AgendaEntry = { time: string; presentation: string; speaker: string };
export type Onco2023AgendaBlock = { venue: string; time: string; title: string; panel: string; moderator: string; entries: Onco2023AgendaEntry[] };
export type Onco2023AgendaDay = { day: string; date: string; blocks: Onco2023AgendaBlock[] };

export const onco2023Agenda: Onco2023AgendaDay[] = [
  {
    "day": "Day 1",
    "date": "Friday 24th February, 2023",
    "blocks": [
      {
        "venue": "Grand Ballroom - C",
        "time": "15:00 – 16:30",
        "title": "Inauguration",
        "panel": "",
        "moderator": "Dr Rafia Usman",
        "entries": [
          {
            "time": "15:00 – 15:10",
            "presentation": "Recitation of the Holy Quran",
            "speaker": ""
          },
          {
            "time": "15:10 – 15:15",
            "presentation": "Welcome Address by the Chair – ONCO2023",
            "speaker": "Dr Abubaker Shahid, INMOL"
          },
          {
            "time": "15:15 – 15:20",
            "presentation": "Address by the Patron – PSCO",
            "speaker": "Dr Abrar Ahmed Javed"
          },
          {
            "time": "15:20 – 15:30",
            "presentation": "Address by the President – PSCO",
            "speaker": "Dr Muhammad Faheem, NORI"
          },
          {
            "time": "15:30 – 15:45",
            "presentation": "Address by the Worthy Chief Guest",
            "speaker": "Dr Raja Ali Raza Anwar, Chairman PAEC"
          },
          {
            "time": "15:45 – 15:55",
            "presentation": "Future of Radiation Oncology",
            "speaker": "Dr Rana Irfan Mahmood, UAE"
          },
          {
            "time": "15:55 – 16:05",
            "presentation": "Evolution of Theranostics in Pakistan",
            "speaker": "Dr Irfan Ullah Khan, INMOL"
          },
          {
            "time": "16:05 – 16:15",
            "presentation": "Presentation of Memento to the Chief Guest & Inauguration of Exhibition",
            "speaker": ""
          },
          {
            "time": "16:15 – 16:30",
            "presentation": "TEA BREAK",
            "speaker": ""
          }
        ]
      },
      {
        "venue": "Grand Ballroom - C",
        "time": "16:30 – 18:00",
        "title": "US-Pakistan Oncology Working Group",
        "panel": "",
        "moderator": "Dr M. Khurram Khan",
        "entries": [
          {
            "time": "16:30 – 16:35",
            "presentation": "Introduction",
            "speaker": "Dr M. Khurram Khan, USA"
          },
          {
            "time": "16:35 – 16:45",
            "presentation": "Presentation of Agha Khan Hospital",
            "speaker": "Dr Bilal Mazhar Qureshi, AKU"
          },
          {
            "time": "16:45 – 16:55",
            "presentation": "Presentation of SKMCH & RC",
            "speaker": "Dr Farah Rasheed, SKMCH"
          },
          {
            "time": "16:55 – 17:05",
            "presentation": "Moving forward",
            "speaker": "Dr Abubaker Shahid, INMOL"
          },
          {
            "time": "17:05 – 17:25",
            "presentation": "International collaborative fight against cancer",
            "speaker": "Dr C. Norman Coleman, USA"
          },
          {
            "time": "17:25 – 17:45",
            "presentation": "Role of IAEA in fight against cancer at Global and Regional level",
            "speaker": "Dr May Abdel Wahab, IAEA"
          },
          {
            "time": "17:45 – 18:00",
            "presentation": "Open Discussion",
            "speaker": ""
          }
        ]
      },
      {
        "venue": "Grand Ballroom - C",
        "time": "18:00 – 19:00",
        "title": "US-Pakistan Oncology Working Group",
        "panel": "",
        "moderator": "Dr M. Khurram Khan",
        "entries": [
          {
            "time": "18:00 – 18:20",
            "presentation": "Next generation sequencing: The next frontiers",
            "speaker": "Dr Saad A. Khan, USA"
          },
          {
            "time": "18:20 – 18:40",
            "presentation": "Hereditary Cancers in South Asians: Genetic testing, counseling and risk management.",
            "speaker": "Dr Rajiv Sarin, India"
          },
          {
            "time": "18:40 – 19:00",
            "presentation": "Q/A",
            "speaker": ""
          },
          {
            "time": "19:00 Onwards",
            "presentation": "DINNER",
            "speaker": ""
          }
        ]
      }
    ]
  },
  {
    "day": "Day 2",
    "date": "Saturday 25th February, 2023",
    "blocks": [
      {
        "venue": "Grand Ballroom - C",
        "time": "09:00 – 10:00",
        "title": "Advances in Radiotherapy – 1",
        "panel": "Dr Azhar Rashid, Dr Muhammad Muneeb Khan, Dr Eleonora Lanzi, Dr Nour Uri",
        "moderator": "Dr Bibek Acharia",
        "entries": [
          {
            "time": "09:00 – 09:10",
            "presentation": "Recent advances in the management of GBM",
            "speaker": "Dr M. Muneeb Khan, UK"
          },
          {
            "time": "09:10 – 09:30",
            "presentation": "Radiosurgery Optimisation Capabilities with HyperArc",
            "speaker": "Dr Eleonora Lanzi, Italy"
          },
          {
            "time": "09:30 – 09:45",
            "presentation": "Online Adaptive Radiotherapy with ETHOS",
            "speaker": "Dr Nour Uri, UAE"
          },
          {
            "time": "09:45 – 10:00",
            "presentation": "Panel discussion",
            "speaker": ""
          }
        ]
      },
      {
        "venue": "Grand Ballroom - C",
        "time": "10:00 – 11:15",
        "title": "Advances in Radiotherapy – 2",
        "panel": "Dr Merdan Fayda, Dr Mansoor Ahmed, Dr Majid Mohiuddin, Dr Atif Khan",
        "moderator": "Dr Atif Khan",
        "entries": [
          {
            "time": "10:00 – 10:20",
            "presentation": "High precision radiotherapy with 1.5 T MR Linac",
            "speaker": "Dr Merdan Fayda, Turkiye"
          },
          {
            "time": "10:20 – 10:40",
            "presentation": "Radiotherapy Immune Modulation",
            "speaker": "Dr Mansoor Ahmed, USA"
          },
          {
            "time": "10:40 – 11:00",
            "presentation": "Spatially Fractionated GRID Radiotherapy",
            "speaker": "Dr Majid Mohiuddin, USA"
          },
          {
            "time": "11:00 – 11:15",
            "presentation": "Panel discussion",
            "speaker": ""
          },
          {
            "time": "11:15 – 11:30",
            "presentation": "TEA BREAK",
            "speaker": ""
          }
        ]
      },
      {
        "venue": "Grand Ballroom - C",
        "time": "11:30 – 12:20",
        "title": "Dr Maqbool Shahid Session",
        "panel": "Dr Mutahar Ali Tunio, Dr Arzoo Fatima, Dr Sadia Sadiq, Dr Akif Ullah Khan, Dr Shazia Fatima",
        "moderator": "Dr Numair Younis",
        "entries": [
          {
            "time": "11:30 – 11:45",
            "presentation": "Theranostic power and performance of RAI in thyroid cancer",
            "speaker": "Dr Akif Ullah Khan, IRNUM"
          },
          {
            "time": "11:45 – 11:55",
            "presentation": "EBRT in thyroid cancers; Why and how we do it",
            "speaker": "Dr Sadia Sadiq, INMOL"
          },
          {
            "time": "11:55 – 12:10",
            "presentation": "Diagnostic and therapeutic challenge of RAI refractory thyroid cancer",
            "speaker": "Dr Mutahar Ali Tunio, UK"
          },
          {
            "time": "12:10 – 12:20",
            "presentation": "Panel discussion",
            "speaker": ""
          }
        ]
      },
      {
        "venue": "Grand Ballroom - C",
        "time": "12:20 – 13:30",
        "title": "Haem-Oncology",
        "panel": "Dr Shabeeha K. Rana, Dr M. Khurram Khan, Dr Nadia Sajid, Dr Muneeb Nasir",
        "moderator": "Dr Rija Tariq",
        "entries": [
          {
            "time": "12:20 – 12:40",
            "presentation": "New era in management of DLBCL",
            "speaker": "Dr Shabeeha K. Rana, UAE"
          },
          {
            "time": "12:40 – 13:00",
            "presentation": "Radiotherapy in lymphoma; Why and how we do it",
            "speaker": "Dr M. Khurram Khan, USA"
          },
          {
            "time": "13:00 – 13:10",
            "presentation": "Hyper CVAD in the management of ALL",
            "speaker": "Dr Zara Kiyani, INMOL"
          },
          {
            "time": "13:10 – 13:20",
            "presentation": "Frequency of CNS involvement in Burkett’s Lymphoma",
            "speaker": "Dr Shukria, INMOL"
          },
          {
            "time": "13:20 – 13:30",
            "presentation": "Panel discussion",
            "speaker": ""
          },
          {
            "time": "13:30 – 14:15",
            "presentation": "LUNCH & PRAYERS BREAK",
            "speaker": ""
          }
        ]
      },
      {
        "venue": "Imperial Ballroom - A",
        "time": "09:00 – 10:00",
        "title": "GIT Malignancies",
        "panel": "Dr Aun Jamal, Dr Nasir Ali, Dr Asif Masood, Dr Rana Irfan Mahmood",
        "moderator": "Dr Aun Jamal",
        "entries": [
          {
            "time": "09:00 – 09:15",
            "presentation": "Chemoradiotherapy in esophagus tumors, organ preservation",
            "speaker": "Dr Nasir Ali, AKU"
          },
          {
            "time": "09:15 – 09:30",
            "presentation": "Organ preserving treatment of advance rectal cancer",
            "speaker": "Dr Ahmed Nadeem Abbasi, AKU"
          },
          {
            "time": "09:30 – 09:45",
            "presentation": "Anal cancer: Emerging standards in a rare disease",
            "speaker": "Dr Asif Masood, Shifa Intl."
          },
          {
            "time": "09:45 – 10:00",
            "presentation": "Panel discussion",
            "speaker": ""
          }
        ]
      },
      {
        "venue": "Imperial Ballroom - A",
        "time": "10:00 – 11:20",
        "title": "Genitourinary",
        "panel": "Dr Rana Irfan Mahmood, Dr Muhammad Ali, Dr Mutahar Ali Tunio, Dr Numair Younas",
        "moderator": "Dr Sameed Hussain",
        "entries": [
          {
            "time": "10:00 – 10:15",
            "presentation": "Non-surgical management of early prostate cancer",
            "speaker": "Dr Rana Irfan Mahmood, UAE"
          },
          {
            "time": "10:15 – 10:25",
            "presentation": "Ga-68 PSMA scanning in the management of prostate cancer",
            "speaker": "Dr Numair Younas, INMOL"
          },
          {
            "time": "10:25 – 10:40",
            "presentation": "New bullets: Theranostics in prostate cancer",
            "speaker": "Dr Mutahar Ali Tunio, UK"
          },
          {
            "time": "10:40 – 10:55",
            "presentation": "Emerging role of SABR in the management of renal cell carcinoma",
            "speaker": "Dr Muhammad Ali, Australia"
          },
          {
            "time": "10:55 – 11:05",
            "presentation": "Panel discussion",
            "speaker": ""
          },
          {
            "time": "11:05 – 11:20",
            "presentation": "TEA BREAK",
            "speaker": ""
          }
        ]
      },
      {
        "venue": "Imperial Ballroom - A",
        "time": "11:20 – 12:25",
        "title": "Early Breast Cancer",
        "panel": "Dr Misbah Masood, Dr Waqas I. Ali, Dr Khizar Hayat, Dr Atif Khan, Dr Humera Mahmood",
        "moderator": "Dr Humera Mahmood",
        "entries": [
          {
            "time": "11:20 – 11:40",
            "presentation": "Innovation and hope in early Her2 +ve breast cancer",
            "speaker": "Dr Waqas I. Ali, UK"
          },
          {
            "time": "11:40 – 12:00",
            "presentation": "Adjuvant local and regional radiotherapy of breast cancer",
            "speaker": "Dr Atif Khan, USA"
          },
          {
            "time": "12:00 – 12:15",
            "presentation": "Management of axilla in breast cancer",
            "speaker": "Dr Misbah Masood, INMOL"
          },
          {
            "time": "12:15 – 12:25",
            "presentation": "Panel discussion",
            "speaker": ""
          }
        ]
      },
      {
        "venue": "Imperial Ballroom - A",
        "time": "12:25 – 13:30",
        "title": "Gynecological Tumors",
        "panel": "Dr Humera Mahmood, Dr Khizar Hayat, Dr Rana Irfan Mahmood, Dr Misbah Masood",
        "moderator": "Dr Nabila Javed",
        "entries": [
          {
            "time": "12:25 – 12:40",
            "presentation": "Recent advances of radiotherapy in gynaecological tumors",
            "speaker": "Dr Rana Irfan Mahmood, UAE"
          },
          {
            "time": "12:40 – 13:00",
            "presentation": "Brachytherapy in Ca Cervix; Intra-cavitory and Interstitial",
            "speaker": "Dr Khizar Hayat, KSA"
          },
          {
            "time": "13:00 – 13:30",
            "presentation": "Case presentation and Panel discussion",
            "speaker": "Dr Humera Mahmood, NORI"
          },
          {
            "time": "13:30 – 14:15",
            "presentation": "LUNCH & PRAYERS BREAK",
            "speaker": ""
          }
        ]
      },
      {
        "venue": "Grand Ballroom - C",
        "time": "14:15 – 15:15",
        "title": "Lung Cancer",
        "panel": "Dr David Tan Boon Harn, Dr Shobhit Baijal, Dr Guru Sharan Sah, Dr Ali Raza",
        "moderator": "Dr Ali Raza",
        "entries": [
          {
            "time": "14:15 – 14:30",
            "presentation": "Recent advances in systemic treatment of SCLC",
            "speaker": "Dr Guru Sharan Sah, Nepal"
          },
          {
            "time": "14:30 – 14:50",
            "presentation": "Immunotherapy: Improving patient outcome across lung cancer",
            "speaker": "Dr Shobhit Baijal, UK"
          },
          {
            "time": "14:50 – 15:05",
            "presentation": "SBRT in lung cancer",
            "speaker": "Dr David Tan, Singapore"
          },
          {
            "time": "15:05 – 15:15",
            "presentation": "Panel discussion",
            "speaker": ""
          }
        ]
      },
      {
        "venue": "Grand Ballroom - C",
        "time": "15:15 – 16:15",
        "title": "Hepatocellular Carcinoma",
        "panel": "Dr Najam, Dr Amer Latif, Dr Altaf Alam, Dr David Tan Boon Harn, Dr Naeem Naqi",
        "moderator": "Dr Najam ud Din",
        "entries": [
          {
            "time": "15:15 – 15:30",
            "presentation": "Recent advances in systemic therapy of HCC",
            "speaker": "Dr Asghar H. Asghar, KIRAN"
          },
          {
            "time": "15:30 – 15:45",
            "presentation": "SRS in HCC",
            "speaker": "Dr David Tan, Singapore"
          },
          {
            "time": "15:45 – 16:15",
            "presentation": "Cases and Panel discussion",
            "speaker": ""
          }
        ]
      },
      {
        "venue": "Grand Ballroom - C",
        "time": "16:15 – 17:15",
        "title": "Prof S. H. M. Zaidi Session Jury: Dr Atif Khan, Dr Asghar Hussain Asghar, Dr Arzoo Fatima",
        "panel": "",
        "moderator": "Dr Ahmed Nadeem Abbasi",
        "entries": [
          {
            "time": "16:15 – 16:25",
            "presentation": "Randomized control trial of Zinc sulphate in prevention of chemotherapy induced oral mucositis",
            "speaker": "Dr Aalia Mushtaq Chaudhary, FFH"
          },
          {
            "time": "16:25 – 16:35",
            "presentation": "Characteristics of Urgent Palliative Cancer Care Consultations Encountered by Radiation Oncologists",
            "speaker": "Dr M. Mohsin Fareed, USA"
          },
          {
            "time": "16:35 – 16:45",
            "presentation": "The comparison of diagnostic performance of 68Ga PSMA PET/CT and pelvic MRI in detection of prostate carcinoma",
            "speaker": "Dr Ubaira Shaukat, INMOL"
          },
          {
            "time": "16:45 – 16:55",
            "presentation": "Frequency of Changes in Treatment Plans During Daily Peer Review Meetings (PRM) in Radiation Oncology",
            "speaker": "Dr Laraib Khan, AKU"
          },
          {
            "time": "16:55 – 17:05",
            "presentation": "Outcome of hypofractionated conformal radiotherapy in clinically localized prostate cancer",
            "speaker": "Dr Mirza M. Asjad Baig, INMOL"
          },
          {
            "time": "17:05 – 17:15",
            "presentation": "Delivering curative dose to post hysterectomy cervical cancer patients with gross disease at stump area with IMRT and stump brachytherapy using interstitial needles",
            "speaker": "Dr Sana Naeem, INMOL"
          },
          {
            "time": "17:15 – 17:30",
            "presentation": "TEA BREAK",
            "speaker": ""
          },
          {
            "time": "19:00 Onwards",
            "presentation": "GALA DINNER",
            "speaker": ""
          }
        ]
      },
      {
        "venue": "Imperial Ballroom - A",
        "time": "14:15 – 15:15",
        "title": "Head & Neck",
        "panel": "Dr Muhammad Ali, Dr Zeeshan Alvi, Dr Muhammad Faisal, Dr Arif Jamshed",
        "moderator": "Dr Arif Jamshed",
        "entries": [
          {
            "time": "14:15 – 14:30",
            "presentation": "Locally advance head and neck cancer; where do we stand",
            "speaker": "Dr Zeeshan Alvi, CMH"
          },
          {
            "time": "14:30 – 14:45",
            "presentation": "Advance techniques of radiotherapy in H & N tumors",
            "speaker": "Dr Muhammad Ali, Australia"
          },
          {
            "time": "14:45 – 15:15",
            "presentation": "Cases and Panel discussion",
            "speaker": "Dr Muhammad Ali, Australia"
          }
        ]
      },
      {
        "venue": "Imperial Ballroom - A",
        "time": "15:15 – 16:15",
        "title": "Brain Tumors",
        "panel": "Dr Azhar Rashid, Dr Muhammad Mohsin Fareed, Dr Sameed Hussain, Dr Merdan Fayda",
        "moderator": "Dr Sameed Hussain",
        "entries": [
          {
            "time": "15:15 – 15:30",
            "presentation": "Treatment of primary malignant brain tumors; Local experience with extreme hyopfractionated radiotherapy",
            "speaker": "Dr Azhar Rashid, NCCI"
          },
          {
            "time": "15:30 – 15:50",
            "presentation": "Novel treatment approaches with VERSA HD-HDRS",
            "speaker": "Dr Merdan Fayda, Turkiye"
          },
          {
            "time": "15:50 – 16:05",
            "presentation": "Role of extreme hyopfractionation in brain metastasis",
            "speaker": "Dr M. Mohsin Fareed, USA"
          },
          {
            "time": "16:05 – 16:15",
            "presentation": "Panel discussion and Q/A",
            "speaker": ""
          }
        ]
      },
      {
        "venue": "Imperial Ballroom - A",
        "time": "16:15 – 17:35",
        "title": "Dr Shamsuzzaman Session Jury: Dr M.K. Khan, Dr Akif Ullah Khan, Dr Azhar Rashid",
        "panel": "",
        "moderator": "Dr Sohail Murad",
        "entries": [
          {
            "time": "16:15 – 16:25",
            "presentation": "Survival rates of Patients with Nasopharyngeal carcinoma: A single institution experience",
            "speaker": "Dr Sadia Sadiq, INMOL"
          },
          {
            "time": "16:25 – 16:35",
            "presentation": "Triple T “Tailoring the treatment” Experience of adaptive radiotherapy",
            "speaker": "Dr Quratulain Badar, ZU"
          },
          {
            "time": "16:35 – 16:45",
            "presentation": "Role of 18F-FES PET-CT in estrogen positive breast cancer patients",
            "speaker": "Dr Anam Fatima, AKU"
          },
          {
            "time": "16:45 – 16:55",
            "presentation": "Biological characteristics of colorectal cancers in older patients: comparison with younger population",
            "speaker": "Dr Fayaz Hussain Mangi, NIMRA"
          },
          {
            "time": "16:55 – 17:05",
            "presentation": "Analysis of efficacy and tolerability of Ribociclib in patients with metastatic hormone receptor positive, HER-2 negative breast cancer: A retrospective study from Khyber Pakhtunkhwa",
            "speaker": "Dr Zarlish Rehman, HMC"
          },
          {
            "time": "17:05 – 17:15",
            "presentation": "Initial experience of radiosurgery at a university hospital, a report of first 500 patients",
            "speaker": "Dr M. Atif Mansha, DUHS"
          },
          {
            "time": "17:15 – 17:25",
            "presentation": "Ten years experience of treating prostate cancer with Cyberknife SBRT",
            "speaker": "Dr Kamran Saeed, JPMC"
          },
          {
            "time": "17:25 – 17:35",
            "presentation": "Can Vitamins Cure Cancer?",
            "speaker": "Dr M. Muneeb Khan, UK"
          },
          {
            "time": "17:35 – 17:50",
            "presentation": "TEA BREAK",
            "speaker": ""
          },
          {
            "time": "19:00 Onwards",
            "presentation": "GALA DINNER",
            "speaker": ""
          }
        ]
      }
    ]
  },
  {
    "day": "Day 3",
    "date": "Sunday 26th February, 2023",
    "blocks": [
      {
        "venue": "Grand Ballroom - C",
        "time": "09:00 – 10:30",
        "title": "Advance Breast Cancer",
        "panel": "Dr Humera Mahmood, Dr Misbah Masood, Dr Madan Pia",
        "moderator": "Dr Asghar H. Asghar",
        "entries": [
          {
            "time": "09:00 – 09:20",
            "presentation": "Success of individualized systemic treatment in ER PR +ve and Her2 -ve metastatic breast cancer",
            "speaker": "Dr M. Muneeb Khan, UK"
          },
          {
            "time": "09:20 – 09:40",
            "presentation": "Prolong Her life: Recent updates in treatment of Her2 positive metastatic breast cancer",
            "speaker": "Dr Waqas I. Ali, UK"
          },
          {
            "time": "09:40 – 10:00",
            "presentation": "Management of triple negative metastatic breast cancer",
            "speaker": "Dr Muneeb Nasir, INMOL"
          },
          {
            "time": "10:00 – 10:30",
            "presentation": "Panel discussion",
            "speaker": ""
          }
        ]
      },
      {
        "venue": "Grand Ballroom - C",
        "time": "10:30 – 12:00",
        "title": "Closing Ceremony",
        "panel": "",
        "moderator": "Dr Ahmed Ijaz Masood",
        "entries": [
          {
            "time": "10:30 – 10:40",
            "presentation": "Performance and achievements of PSCO 2020-2022",
            "speaker": "Dr Asghar H. Asghar, KIRAN"
          },
          {
            "time": "10:40 – 10:50",
            "presentation": "CME Calendar of two years",
            "speaker": "Dr Azhar Rashid, NCCI"
          },
          {
            "time": "10:50 – 11:00",
            "presentation": "Road map of PSCO",
            "speaker": "Dr Mohammad Faheem, NORI"
          },
          {
            "time": "11:00 – 11:30",
            "presentation": "Disbursement of Mementoes to Executive Council and Exhibitors",
            "speaker": ""
          },
          {
            "time": "11:30 – 11:35",
            "presentation": "Vote of thanks",
            "speaker": "Dr Abubaker Shahid, INMOL"
          },
          {
            "time": "11:35 – 12:00",
            "presentation": "HI-TEA",
            "speaker": ""
          }
        ]
      }
    ]
  }
];
