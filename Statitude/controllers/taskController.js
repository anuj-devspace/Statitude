import mongoose from "mongoose";
import Fuse from "fuse.js";
import CivicTask from "../models/CivicTask.js";

// Citizen Thesaurus & Layman Intent Mapping for Indian Civic Services
export const CIVIC_SYNONYMS = {
  // Birth & Child Care
  baby: ["birth certificate", "newborn", "janam", "child"],
  born: ["birth certificate", "newborn", "child"],
  newborn: ["birth certificate", "janam praman patra"],
  bacha: ["birth certificate", "janam"],
  bachha: ["birth certificate", "janam"],
  child: ["birth certificate", "minor"],
  infant: ["birth certificate", "newborn"],
  delivery: ["birth certificate", "hospital"],
  hospital: ["birth certificate", "kem hospital"],
  janam: ["birth certificate", "janam praman patra"],
  janm: ["birth certificate", "janam praman patra"],

  // Business, Trade & Commercial
  shop: ["shop act", "gumasta", "trade license", "commercial"],
  shops: ["shop act", "gumasta", "trade license", "commercial"],
  shope: ["shop act", "gumasta", "trade license"],
  dukan: ["shop act", "gumasta", "trade license", "business"],
  dukaan: ["shop act", "gumasta", "trade license", "business"],
  store: ["shop act", "gumasta", "commercial", "trade license", "business registration"],
  stores: ["shop act", "gumasta", "commercial", "trade license", "business registration"],
  retail: ["shop act", "gumasta", "commercial"],
  business: ["business registration", "udyam", "gumasta", "trade license"],
  startup: ["business registration", "udyam", "msme"],
  trade: ["trade license", "gumasta", "commercial"],
  company: ["business registration", "trade license"],
  firm: ["business registration", "trade license"],
  factory: ["trade license", "factory license"],
  karkhana: ["trade license", "factory license"],
  vyapar: ["business registration", "trade license", "gumasta"],
  restaurant: ["trade license", "shop act", "gumasta"],
  hotel: ["trade license", "shop act", "gumasta"],
  cafe: ["trade license", "shop act", "gumasta"],
  commercial: ["commercial establishment", "gumasta", "trade license"],
  gumasta: ["shop act", "commercial establishment"],
  udyam: ["msme", "business registration"],
  msme: ["udyam", "business registration"],

  // Travel, Passport & Abroad
  passport: ["passport", "travel document", "mea", "police verification"],
  passports: ["passport", "travel document"],
  pasport: ["passport"],
  abroad: ["passport", "visa", "travel document"],
  foreign: ["passport", "visa"],
  travel: ["passport", "travel document"],
  flight: ["passport", "travel document", "visa"],
  flights: ["passport", "travel document", "visa"],
  plane: ["passport", "travel document"],
  airplane: ["passport", "travel document"],
  air: ["passport", "travel document"],
  airport: ["passport", "travel document"],
  visa: ["passport", "travel document"],
  trip: ["passport", "travel document"],
  videsh: ["passport"],
  dubai: ["passport", "visa"],
  america: ["passport", "visa"],
  tour: ["passport", "travel document"],

  // Police & Verification
  police: ["police verification", "passport"],
  verification: ["police verification", "passport"],

  // Premises & Utility Documents
  electricity: ["electricity bill", "address proof", "shop act"],
  lightbill: ["electricity bill", "address proof"],
  rent: ["rent agreement", "address proof", "shop act"],
  agreement: ["rent agreement", "shop act"],
  dsc: ["digital signature certificate", "udyam"],
  signature: ["digital signature certificate"],
};

// Built-in fallback tasks dataset if MongoDB has 0 records
export const FALLBACK_TASKS = [
  {
    _id: "6ab90071b67adfab2c441b9c",
    title: "Register a Small Business (Shop Act & Udyam - Pune)",
    municipality: "PMC",
    city: "Pune",
    state: "Maharashtra",
    description: "Complete procedure to register a retail shop, business or startup under PMC jurisdiction with Udyam MSME certificate.",
    keywords: ["business registration", "MSME", "udyam", "shop act", "pune", "PMC", "gumasta", "trade license", "startup", "store", "stores", "shop", "shops", "dukan", "dukaan", "retail"],
    category: "Business & Commerce",
    verified: true,
    lastVerifiedAt: "2026-06-15",
    steps: [
      {
        stepId: "pmc-biz-1",
        title: "Obtain Aadhaar-linked Digital Signature Certificate (DSC)",
        officeType: "Certifying Authority (e.g. eMudhra / Sify)",
        address: "eMudhra Office, 3rd Floor, Lunkad Sky Vista, Viman Nagar, Pune 411014",
        geo: { lat: 18.5679, lng: 73.9143 },
        requiredDocuments: [
          { name: "Aadhaar Card", official: true },
          { name: "PAN Card", official: true },
          { name: "Passport-size photograph", official: false }
        ],
        estimatedCost: 1500,
        estimatedDurationMins: 60,
        estimatedDays: 1,
        officeTimings: "10:00 AM – 6:00 PM, Mon–Sat",
        holidayNotes: "Closed on national holidays",
        dependsOn: []
      },
      {
        stepId: "pmc-biz-2",
        title: "Register on the Central Udyam MSME Portal",
        officeType: "Online Portal (Ministry of MSME)",
        address: "Online — https://udyamregistration.gov.in (Support: DIC Pune, Bund Garden Road, Pune 411001)",
        geo: { lat: 18.5308, lng: 73.8812 },
        requiredDocuments: [
          { name: "Aadhaar Card of proprietor", official: true },
          { name: "PAN Card of business", official: true },
          { name: "Bank account details", official: false }
        ],
        estimatedCost: 0,
        estimatedDurationMins: 30,
        estimatedDays: 1,
        officeTimings: "Online — 24/7",
        holidayNotes: "Portal maintenance every Sunday 12 AM – 4 AM",
        dependsOn: ["pmc-biz-1"]
      },
      {
        stepId: "pmc-biz-3",
        title: "Apply for PMC Shop & Establishment Act Intimation / License",
        officeType: "Pune Municipal Corporation — License Department",
        address: "PMC Main Building, Shivajinagar, Pune 411005",
        geo: { lat: 18.5314, lng: 73.8446 },
        requiredDocuments: [
          { name: "Shop & Establishment Form A / Form F", official: true },
          { name: "Premises rent agreement / electricity bill", official: true },
          { name: "PAN & Aadhaar of proprietor", official: true },
          { name: "Photograph of shop entrance with Marathi signboard", official: true }
        ],
        estimatedCost: 500,
        estimatedDurationMins: 120,
        estimatedDays: 2,
        officeTimings: "10:30 AM – 5:00 PM, Mon–Fri",
        holidayNotes: "Closed on 2nd & 4th Saturday and all Sundays",
        dependsOn: ["pmc-biz-1"]
      },
      {
        stepId: "pmc-biz-4",
        title: "PMC Trade License Verification & Certificate Issuance",
        officeType: "PMC Ward Office (Respective Zone)",
        address: "Ghole Road Ward Office, Near Balgandharva Rangmandir, Shivajinagar, Pune 411005",
        geo: { lat: 18.5255, lng: 73.8472 },
        requiredDocuments: [
          { name: "Udyam Registration Certificate", official: true },
          { name: "PMC Shop Act Acknowledgment Receipt", official: true },
          { name: "NOC from Property Owner / Society", official: true },
          { name: "Fire Safety NOC (if commercial premises > 500 sq.ft)", official: true }
        ],
        estimatedCost: 200,
        estimatedDurationMins: 90,
        estimatedDays: 3,
        officeTimings: "10:30 AM – 4:00 PM, Mon–Fri",
        holidayNotes: "Lunch break: 1:30 PM – 2:30 PM",
        dependsOn: ["pmc-biz-2", "pmc-biz-3"]
      }
    ]
  },
  {
    _id: "6ab90071b67adfab2c441b9d",
    title: "Apply for a Birth Certificate (Pune Municipal Corporation)",
    municipality: "PMC",
    city: "Pune",
    state: "Maharashtra",
    description: "Official procedure for registering a newborn child and securing an authentic Birth Certificate from PMC Health Dept.",
    keywords: ["birth certificate", "janam praman patra", "PMC", "pune", "child", "newborn", "baby", "health department"],
    category: "Civil Registration",
    verified: true,
    lastVerifiedAt: "2026-06-20",
    steps: [
      {
        stepId: "pmc-birth-1",
        title: "Obtain Hospital Birth Discharge Summary & Form 1",
        officeType: "Registered Hospital / Maternity Home",
        address: "Sassoon General Hospital, Near Pune Railway Station, Pune 411001",
        geo: { lat: 18.5284, lng: 73.8742 },
        requiredDocuments: [
          { name: "Mother Aadhaar Card", official: true },
          { name: "Father Aadhaar Card", official: true },
          { name: "Marriage Certificate", official: false }
        ],
        estimatedCost: 0,
        estimatedDurationMins: 45,
        estimatedDays: 1,
        officeTimings: "9:00 AM – 4:00 PM, Mon–Sat",
        holidayNotes: "Emergency desk 24/7",
        dependsOn: []
      },
      {
        stepId: "pmc-birth-2",
        title: "Submit Birth Intimation at PMC Kasba Peth Health Office",
        officeType: "PMC Birth & Death Registration Office",
        address: "PMC Health Dept, Kasba Peth Ward Office, Near Shaniwar Wada, Pune 411011",
        geo: { lat: 18.5196, lng: 73.8553 },
        requiredDocuments: [
          { name: "Form 1 signed by Medical Officer", official: true },
          { name: "Hospital Discharge Summary", official: true },
          { name: "Parents' Aadhaar & Address Proof", official: true }
        ],
        estimatedCost: 50,
        estimatedDurationMins: 60,
        estimatedDays: 2,
        officeTimings: "10:30 AM – 3:30 PM, Mon–Fri",
        holidayNotes: "Cash counter closes at 3:00 PM",
        dependsOn: ["pmc-birth-1"]
      },
      {
        stepId: "pmc-birth-3",
        title: "Collect Digitally Signed Birth Certificate from Aaple Sarkar Portal / Ward Office",
        officeType: "Aaple Sarkar Seva Kendra / Online Portal",
        address: "PMC Citizen Facilitation Centre (CFC), Main Building, Shivajinagar, Pune 411005",
        geo: { lat: 18.5314, lng: 73.8446 },
        requiredDocuments: [
          { name: "Application Receipt Number", official: true },
          { name: "ID Proof of Applicant", official: true }
        ],
        estimatedCost: 20,
        estimatedDurationMins: 15,
        estimatedDays: 1,
        officeTimings: "10:00 AM – 5:00 PM, Mon–Sat",
        holidayNotes: "Online portal download available 24/7",
        dependsOn: ["pmc-birth-2"]
      }
    ]
  },
  {
    _id: "6ab90071b67adfab2c441b9e",
    title: "Register a Commercial Establishment / Gumasta License (Mumbai BMC)",
    municipality: "BMC",
    city: "Mumbai",
    state: "Maharashtra",
    description: "Official BMC Mumbai Shops & Establishments Registration for shops, offices, restaurants, and outlets across Mumbai.",
    keywords: ["gumasta", "shop act", "mumbai", "BMC", "commercial", "dukan", "dukaan", "store", "stores", "shop", "shops", "trade license", "retail", "business"],
    category: "Business & Commerce",
    verified: true,
    lastVerifiedAt: "2026-07-01",
    steps: [
      {
        stepId: "bmc-gumasta-1",
        title: "Create Citizen Account on MCGM Citizen Portal",
        officeType: "Online Portal (BMC MCGM)",
        address: "Online — https://portal.mcgm.gov.in (Support: BMC HQ, Fort, Mumbai 400001)",
        geo: { lat: 18.9322, lng: 72.8264 },
        requiredDocuments: [
          { name: "Applicant Aadhaar Card", official: true },
          { name: "Valid Email & Mobile Number", official: false }
        ],
        estimatedCost: 0,
        estimatedDurationMins: 20,
        estimatedDays: 1,
        officeTimings: "Online — 24/7",
        holidayNotes: "No closures",
        dependsOn: []
      },
      {
        stepId: "bmc-gumasta-2",
        title: "Submit Form A Online & Pay Prescribed BMC License Fee",
        officeType: "BMC License Department (Online)",
        address: "BMC Head Office, Mahapalika Marg, Opposite CST Station, Fort, Mumbai 400001",
        geo: { lat: 18.9416, lng: 72.8337 },
        requiredDocuments: [
          { name: "Registered Rent Agreement or Property Tax Receipt", official: true },
          { name: "Electricity Bill of Commercial Premises", official: true },
          { name: "PAN Card of Firm / Owner", official: true },
          { name: "Photo of Shop Nameboard written in Marathi Devnagari Script", official: true }
        ],
        estimatedCost: 1200,
        estimatedDurationMins: 45,
        estimatedDays: 2,
        officeTimings: "10:30 AM – 5:30 PM, Mon–Fri",
        holidayNotes: "Closed on 2nd & 4th Saturday",
        dependsOn: ["bmc-gumasta-1"]
      },
      {
        stepId: "bmc-gumasta-3",
        title: "Physical Inspection & Certificate Collection at BMC Ward Office",
        officeType: "BMC Respective Ward Office (e.g. K/West Ward)",
        address: "BMC K/West Ward Office, Paliram Path, Off SV Road, Andheri West, Mumbai 400058",
        geo: { lat: 19.1197, lng: 72.8468 },
        requiredDocuments: [
          { name: "Form A Submission Receipt", official: true },
          { name: "Original Premises Ownership Documents", official: true }
        ],
        estimatedCost: 0,
        estimatedDurationMins: 60,
        estimatedDays: 3,
        officeTimings: "10:30 AM – 4:30 PM, Mon–Fri",
        holidayNotes: "Lunch break: 1:00 PM – 2:00 PM",
        dependsOn: ["bmc-gumasta-2"]
      }
    ]
  },
  {
    _id: "6ab90071b67adfab2c441b9f",
    title: "Apply for a Birth Certificate (Brihanmumbai Municipal Corporation - BMC)",
    municipality: "BMC",
    city: "Mumbai",
    state: "Maharashtra",
    description: "Step-by-step BMC process for registering births occurring in Mumbai hospitals or home deliveries.",
    keywords: ["birth certificate", "janam", "mumbai", "BMC", "child", "baby", "hospital", "kem"],
    category: "Civil Registration",
    verified: true,
    lastVerifiedAt: "2026-06-25",
    steps: [
      {
        stepId: "bmc-birth-1",
        title: "Obtain Birth Record Slip from Hospital Medical Records Officer",
        officeType: "Government / Municipal Hospital Record Section",
        address: "KEM Hospital, Acharya Donde Marg, Parel, Mumbai 400012",
        geo: { lat: 19.0028, lng: 72.8427 },
        requiredDocuments: [
          { name: "Hospital Discharge Card", official: true },
          { name: "Parents' Aadhaar Cards", official: true }
        ],
        estimatedCost: 0,
        estimatedDurationMins: 30,
        estimatedDays: 1,
        officeTimings: "10:00 AM – 4:00 PM, Mon–Fri",
        holidayNotes: "Closed on public holidays",
        dependsOn: []
      },
      {
        stepId: "bmc-birth-2",
        title: "Verify Records at BMC F/South Ward Health Office",
        officeType: "BMC F/South Ward Office — Health Department",
        address: "BMC F/South Ward, Jagannath Bhatankar Marg, Parel, Mumbai 400012",
        geo: { lat: 18.9972, lng: 72.8411 },
        requiredDocuments: [
          { name: "Hospital Birth Slip", official: true },
          { name: "ID Proof of Applicant", official: true }
        ],
        estimatedCost: 30,
        estimatedDurationMins: 45,
        estimatedDays: 2,
        officeTimings: "10:30 AM – 3:30 PM, Mon–Fri",
        holidayNotes: "Cashier counter closes at 3:00 PM",
        dependsOn: ["bmc-birth-1"]
      }
    ]
  },
  {
    _id: "6ab90071b67adfab2c441ba0",
    title: "Apply for Trade & Business License (PCMC Pimpri-Chinchwad)",
    municipality: "PCMC",
    city: "Pimpri-Chinchwad",
    state: "Maharashtra",
    description: "Official procedure for procuring new trade permits, industrial licenses, and commercial shop certificates under PCMC.",
    keywords: ["trade license", "PCMC", "pimpri", "chinchwad", "factory license", "business", "commercial", "store", "stores", "shop", "shops", "dukan", "dukaan"],
    category: "Business & Commerce",
    verified: true,
    lastVerifiedAt: "2026-07-25",
    steps: [
      {
        stepId: "pcmc-trade-1",
        title: "Zonal NOC & Property Tax Cleared Certificate",
        officeType: "PCMC Property Tax & Assessment Department",
        address: "PCMC Main Bhavan, Mumbai-Pune Highway, Pimpri, Pune 411018",
        geo: { lat: 18.628, lng: 73.8016 },
        requiredDocuments: [
          { name: "Latest PCMC Property Tax Paid Receipt", official: true },
          { name: "Premises Ownership Deed / Registered Lease", official: true }
        ],
        estimatedCost: 200,
        estimatedDurationMins: 50,
        estimatedDays: 2,
        officeTimings: "10:00 AM – 5:00 PM, Mon–Fri",
        holidayNotes: "Closed on 2nd and 4th Saturday",
        dependsOn: []
      },
      {
        stepId: "pcmc-trade-2",
        title: "Apply Online via PCMC Smart Sarathi Portal",
        officeType: "Online Portal (PCMC Smart Sarathi)",
        address: "Online — https://smartpcmc.pcmcindia.gov.in",
        geo: { lat: 18.628, lng: 73.8016 },
        requiredDocuments: [
          { name: "Property tax NOC receipt", official: true },
          { name: "PAN Card of firm / proprietor", official: true },
          { name: "Building Sanction Layout Plan", official: true }
        ],
        estimatedCost: 1200,
        estimatedDurationMins: 30,
        estimatedDays: 1,
        officeTimings: "Online — 24/7",
        holidayNotes: "",
        dependsOn: ["pcmc-trade-1"]
      },
      {
        stepId: "pcmc-trade-3",
        title: "Health & Fire Inspection by PCMC Field Inspector",
        officeType: "PCMC Health & Sanitation Department",
        address: "PCMC Health Department, Yashwantrao Chavan Memorial (YCM) Complex, Pimpri 411018",
        geo: { lat: 18.6231, lng: 73.8062 },
        requiredDocuments: [
          { name: "Inspection Form & Application Copy", official: true },
          { name: "Fire extinguisher certificate", official: true }
        ],
        estimatedCost: 0,
        estimatedDurationMins: 60,
        estimatedDays: 3,
        officeTimings: "11:00 AM – 4:00 PM, Mon–Fri",
        holidayNotes: "Inspector schedule by appointment",
        dependsOn: ["pcmc-trade-2"]
      },
      {
        stepId: "pcmc-trade-4",
        title: "Issue of Trade License Certificate (PCMC)",
        officeType: "PCMC Citizen Service Centre",
        address: "PCMC Main Bhavan, Pimpri, Pune 411018",
        geo: { lat: 18.628, lng: 73.8016 },
        requiredDocuments: [
          { name: "Final Challan Payment Receipt", official: true }
        ],
        estimatedCost: 0,
        estimatedDurationMins: 15,
        estimatedDays: 1,
        officeTimings: "10:30 AM – 5:00 PM, Mon–Fri",
        holidayNotes: "",
        dependsOn: ["pcmc-trade-3"]
      }
    ]
  },
  {
    _id: "6ab90071b67adfab2c441ba1",
    title: "Get a New Passport (Fresh Issue - Maharashtra)",
    municipality: "STATEWIDE",
    city: "Pune / Mumbai",
    state: "Maharashtra",
    description: "End-to-end official procedure to secure an Indian Passport via Ministry of External Affairs (MEA) Passport Seva Kendra.",
    keywords: [
      "passport",
      "new passport",
      "flight",
      "flights",
      "travel",
      "plane",
      "airplane",
      "air",
      "airport",
      "international",
      "visa",
      "abroad",
      "videsh",
      "MEA",
      "passport seva",
      "PSK",
      "pune",
      "mumbai",
      "police verification",
      "identity"
    ],
    category: "Identity & Travel",
    verified: true,
    lastVerifiedAt: "2026-07-20",
    steps: [
      {
        stepId: "pass-1",
        title: "Submit Application on Passport Seva Portal",
        officeType: "Online Portal (MEA — Passport Seva)",
        address: "Online — https://passportindia.gov.in",
        geo: { lat: 18.5204, lng: 73.8567 },
        requiredDocuments: [
          { name: "Aadhaar Card", official: true },
          { name: "PAN Card", official: true },
          { name: "Birth Certificate / 10th Marksheet (DOB proof)", official: true }
        ],
        estimatedCost: 1500,
        estimatedDurationMins: 40,
        estimatedDays: 1,
        officeTimings: "Online — 24/7",
        holidayNotes: "Maintenance 12 AM – 1 AM",
        dependsOn: []
      },
      {
        stepId: "pass-2",
        title: "Schedule Appointment at Local PSK (Pune Mundhwa or Mumbai Lower Parel)",
        officeType: "Online Portal (Passport Seva)",
        address: "Online — https://passportindia.gov.in/AppointmentAvailability",
        geo: { lat: 18.5463, lng: 73.9302 },
        requiredDocuments: [
          { name: "Application Reference Number (ARN)", official: true }
        ],
        estimatedCost: 0,
        estimatedDurationMins: 15,
        estimatedDays: 1,
        officeTimings: "Online — 24/7",
        holidayNotes: "Slots open daily at 3:00 PM",
        dependsOn: ["pass-1"]
      },
      {
        stepId: "pass-3",
        title: "Visit Passport Seva Kendra (PSK) for Biometrics & Verification",
        officeType: "Passport Seva Kendra (PSK)",
        address: "PSK Pune, Zero One Building, Mundhwa, Pune 411036 (or PSK Mumbai, Trade Centre, BKC)",
        geo: { lat: 18.5463, lng: 73.9302 },
        requiredDocuments: [
          { name: "Printed ARN Form", official: true },
          { name: "Original Aadhaar + 2 photocopies", official: true },
          { name: "Original DOB proof", official: true }
        ],
        estimatedCost: 0,
        estimatedDurationMins: 120,
        estimatedDays: 1,
        officeTimings: "8:30 AM – 5:00 PM, Mon–Fri",
        holidayNotes: "Closed on gazetted holidays. Arrive 30 min before slot.",
        dependsOn: ["pass-2"]
      },
      {
        stepId: "pass-4",
        title: "Local Police Station Verification",
        officeType: "Jurisdictional Police Station",
        address: "Local Police Station (e.g. Koregaon Park Police Station, Pune 411001)",
        geo: { lat: 18.5362, lng: 73.8939 },
        requiredDocuments: [
          { name: "Police inquiry letter / SMS", official: true },
          { name: "Address proof & 2 neighbor references", official: true },
          { name: "Passport photographs", official: false }
        ],
        estimatedCost: 0,
        estimatedDurationMins: 30,
        estimatedDays: 3,
        officeTimings: "10:00 AM – 6:00 PM, Mon–Sat",
        holidayNotes: "",
        dependsOn: ["pass-3"]
      },
      {
        stepId: "pass-5",
        title: "Speed Post Delivery of Printed Passport",
        officeType: "India Post — Speed Post",
        address: "Applicant registered residential address",
        geo: { lat: 18.5204, lng: 73.8567 },
        requiredDocuments: [
          { name: "Speed Post SMS Tracking Number", official: false }
        ],
        estimatedCost: 0,
        estimatedDurationMins: 10,
        estimatedDays: 7,
        officeTimings: "Speed Post delivery hours",
        holidayNotes: "Typically delivered within 7–10 days post police clearance",
        dependsOn: ["pass-4"]
      }
    ]
  }
];

let fuseIndex = null;
let rawTasksCache = [];

const buildFuseIndex = async () => {
  let tasks = [];
  if (mongoose.connection.readyState === 1) {
    try {
      tasks = await CivicTask.find().lean();
    } catch (err) {
      console.warn("Using fallback seed tasks array");
    }
  }

  if (!tasks || tasks.length === 0) {
    tasks = FALLBACK_TASKS;
  }

  rawTasksCache = tasks;

  // Enhance items with step titles and required document names for deep search
  const searchableTasks = tasks.map((t) => ({
    ...t,
    _stepTitles: (t.steps || []).map((s) => s.title).join(" "),
    _stepDocs: (t.steps || [])
      .flatMap((s) => (s.requiredDocuments || []).map((d) => d.name))
      .join(" "),
  }));

  fuseIndex = new Fuse(searchableTasks, {
    keys: [
      { name: "title", weight: 0.35 },
      { name: "keywords", weight: 0.30 },
      { name: "category", weight: 0.15 },
      { name: "_stepTitles", weight: 0.15 },
      { name: "_stepDocs", weight: 0.10 },
      { name: "municipality", weight: 0.15 },
      { name: "city", weight: 0.10 },
    ],
    threshold: 0.4,
    ignoreLocation: true,
    minMatchCharLength: 2,
    includeScore: true,
  });
};

export const attachGoogleMapsData = (taskObj) => {
  if (!taskObj) return taskObj;
  const task =
    typeof taskObj.toObject === "function" ? taskObj.toObject() : { ...taskObj };

  const validStops = (task.steps || []).filter(
    (s) => s.geo && typeof s.geo.lat === "number" && typeof s.geo.lng === "number"
  );

  // 1. Individual step map links
  if (Array.isArray(task.steps)) {
    task.steps = task.steps.map((step) => {
      const s = { ...step };
      if (s.geo && typeof s.geo.lat === "number" && typeof s.geo.lng === "number") {
        s.googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${s.geo.lat},${s.geo.lng}`;
      }
      return s;
    });
  }

  // 2. Multi-stop path navigation link
  if (validStops.length >= 2) {
    const path = validStops.map((s) => `${s.geo.lat},${s.geo.lng}`).join("/");
    task.googleMapsDirectionsUrl = `https://www.google.com/maps/dir/${path}`;
    task.totalMapStops = validStops.length;
  } else if (validStops.length === 1) {
    task.googleMapsDirectionsUrl = `https://www.google.com/maps/search/?api=1&query=${validStops[0].geo.lat},${validStops[0].geo.lng}`;
    task.totalMapStops = 1;
  } else {
    task.googleMapsDirectionsUrl = null;
    task.totalMapStops = 0;
  }

  return task;
};

const sanitizeTask = (t) => {
  const clean = { ...t };
  delete clean._stepTitles;
  delete clean._stepDocs;
  return attachGoogleMapsData(clean);
};

// Helper to perform semantic and fuzzy search with intent expansion
const performSmartSearch = async (q, municipality) => {
  if (!fuseIndex) await buildFuseIndex();

  if (!q || q.trim() === "") {
    let all = rawTasksCache.map((t) => sanitizeTask(t));
    if (municipality && municipality.toUpperCase() !== "ALL") {
      const targetMun = municipality.trim().toLowerCase();
      all = all.filter(
        (t) => t.municipality && (t.municipality.toLowerCase() === targetMun || t.municipality.toLowerCase() === "statewide")
      );
    }
    return { directMatches: all, recommendations: [], relatedConcepts: [] };
  }

  const queryStr = q.trim();

  // 1. Direct Fuzzy Search
  const rawMatches = fuseIndex.search(queryStr).filter((r) => r.score < 0.45);
  const directMatches = rawMatches.map((r) => ({
    ...sanitizeTask(r.item),
    _score: r.score,
    matchType: "direct",
    matchReason: "Direct match on title, keywords, or steps",
  }));

  // 2. Tokenize Query and Map Citizen Intent Synonyms
  const tokens = queryStr
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, " ")
    .split(/\s+/)
    .filter(Boolean);

  const matchedConcepts = [];
  tokens.forEach((tok) => {
    if (CIVIC_SYNONYMS[tok]) {
      CIVIC_SYNONYMS[tok].forEach((concept) => {
        matchedConcepts.push({ concept, matchedFrom: tok });
      });
    }
  });

  // 3. Collect Recommendations from Related Concepts
  const recommendations = [];
  matchedConcepts.forEach(({ concept, matchedFrom }) => {
    const conceptMatches = fuseIndex.search(concept).filter((r) => r.score < 0.35);
    conceptMatches.forEach((r) => {
      const id = r._id ? r._id.toString() : r.item._id.toString();
      const inDirect = directMatches.some((d) => (d._id ? d._id.toString() : "") === id);
      const inRecs = recommendations.some((rc) => (rc._id ? rc._id.toString() : "") === id);

      if (!inDirect && !inRecs) {
        recommendations.push({
          ...sanitizeTask(r.item),
          _score: r.score,
          matchType: "recommended",
          matchReason: `Recommended: relates to "${matchedFrom}" (${concept})`,
        });
      }
    });
  });

  // 4. Apply Municipality Filter if provided (Always include STATEWIDE tasks like Passport)
  let filteredDirect = directMatches;
  let filteredRecs = recommendations;

  if (municipality && municipality.toUpperCase() !== "ALL") {
    const targetMun = municipality.trim().toLowerCase();
    filteredDirect = filteredDirect.filter(
      (t) => t.municipality && (t.municipality.toLowerCase() === targetMun || t.municipality.toLowerCase() === "statewide")
    );
    filteredRecs = filteredRecs.filter(
      (t) => t.municipality && (t.municipality.toLowerCase() === targetMun || t.municipality.toLowerCase() === "statewide")
    );
  }

  return {
    directMatches: filteredDirect,
    recommendations: filteredRecs,
    relatedConcepts: [...new Set(matchedConcepts.map((c) => c.concept))],
  };
};

/* ─── Search with recommendations and optional municipality filter ─────────── */
export const searchTasks = async (req, res) => {
  try {
    const { q, municipality, split } = req.query;
    const { directMatches, recommendations, relatedConcepts } =
      await performSmartSearch(q, municipality);

    if (split === "true" || split === "1") {
      return res.json({
        query: q || "",
        totalCount: directMatches.length + recommendations.length,
        directMatches,
        recommendations,
        relatedConcepts,
      });
    }

    res.json([...directMatches, ...recommendations]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* ─── List All Tasks ───────────────────────────────────────── */
export const getAllTasks = async (req, res) => {
  try {
    const { municipality } = req.query;
    if (!fuseIndex) await buildFuseIndex();
    let all = rawTasksCache.map((t) => sanitizeTask(t));
    if (municipality && municipality.toUpperCase() !== "ALL") {
      const targetMun = municipality.trim().toLowerCase();
      all = all.filter(
        (t) => t.municipality && (t.municipality.toLowerCase() === targetMun || t.municipality.toLowerCase() === "statewide")
      );
    }
    res.json(all);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* ─── Dedicated Recommendations & Intent Suggestions endpoint ─────────── */
export const getRecommendations = async (req, res) => {
  try {
    const { q, municipality } = req.query;
    const result = await performSmartSearch(q, municipality);
    res.json({
      query: q || "",
      totalCount: result.directMatches.length + result.recommendations.length,
      relatedConcepts: result.relatedConcepts,
      directMatches: result.directMatches,
      recommendations: result.recommendations,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* ─── List Municipalities ───────────────────────────────────────────────── */
export const getMunicipalities = async (_req, res) => {
  try {
    if (!fuseIndex) await buildFuseIndex();
    const tasks = rawTasksCache;

    const counts = tasks.reduce((acc, t) => {
      const code = t.municipality || "OTHER";
      acc[code] = (acc[code] || 0) + 1;
      return acc;
    }, {});

    const result = [
      { code: "BMC", city: "Mumbai", state: "Maharashtra", taskCount: counts["BMC"] || 0 },
      { code: "PCMC", city: "Pimpri-Chinchwad", state: "Maharashtra", taskCount: counts["PCMC"] || 0 },
      { code: "PMC", city: "Pune", state: "Maharashtra", taskCount: counts["PMC"] || 0 },
      { code: "STATEWIDE", city: "Maharashtra (All Cities)", state: "Maharashtra", taskCount: counts["STATEWIDE"] || 0 },
    ];

    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* ─── Get single task by ID ──────────────────────────────────────────────── */
export const getTaskById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!fuseIndex) await buildFuseIndex();

    let task = rawTasksCache.find((t) => t._id.toString() === id);
    if (!task) {
      try {
        task = await CivicTask.findById(id).lean();
      } catch (e) {}
    }

    if (!task) {
      return res.status(404).json({ error: "Task not found" });
    }

    res.json(attachGoogleMapsData(task));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* ─── Get Map / GeoJSON for single task ──────────────────────────────────── */
export const getTaskMap = async (req, res) => {
  try {
    const { id } = req.params;
    if (!fuseIndex) await buildFuseIndex();

    let task = rawTasksCache.find((t) => t._id.toString() === id);
    if (!task) {
      try {
        task = await CivicTask.findById(id).lean();
      } catch (e) {}
    }

    if (!task) {
      return res.status(404).json({ error: "Task not found" });
    }

    const stops = (task.steps || [])
      .filter((s) => s.geo && typeof s.geo.lat === "number" && typeof s.geo.lng === "number")
      .map((s, idx) => ({
        stepNumber: idx + 1,
        stepId: s.stepId,
        title: s.title,
        officeType: s.officeType,
        address: s.address,
        lat: s.geo.lat,
        lng: s.geo.lng,
        officeTimings: s.officeTimings || "10:00 AM – 5:00 PM, Mon–Fri",
        googleMapsUrl: `https://www.google.com/maps/search/?api=1&query=${s.geo.lat},${s.geo.lng}`,
      }));

    let googleMapsDirectionsUrl = null;
    if (stops.length >= 2) {
      const path = stops.map((s) => `${s.lat},${s.lng}`).join("/");
      googleMapsDirectionsUrl = `https://www.google.com/maps/dir/${path}`;
    } else if (stops.length === 1) {
      googleMapsDirectionsUrl = stops[0].googleMapsUrl;
    }

    const lats = stops.map((s) => s.lat);
    const lngs = stops.map((s) => s.lng);

    res.json({
      taskId: task._id,
      taskTitle: task.title,
      municipality: task.municipality,
      city: task.city,
      totalStops: stops.length,
      googleMapsDirectionsUrl,
      stops,
      bounds: stops.length > 0 ? {
        minLat: Math.min(...lats),
        maxLat: Math.max(...lats),
        minLng: Math.min(...lngs),
        maxLng: Math.max(...lngs),
      } : null,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* ─── Multi-Task Route Builder ───────────────────────────────────────────── */
export const getMultiTaskRoute = async (req, res) => {
  try {
    const { municipality, taskIds } = req.query;
    if (!fuseIndex) await buildFuseIndex();

    let targetTasks = rawTasksCache;

    if (taskIds) {
      const ids = taskIds.split(",").map((i) => i.trim());
      targetTasks = targetTasks.filter((t) => ids.includes(t._id.toString()));
    } else if (municipality) {
      const targetMun = municipality.trim().toLowerCase();
      targetTasks = targetTasks.filter(
        (t) => t.municipality && t.municipality.toLowerCase() === targetMun
      );
    }

    const allStops = [];
    targetTasks.forEach((t) => {
      (t.steps || []).forEach((s) => {
        if (s.geo && typeof s.geo.lat === "number" && typeof s.geo.lng === "number") {
          allStops.push({
            stepId: s.stepId,
            taskTitle: t.title,
            officeType: s.officeType,
            address: s.address,
            lat: s.geo.lat,
            lng: s.geo.lng,
          });
        }
      });
    });

    const stops = allStops.map((s, idx) => ({
      stepNumber: idx + 1,
      ...s,
    }));

    let googleMapsDirectionsUrl = null;
    if (stops.length >= 2) {
      const path = stops.map((s) => `${s.lat},${s.lng}`).join("/");
      googleMapsDirectionsUrl = `https://www.google.com/maps/dir/${path}`;
    }

    res.json({
      municipality: municipality || "ALL",
      tasksCount: targetTasks.length,
      tasks: targetTasks.map((t) => ({ id: t._id, title: t.title })),
      totalStops: stops.length,
      googleMapsDirectionsUrl,
      stops,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const createTask = async (req, res) => {
  try {
    const task = new CivicTask(req.body);
    await task.save();
    await buildFuseIndex();
    res.status(201).json(attachGoogleMapsData(task.toObject()));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const updateTask = async (req, res) => {
  try {
    const task = await CivicTask.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!task) return res.status(404).json({ error: "Task not found" });
    await buildFuseIndex();
    res.json(attachGoogleMapsData(task.toObject()));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
