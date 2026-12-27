export type CategoryStatus = "Worked Example" | "Researched" | "Draft Candidate";
export type SafetyTag = "Scam / Urgent" | "High-Stakes / Legal" | "High-Stakes / Urgent" | "Standard";

export type Cluster = {
  id: string;
  name: string;
  numbers: string[];
};

export type Category = {
  number: string;
  slug: string;
  name: string;
  cluster: string;
  clusterId: string;
  subtopics: [string, string, string];
  status: CategoryStatus;
  statusDetail: string;
  safetyTag: SafetyTag;
};

export const clusters: Cluster[] = [
  {
    "id": "health-medical",
    "name": "Health and Medical Care",
    "numbers": [
      "01",
      "02",
      "03",
      "04",
      "05",
      "06"
    ]
  },
  {
    "id": "aging-caregiving",
    "name": "Aging, Caregiving and Senior Living",
    "numbers": [
      "07",
      "08",
      "09",
      "10",
      "11",
      "12"
    ]
  },
  {
    "id": "trusts-estates",
    "name": "Trusts, Wills and Estates",
    "numbers": [
      "13",
      "14",
      "15",
      "16",
      "17",
      "18"
    ]
  },
  {
    "id": "phone-scams",
    "name": "Phone and Impersonation Scams",
    "numbers": [
      "19",
      "20",
      "21",
      "22",
      "23",
      "24"
    ]
  },
  {
    "id": "online-scams",
    "name": "Online, Romance and Money Scams",
    "numbers": [
      "25",
      "26",
      "27",
      "28",
      "29",
      "30"
    ]
  },
  {
    "id": "scam-safety",
    "name": "Scam Safety and Trusted Advisers",
    "numbers": [
      "31",
      "32",
      "33",
      "34",
      "35",
      "36"
    ]
  },
  {
    "id": "home-repairs",
    "name": "Home Repairs and Contractors",
    "numbers": [
      "37",
      "38",
      "39",
      "40",
      "41",
      "42"
    ]
  },
  {
    "id": "home-owning",
    "name": "Buying, Selling and Owning a Home",
    "numbers": [
      "43",
      "44",
      "45",
      "46",
      "47",
      "48"
    ]
  },
  {
    "id": "renting-eviction",
    "name": "Renting and Eviction",
    "numbers": [
      "49",
      "50",
      "51",
      "52",
      "53",
      "54"
    ]
  },
  {
    "id": "cars-auto",
    "name": "Cars and Auto Insurance",
    "numbers": [
      "55",
      "56",
      "57",
      "58",
      "59",
      "60",
      "85"
    ]
  },
  {
    "id": "debt-banking",
    "name": "Debt, Loans and Banking",
    "numbers": [
      "61",
      "62",
      "63",
      "64",
      "65",
      "66"
    ]
  },
  {
    "id": "work-government",
    "name": "Work, Benefits and Government",
    "numbers": [
      "67",
      "68",
      "69",
      "70",
      "71",
      "72"
    ]
  },
  {
    "id": "everyday-contracts",
    "name": "Everyday Contracts and Services",
    "numbers": [
      "73",
      "74",
      "75",
      "76",
      "77",
      "78"
    ]
  },
  {
    "id": "pets-digital",
    "name": "Pets and Digital Safety",
    "numbers": [
      "79",
      "80",
      "81",
      "82",
      "83",
      "84"
    ]
  }
];

export const categories: Category[] = [
  {
    "number": "01",
    "slug": "medical",
    "name": "Medical",
    "cluster": "Health and Medical Care",
    "clusterId": "health-medical",
    "subtopics": [
      "Doctor visit",
      "Health insurance",
      "Senior care"
    ],
    "status": "Worked Example",
    "statusDetail": "Worked Example · Cases 1, 5, 6",
    "safetyTag": "High-Stakes / Legal"
  },
  {
    "number": "02",
    "slug": "prescriptions-and-pharmacies",
    "name": "Prescriptions and Pharmacies",
    "cluster": "Health and Medical Care",
    "clusterId": "health-medical",
    "subtopics": [
      "New prescriptions",
      "Medicine reviews",
      "Drug prices"
    ],
    "status": "Researched",
    "statusDetail": "Researched: Case 2",
    "safetyTag": "Standard"
  },
  {
    "number": "03",
    "slug": "medical-bills",
    "name": "Medical Bills",
    "cluster": "Health and Medical Care",
    "clusterId": "health-medical",
    "subtopics": [
      "Surprise bills",
      "Itemized bills",
      "Financial assistance"
    ],
    "status": "Researched",
    "statusDetail": "Researched: Cases 3, 4",
    "safetyTag": "High-Stakes / Legal"
  },
  {
    "number": "04",
    "slug": "medicare-and-medicaid",
    "name": "Medicare and Medicaid",
    "cluster": "Health and Medical Care",
    "clusterId": "health-medical",
    "subtopics": [
      "Medicare start dates",
      "Medicare vs Medicaid",
      "Long-term care"
    ],
    "status": "Researched",
    "statusDetail": "Researched: Cases 52, 53",
    "safetyTag": "High-Stakes / Legal"
  },
  {
    "number": "05",
    "slug": "dental-and-vision",
    "name": "Dental and Vision",
    "cluster": "Health and Medical Care",
    "clusterId": "health-medical",
    "subtopics": [
      "Treatment plans",
      "Cash vs insurance",
      "Dental financing"
    ],
    "status": "Draft Candidate",
    "statusDetail": "Draft Candidate",
    "safetyTag": "Standard"
  },
  {
    "number": "06",
    "slug": "mental-health-care",
    "name": "Mental Health Care",
    "cluster": "Health and Medical Care",
    "clusterId": "health-medical",
    "subtopics": [
      "Finding care",
      "Coverage and costs",
      "Crisis support"
    ],
    "status": "Draft Candidate",
    "statusDetail": "Draft Candidate",
    "safetyTag": "Standard"
  },
  {
    "number": "07",
    "slug": "nursing-home-contracts",
    "name": "Nursing Home Contracts",
    "cluster": "Aging, Caregiving and Senior Living",
    "clusterId": "aging-caregiving",
    "subtopics": [
      "Admission agreements",
      "Payment guarantees",
      "Discharge rules"
    ],
    "status": "Researched",
    "statusDetail": "Researched: Case 48",
    "safetyTag": "High-Stakes / Legal"
  },
  {
    "number": "08",
    "slug": "elder-abuse",
    "name": "Elder Abuse",
    "cluster": "Aging, Caregiving and Senior Living",
    "clusterId": "aging-caregiving",
    "subtopics": [
      "Financial exploitation",
      "Caregiver or fiduciary misuse",
      "Where to report"
    ],
    "status": "Researched",
    "statusDetail": "Researched: Case 51",
    "safetyTag": "Scam / Urgent"
  },
  {
    "number": "09",
    "slug": "assisted-living",
    "name": "Assisted Living",
    "cluster": "Aging, Caregiving and Senior Living",
    "clusterId": "aging-caregiving",
    "subtopics": [
      "Comparing communities",
      "Fees and contracts",
      "Care level changes"
    ],
    "status": "Draft Candidate",
    "statusDetail": "Draft Candidate",
    "safetyTag": "High-Stakes / Legal"
  },
  {
    "number": "10",
    "slug": "caregiver-burnout",
    "name": "Caregiver Burnout",
    "cluster": "Aging, Caregiving and Senior Living",
    "clusterId": "aging-caregiving",
    "subtopics": [
      "Respite care",
      "Sharing the load",
      "Support for caregivers"
    ],
    "status": "Draft Candidate",
    "statusDetail": "Draft Candidate",
    "safetyTag": "Standard"
  },
  {
    "number": "11",
    "slug": "power-of-attorney",
    "name": "Power of Attorney",
    "cluster": "Aging, Caregiving and Senior Living",
    "clusterId": "aging-caregiving",
    "subtopics": [
      "Choosing an agent",
      "Limits of authority",
      "Changing or revoking"
    ],
    "status": "Draft Candidate",
    "statusDetail": "Draft Candidate",
    "safetyTag": "High-Stakes / Legal"
  },
  {
    "number": "12",
    "slug": "aging-at-home",
    "name": "Aging at Home",
    "cluster": "Aging, Caregiving and Senior Living",
    "clusterId": "aging-caregiving",
    "subtopics": [
      "Home safety",
      "In-home help",
      "Family care plans"
    ],
    "status": "Draft Candidate",
    "statusDetail": "Draft Candidate",
    "safetyTag": "Standard"
  },
  {
    "number": "13",
    "slug": "trusts-and-wills",
    "name": "Trusts and Wills",
    "cluster": "Trusts, Wills and Estates",
    "clusterId": "trusts-estates",
    "subtopics": [
      "Why a trust",
      "Trust, will or deed",
      "Setup costs"
    ],
    "status": "Researched",
    "statusDetail": "Researched: Cases 80, 81, 82, 84",
    "safetyTag": "High-Stakes / Legal"
  },
  {
    "number": "14",
    "slug": "probate-process",
    "name": "Probate Process",
    "cluster": "Trusts, Wills and Estates",
    "clusterId": "trusts-estates",
    "subtopics": [
      "Probate steps",
      "Time and cost",
      "Avoiding probate"
    ],
    "status": "Researched",
    "statusDetail": "Researched: Case 83",
    "safetyTag": "High-Stakes / Legal"
  },
  {
    "number": "15",
    "slug": "trust-sales-pitches",
    "name": "Trust Sales Pitches",
    "cluster": "Trusts, Wills and Estates",
    "clusterId": "trusts-estates",
    "subtopics": [
      "Trust mills",
      "Unfunded trusts",
      "Free seminar pressure"
    ],
    "status": "Researched",
    "statusDetail": "Researched: Case 85",
    "safetyTag": "Scam / Urgent"
  },
  {
    "number": "16",
    "slug": "trust-disputes",
    "name": "Trust Disputes",
    "cluster": "Trusts, Wills and Estates",
    "clusterId": "trusts-estates",
    "subtopics": [
      "Successor trustee conflict",
      "Fiduciary misuse",
      "Family disputes"
    ],
    "status": "Draft Candidate",
    "statusDetail": "Draft Candidate",
    "safetyTag": "High-Stakes / Legal"
  },
  {
    "number": "17",
    "slug": "funerals-and-memorials",
    "name": "Funerals and Memorials",
    "cluster": "Trusts, Wills and Estates",
    "clusterId": "trusts-estates",
    "subtopics": [
      "Package pricing",
      "Itemized price lists",
      "Prepaid plans"
    ],
    "status": "Researched",
    "statusDetail": "Researched: Case 47",
    "safetyTag": "High-Stakes / Legal"
  },
  {
    "number": "18",
    "slug": "inheritance-and-family",
    "name": "Inheritance and Family",
    "cluster": "Trusts, Wills and Estates",
    "clusterId": "trusts-estates",
    "subtopics": [
      "Beneficiary designations",
      "Family disagreements",
      "Estate paperwork"
    ],
    "status": "Draft Candidate",
    "statusDetail": "Draft Candidate",
    "safetyTag": "High-Stakes / Legal"
  },
  {
    "number": "19",
    "slug": "irs-phone-scams",
    "name": "IRS Phone Scams",
    "cluster": "Phone and Impersonation Scams",
    "clusterId": "phone-scams",
    "subtopics": [
      "Tax impersonation",
      "Arrest threats",
      "Gift card demands"
    ],
    "status": "Researched",
    "statusDetail": "Researched: Case 63",
    "safetyTag": "Scam / Urgent"
  },
  {
    "number": "20",
    "slug": "utility-shutoff-scams",
    "name": "Utility Shutoff Scams",
    "cluster": "Phone and Impersonation Scams",
    "clusterId": "phone-scams",
    "subtopics": [
      "Fake disconnection threats",
      "Demands to pay now",
      "Checking with the utility"
    ],
    "status": "Researched",
    "statusDetail": "Researched: Case 64",
    "safetyTag": "Scam / Urgent"
  },
  {
    "number": "21",
    "slug": "medicare-phone-scams",
    "name": "Medicare Phone Scams",
    "cluster": "Phone and Impersonation Scams",
    "clusterId": "phone-scams",
    "subtopics": [
      "Card replacement calls",
      "Genetic test offers",
      "Medicare number requests"
    ],
    "status": "Researched",
    "statusDetail": "Researched: Case 65",
    "safetyTag": "Scam / Urgent"
  },
  {
    "number": "22",
    "slug": "family-emergency-scams",
    "name": "Family Emergency Scams",
    "cluster": "Phone and Impersonation Scams",
    "clusterId": "phone-scams",
    "subtopics": [
      "Grandparent calls",
      "AI voice cloning",
      "Secret money requests"
    ],
    "status": "Researched",
    "statusDetail": "Researched: Case 66",
    "safetyTag": "Scam / Urgent"
  },
  {
    "number": "23",
    "slug": "tech-support-scams",
    "name": "Tech Support Scams",
    "cluster": "Phone and Impersonation Scams",
    "clusterId": "phone-scams",
    "subtopics": [
      "Fake computer warnings",
      "Remote access requests",
      "Refund tricks"
    ],
    "status": "Researched",
    "statusDetail": "Researched: Case 67",
    "safetyTag": "Scam / Urgent"
  },
  {
    "number": "24",
    "slug": "prize-and-sweepstakes",
    "name": "Prize and Sweepstakes",
    "cluster": "Phone and Impersonation Scams",
    "clusterId": "phone-scams",
    "subtopics": [
      "Fees to collect prizes",
      "Lottery calls",
      "Sweepstakes by mail"
    ],
    "status": "Researched",
    "statusDetail": "Researched: Case 68",
    "safetyTag": "Scam / Urgent"
  },
  {
    "number": "25",
    "slug": "email-and-text-scams",
    "name": "Email and Text Scams",
    "cluster": "Online, Romance and Money Scams",
    "clusterId": "online-scams",
    "subtopics": [
      "Phishing emails",
      "Fake delivery texts",
      "Look-alike links"
    ],
    "status": "Draft Candidate",
    "statusDetail": "Draft Candidate",
    "safetyTag": "Scam / Urgent"
  },
  {
    "number": "26",
    "slug": "romance-scams",
    "name": "Romance Scams",
    "cluster": "Online, Romance and Money Scams",
    "clusterId": "online-scams",
    "subtopics": [
      "Online relationships",
      "Money requests",
      "Secrecy pressure"
    ],
    "status": "Draft Candidate",
    "statusDetail": "Draft Candidate",
    "safetyTag": "Scam / Urgent"
  },
  {
    "number": "27",
    "slug": "investment-and-crypto-scams",
    "name": "Investment and Crypto Scams",
    "cluster": "Online, Romance and Money Scams",
    "clusterId": "online-scams",
    "subtopics": [
      "Crypto pitches",
      "Guaranteed returns",
      "Fake investment apps"
    ],
    "status": "Draft Candidate",
    "statusDetail": "Draft Candidate",
    "safetyTag": "Scam / Urgent"
  },
  {
    "number": "28",
    "slug": "fake-online-stores",
    "name": "Fake Online Stores",
    "cluster": "Online, Romance and Money Scams",
    "clusterId": "online-scams",
    "subtopics": [
      "Too-good prices",
      "Payment before shipping",
      "Look-alike shops"
    ],
    "status": "Draft Candidate",
    "statusDetail": "Draft Candidate",
    "safetyTag": "Scam / Urgent"
  },
  {
    "number": "29",
    "slug": "identity-theft",
    "name": "Identity Theft",
    "cluster": "Online, Romance and Money Scams",
    "clusterId": "online-scams",
    "subtopics": [
      "Account takeover",
      "Stolen personal data",
      "Credit freezes"
    ],
    "status": "Draft Candidate",
    "statusDetail": "Draft Candidate",
    "safetyTag": "Scam / Urgent"
  },
  {
    "number": "30",
    "slug": "scam-recovery-help",
    "name": "Scam Recovery Help",
    "cluster": "Online, Romance and Money Scams",
    "clusterId": "online-scams",
    "subtopics": [
      "After a scam loss",
      "Recovery scammers",
      "Reporting and next steps"
    ],
    "status": "Draft Candidate",
    "statusDetail": "Draft Candidate",
    "safetyTag": "Scam / Urgent"
  },
  {
    "number": "31",
    "slug": "scam-warning-habits",
    "name": "Scam Warning Habits",
    "cluster": "Scam Safety and Trusted Advisers",
    "clusterId": "scam-safety",
    "subtopics": [
      "Ready exit lines",
      "Trusted-contact safety plan",
      "Cooling-off rights"
    ],
    "status": "Researched",
    "statusDetail": "Researched · cross-links 15, 27, 51, 63–68, 85",
    "safetyTag": "Standard"
  },
  {
    "number": "32",
    "slug": "trusted-professionals",
    "name": "Trusted Professionals",
    "cluster": "Scam Safety and Trusted Advisers",
    "clusterId": "scam-safety",
    "subtopics": [
      "Adviser red flags",
      "Checking licenses",
      "Second opinions"
    ],
    "status": "Draft Candidate",
    "statusDetail": "Draft Candidate",
    "safetyTag": "High-Stakes / Legal"
  },
  {
    "number": "33",
    "slug": "annuity-sales-pitches",
    "name": "Annuity Sales Pitches",
    "cluster": "Scam Safety and Trusted Advisers",
    "clusterId": "scam-safety",
    "subtopics": [
      "Annuity tradeoffs",
      "Surrender charges",
      "Pressure to switch"
    ],
    "status": "Draft Candidate",
    "statusDetail": "Draft Candidate",
    "safetyTag": "High-Stakes / Legal"
  },
  {
    "number": "34",
    "slug": "community-seminar-pitches",
    "name": "Community Seminar Pitches",
    "cluster": "Scam Safety and Trusted Advisers",
    "clusterId": "scam-safety",
    "subtopics": [
      "Church or community events",
      "Free meal seminars",
      "Trust and annuity pitches"
    ],
    "status": "Draft Candidate",
    "statusDetail": "Draft Candidate",
    "safetyTag": "Scam / Urgent"
  },
  {
    "number": "35",
    "slug": "reverse-mortgage-pressure",
    "name": "Reverse Mortgage Pressure",
    "cluster": "Scam Safety and Trusted Advisers",
    "clusterId": "scam-safety",
    "subtopics": [
      "Contractor tie-ins",
      "Loan costs",
      "Keeping the home"
    ],
    "status": "Draft Candidate",
    "statusDetail": "Draft Candidate",
    "safetyTag": "High-Stakes / Legal"
  },
  {
    "number": "36",
    "slug": "bank-offer-upsells",
    "name": "Bank Offer Upsells",
    "cluster": "Scam Safety and Trusted Advisers",
    "clusterId": "scam-safety",
    "subtopics": [
      "Bank-branded offers",
      "Add-on products",
      "Pressure to sign"
    ],
    "status": "Draft Candidate",
    "statusDetail": "Draft Candidate",
    "safetyTag": "High-Stakes / Legal"
  },
  {
    "number": "37",
    "slug": "home-contractors",
    "name": "Home Contractors",
    "cluster": "Home Repairs and Contractors",
    "clusterId": "home-repairs",
    "subtopics": [
      "Big deposits",
      "Verbal change orders",
      "Final payment and liens"
    ],
    "status": "Researched",
    "statusDetail": "Researched: Cases 11, 12, 14",
    "safetyTag": "High-Stakes / Legal"
  },
  {
    "number": "38",
    "slug": "disaster-repair-scams",
    "name": "Disaster Repair Scams",
    "cluster": "Home Repairs and Contractors",
    "clusterId": "home-repairs",
    "subtopics": [
      "Storm chasers",
      "Upfront cash",
      "Unlicensed crews"
    ],
    "status": "Researched",
    "statusDetail": "Researched: Case 13",
    "safetyTag": "Scam / Urgent"
  },
  {
    "number": "39",
    "slug": "door-to-door-sales",
    "name": "Door-to-Door Sales",
    "cluster": "Home Repairs and Contractors",
    "clusterId": "home-repairs",
    "subtopics": [
      "Three-day cancel right",
      "High-pressure visits",
      "Written contracts"
    ],
    "status": "Researched",
    "statusDetail": "Researched: Case 15",
    "safetyTag": "High-Stakes / Legal"
  },
  {
    "number": "40",
    "slug": "roofing-and-siding",
    "name": "Roofing and Siding",
    "cluster": "Home Repairs and Contractors",
    "clusterId": "home-repairs",
    "subtopics": [
      "Inspection claims",
      "Insurance-paid roofs",
      "Written estimates"
    ],
    "status": "Draft Candidate",
    "statusDetail": "Draft Candidate",
    "safetyTag": "High-Stakes / Legal"
  },
  {
    "number": "41",
    "slug": "heating-and-cooling",
    "name": "Heating and Cooling",
    "cluster": "Home Repairs and Contractors",
    "clusterId": "home-repairs",
    "subtopics": [
      "Repair vs replace",
      "Maintenance plans",
      "Emergency calls"
    ],
    "status": "Draft Candidate",
    "statusDetail": "Draft Candidate",
    "safetyTag": "Standard"
  },
  {
    "number": "42",
    "slug": "solar-panel-sales",
    "name": "Solar Panel Sales",
    "cluster": "Home Repairs and Contractors",
    "clusterId": "home-repairs",
    "subtopics": [
      "Savings claims",
      "Financing terms",
      "Roof and contract terms"
    ],
    "status": "Draft Candidate",
    "statusDetail": "Draft Candidate",
    "safetyTag": "High-Stakes / Legal"
  },
  {
    "number": "43",
    "slug": "home-buying",
    "name": "Home Buying",
    "cluster": "Buying, Selling and Owning a Home",
    "clusterId": "home-owning",
    "subtopics": [
      "Buyer-agent agreements",
      "Closing wire fraud",
      "Inspection findings"
    ],
    "status": "Researched",
    "statusDetail": "Researched: Cases 26, 27",
    "safetyTag": "High-Stakes / Legal"
  },
  {
    "number": "44",
    "slug": "home-selling",
    "name": "Home Selling",
    "cluster": "Buying, Selling and Owning a Home",
    "clusterId": "home-owning",
    "subtopics": [
      "Listing agreements",
      "Offers and disclosures",
      "Closing costs"
    ],
    "status": "Draft Candidate",
    "statusDetail": "Draft Candidate",
    "safetyTag": "High-Stakes / Legal"
  },
  {
    "number": "45",
    "slug": "mortgages-and-refinancing",
    "name": "Mortgages and Refinancing",
    "cluster": "Buying, Selling and Owning a Home",
    "clusterId": "home-owning",
    "subtopics": [
      "Loan estimates",
      "Rates and fees",
      "Refinance pressure"
    ],
    "status": "Draft Candidate",
    "statusDetail": "Draft Candidate",
    "safetyTag": "High-Stakes / Legal"
  },
  {
    "number": "46",
    "slug": "hoa-rules-and-fees",
    "name": "HOA Rules and Fees",
    "cluster": "Buying, Selling and Owning a Home",
    "clusterId": "home-owning",
    "subtopics": [
      "Dues and fines",
      "Rule disputes",
      "Special assessments"
    ],
    "status": "Draft Candidate",
    "statusDetail": "Draft Candidate",
    "safetyTag": "Standard"
  },
  {
    "number": "47",
    "slug": "property-taxes",
    "name": "Property Taxes",
    "cluster": "Buying, Selling and Owning a Home",
    "clusterId": "home-owning",
    "subtopics": [
      "Assessments",
      "Exemptions",
      "Tax bills"
    ],
    "status": "Draft Candidate",
    "statusDetail": "Draft Candidate",
    "safetyTag": "Standard"
  },
  {
    "number": "48",
    "slug": "home-insurance-claims",
    "name": "Home Insurance Claims",
    "cluster": "Buying, Selling and Owning a Home",
    "clusterId": "home-owning",
    "subtopics": [
      "Filing on time",
      "Claim denials",
      "Repair estimates"
    ],
    "status": "Researched",
    "statusDetail": "Researched: Case 37",
    "safetyTag": "High-Stakes / Legal"
  },
  {
    "number": "49",
    "slug": "renting-a-home",
    "name": "Renting a Home",
    "cluster": "Renting and Eviction",
    "clusterId": "renting-eviction",
    "subtopics": [
      "Screening report errors",
      "Deposit not returned",
      "Lockout without court"
    ],
    "status": "Researched",
    "statusDetail": "Researched: Cases 23, 24, 25",
    "safetyTag": "High-Stakes / Legal"
  },
  {
    "number": "50",
    "slug": "eviction-notices",
    "name": "Eviction Notices",
    "cluster": "Renting and Eviction",
    "clusterId": "renting-eviction",
    "subtopics": [
      "Court process",
      "Pay-or-quit notices",
      "30-day notices"
    ],
    "status": "Researched",
    "statusDetail": "Researched: Cases 56, 58, 61",
    "safetyTag": "High-Stakes / Legal"
  },
  {
    "number": "51",
    "slug": "lockouts-and-shutoffs",
    "name": "Lockouts and Shutoffs",
    "cluster": "Renting and Eviction",
    "clusterId": "renting-eviction",
    "subtopics": [
      "Self-help evictions",
      "Utility shutoffs",
      "Getting back in"
    ],
    "status": "Researched",
    "statusDetail": "Researched: Case 57",
    "safetyTag": "Scam / Urgent"
  },
  {
    "number": "52",
    "slug": "security-deposits",
    "name": "Security Deposits",
    "cluster": "Renting and Eviction",
    "clusterId": "renting-eviction",
    "subtopics": [
      "Deposit caps",
      "Return deadlines",
      "Itemized deductions"
    ],
    "status": "Researched",
    "statusDetail": "Researched: Case 59",
    "safetyTag": "High-Stakes / Legal"
  },
  {
    "number": "53",
    "slug": "repair-complaints",
    "name": "Repair Complaints",
    "cluster": "Renting and Eviction",
    "clusterId": "renting-eviction",
    "subtopics": [
      "Habitability",
      "Retaliation",
      "Written repair requests"
    ],
    "status": "Researched",
    "statusDetail": "Researched: Case 60",
    "safetyTag": "High-Stakes / Legal"
  },
  {
    "number": "54",
    "slug": "fair-housing-rights",
    "name": "Fair Housing Rights",
    "cluster": "Renting and Eviction",
    "clusterId": "renting-eviction",
    "subtopics": [
      "Discrimination",
      "Retaliation",
      "Protections for survivors"
    ],
    "status": "Researched",
    "statusDetail": "Researched: Case 62",
    "safetyTag": "High-Stakes / Legal"
  },
  {
    "number": "55",
    "slug": "car-repairs",
    "name": "Car Repairs",
    "cluster": "Cars and Auto Insurance",
    "clusterId": "cars-auto",
    "subtopics": [
      "Written estimates",
      "Safety recalls",
      "Shop holding the car"
    ],
    "status": "Researched",
    "statusDetail": "Researched: Cases 7, 8, 10",
    "safetyTag": "High-Stakes / Legal"
  },
  {
    "number": "56",
    "slug": "car-service-contracts",
    "name": "Car Service Contracts",
    "cluster": "Cars and Auto Insurance",
    "clusterId": "cars-auto",
    "subtopics": [
      "Duplicate warranty",
      "Contract length",
      "Cancellation"
    ],
    "status": "Researched",
    "statusDetail": "Researched: Case 9",
    "safetyTag": "High-Stakes / Legal"
  },
  {
    "number": "57",
    "slug": "buying-a-car",
    "name": "Buying a Car",
    "cluster": "Cars and Auto Insurance",
    "clusterId": "cars-auto",
    "subtopics": [
      "Financing markup",
      "Dealer add-ons",
      "As-is used cars"
    ],
    "status": "Researched",
    "statusDetail": "Researched: Cases 19, 20",
    "safetyTag": "High-Stakes / Legal"
  },
  {
    "number": "58",
    "slug": "car-titles",
    "name": "Car Titles",
    "cluster": "Cars and Auto Insurance",
    "clusterId": "cars-auto",
    "subtopics": [
      "Signing the title",
      "Odometer statement",
      "Title problems"
    ],
    "status": "Researched",
    "statusDetail": "Researched: Case 21",
    "safetyTag": "High-Stakes / Legal"
  },
  {
    "number": "59",
    "slug": "car-repossession",
    "name": "Car Repossession",
    "cluster": "Cars and Auto Insurance",
    "clusterId": "cars-auto",
    "subtopics": [
      "Missed payments",
      "Notice rights",
      "Getting the car back"
    ],
    "status": "Researched",
    "statusDetail": "Researched: Case 22",
    "safetyTag": "High-Stakes / Legal"
  },
  {
    "number": "60",
    "slug": "car-insurance-claims",
    "name": "Car Insurance Claims",
    "cluster": "Cars and Auto Insurance",
    "clusterId": "cars-auto",
    "subtopics": [
      "Total-loss offers",
      "Claim value",
      "Rental coverage"
    ],
    "status": "Researched",
    "statusDetail": "Researched: Case 38",
    "safetyTag": "High-Stakes / Legal"
  },
  {
    "number": "85",
    "slug": "car-accident-scene-capture",
    "name": "Car Accident & Scene Capture",
    "cluster": "Cars and Auto Insurance",
    "clusterId": "cars-auto",
    "subtopics": [
      "Scene video & safety",
      "Insurance & driver data",
      "Conversation & what to say"
    ],
    "status": "Worked Example",
    "statusDetail": "Worked Example #2",
    "safetyTag": "High-Stakes / Urgent"
  },
  {
    "number": "61",
    "slug": "debt-collectors",
    "name": "Debt Collectors",
    "cluster": "Debt, Loans and Banking",
    "clusterId": "debt-banking",
    "subtopics": [
      "Validation requests",
      "Dispute windows",
      "Collector calls"
    ],
    "status": "Researched",
    "statusDetail": "Researched: Case 32",
    "safetyTag": "High-Stakes / Legal"
  },
  {
    "number": "62",
    "slug": "debt-lawsuits",
    "name": "Debt Lawsuits",
    "cluster": "Debt, Loans and Banking",
    "clusterId": "debt-banking",
    "subtopics": [
      "Answering a lawsuit",
      "Default judgment",
      "Court dates"
    ],
    "status": "Researched",
    "statusDetail": "Researched: Case 33",
    "safetyTag": "High-Stakes / Legal"
  },
  {
    "number": "63",
    "slug": "small-claims-court",
    "name": "Small Claims Court",
    "cluster": "Debt, Loans and Banking",
    "clusterId": "debt-banking",
    "subtopics": [
      "Filing rules",
      "Deadlines",
      "Collecting a judgment"
    ],
    "status": "Researched",
    "statusDetail": "Researched: Case 34",
    "safetyTag": "High-Stakes / Legal"
  },
  {
    "number": "64",
    "slug": "payday-and-title-loans",
    "name": "Payday and Title Loans",
    "cluster": "Debt, Loans and Banking",
    "clusterId": "debt-banking",
    "subtopics": [
      "Loan costs",
      "Rollovers",
      "Losing the car"
    ],
    "status": "Researched",
    "statusDetail": "Researched: Case 35",
    "safetyTag": "High-Stakes / Legal"
  },
  {
    "number": "65",
    "slug": "student-loan-help",
    "name": "Student Loan Help",
    "cluster": "Debt, Loans and Banking",
    "clusterId": "debt-banking",
    "subtopics": [
      "Paid help offers",
      "Official repayment plans",
      "Forgiveness claims"
    ],
    "status": "Researched",
    "statusDetail": "Researched: Case 36",
    "safetyTag": "Scam / Urgent"
  },
  {
    "number": "66",
    "slug": "cosigning-a-loan",
    "name": "Cosigning a Loan",
    "cluster": "Debt, Loans and Banking",
    "clusterId": "debt-banking",
    "subtopics": [
      "Shared responsibility",
      "What you owe",
      "Getting released"
    ],
    "status": "Researched",
    "statusDetail": "Researched: Case 50",
    "safetyTag": "High-Stakes / Legal"
  },
  {
    "number": "67",
    "slug": "job-contracts",
    "name": "Job Contracts",
    "cluster": "Work, Benefits and Government",
    "clusterId": "work-government",
    "subtopics": [
      "Non-compete clauses",
      "Arbitration clauses",
      "Offer letters"
    ],
    "status": "Researched",
    "statusDetail": "Researched: Cases 28, 29",
    "safetyTag": "High-Stakes / Legal"
  },
  {
    "number": "68",
    "slug": "pay-and-severance",
    "name": "Pay and Severance",
    "cluster": "Work, Benefits and Government",
    "clusterId": "work-government",
    "subtopics": [
      "Unpaid wages",
      "Overtime",
      "Severance releases"
    ],
    "status": "Researched",
    "statusDetail": "Researched: Cases 30, 31",
    "safetyTag": "High-Stakes / Legal"
  },
  {
    "number": "69",
    "slug": "social-security",
    "name": "Social Security",
    "cluster": "Work, Benefits and Government",
    "clusterId": "work-government",
    "subtopics": [
      "Overpayment letters",
      "Appeals",
      "Payment changes"
    ],
    "status": "Researched",
    "statusDetail": "Researched: Case 39",
    "safetyTag": "High-Stakes / Legal"
  },
  {
    "number": "70",
    "slug": "benefits-appeals",
    "name": "Benefits Appeals",
    "cluster": "Work, Benefits and Government",
    "clusterId": "work-government",
    "subtopics": [
      "Benefits cut off",
      "Hearing requests",
      "Appeal deadlines"
    ],
    "status": "Researched",
    "statusDetail": "Researched: Case 40",
    "safetyTag": "High-Stakes / Legal"
  },
  {
    "number": "71",
    "slug": "fines-and-police",
    "name": "Fines and Police",
    "cluster": "Work, Benefits and Government",
    "clusterId": "work-government",
    "subtopics": [
      "Fines and warrants",
      "Police search requests",
      "Court dates"
    ],
    "status": "Researched",
    "statusDetail": "Researched: Cases 41, 42",
    "safetyTag": "High-Stakes / Legal"
  },
  {
    "number": "72",
    "slug": "immigration-help",
    "name": "Immigration Help",
    "cluster": "Work, Benefits and Government",
    "clusterId": "work-government",
    "subtopics": [
      "Notario scams",
      "Licensed help",
      "Filing deadlines"
    ],
    "status": "Researched",
    "statusDetail": "Researched: Case 43",
    "safetyTag": "Scam / Urgent"
  },
  {
    "number": "73",
    "slug": "subscriptions-and-memberships",
    "name": "Subscriptions and Memberships",
    "cluster": "Everyday Contracts and Services",
    "clusterId": "everyday-contracts",
    "subtopics": [
      "Hard-to-cancel plans",
      "Renewal dates",
      "Refund rules"
    ],
    "status": "Researched",
    "statusDetail": "Researched: Case 44",
    "safetyTag": "Standard"
  },
  {
    "number": "74",
    "slug": "timeshare-pitches",
    "name": "Timeshare Pitches",
    "cluster": "Everyday Contracts and Services",
    "clusterId": "everyday-contracts",
    "subtopics": [
      "Sales presentations",
      "Rescission windows",
      "Exit offers"
    ],
    "status": "Researched",
    "statusDetail": "Researched: Case 45",
    "safetyTag": "High-Stakes / Legal"
  },
  {
    "number": "75",
    "slug": "moving-companies",
    "name": "Moving Companies",
    "cluster": "Everyday Contracts and Services",
    "clusterId": "everyday-contracts",
    "subtopics": [
      "Written estimates",
      "Moving paperwork",
      "Held belongings"
    ],
    "status": "Researched",
    "statusDetail": "Researched: Case 46",
    "safetyTag": "High-Stakes / Legal"
  },
  {
    "number": "76",
    "slug": "courses-and-coaching",
    "name": "Courses and Coaching",
    "cluster": "Everyday Contracts and Services",
    "clusterId": "everyday-contracts",
    "subtopics": [
      "Money-back guarantees",
      "Expiration dates",
      "Refund terms"
    ],
    "status": "Researched",
    "statusDetail": "Researched: Case 49",
    "safetyTag": "Standard"
  },
  {
    "number": "77",
    "slug": "travel-bookings",
    "name": "Travel Bookings",
    "cluster": "Everyday Contracts and Services",
    "clusterId": "everyday-contracts",
    "subtopics": [
      "Cancellations",
      "Hidden fees",
      "Travel insurance"
    ],
    "status": "Draft Candidate",
    "statusDetail": "Draft Candidate",
    "safetyTag": "Standard"
  },
  {
    "number": "78",
    "slug": "warranties-and-refunds",
    "name": "Warranties and Refunds",
    "cluster": "Everyday Contracts and Services",
    "clusterId": "everyday-contracts",
    "subtopics": [
      "Warranty limits",
      "Return windows",
      "Extended warranties"
    ],
    "status": "Draft Candidate",
    "statusDetail": "Draft Candidate",
    "safetyTag": "Standard"
  },
  {
    "number": "79",
    "slug": "vet-visits",
    "name": "Vet Visits",
    "cluster": "Pets and Digital Safety",
    "clusterId": "pets-digital",
    "subtopics": [
      "Estimates and options",
      "Treatment choices",
      "Second opinions"
    ],
    "status": "Researched",
    "statusDetail": "Researched: Case 16",
    "safetyTag": "Standard"
  },
  {
    "number": "80",
    "slug": "pet-insurance",
    "name": "Pet Insurance",
    "cluster": "Pets and Digital Safety",
    "clusterId": "pets-digital",
    "subtopics": [
      "Exclusions",
      "Denied claims",
      "Payout caps"
    ],
    "status": "Researched",
    "statusDetail": "Researched: Cases 17, 54",
    "safetyTag": "Standard"
  },
  {
    "number": "81",
    "slug": "pet-medicine-costs",
    "name": "Pet Medicine Costs",
    "cluster": "Pets and Digital Safety",
    "clusterId": "pets-digital",
    "subtopics": [
      "Unverified websites",
      "Medicine prices",
      "Safe pharmacies"
    ],
    "status": "Researched",
    "statusDetail": "Researched: Cases 18, 55",
    "safetyTag": "Standard"
  },
  {
    "number": "82",
    "slug": "passwords-and-accounts",
    "name": "Passwords and Accounts",
    "cluster": "Pets and Digital Safety",
    "clusterId": "pets-digital",
    "subtopics": [
      "Strong passwords",
      "Account takeover",
      "Two-step checks"
    ],
    "status": "Draft Candidate",
    "statusDetail": "Draft Candidate",
    "safetyTag": "Scam / Urgent"
  },
  {
    "number": "83",
    "slug": "online-privacy",
    "name": "Online Privacy",
    "cluster": "Pets and Digital Safety",
    "clusterId": "pets-digital",
    "subtopics": [
      "Data sharing",
      "Scam messages",
      "Privacy settings"
    ],
    "status": "Draft Candidate",
    "statusDetail": "Draft Candidate",
    "safetyTag": "Standard"
  },
  {
    "number": "84",
    "slug": "smart-home-devices",
    "name": "Smart Home Devices",
    "cluster": "Pets and Digital Safety",
    "clusterId": "pets-digital",
    "subtopics": [
      "Device accounts",
      "Camera privacy",
      "Shared access"
    ],
    "status": "Draft Candidate",
    "statusDetail": "Draft Candidate",
    "safetyTag": "Standard"
  }
];

export const SAFETY_TAGS: SafetyTag[] = [
  "Scam / Urgent",
  "High-Stakes / Legal",
  "High-Stakes / Urgent",
  "Standard",
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug);
}

export function getCategoriesByCluster(clusterId: string): Category[] {
  return categories.filter((category) => category.clusterId === clusterId);
}

export function searchCategories(query: string): Category[] {
  const q = query.trim().toLowerCase();
  if (!q) return categories;
  return categories.filter((category) => {
    const haystack = [
      category.number,
      category.name,
      category.cluster,
      category.slug,
      category.safetyTag,
      category.status,
      ...category.subtopics,
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  });
}
