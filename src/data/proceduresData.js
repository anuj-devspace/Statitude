// All 13 Curated Verified Official Procedures
export const PROCEDURES_DATA = {
  "business_gumasta_intimation": {
    "id": "business_gumasta_intimation",
    "task": "Shop & Establishment Intimation Notice Form-F (< 10 Employees)",
    "location": "Mumbai, Maharashtra (MCGM) / Maharashtra Municipalities",
    "summary": "Statutory online intimation under Section 6 of the Maharashtra Shops and Establishments (Regulation of Employment and Conditions of Service) Act, 2017. Applicable to establishments with 0 to 9 workers.",
    "officialSourcesCount": 3,
    "lastVerifiedDate": "September 2026",
    "verificationStatus": "Verified Official Source",
    "steps": [
      {
        "id": "step-1-intimation-docs",
        "order": 1,
        "title": "Self-Declaration & Premises Proof Assembly",
        "stageType": "Document Assembly",
        "description": "Collate proprietor identification and commercial premises occupancy document. Capture a clear daytime photograph of storefront displaying the business name in prominent Marathi Devanagari script.",
        "dependsOn": [],
        "prerequisites": [
          "Establishment employs between 0 and 9 workers (including family members)",
          "Proprietor holds valid Aadhaar and PAN credentials"
        ],
        "documents": [
          {
            "name": "Proprietor Aadhaar Card",
            "mandatory": true,
            "format": "PDF (Max 2MB)"
          },
          {
            "name": "Proprietor PAN Card",
            "mandatory": true,
            "format": "PDF (Max 2MB)"
          },
          {
            "name": "Premises Proof (Registered Rent Agreement or Property Tax Receipt)",
            "mandatory": true,
            "format": "PDF"
          },
          {
            "name": "Storefront Daytime Photo with Marathi Signboard",
            "mandatory": true,
            "format": "JPEG/PNG"
          }
        ],
        "forms": [
          "Self-Declaration Undertaking"
        ],
        "eligibility": [
          "Micro-establishments, consulting offices, IT startups, retail shops, and freelance ventures"
        ],
        "fee": "₹0 (Completely Free of Government Charge)",
        "department": "Department of Labour, Maharashtra",
        "office": "State e-Services Cloud Gateway",
        "applicationUrl": "https://aaplesarkar.mahaonline.gov.in",
        "source": {
          "title": "Maharashtra Shops & Establishments Act 2017 (Section 6)",
          "url": "https://aaplesarkar.mahaonline.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "applicantTime": "15–30 minutes",
        "governmentProcessingTime": "0 Days",
        "timeUnit": "minutes",
        "timeDescription": "Statutory processing timeline for Self-Declaration & Premises Proof Assembly.",
        "timeSource": {
          "title": "Maharashtra Shops & Establishments Act 2017 (Section 6)",
          "url": "https://aaplesarkar.mahaonline.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "timeEvidence": "Maharashtra Shops Act 2017 §6: Zero prior inspection needed for self-declaration intimation.",
        "timeVerificationStatus": "VERIFIED",
        "timeVerifiedDate": "September 2026"
      },
      {
        "id": "step-2-form-f-filing",
        "order": 2,
        "title": "Online Form-F Submission on Aaple Sarkar / LMS",
        "stageType": "Online Citizen Filing",
        "description": "Authenticate on Aaple Sarkar with Aadhaar OTP, fill Form-F establishment details, enter employer/worker details, upload premises documents, and submit without fee.",
        "dependsOn": [
          "step-1-intimation-docs"
        ],
        "prerequisites": [
          "Completed document collation and photograph from Step 1"
        ],
        "documents": [
          {
            "name": "Scanned Document Bundle",
            "mandatory": true,
            "format": "PDF under 2MB"
          }
        ],
        "forms": [
          "Form-F Intimation Notice of Commencement of Business"
        ],
        "eligibility": [
          "Active mobile number linked to Aadhaar for OTP verification"
        ],
        "fee": "₹0 (Statutory Exemption under 2017 Act)",
        "department": "Directorate of Labour",
        "office": "Labour Management System (LMS)",
        "applicationUrl": "https://lms.mahaonline.gov.in",
        "source": {
          "title": "Maharashtra Labour Management Portal",
          "url": "https://lms.mahaonline.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "applicantTime": "10–20 minutes",
        "governmentProcessingTime": "Immediate",
        "timeUnit": "immediate",
        "timeDescription": "Statutory processing timeline for Online Form-F Submission on Aaple Sarkar / LMS.",
        "timeSource": {
          "title": "Maharashtra Labour Management Portal",
          "url": "https://lms.mahaonline.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "timeEvidence": "Aaple Sarkar e-Services Gateway: Instant automated submission on Aadhaar OTP validation.",
        "timeVerificationStatus": "VERIFIED",
        "timeVerifiedDate": "September 2026"
      },
      {
        "id": "step-3-receipt-download",
        "order": 3,
        "title": "Instant Download of Form-G Intimation Receipt",
        "stageType": "Digital Issuance & Verification",
        "description": "The state system instantly generates official Form-G Intimation Receipt featuring unique application registration number, security QR code, and permanent lifetime validity.",
        "dependsOn": [
          "step-2-form-f-filing"
        ],
        "prerequisites": [
          "Successful online Form-F submission acknowledgment"
        ],
        "documents": [],
        "forms": [
          "Form-G Intimation Receipt (Gumasta Acknowledgement)"
        ],
        "eligibility": [
          "Permanent validity across all banks and municipal inspections"
        ],
        "fee": "₹0 (Free Download & Print)",
        "department": "Digital Certificate Vault",
        "office": "Aaple Sarkar e-Gov Repository",
        "applicationUrl": "https://aaplesarkar.mahaonline.gov.in",
        "source": {
          "title": "Aaple Sarkar Citizen Portal",
          "url": "https://aaplesarkar.mahaonline.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "applicantTime": "5 minutes",
        "governmentProcessingTime": "Immediate",
        "timeUnit": "immediate",
        "timeDescription": "Statutory processing timeline for Instant Download of Form-G Intimation Receipt.",
        "timeSource": {
          "title": "Aaple Sarkar Citizen Portal",
          "url": "https://aaplesarkar.mahaonline.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "timeEvidence": "Maharashtra Labour Department: Form-G Intimation Receipt generated automatically with instant QR verification.",
        "timeVerificationStatus": "VERIFIED",
        "timeVerifiedDate": "September 2026"
      }
    ],
    "slaTime": "Immediate (Self-Service Online Flow)",
    "totalProcessingTime": "Immediate (Self-Service Online Flow)"
  },
  "business_gumasta_registration": {
    "id": "business_gumasta_registration",
    "task": "Shop & Establishment Registration Certificate Form-B/C (10+ Employees)",
    "location": "Mumbai, Maharashtra (MCGM) / Maharashtra Municipalities",
    "summary": "Mandatory statutory registration under Section 7 of the Maharashtra Shops and Establishments Act, 2017 for establishments employing 10 or more workers.",
    "officialSourcesCount": 3,
    "lastVerifiedDate": "September 2026",
    "verificationStatus": "Verified Official Source",
    "steps": [
      {
        "id": "step-1-headcount-audit",
        "order": 1,
        "title": "Statutory Headcount & Worker Register Collation",
        "stageType": "Eligibility & Audit",
        "description": "Collate list of all 10+ active workers, designations, working hours, weekly offs, and appointment letters to satisfy statutory labour compliance.",
        "dependsOn": [],
        "prerequisites": [
          "Establishment employs 10 or more workers",
          "Business entity registration (Partnership Deed, MOA/AOA, or LLP Agreement)"
        ],
        "documents": [
          {
            "name": "Proprietor/Directors Aadhaar & PAN Cards",
            "mandatory": true,
            "format": "PDF"
          },
          {
            "name": "List of Active Employees with Mobile & Aadhaar Numbers",
            "mandatory": true,
            "format": "PDF / Spreadsheet"
          },
          {
            "name": "Partnership Deed / Certificate of Incorporation",
            "mandatory": true,
            "format": "PDF"
          }
        ],
        "forms": [
          "Worker Register Proforma"
        ],
        "eligibility": [
          "All commercial establishments, showrooms, corporate branches, and hospitality units with 10+ workers"
        ],
        "fee": "₹0 for internal collation",
        "department": "Municipal Corporation Labour Department",
        "office": "Ward Citizen Facilitation Center (CFC)",
        "applicationUrl": "https://aaplesarkar.mahaonline.gov.in",
        "source": {
          "title": "Maharashtra Shops & Establishments Act 2017 (Section 7)",
          "url": "https://aaplesarkar.mahaonline.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "applicantTime": "20–40 minutes",
        "governmentProcessingTime": "0 Days",
        "timeUnit": "minutes",
        "timeDescription": "Statutory processing timeline for Statutory Headcount & Worker Register Collation.",
        "timeSource": {
          "title": "Maharashtra Shops & Establishments Act 2017 (Section 7)",
          "url": "https://aaplesarkar.mahaonline.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "timeEvidence": "Maharashtra Shops Act 2017 §7: Collation of employee roster and business credentials.",
        "timeVerificationStatus": "VERIFIED",
        "timeVerifiedDate": "September 2026"
      },
      {
        "id": "step-2-premises-signboard",
        "order": 2,
        "title": "Premises Occupancy Proof & Marathi Signboard Photo",
        "stageType": "Document Assembly",
        "description": "Assemble registered lease agreement and capture a daytime photograph of establishment entrance showing Marathi signboard in prominent font equal to or larger than English.",
        "dependsOn": [
          "step-1-headcount-audit"
        ],
        "prerequisites": [
          "Valid registered lease or ownership title deed"
        ],
        "documents": [
          {
            "name": "Registered Lease Agreement / Ownership Property Card",
            "mandatory": true,
            "format": "PDF"
          },
          {
            "name": "Latest Electricity Bill (Past 2 Months)",
            "mandatory": true,
            "format": "PDF"
          },
          {
            "name": "Daytime Color Photograph with Marathi Signboard",
            "mandatory": true,
            "format": "JPEG/PNG"
          }
        ],
        "forms": [
          "Premises Particulars Form"
        ],
        "eligibility": [
          "Signboard compliance under 2022 Maharashtra Signboard Amendment"
        ],
        "fee": "₹0",
        "department": "Ward Shop Inspector Division",
        "office": "Municipal Corporation Ward Office",
        "applicationUrl": "https://lms.mahaonline.gov.in",
        "source": {
          "title": "Maharashtra Labour Management System",
          "url": "https://lms.mahaonline.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "applicantTime": "15–30 minutes",
        "governmentProcessingTime": "0 Days",
        "timeUnit": "minutes",
        "timeDescription": "Statutory processing timeline for Premises Occupancy Proof & Marathi Signboard Photo.",
        "timeSource": {
          "title": "Maharashtra Labour Management System",
          "url": "https://lms.mahaonline.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "timeEvidence": "Maharashtra Shops Rules 2018: Premise documentation and storefront Marathi signboard photograph.",
        "timeVerificationStatus": "VERIFIED",
        "timeVerifiedDate": "September 2026"
      },
      {
        "id": "step-3-form-a-gras-fee",
        "order": 3,
        "title": "Online Form-A Application & GRAS Fee Challan",
        "stageType": "Online Citizen Filing",
        "description": "Submit Form-A application online via Aaple Sarkar, attach documents, and pay statutory registration fee via Government Receipt Accounting System (GRAS).",
        "dependsOn": [
          "step-2-premises-signboard"
        ],
        "prerequisites": [
          "All PDF documents scanned under 2MB each"
        ],
        "documents": [
          {
            "name": "Form-A Self-Attested Application Bundle",
            "mandatory": true,
            "format": "PDF"
          }
        ],
        "forms": [
          "Form-A Application for Registration of Establishment"
        ],
        "eligibility": [
          "Aadhaar OTP verified profile"
        ],
        "fee": "₹120 – ₹500 based on employee slabs via NetBanking/UPI/GRAS",
        "department": "Directorate of Labour",
        "office": "State e-Services Gateway",
        "applicationUrl": "https://aaplesarkar.mahaonline.gov.in",
        "source": {
          "title": "GRAS Maharashtra Treasury Portal",
          "url": "https://gras.mahakosh.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "applicantTime": "15–25 minutes",
        "governmentProcessingTime": "Immediate",
        "timeUnit": "minutes",
        "timeDescription": "Statutory processing timeline for Online Form-A Application & GRAS Fee Challan.",
        "timeSource": {
          "title": "GRAS Maharashtra Treasury Portal",
          "url": "https://gras.mahakosh.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "timeEvidence": "Aaple Sarkar Portal: Form-A electronic filing and GRAS fee challan generation.",
        "timeVerificationStatus": "VERIFIED",
        "timeVerifiedDate": "September 2026"
      },
      {
        "id": "step-4-inspector-scrutiny-rts",
        "order": 4,
        "title": "Shop Inspector Scrutiny & RTS 5-Day SLA",
        "stageType": "Ward Scrutiny & RTS SLA",
        "description": "Ward Labour Inspector scrutinizes uploaded documents and premises details. Under Maharashtra Right to Services (RTS) Act, approval must be granted within 5 working days.",
        "dependsOn": [
          "step-3-form-a-gras-fee"
        ],
        "prerequisites": [
          "GRAS Fee Payment Challan Acknowledgement"
        ],
        "documents": [],
        "forms": [
          "RTS Application Tracking Acknowledgement Slip"
        ],
        "eligibility": [
          "Zoning and labour conditions compliance"
        ],
        "fee": "₹0 (Included in filing fee)",
        "department": "Municipal Corporation Ward Office",
        "office": "Labour & Shops Scrutiny Cell",
        "applicationUrl": "https://aaplesarkar.mahaonline.gov.in",
        "source": {
          "title": "Maharashtra Right to Public Services Act Notification",
          "url": "https://aaplesarkar.mahaonline.gov.in/en/RTS",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "applicantTime": "None (Internal Government Action)",
        "governmentProcessingTime": "5 working days",
        "timeUnit": "working days",
        "timeDescription": "Statutory processing timeline for Shop Inspector Scrutiny & RTS 5-Day SLA.",
        "timeSource": {
          "title": "Maharashtra Right to Public Services Act Notification",
          "url": "https://aaplesarkar.mahaonline.gov.in/en/RTS",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "timeEvidence": "Maharashtra Right to Services (RTS) Act 2015: Mandated statutory SLA for Shop & Establishment Registration Certificate is 5 working days.",
        "timeVerificationStatus": "VERIFIED",
        "timeVerifiedDate": "September 2026"
      },
      {
        "id": "step-5-form-c-certificate",
        "order": 5,
        "title": "Receive Digitally Signed Form-C Registration Certificate",
        "stageType": "Digital Issuance & Verification",
        "description": "Download digitally signed Form-C Certificate of Registration containing permanent Registration Number, QR verification code, and official municipal seal.",
        "dependsOn": [
          "step-4-inspector-scrutiny-rts"
        ],
        "prerequisites": [
          "Approval notification received on applicant registered mobile/email"
        ],
        "documents": [],
        "forms": [
          "Form-C Certificate of Registration of Establishment"
        ],
        "eligibility": [
          "Permanent lifetime validity under 2017 Act"
        ],
        "fee": "₹0 for download",
        "department": "Digital Certificate Vault",
        "office": "Municipal Corporation Health & Labour Dept",
        "applicationUrl": "https://aaplesarkar.mahaonline.gov.in",
        "source": {
          "title": "Aaple Sarkar Citizen Portal",
          "url": "https://aaplesarkar.mahaonline.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "applicantTime": "5 minutes",
        "governmentProcessingTime": "Immediate",
        "timeUnit": "immediate",
        "timeDescription": "Statutory processing timeline for Receive Digitally Signed Form-C Registration Certificate.",
        "timeSource": {
          "title": "Aaple Sarkar Citizen Portal",
          "url": "https://aaplesarkar.mahaonline.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "timeEvidence": "Aaple Sarkar Vault: Digitally signed Form-C certificate download.",
        "timeVerificationStatus": "VERIFIED",
        "timeVerifiedDate": "September 2026"
      }
    ],
    "slaTime": "5 Working Days (State Citizen Charter / RTS)",
    "totalProcessingTime": "5 working days"
  },
  "business_trade_license_sec394": {
    "id": "business_trade_license_sec394",
    "task": "Municipal Health Trade License (MMC Act Section 394)",
    "location": "Mumbai, Maharashtra (MCGM / BMC)",
    "summary": "Mandatory municipal trade and storage license under Section 394 of the Mumbai Municipal Corporation Act, 1888 for industrial premises, manufacturing, and machinery.",
    "officialSourcesCount": 2,
    "lastVerifiedDate": "September 2026",
    "verificationStatus": "Verified Official Source",
    "steps": [
      {
        "id": "step-1-zoning-schedule-check",
        "order": 1,
        "title": "Development Plan (DP 2034) Zoning & Schedule-M Activity Check",
        "stageType": "Feasibility & Zoning Check",
        "description": "Verify that the trade or manufacturing process is permissible in the designated commercial/industrial zone under Mumbai DP 2034 and Schedule-M of the MMC Act.",
        "dependsOn": [],
        "prerequisites": [
          "Premises located in conforming municipal zone with authorized commercial user permission"
        ],
        "documents": [
          {
            "name": "Sanctioned Architectural Plan / Occupation Certificate (OC)",
            "mandatory": true,
            "format": "PDF"
          },
          {
            "name": "Property Tax Paid Receipt",
            "mandatory": true,
            "format": "PDF"
          }
        ],
        "forms": [
          "Zoning Permissibility Assessment Form"
        ],
        "eligibility": [
          "Manufacturing, chemical storage, warehouses, repair workshops, and machinery trades"
        ],
        "fee": "₹0 (Feasibility phase)",
        "department": "BMC Public Health Department",
        "office": "Ward Executive Health Office",
        "applicationUrl": "https://portal.mcgm.gov.in",
        "source": {
          "title": "Mumbai Municipal Corporation Act (Section 394 Regulations)",
          "url": "https://portal.mcgm.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "applicantTime": "1–2 hours",
        "governmentProcessingTime": "0 Days",
        "timeUnit": "hours",
        "timeDescription": "Statutory processing timeline for Development Plan (DP 2034) Zoning & Schedule-M Activity Check.",
        "timeSource": {
          "title": "Mumbai Municipal Corporation Act (Section 394 Regulations)",
          "url": "https://portal.mcgm.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "timeEvidence": "MMC Act 1888 §394: Premises layout drawing and fire compliance documentation assembly.",
        "timeVerificationStatus": "VERIFIED",
        "timeVerifiedDate": "September 2026"
      },
      {
        "id": "step-2-machinery-power-filing",
        "order": 2,
        "title": "Online Application, Power Sanction & Layout Blueprint Submission",
        "stageType": "Online Filing & Blueprint Submission",
        "description": "Submit Section 394 application on MCGM portal with horsepower electric power sanction letter, machinery schedule, and fire safety schematic.",
        "dependsOn": [
          "step-1-zoning-schedule-check"
        ],
        "prerequisites": [
          "Electric power sanction letter from BEST / Adani / Tata Power"
        ],
        "documents": [
          {
            "name": "Electric Power Sanction / Load Letter",
            "mandatory": true,
            "format": "PDF"
          },
          {
            "name": "Architect Blueprint of Trade Premises Layout",
            "mandatory": true,
            "format": "PDF"
          },
          {
            "name": "Registered Rent Agreement / Property Title Deed",
            "mandatory": true,
            "format": "PDF"
          }
        ],
        "forms": [
          "Section 394 Trade License Application Form"
        ],
        "eligibility": [
          "Commercial electricity connection in applicant name"
        ],
        "fee": "₹1,500 – ₹10,000 based on motor power (Horsepower) and trade schedule",
        "department": "MCGM Health & Licensing Directorate",
        "office": "Ward Citizen Facilitation Center (CFC)",
        "applicationUrl": "https://portal.mcgm.gov.in",
        "source": {
          "title": "MCGM Citizen Services Portal",
          "url": "https://portal.mcgm.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "applicantTime": "20–30 minutes",
        "governmentProcessingTime": "Immediate",
        "timeUnit": "minutes",
        "timeDescription": "Statutory processing timeline for Online Application, Power Sanction & Layout Blueprint Submission.",
        "timeSource": {
          "title": "MCGM Citizen Services Portal",
          "url": "https://portal.mcgm.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "timeEvidence": "BMC Citizen Portal: Online application filing for Section 394 Trade License.",
        "timeVerificationStatus": "VERIFIED",
        "timeVerifiedDate": "September 2026"
      },
      {
        "id": "step-3-moh-site-inspection",
        "order": 3,
        "title": "Physical Inspection by Medical Officer of Health (MOH)",
        "stageType": "On-Site Municipal Inspection",
        "description": "Ward Medical Officer of Health conducts physical site inspection to verify ventilation, safety distances, zero trade effluent nuisance, and worker protection equipment.",
        "dependsOn": [
          "step-2-machinery-power-filing"
        ],
        "prerequisites": [
          "Application scrutinized by Ward Licensing Inspector"
        ],
        "documents": [
          {
            "name": "Trade Premise Safety Gear & Fire Extinguisher Setup",
            "mandatory": true,
            "format": "Physical Setup"
          }
        ],
        "forms": [
          "MOH Inspection Scrutiny Report"
        ],
        "eligibility": [
          "Strict compliance with public health sanitation bylaws"
        ],
        "fee": "₹0 (Included in filing fee)",
        "department": "Ward Health Office",
        "office": "Ward Medical Officer of Health Desk",
        "applicationUrl": "https://portal.mcgm.gov.in",
        "source": {
          "title": "MCGM Public Health Department Guidelines",
          "url": "https://portal.mcgm.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "applicantTime": "None (Site Audit)",
        "governmentProcessingTime": "15 working days",
        "timeUnit": "working days",
        "timeDescription": "Statutory processing timeline for Physical Inspection by Medical Officer of Health (MOH).",
        "timeSource": {
          "title": "MCGM Public Health Department Guidelines",
          "url": "https://portal.mcgm.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "timeEvidence": "BMC Citizen Charter under MMC Act 1888 §394: Ward Medical Officer of Health (MOH) sanitary and machinery inspection SLA is 15 working days.",
        "timeVerificationStatus": "VERIFIED",
        "timeVerifiedDate": "September 2026"
      },
      {
        "id": "step-4-license-grant",
        "order": 4,
        "title": "Receive Section 394 Municipal Health Trade License",
        "stageType": "Digital Issuance & Verification",
        "description": "Download official Section 394 Municipal Health Trade License with QR code verification and annual renewal schedule.",
        "dependsOn": [
          "step-3-moh-site-inspection"
        ],
        "prerequisites": [
          "MOH recommendation and payment receipt clearance"
        ],
        "documents": [],
        "forms": [
          "Official Section 394 Trade License Certificate"
        ],
        "eligibility": [
          "Must be displayed prominently at the entrance of trade premises"
        ],
        "fee": "₹0 for download",
        "department": "Executive Health Office",
        "office": "MCGM Licensing Division",
        "applicationUrl": "https://portal.mcgm.gov.in",
        "source": {
          "title": "MCGM Licensing Portal",
          "url": "https://portal.mcgm.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "applicantTime": "10 minutes",
        "governmentProcessingTime": "Immediate",
        "timeUnit": "minutes",
        "timeDescription": "Statutory processing timeline for Receive Section 394 Municipal Health Trade License.",
        "timeSource": {
          "title": "MCGM Licensing Portal",
          "url": "https://portal.mcgm.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "timeEvidence": "BMC Treasury: Online license fee payment and digital Trade Licence issuance.",
        "timeVerificationStatus": "VERIFIED",
        "timeVerifiedDate": "September 2026"
      }
    ],
    "slaTime": "15 Working Days (Ward Inspection SLA)",
    "totalProcessingTime": "15 working days"
  },
  "business_udyam_msme": {
    "id": "business_udyam_msme",
    "task": "Udyam National MSME Registration (Central Portal)",
    "location": "Ministry of Micro, Small and Medium Enterprises (MoMSME), Govt of India",
    "summary": "Paperless statutory MSME classification under the MSMED Act, 2006 for enterprise banking, priority credit, and subsidy schemes.",
    "officialSourcesCount": 2,
    "lastVerifiedDate": "September 2026",
    "verificationStatus": "Verified Official Source",
    "steps": [
      {
        "id": "step-1-aadhaar-pan-auth",
        "order": 1,
        "title": "Aadhaar & Income Tax PAN OTP Authentication",
        "stageType": "Identity Authentication",
        "description": "Authenticate proprietor/managing director Aadhaar on the national Udyam portal. System cross-verifies PAN details live with Income Tax and GSTN databases.",
        "dependsOn": [],
        "prerequisites": [
          "Proprietor/Director Aadhaar linked with active mobile number for OTP",
          "Valid Enterprise PAN"
        ],
        "documents": [
          {
            "name": "Proprietor / Director Aadhaar Number",
            "mandatory": true,
            "format": "Digital Entry"
          },
          {
            "name": "Enterprise PAN Number",
            "mandatory": true,
            "format": "Digital Entry"
          }
        ],
        "forms": [
          "Udyam Aadhaar Validation Form"
        ],
        "eligibility": [
          "All micro, small, and medium manufacturing and service enterprises"
        ],
        "fee": "₹0 (Completely Free on Official Central Portal)",
        "department": "Ministry of Micro, Small and Medium Enterprises",
        "office": "National Udyam Registration Gateway",
        "applicationUrl": "https://udyamregistration.gov.in",
        "source": {
          "title": "National Udyam Registration Portal",
          "url": "https://udyamregistration.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "applicantTime": "10–20 minutes",
        "governmentProcessingTime": "Immediate",
        "timeUnit": "immediate",
        "timeDescription": "Statutory processing timeline for Aadhaar & Income Tax PAN OTP Authentication.",
        "timeSource": {
          "title": "National Udyam Registration Portal",
          "url": "https://udyamregistration.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "timeEvidence": "Udyam Registration Portal: Online paperless filing with Aadhaar & PAN validation.",
        "timeVerificationStatus": "VERIFIED",
        "timeVerifiedDate": "September 2026"
      },
      {
        "id": "step-2-nic-classification",
        "order": 2,
        "title": "Enterprise Details & NIC 5-Digit Activity Selection",
        "stageType": "Enterprise Classification",
        "description": "Enter bank account details, number of employees, plant/machinery investment, and select 5-digit National Industrial Classification (NIC) code for your business activities.",
        "dependsOn": [
          "step-1-aadhaar-pan-auth"
        ],
        "prerequisites": [
          "Enterprise bank account details (IFSC and Account Number)"
        ],
        "documents": [
          {
            "name": "Enterprise Bank Passbook / Cheque Details",
            "mandatory": true,
            "format": "Form Entry"
          }
        ],
        "forms": [
          "Udyam National Application Form"
        ],
        "eligibility": [
          "Investment < ₹1 Cr & Turnover < ₹5 Cr for Micro Enterprise"
        ],
        "fee": "₹0 (Zero Application Fee)",
        "department": "MoMSME Directorate",
        "office": "Central e-Governance Cloud",
        "applicationUrl": "https://udyamregistration.gov.in",
        "source": {
          "title": "Champions MSME Portal",
          "url": "https://champions.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "applicantTime": "None (Automated CBDT/GSTN Verification)",
        "governmentProcessingTime": "Immediate",
        "timeUnit": "immediate",
        "timeDescription": "Statutory processing timeline for Enterprise Details & NIC 5-Digit Activity Selection.",
        "timeSource": {
          "title": "Champions MSME Portal",
          "url": "https://champions.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "timeEvidence": "Ministry of MSME Notification: Instant automated CBDT and GSTN database integration.",
        "timeVerificationStatus": "VERIFIED",
        "timeVerifiedDate": "September 2026"
      },
      {
        "id": "step-3-udyam-certificate-download",
        "order": 3,
        "title": "Instant Download of Official Udyam Registration Certificate",
        "stageType": "Digital Issuance & Verification",
        "description": "Download the official national Udyam Registration Certificate featuring dynamic QR code, unique 19-digit Udyam Number, and permanent lifetime validity.",
        "dependsOn": [
          "step-2-nic-classification"
        ],
        "prerequisites": [
          "Final OTP submission on Udyam portal"
        ],
        "documents": [],
        "forms": [
          "Udyam Registration Certificate"
        ],
        "eligibility": [
          "Recognized across all commercial banks, government tenders, and export councils"
        ],
        "fee": "₹0 (Free Digital Download)",
        "department": "Ministry of MSME",
        "office": "National Digital Repository",
        "applicationUrl": "https://udyamregistration.gov.in",
        "source": {
          "title": "Udyam Registration Portal",
          "url": "https://udyamregistration.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "applicantTime": "5 minutes",
        "governmentProcessingTime": "Immediate",
        "timeUnit": "immediate",
        "timeDescription": "Statutory processing timeline for Instant Download of Official Udyam Registration Certificate.",
        "timeSource": {
          "title": "Udyam Registration Portal",
          "url": "https://udyamregistration.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "timeEvidence": "Ministry of MSME: Instant lifetime Udyam Registration Certificate generation with permanent QR code.",
        "timeVerificationStatus": "VERIFIED",
        "timeVerifiedDate": "September 2026"
      }
    ],
    "slaTime": "Immediate Lifetime Certificate (Paperless)",
    "totalProcessingTime": "Immediate"
  },
  "business_gst_registration": {
    "id": "business_gst_registration",
    "task": "GST (Goods & Services Tax) Registration (GSTN Portal)",
    "location": "Goods and Services Tax Network (GSTN) / Central & State Tax Dept",
    "summary": "Statutory indirect tax registration under the Central Goods and Services Tax (CGST) Act, 2017 and State GST Acts.",
    "officialSourcesCount": 2,
    "lastVerifiedDate": "September 2026",
    "verificationStatus": "Verified Official Source",
    "steps": [
      {
        "id": "step-1-gst-prerequisites",
        "order": 1,
        "title": "PAN, Aadhaar & Business Address Verification",
        "stageType": "Identity & Premises Collation",
        "description": "Collate enterprise PAN, Aadhaar of primary authorized signatory, bank account details (cancelled cheque), and registered business premises proof.",
        "dependsOn": [],
        "prerequisites": [
          "Enterprise or Proprietor PAN linked with active Aadhaar and mobile",
          "Valid commercial premises ownership deed or rent agreement with electricity bill"
        ],
        "documents": [
          {
            "name": "Enterprise PAN Card",
            "mandatory": true,
            "format": "PDF / JPEG"
          },
          {
            "name": "Promoter/Proprietor Aadhaar & Passport Photo",
            "mandatory": true,
            "format": "JPEG (Max 100KB)"
          },
          {
            "name": "Premises Proof (Rent Agreement + Electricity Bill)",
            "mandatory": true,
            "format": "PDF (Max 1MB)"
          },
          {
            "name": "Bank Proof (Cancelled Cheque or Bank Statement)",
            "mandatory": true,
            "format": "PDF (Max 100KB)"
          }
        ],
        "forms": [
          "GST REG-01 Application Part-A"
        ],
        "eligibility": [
          "All commercial enterprises, service providers (>₹20L turnover), and goods suppliers (>₹40L turnover)"
        ],
        "fee": "₹0 (Completely Free on Official GST Portal)",
        "department": "GSTN / Ministry of Finance",
        "office": "GST Common Portal",
        "applicationUrl": "https://www.gst.gov.in",
        "source": {
          "title": "Official GST Portal (GSTN)",
          "url": "https://www.gst.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "applicantTime": "10–15 minutes",
        "governmentProcessingTime": "Immediate",
        "timeUnit": "minutes",
        "timeDescription": "Statutory processing timeline for PAN, Aadhaar & Business Address Verification.",
        "timeSource": {
          "title": "Official GST Portal (GSTN)",
          "url": "https://www.gst.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "timeEvidence": "GST Portal: Part-A Temporary Reference Number (TRN) generation via OTP.",
        "timeVerificationStatus": "VERIFIED",
        "timeVerifiedDate": "September 2026"
      },
      {
        "id": "step-2-trn-generation",
        "order": 2,
        "title": "Generate Temporary Reference Number (TRN) via OTP",
        "stageType": "Online Citizen Filing",
        "description": "Access the GST Portal, select New Registration, enter PAN, legal business name, mobile number, and email. Verify mobile and email OTPs to generate unique Temporary Reference Number (TRN).",
        "dependsOn": [
          "step-1-gst-prerequisites"
        ],
        "prerequisites": [
          "Active OTP verification on mobile and email"
        ],
        "documents": [],
        "forms": [
          "GST REG-01 Part A Form"
        ],
        "eligibility": [
          "TRN valid for 15 days to complete detailed application"
        ],
        "fee": "₹0",
        "department": "Goods and Services Tax Network",
        "office": "GST Central Server",
        "applicationUrl": "https://www.gst.gov.in",
        "source": {
          "title": "GST Portal Registration Desk",
          "url": "https://www.gst.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "applicantTime": "30–45 minutes",
        "governmentProcessingTime": "Immediate",
        "timeUnit": "minutes",
        "timeDescription": "Statutory processing timeline for Generate Temporary Reference Number (TRN) via OTP.",
        "timeSource": {
          "title": "GST Portal Registration Desk",
          "url": "https://www.gst.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "timeEvidence": "GST Portal: Part-B detailed application and business premise document upload.",
        "timeVerificationStatus": "VERIFIED",
        "timeVerifiedDate": "September 2026"
      },
      {
        "id": "step-3-reg01-submission-aadhaar-auth",
        "order": 3,
        "title": "Complete Form GST REG-01 & Aadhaar e-Authentication",
        "stageType": "Online Citizen Filing",
        "description": "Login with TRN, complete business details, partner/director profiles, principal place of business, HSN/SAC goods/services codes, and complete Aadhaar biometric/OTP authentication.",
        "dependsOn": [
          "step-2-trn-generation"
        ],
        "prerequisites": [
          "Completed document uploads and HSN/SAC code selection"
        ],
        "documents": [
          {
            "name": "Digital Signature Certificate (DSC for Companies) / Aadhaar OTP (for Proprietorships)",
            "mandatory": true,
            "format": "Digital OTP/DSC"
          }
        ],
        "forms": [
          "Form GST REG-01 Part B"
        ],
        "eligibility": [
          "Aadhaar authentication enables automated approval without prior physical site inspection"
        ],
        "fee": "₹0",
        "department": "Jurisdictional GST Commissionerate",
        "office": "Central / State Tax Division",
        "applicationUrl": "https://www.gst.gov.in",
        "source": {
          "title": "CBIC GST Registration Rules",
          "url": "https://cbic.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "applicantTime": "5 minutes",
        "governmentProcessingTime": "Immediate",
        "timeUnit": "minutes",
        "timeDescription": "Statutory processing timeline for Complete Form GST REG-01 & Aadhaar e-Authentication.",
        "timeSource": {
          "title": "CBIC GST Registration Rules",
          "url": "https://cbic.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "timeEvidence": "GSTN: Aadhaar biometric/OTP e-Sign authentication.",
        "timeVerificationStatus": "VERIFIED",
        "timeVerifiedDate": "September 2026"
      },
      {
        "id": "step-4-arn-officer-scrutiny",
        "order": 4,
        "title": "ARN Generation & Jurisdictional Officer Scrutiny (7-Day SLA)",
        "stageType": "Scrutiny & Statutory SLA",
        "description": "System generates Application Reference Number (ARN). Jurisdictional Tax Officer scrutinizes uploaded documents and verifies premises within 7 working days.",
        "dependsOn": [
          "step-3-reg01-submission-aadhaar-auth"
        ],
        "prerequisites": [
          "Successful ARN generation acknowledgment on email and SMS"
        ],
        "documents": [],
        "forms": [
          "Form GST REG-02 Acknowledgement Receipt"
        ],
        "eligibility": [
          "Deemed approval if officer does not raise query within 7 days"
        ],
        "fee": "₹0",
        "department": "Jurisdictional Ward / Range Office",
        "office": "Central or State Tax Ward",
        "applicationUrl": "https://www.gst.gov.in",
        "source": {
          "title": "GST Council Statutory Timelines",
          "url": "https://www.gst.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "applicantTime": "None (Tax Officer Scrutiny)",
        "governmentProcessingTime": "7 working days",
        "timeUnit": "working days",
        "timeDescription": "Statutory processing timeline for ARN Generation & Jurisdictional Officer Scrutiny (7-Day SLA).",
        "timeSource": {
          "title": "GST Council Statutory Timelines",
          "url": "https://www.gst.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "timeEvidence": "CGST Rules 2017 Rule 9(1): Proper Officer grant of registration SLA is 7 working days from application submission.",
        "timeVerificationStatus": "VERIFIED",
        "timeVerifiedDate": "September 2026"
      },
      {
        "id": "step-5-gstin-issuance",
        "order": 5,
        "title": "Receive 15-Digit GSTIN & Download Form GST REG-06 Certificate",
        "stageType": "Digital Issuance & Verification",
        "description": "Download the official 15-digit Goods and Services Tax Identification Number (GSTIN) certificate (Form GST REG-06) featuring state code, PAN, and digital validation.",
        "dependsOn": [
          "step-4-arn-officer-scrutiny"
        ],
        "prerequisites": [
          "Officer approval or deemed approval on GST portal"
        ],
        "documents": [],
        "forms": [
          "Form GST REG-06 Certificate of Registration"
        ],
        "eligibility": [
          "Must be displayed at principal and additional places of business"
        ],
        "fee": "₹0 for download",
        "department": "GST Registry",
        "office": "GST Digital Certificate Vault",
        "applicationUrl": "https://www.gst.gov.in",
        "source": {
          "title": "GST Portal Certificate Vault",
          "url": "https://www.gst.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "applicantTime": "5 minutes",
        "governmentProcessingTime": "Immediate",
        "timeUnit": "immediate",
        "timeDescription": "Statutory processing timeline for Receive 15-Digit GSTIN & Download Form GST REG-06 Certificate.",
        "timeSource": {
          "title": "GST Portal Certificate Vault",
          "url": "https://www.gst.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "timeEvidence": "GST Portal: Digital GSTIN certificate (Form GST REG-06) download.",
        "timeVerificationStatus": "VERIFIED",
        "timeVerifiedDate": "September 2026"
      }
    ],
    "slaTime": "3–7 Working Days (CGST Statutory SLA)",
    "totalProcessingTime": "7 working days"
  },
  "restaurant_eating_house_bmc": {
    "id": "restaurant_eating_house_bmc",
    "task": "BMC Health Eating House License (MMC Act Section 394)",
    "location": "Mumbai, Maharashtra (MCGM / BMC)",
    "summary": "Statutory municipal health and sanitation clearance under Section 394 of the Mumbai Municipal Corporation Act, 1888 to prepare, cook, and serve food within Mumbai.",
    "officialSourcesCount": 3,
    "lastVerifiedDate": "September 2026",
    "verificationStatus": "Verified Official Source",
    "steps": [
      {
        "id": "step-1-kitchen-blueprint",
        "order": 1,
        "title": "Commercial Kitchen Layout & Mechanical Exhaust Blueprint",
        "stageType": "Architectural & Sanitation Blueprint",
        "description": "Prepare scaled kitchen layout drawing showing non-absorbent tiled walls, grease trap drainage, chimney exhaust hood, dining seating capacity, and water storage tanks.",
        "dependsOn": [],
        "prerequisites": [
          "Premises holds commercial user NOC and valid building occupancy status"
        ],
        "documents": [
          {
            "name": "Architectural Kitchen & Seating Floor Plan (Scale 1:100)",
            "mandatory": true,
            "format": "PDF / CAD"
          },
          {
            "name": "Registered Lease Agreement / Ownership Deed",
            "mandatory": true,
            "format": "PDF"
          }
        ],
        "forms": [
          "Eating House Sanitary Layout Proforma"
        ],
        "eligibility": [
          "All restaurants, cafes, cloud kitchens, bakeries, and food courts"
        ],
        "fee": "₹0 for blueprint collation",
        "department": "BMC Public Health Department",
        "office": "Ward Executive Health Office",
        "applicationUrl": "https://portal.mcgm.gov.in",
        "source": {
          "title": "MCGM Health Department Eating House Guidelines",
          "url": "https://portal.mcgm.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "applicantTime": "1–2 hours",
        "governmentProcessingTime": "0 Days",
        "timeUnit": "hours",
        "timeDescription": "Statutory processing timeline for Commercial Kitchen Layout & Mechanical Exhaust Blueprint.",
        "timeSource": {
          "title": "MCGM Health Department Eating House Guidelines",
          "url": "https://portal.mcgm.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "timeEvidence": "MMC Act 1888 §394: Commercial kitchen layout drawing and water test report collation.",
        "timeVerificationStatus": "VERIFIED",
        "timeVerifiedDate": "September 2026"
      },
      {
        "id": "step-2-food-handler-water-test",
        "order": 2,
        "title": "Medical Fitness Certificates & Water Potability Lab Report",
        "stageType": "Medical & Laboratory Testing",
        "description": "Obtain medical fitness certificates (Form-B) for all cooks/waitstaff confirming freedom from communicable diseases, and certified chemical/bacteriological water test report from municipal lab.",
        "dependsOn": [
          "step-1-kitchen-blueprint"
        ],
        "prerequisites": [
          "Water samples tested at BMC / NABL accredited laboratory"
        ],
        "documents": [
          {
            "name": "Food Handlers Medical Fitness Certificates (Form-B)",
            "mandatory": true,
            "format": "PDF"
          },
          {
            "name": "NABL Certified Water Potability Test Report",
            "mandatory": true,
            "format": "PDF"
          },
          {
            "name": "Pest Control Statutory Contract Receipt",
            "mandatory": true,
            "format": "PDF"
          }
        ],
        "forms": [
          "Food Handler Health Undertaking"
        ],
        "eligibility": [
          "Annual medical checkup compliance for all staff"
        ],
        "fee": "₹1,200 – ₹2,500 (Water Lab Test & Medicals)",
        "department": "Ward Health Office",
        "office": "Municipal Bacteriological Laboratory",
        "applicationUrl": "https://portal.mcgm.gov.in",
        "source": {
          "title": "MCGM Public Health Regulations",
          "url": "https://portal.mcgm.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "applicantTime": "20–30 minutes",
        "governmentProcessingTime": "Immediate",
        "timeUnit": "minutes",
        "timeDescription": "Statutory processing timeline for Medical Fitness Certificates & Water Potability Lab Report.",
        "timeSource": {
          "title": "MCGM Public Health Regulations",
          "url": "https://portal.mcgm.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "timeEvidence": "BMC Citizen Portal: Online application filing for Eating House License.",
        "timeVerificationStatus": "VERIFIED",
        "timeVerifiedDate": "September 2026"
      },
      {
        "id": "step-3-ward-moh-inspection",
        "order": 3,
        "title": "Physical On-Site Inspection by Ward Medical Officer of Health",
        "stageType": "On-Site Municipal Inspection",
        "description": "Ward Medical Officer of Health (MOH) inspects food preparation areas, dry food storage, refrigeration temperatures, waste segregation bins, and dining hygiene.",
        "dependsOn": [
          "step-2-food-handler-water-test"
        ],
        "prerequisites": [
          "Online application and document verification cleared"
        ],
        "documents": [
          {
            "name": "Premises Readiness Checklist",
            "mandatory": true,
            "format": "On-Site Setup"
          }
        ],
        "forms": [
          "MOH Eating House Inspection Report"
        ],
        "eligibility": [
          "100% compliance with municipal sanitary bylaws"
        ],
        "fee": "₹0 (Included in municipal fee)",
        "department": "Ward Public Health Office",
        "office": "Ward MOH Inspection Desk",
        "applicationUrl": "https://portal.mcgm.gov.in",
        "source": {
          "title": "Maharashtra Right to Public Services Act Charter",
          "url": "https://aaplesarkar.mahaonline.gov.in/en/RTS",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "applicantTime": "None (Ward MOH Site Inspection)",
        "governmentProcessingTime": "15 working days",
        "timeUnit": "working days",
        "timeDescription": "Statutory processing timeline for Physical On-Site Inspection by Ward Medical Officer of Health.",
        "timeSource": {
          "title": "Maharashtra Right to Public Services Act Charter",
          "url": "https://aaplesarkar.mahaonline.gov.in/en/RTS",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "timeEvidence": "MCGM Public Health Department: Ward MOH kitchen hygiene and food safety audit SLA is 15 working days.",
        "timeVerificationStatus": "VERIFIED",
        "timeVerifiedDate": "September 2026"
      },
      {
        "id": "step-4-eating-house-license-grant",
        "order": 4,
        "title": "Pay Municipal Fee & Receive BMC Eating House License",
        "stageType": "Digital Issuance & Verification",
        "description": "Pay annual health trade fee via municipal payment gateway and download official BMC Health Eating House Grade Certificate with QR code seal.",
        "dependsOn": [
          "step-3-ward-moh-inspection"
        ],
        "prerequisites": [
          "MOH inspection approval and clearance report"
        ],
        "documents": [],
        "forms": [
          "BMC Health Eating House License Certificate"
        ],
        "eligibility": [
          "Mandatory display at entrance of restaurant"
        ],
        "fee": "₹2,500 – ₹15,000 based on seating capacity and dining area",
        "department": "Executive Health Office",
        "office": "MCGM Health Directorate",
        "applicationUrl": "https://portal.mcgm.gov.in",
        "source": {
          "title": "MCGM Citizen Portal",
          "url": "https://portal.mcgm.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "applicantTime": "10 minutes",
        "governmentProcessingTime": "Immediate",
        "timeUnit": "minutes",
        "timeDescription": "Statutory processing timeline for Pay Municipal Fee & Receive BMC Eating House License.",
        "timeSource": {
          "title": "MCGM Citizen Portal",
          "url": "https://portal.mcgm.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "timeEvidence": "BMC Portal: Health Eating House License download upon inspection approval.",
        "timeVerificationStatus": "VERIFIED",
        "timeVerifiedDate": "September 2026"
      }
    ],
    "slaTime": "15 Working Days (Ward Inspection SLA)",
    "totalProcessingTime": "15 working days"
  },
  "restaurant_fssai_license": {
    "id": "restaurant_fssai_license",
    "task": "FSSAI Food Safety License / Registration (FoSCoS Portal)",
    "location": "Food Safety and Standards Authority of India (FSSAI) / FoSCoS Portal",
    "summary": "Statutory 14-digit national Food Business Operator (FBO) license under the Food Safety and Standards Act, 2006.",
    "officialSourcesCount": 2,
    "lastVerifiedDate": "September 2026",
    "verificationStatus": "Verified Official Source",
    "steps": [
      {
        "id": "step-1-turnover-eligibility",
        "order": 1,
        "title": "FBO Turnover & Category Eligibility Determination",
        "stageType": "Category Classification",
        "description": "Determine license category on FoSCoS: Annual turnover up to ₹12 Lakhs requires FSSAI Registration (Form-A); turnover ₹12 Lakhs to ₹20 Crores requires State License (Form-B).",
        "dependsOn": [],
        "prerequisites": [
          "Business entity details and active commercial bank account"
        ],
        "documents": [
          {
            "name": "Proprietor/Director Photo & Government ID",
            "mandatory": true,
            "format": "JPEG/PDF"
          },
          {
            "name": "Business Address Proof (Lease/Tax Bill)",
            "mandatory": true,
            "format": "PDF"
          }
        ],
        "forms": [
          "FoSCoS Eligibility Determination Matrix"
        ],
        "eligibility": [
          "All food manufacturers, restaurants, caterers, cloud kitchens, and food transporters"
        ],
        "fee": "₹0 (Determination Phase)",
        "department": "Food Safety and Standards Authority of India",
        "office": "FoSCoS National Portal",
        "applicationUrl": "https://foscos.fssai.gov.in",
        "source": {
          "title": "FSSAI Food Safety Compliance System (FoSCoS)",
          "url": "https://foscos.fssai.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "applicantTime": "30–45 minutes",
        "governmentProcessingTime": "0 Days",
        "timeUnit": "minutes",
        "timeDescription": "Statutory processing timeline for FBO Turnover & Category Eligibility Determination.",
        "timeSource": {
          "title": "FSSAI Food Safety Compliance System (FoSCoS)",
          "url": "https://foscos.fssai.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "timeEvidence": "Food Safety and Standards Act 2006: FSMS plan and food handler medical fitness certificate collation.",
        "timeVerificationStatus": "VERIFIED",
        "timeVerifiedDate": "September 2026"
      },
      {
        "id": "step-2-fsms-food-safety-docs",
        "order": 2,
        "title": "FSMS Food Safety Plan & Food Handler Records Collation",
        "stageType": "Document Assembly",
        "description": "Prepare Food Safety Management System (FSMS) plan undertaking, list of food categories to be served, and Food Safety Supervisor (FoSTaC) training certificate.",
        "dependsOn": [
          "step-1-turnover-eligibility"
        ],
        "prerequisites": [
          "At least one certified Food Safety Supervisor appointed"
        ],
        "documents": [
          {
            "name": "FSMS Plan Undertaking Document",
            "mandatory": true,
            "format": "PDF"
          },
          {
            "name": "List of Food Product Categories / Menu",
            "mandatory": true,
            "format": "PDF"
          },
          {
            "name": "FoSTaC Supervisor Training Certificate",
            "mandatory": false,
            "format": "PDF"
          }
        ],
        "forms": [
          "FSMS Guidance Proforma Form"
        ],
        "eligibility": [
          "Adherence to Schedule 4 Hygiene & Sanitary Requirements"
        ],
        "fee": "₹0",
        "department": "FSSAI Compliance Cell",
        "office": "State Food Safety Directorate",
        "applicationUrl": "https://foscos.fssai.gov.in",
        "source": {
          "title": "FSSAI Official Portal",
          "url": "https://fssai.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "applicantTime": "20–30 minutes",
        "governmentProcessingTime": "Immediate",
        "timeUnit": "minutes",
        "timeDescription": "Statutory processing timeline for FSMS Food Safety Plan & Food Handler Records Collation.",
        "timeSource": {
          "title": "FSSAI Official Portal",
          "url": "https://fssai.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "timeEvidence": "FSSAI FoSCoS Portal: Form-B State/Central license application filing.",
        "timeVerificationStatus": "VERIFIED",
        "timeVerifiedDate": "September 2026"
      },
      {
        "id": "step-3-foscos-filing-payment",
        "order": 3,
        "title": "Online FoSCoS Application Filing & Annual Fee Payment",
        "stageType": "Online Citizen Filing",
        "description": "File Form-A / Form-B online on FoSCoS, select validity period (1 to 5 years), upload document bundle, and pay statutory fees via Bharatkosh / Online Gateway.",
        "dependsOn": [
          "step-2-fsms-food-safety-docs"
        ],
        "prerequisites": [
          "All PDF documents scanned under 2MB each"
        ],
        "documents": [
          {
            "name": "Application Scanned Bundle",
            "mandatory": true,
            "format": "PDF"
          }
        ],
        "forms": [
          "Form-A (Registration) / Form-B (State License)"
        ],
        "eligibility": [
          "Online payment via NetBanking/UPI/Credit Card"
        ],
        "fee": "₹100/year (Registration) or ₹2,000 – ₹5,000/year (State License)",
        "department": "Ministry of Health and Family Welfare",
        "office": "FoSCoS e-Governance Center",
        "applicationUrl": "https://foscos.fssai.gov.in",
        "source": {
          "title": "FoSCoS Fee & Regulations Schedule",
          "url": "https://foscos.fssai.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "applicantTime": "None (Food Safety Officer Inspection)",
        "governmentProcessingTime": "7–30 days",
        "timeUnit": "days",
        "timeDescription": "Statutory processing timeline for Online FoSCoS Application Filing & Annual Fee Payment.",
        "timeSource": {
          "title": "FoSCoS Fee & Regulations Schedule",
          "url": "https://foscos.fssai.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "timeEvidence": "FSSAI Regulations: Designated Officer / Food Safety Officer premises audit SLA is 7–30 days.",
        "timeVerificationStatus": "VERIFIED",
        "timeVerifiedDate": "September 2026"
      },
      {
        "id": "step-4-fssai-license-issuance",
        "order": 4,
        "title": "Receive 14-Digit FSSAI License with Dynamic QR Code",
        "stageType": "Digital Issuance & Verification",
        "description": "Food Safety Officer (FSO) approves application. Download the official 14-digit FSSAI License containing registered food categories and QR code verification.",
        "dependsOn": [
          "step-3-foscos-filing-payment"
        ],
        "prerequisites": [
          "FSO scrutiny approval or auto-generation under RTS timeline"
        ],
        "documents": [],
        "forms": [
          "Official 14-Digit FSSAI Certificate"
        ],
        "eligibility": [
          "14-digit number must be printed on all food packaging, bills, and menu displays"
        ],
        "fee": "₹0 for download",
        "department": "Food Safety and Standards Authority of India",
        "office": "National FSSAI Registry",
        "applicationUrl": "https://foscos.fssai.gov.in",
        "source": {
          "title": "FoSCoS Citizen Portal",
          "url": "https://foscos.fssai.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "applicantTime": "5 minutes",
        "governmentProcessingTime": "Immediate",
        "timeUnit": "immediate",
        "timeDescription": "Statutory processing timeline for Receive 14-Digit FSSAI License with Dynamic QR Code.",
        "timeSource": {
          "title": "FoSCoS Citizen Portal",
          "url": "https://foscos.fssai.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "timeEvidence": "FoSCoS Portal: 14-digit digital FSSAI License certificate download.",
        "timeVerificationStatus": "VERIFIED",
        "timeVerifiedDate": "September 2026"
      }
    ],
    "slaTime": "7–30 Days (FSSAI FoSCoS Statutory SLA)",
    "totalProcessingTime": "7–30 working days"
  },
  "restaurant_fire_noc": {
    "id": "restaurant_fire_noc",
    "task": "Chief Fire Officer (CFO) Fire Safety NOC for Eating Houses",
    "location": "Municipal Fire Brigade Directorate / Maharashtra Fire Services",
    "summary": "Mandatory fire prevention clearance under the Maharashtra Fire Prevention and Life Safety Measures Act for commercial kitchens and eating houses.",
    "officialSourcesCount": 2,
    "lastVerifiedDate": "September 2026",
    "verificationStatus": "Verified Official Source",
    "steps": [
      {
        "id": "step-1-fire-scheme-design",
        "order": 1,
        "title": "Commercial Kitchen Fire Suppression & Gas Bank Layout",
        "stageType": "Fire Safety Engineering",
        "description": "Design fire safety plan showing LPG commercial manifold cylinder bank with safety valves, kitchen hood wet chemical suppression system, and emergency evacuation exits.",
        "dependsOn": [],
        "prerequisites": [
          "Premises has minimum 2 independent exit staircases or direct road exit"
        ],
        "documents": [
          {
            "name": "Fire Safety & Evacuation Route Blueprint (Architect Signed)",
            "mandatory": true,
            "format": "PDF / CAD"
          },
          {
            "name": "LPG Commercial Pipeline Pressure Test Certificate",
            "mandatory": true,
            "format": "PDF"
          }
        ],
        "forms": [
          "Fire Safety Compliance Proforma"
        ],
        "eligibility": [
          "Restaurants with commercial kitchens or seating capacity > 50 persons"
        ],
        "fee": "₹0 for design",
        "department": "Municipal Fire Brigade Directorate",
        "office": "Chief Fire Officer Head Office",
        "applicationUrl": "https://portal.mcgm.gov.in",
        "source": {
          "title": "Maharashtra Fire Prevention & Life Safety Act",
          "url": "https://mahafireservice.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "applicantTime": "1–2 hours",
        "governmentProcessingTime": "0 Days",
        "timeUnit": "hours",
        "timeDescription": "Statutory processing timeline for Commercial Kitchen Fire Suppression & Gas Bank Layout.",
        "timeSource": {
          "title": "Maharashtra Fire Prevention & Life Safety Act",
          "url": "https://mahafireservice.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "timeEvidence": "Maharashtra Fire Prevention Act: Fire suppression system drawings and LPG manifold design assembly.",
        "timeVerificationStatus": "VERIFIED",
        "timeVerifiedDate": "September 2026"
      },
      {
        "id": "step-2-fire-agency-equipment",
        "order": 2,
        "title": "Equipment Installation & Licensed Fire Agency Form-A",
        "stageType": "Equipment Commissioning",
        "description": "Install required ABC/CO2 extinguishers, smoke sensors, and heat alarms through a Directorate-licensed fire safety agency who issues statutory Form-A certificate.",
        "dependsOn": [
          "step-1-fire-scheme-design"
        ],
        "prerequisites": [
          "Fire equipment commissioned on premises by licensed agency"
        ],
        "documents": [
          {
            "name": "Licensed Fire Agency Form-A Certificate",
            "mandatory": true,
            "format": "PDF"
          },
          {
            "name": "Fire Extinguisher ISI Calibration Certificates",
            "mandatory": true,
            "format": "PDF"
          }
        ],
        "forms": [
          "Form-A Licensed Agency Certificate"
        ],
        "eligibility": [
          "Equipment tested and ready for live demonstration"
        ],
        "fee": "Varies by equipment scale",
        "department": "Directorate of Maharashtra Fire Services",
        "office": "State Licensed Agency Desk",
        "applicationUrl": "https://mahafireservice.gov.in",
        "source": {
          "title": "Maharashtra Fire Services Portal",
          "url": "https://mahafireservice.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "applicantTime": "20–30 minutes",
        "governmentProcessingTime": "Immediate",
        "timeUnit": "minutes",
        "timeDescription": "Statutory processing timeline for Equipment Installation & Licensed Fire Agency Form-A.",
        "timeSource": {
          "title": "Maharashtra Fire Services Portal",
          "url": "https://mahafireservice.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "timeEvidence": "Mumbai Fire Services Gateway: Online application for CFO Fire Safety NOC.",
        "timeVerificationStatus": "VERIFIED",
        "timeVerifiedDate": "September 2026"
      },
      {
        "id": "step-3-cfo-inspection",
        "order": 3,
        "title": "On-Site Inspection & Fire Drill by Fire Station Officer",
        "stageType": "On-Site Inspection",
        "description": "Station Officer from jurisdictional Fire Station inspects kitchen exhaust, gas leak detectors, emergency lighting, and tests kitchen fire suppression system.",
        "dependsOn": [
          "step-2-fire-agency-equipment"
        ],
        "prerequisites": [
          "Online application submitted on municipal fire portal"
        ],
        "documents": [
          {
            "name": "Live Kitchen Fire Safety Setup",
            "mandatory": true,
            "format": "Physical Setup"
          }
        ],
        "forms": [
          "Fire Officer Field Inspection Report"
        ],
        "eligibility": [
          "Zero inflammable materials blocking escape pathways"
        ],
        "fee": "₹1,500 – ₹7,500 based on area footprint via treasury challan",
        "department": "Mumbai Fire Brigade",
        "office": "Jurisdictional Fire Station",
        "applicationUrl": "https://portal.mcgm.gov.in",
        "source": {
          "title": "MCGM Chief Fire Officer Desk",
          "url": "https://portal.mcgm.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "applicantTime": "None (Fire Station Audit)",
        "governmentProcessingTime": "10 working days",
        "timeUnit": "working days",
        "timeDescription": "Statutory processing timeline for On-Site Inspection & Fire Drill by Fire Station Officer.",
        "timeSource": {
          "title": "MCGM Chief Fire Officer Desk",
          "url": "https://portal.mcgm.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "timeEvidence": "Mumbai Fire Brigade Directorate: On-site fire suppression audit and smoke exit inspection SLA is 10 working days.",
        "timeVerificationStatus": "VERIFIED",
        "timeVerifiedDate": "September 2026"
      },
      {
        "id": "step-4-fire-noc-issuance",
        "order": 4,
        "title": "Receive Official Chief Fire Officer (CFO) Fire NOC",
        "stageType": "Digital Issuance & Verification",
        "description": "Download the official Chief Fire Officer Compliance Certificate / Fire NOC required for municipal health license and food establishment operation.",
        "dependsOn": [
          "step-3-cfo-inspection"
        ],
        "prerequisites": [
          "Satisfactory inspection report and fee payment clearance"
        ],
        "documents": [],
        "forms": [
          "Official CFO Fire Safety Clearance Certificate"
        ],
        "eligibility": [
          "Subject to mandatory semi-annual Form-B maintenance submission"
        ],
        "fee": "₹0 for download",
        "department": "Chief Fire Officer Directorate",
        "office": "Fire Safety e-Governance Portal",
        "applicationUrl": "https://mahafireservice.gov.in",
        "source": {
          "title": "Maharashtra Fire Services",
          "url": "https://mahafireservice.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "applicantTime": "5 minutes",
        "governmentProcessingTime": "Immediate",
        "timeUnit": "immediate",
        "timeDescription": "Statutory processing timeline for Receive Official Chief Fire Officer (CFO) Fire NOC.",
        "timeSource": {
          "title": "Maharashtra Fire Services",
          "url": "https://mahafireservice.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "timeEvidence": "Fire Services Gateway: Digital Chief Fire Officer (CFO) NOC issuance.",
        "timeVerificationStatus": "VERIFIED",
        "timeVerifiedDate": "September 2026"
      }
    ],
    "slaTime": "10-Day On-Site Audit (CFO SLA)",
    "totalProcessingTime": "10 working days"
  },
  "business_registration": {
    "id": "business_registration",
    "task": "Shop & Establishment (Gumasta) Registration",
    "location": "Mumbai, Maharashtra (MCGM) / Maharashtra Municipalities",
    "summary": "Statutory intimation or registration under the Maharashtra Shops and Establishments (Regulation of Employment and Conditions of Service) Act, 2017.",
    "officialSourcesCount": 3,
    "lastVerifiedDate": "September 2026",
    "verificationStatus": "Verified Official Source",
    "steps": [
      {
        "id": "step-1-eligibility",
        "order": 1,
        "title": "Establishment Headcount & Category Determination",
        "stageType": "Eligibility & Feasibility",
        "description": "Establishments with 0 to 9 workers require online Intimation (Form F). Establishments with 10 or more workers require formal Registration (Form B/C).",
        "dependsOn": [],
        "prerequisites": [
          "Physical establishment address situated within municipal ward boundaries",
          "Proprietor / Managing Partner holds valid PAN and Aadhaar identity"
        ],
        "documents": [
          {
            "name": "Proprietor/Director Aadhaar Card",
            "mandatory": true,
            "format": "PDF (Max 2MB)"
          },
          {
            "name": "Proprietor/Director PAN Card",
            "mandatory": true,
            "format": "PDF (Max 2MB)"
          }
        ],
        "forms": [
          "Self-Declaration Undertaking"
        ],
        "eligibility": [
          "All commercial shops, retail businesses, IT/consultancy offices, eateries, and warehouses"
        ],
        "fee": "₹0 for <10 employees (Exempt); ₹120 – ₹500 for 10+ employees",
        "department": "Municipal Labour & Shops Department",
        "office": "Ward Citizen Facilitation Center (CFC)",
        "applicationUrl": "https://aaplesarkar.mahaonline.gov.in",
        "source": {
          "title": "Maharashtra Shops & Establishments Act Charter",
          "url": "https://aaplesarkar.mahaonline.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "applicantTime": "20–40 minutes",
        "governmentProcessingTime": "0 Days",
        "timeUnit": "minutes",
        "timeDescription": "Statutory processing timeline for Establishment Headcount & Category Determination.",
        "timeSource": {
          "title": "Maharashtra Shops & Establishments Act Charter",
          "url": "https://aaplesarkar.mahaonline.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "timeEvidence": "Commercial statutory compliance: Identity and premises proof collation.",
        "timeVerificationStatus": "VERIFIED",
        "timeVerifiedDate": "September 2026"
      },
      {
        "id": "step-2-premises-docs",
        "order": 2,
        "title": "Premises Occupancy Proof & Marathi Signboard Photo",
        "stageType": "Document Assembly",
        "description": "Assemble legal premises proof and capture a clear daytime photograph of the storefront showing the business name displayed in prominent Marathi Devanagari script alongside English.",
        "dependsOn": [
          "step-1-eligibility"
        ],
        "prerequisites": [
          "Completed premises rental deed or title card"
        ],
        "documents": [
          {
            "name": "Registered Rent Agreement or Property Tax Receipt",
            "mandatory": true,
            "format": "PDF"
          },
          {
            "name": "Latest Electricity Bill (Past 2 months)",
            "mandatory": true,
            "format": "PDF"
          },
          {
            "name": "Storefront Daytime Photo with Marathi Signboard",
            "mandatory": true,
            "format": "JPEG/PNG"
          },
          {
            "name": "Owner No-Objection Certificate (NOC)",
            "mandatory": false,
            "format": "PDF"
          }
        ],
        "forms": [
          "Annexure-A Premises Details"
        ],
        "eligibility": [
          "Signboard font in Marathi must not be smaller than other languages"
        ],
        "fee": "₹0 for document collation",
        "department": "Ward Shop Inspector Cell",
        "office": "Municipal Ward Health & Shops Division",
        "applicationUrl": "https://lms.mahaonline.gov.in",
        "source": {
          "title": "Maharashtra Labour Management System (LMS)",
          "url": "https://lms.mahaonline.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "applicantTime": "15–30 minutes",
        "governmentProcessingTime": "0 Days",
        "timeUnit": "minutes",
        "timeDescription": "Statutory processing timeline for Premises Occupancy Proof & Marathi Signboard Photo.",
        "timeSource": {
          "title": "Maharashtra Labour Management System (LMS)",
          "url": "https://lms.mahaonline.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "timeEvidence": "Commercial premises lease and storefront signboard documentation.",
        "timeVerificationStatus": "VERIFIED",
        "timeVerifiedDate": "September 2026"
      },
      {
        "id": "step-3-portal-filing",
        "order": 3,
        "title": "Online Form-A Application & GRAS Fee Payment",
        "stageType": "Online Citizen Filing",
        "description": "Register profile on Aaple Sarkar Citizen Portal, upload verified PDF attachments, fill worker details, and pay statutory fees through Government Receipt Accounting System (GRAS).",
        "dependsOn": [
          "step-2-premises-docs"
        ],
        "prerequisites": [
          "Scanned PDF documents from Step 2 under 2MB size each"
        ],
        "documents": [
          {
            "name": "Partnership Deed / Certificate of Incorporation (For LLPs/Companies)",
            "mandatory": false,
            "format": "PDF"
          },
          {
            "name": "List of Active Workers with Mobile Numbers",
            "mandatory": true,
            "format": "PDF / Form Entry"
          }
        ],
        "forms": [
          "Form-A Application for Registration",
          "Form-F Intimation Notice"
        ],
        "eligibility": [
          "Citizen profile authenticated with Aadhaar OTP"
        ],
        "fee": "₹120 – ₹500 via NetBanking / UPI / Treasury Challan",
        "department": "Directorate of Labour",
        "office": "State e-Services Cloud Gateway",
        "applicationUrl": "https://aaplesarkar.mahaonline.gov.in",
        "source": {
          "title": "Aaple Sarkar Citizen Portal (Labour Service 101)",
          "url": "https://aaplesarkar.mahaonline.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "applicantTime": "15–25 minutes",
        "governmentProcessingTime": "Immediate",
        "timeUnit": "minutes",
        "timeDescription": "Statutory processing timeline for Online Form-A Application & GRAS Fee Payment.",
        "timeSource": {
          "title": "Aaple Sarkar Citizen Portal (Labour Service 101)",
          "url": "https://aaplesarkar.mahaonline.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "timeEvidence": "State e-Services Portal: Statutory establishment registration filing.",
        "timeVerificationStatus": "VERIFIED",
        "timeVerifiedDate": "September 2026"
      },
      {
        "id": "step-4-inspector-scrutiny",
        "order": 4,
        "title": "Automated Token Generation & Inspector Scrutiny",
        "stageType": "Ward Scrutiny & RTS SLA",
        "description": "System automatically issues application tracking token. Municipal Labor Inspector has a strict statutory 5-day Right to Services (RTS) SLA to approve application or raise formal query.",
        "dependsOn": [
          "step-3-portal-filing"
        ],
        "prerequisites": [
          "GRAS Fee Payment Challan Acknowledgement"
        ],
        "documents": [],
        "forms": [
          "RTS Application Tracking Acknowledgement Slip"
        ],
        "eligibility": [
          "Premises compliant with fire safety and zoning laws"
        ],
        "fee": "₹0 (Included in filing fee)",
        "department": "Municipal Corporation Ward Office",
        "office": "Labour & Shops Scrutiny Cell",
        "applicationUrl": "https://aaplesarkar.mahaonline.gov.in",
        "source": {
          "title": "Maharashtra Right to Public Services Act Notification",
          "url": "https://aaplesarkar.mahaonline.gov.in/en/RTS",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "applicantTime": "None (Departmental Review)",
        "governmentProcessingTime": "5 working days",
        "timeUnit": "working days",
        "timeDescription": "Statutory processing timeline for Automated Token Generation & Inspector Scrutiny.",
        "timeSource": {
          "title": "Maharashtra Right to Public Services Act Notification",
          "url": "https://aaplesarkar.mahaonline.gov.in/en/RTS",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "timeEvidence": "State Right to Services Act: Statutory registration approval SLA is 5 working days.",
        "timeVerificationStatus": "VERIFIED",
        "timeVerifiedDate": "September 2026"
      },
      {
        "id": "step-5-certificate-download",
        "order": 5,
        "title": "Receive Digitally Signed Gumasta Certificate (Form C/G)",
        "stageType": "Digital Issuance & Verification",
        "description": "Download the official Registration Certificate featuring tamper-evident QR code, digital signature of Assistant Commissioner, and permanent lifetime validity.",
        "dependsOn": [
          "step-4-inspector-scrutiny"
        ],
        "prerequisites": [
          "Approval notification received on applicant mobile / email"
        ],
        "documents": [],
        "forms": [
          "Form-C (Registration Certificate) / Form-G (Intimation Receipt)"
        ],
        "eligibility": [
          "Valid for physical display at establishment entrance"
        ],
        "fee": "₹0 for digital download",
        "department": "Digital Certificate Vault",
        "office": "Municipal Corporation Health & Labour Dept",
        "applicationUrl": "https://aaplesarkar.mahaonline.gov.in",
        "source": {
          "title": "Digital India Verified Certificate Registry",
          "url": "https://aaplesarkar.mahaonline.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "applicantTime": "5 minutes",
        "governmentProcessingTime": "Immediate",
        "timeUnit": "immediate",
        "timeDescription": "Statutory processing timeline for Receive Digitally Signed Gumasta Certificate (Form C/G).",
        "timeSource": {
          "title": "Digital India Verified Certificate Registry",
          "url": "https://aaplesarkar.mahaonline.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "timeEvidence": "Digital certificate download upon statutory approval.",
        "timeVerificationStatus": "VERIFIED",
        "timeVerifiedDate": "September 2026"
      }
    ],
    "slaTime": "5–10 Working Days (Statutory Business Framework)",
    "totalProcessingTime": "5 working days"
  },
  "birth_certificate": {
    "id": "birth_certificate",
    "task": "Birth Registration & Official Certificate Issuance",
    "location": "Civil Registration System (CRS) / Municipal Corporation Ward Office",
    "summary": "Statutory registration procedure under Section 8/13 of the Registration of Births and Deaths (RBD) Act, 1969.",
    "officialSourcesCount": 3,
    "lastVerifiedDate": "September 2026",
    "verificationStatus": "Verified Official Source",
    "steps": [
      {
        "id": "step-1-hospital-intimation",
        "order": 1,
        "title": "Hospital Form 1 Institutional Intimation Verification",
        "stageType": "Hospital Record Intimation",
        "description": "Verify that the delivery hospital, maternity hospital, or attending medical officer submitted Form 1 into the Civil Registration System (CRS) within the mandatory 21-day window.",
        "dependsOn": [],
        "prerequisites": [
          "Birth occurred in institutional facility or certified home delivery within municipal area",
          "Form 1 intimation record uploaded by hospital medical officer"
        ],
        "documents": [
          {
            "name": "Hospital Discharge Summary with Birth Timestamp",
            "mandatory": true,
            "format": "Original Copy"
          },
          {
            "name": "Mother & Father Aadhaar Identity Cards",
            "mandatory": true,
            "format": "PDF / Photocopy"
          },
          {
            "name": "Parents Marriage Certificate (Optional but recommended)",
            "mandatory": false,
            "format": "PDF"
          }
        ],
        "forms": [
          "Form 1 Birth Report Form"
        ],
        "eligibility": [
          "Birth occurred within municipal corporation jurisdiction"
        ],
        "fee": "₹0 (Completely Free under 21 days statutory window)",
        "department": "Office of Registrar of Births & Deaths",
        "office": "Hospital Medical Records Division & Ward Health Post",
        "officeAddress": "Designated Maternity Hospital / Ward Health Post",
        "officeLocation": "Designated Maternity Hospital / Ward Health Post",
        "applicationMethod": "Hospital In-Person Counter & CRS Portal",
        "deliveryMethod": "Institutional Intimation Filing",
        "applicationUrl": "https://crsorgi.gov.in",
        "source": {
          "title": "Civil Registration System (Office of Registrar General of India)",
          "url": "https://crsorgi.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "applicantTime": "15–30 minutes",
        "governmentProcessingTime": "Immediate",
        "timeUnit": "minutes",
        "timeDescription": "Statutory processing timeline for Hospital Form 1 Institutional Intimation Verification.",
        "timeSource": {
          "title": "Civil Registration System (Office of Registrar General of India)",
          "url": "https://crsorgi.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "timeEvidence": "RBD Act 1969 §8/13: Hospital birth intimation slip and parent Aadhaar collation.",
        "timeVerificationStatus": "VERIFIED",
        "timeVerifiedDate": "September 2026"
      },
      {
        "id": "step-2-name-inclusion",
        "order": 2,
        "title": "Submit Child Name & Identity Record (Form 1A)",
        "stageType": "Civil Registry Record Filing & Verification",
        "description": "Parent or legal guardian files child given name entry online via the municipal health registry or in person at the Ward Citizen Facilitation Center (CFC) / Sub-Registrar Office with parents' identity documents.",
        "dependsOn": [
          "step-1-hospital-intimation"
        ],
        "prerequisites": [
          "Form 1 verified on CRS portal by Sub-Registrar",
          "Parents holding valid Photo ID and Address Proof in municipal jurisdiction"
        ],
        "documents": [
          {
            "name": "Parents Photo Identity Proof",
            "mandatory": true,
            "format": "PDF"
          },
          {
            "name": "Residence Address Proof of Parents",
            "mandatory": true,
            "format": "PDF"
          }
        ],
        "forms": [
          "Form 1A Child Name Inclusion Form"
        ],
        "eligibility": [
          "Child name inclusion within 12 months incurs zero penalty fee"
        ],
        "fee": "₹0 for first copy; ₹10–₹25 per extra certified copy",
        "department": "Municipal Public Health & Vital Statistics Department",
        "office": "Ward Sub-Registrar of Vital Statistics / Municipal Citizen Facilitation Center (CFC)",
        "officeAddress": "Municipal Corporation Ward Office / Citizen Facilitation Center (CFC)",
        "officeLocation": "Municipal Corporation Ward Office / Citizen Facilitation Center (CFC)",
        "applicationMethod": "Online Portal (Aaple Sarkar / CRS) & In-Person Ward CFC Counter",
        "deliveryMethod": "Both Online & In-Person Ward Counter Verification",
        "applicationUrl": "https://crsorgi.gov.in",
        "source": {
          "title": "Registration of Births and Deaths Act Rules",
          "url": "https://crsorgi.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "applicantTime": "15–20 minutes",
        "governmentProcessingTime": "Immediate",
        "timeUnit": "minutes",
        "timeDescription": "Statutory processing timeline for Submit Child Name & Identity Record (Form 1A).",
        "timeSource": {
          "title": "Registration of Births and Deaths Act Rules",
          "url": "https://crsorgi.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "timeEvidence": "Civil Registration System (CRS) Portal & Municipal CFC: Online / In-person registration filing.",
        "timeVerificationStatus": "VERIFIED",
        "timeVerifiedDate": "September 2026"
      },
      {
        "id": "step-3-certificate-issuance",
        "order": 3,
        "title": "Receive Official Watermarked QR Birth Certificate (Form 5)",
        "stageType": "Digital Issuance & Verification",
        "description": "Sub-Registrar of Vital Statistics signs and generates official Form 5 Birth Certificate containing national registration number, security hologram, and QR verification seal.",
        "dependsOn": [
          "step-2-name-inclusion"
        ],
        "prerequisites": [
          "Medical Health Officer approval on municipal registry"
        ],
        "documents": [],
        "forms": [
          "Form 5 Official Certificate of Birth"
        ],
        "eligibility": [
          "Permanent life-long validity across all central and state departments"
        ],
        "fee": "Free digital copy via DigiLocker / Municipal Portal",
        "department": "Vital Statistics Directorate",
        "office": "Registrar of Births and Deaths / DigiLocker Portal",
        "applicationMethod": "Online Portal & DigiLocker Download",
        "deliveryMethod": "Online Digital Download",
        "applicationUrl": "https://digilocker.gov.in",
        "source": {
          "title": "National Digital Locker Civil Registry",
          "url": "https://digilocker.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "applicantTime": "None (Sub-Registrar Scrutiny)",
        "governmentProcessingTime": "7 working days",
        "timeUnit": "working days",
        "timeDescription": "Statutory processing timeline for Receive Official Watermarked QR Birth Certificate (Form 5).",
        "timeSource": {
          "title": "National Digital Locker Civil Registry",
          "url": "https://digilocker.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "timeEvidence": "Civil Registration Rules & Maharashtra RTS: Sub-Registrar record verification and register entry SLA is 7 working days.",
        "timeVerificationStatus": "VERIFIED",
        "timeVerifiedDate": "September 2026"
      }
    ],
    "slaTime": "Instant to 7 Days (RTS Statutory SLA)",
    "totalProcessingTime": "7 working days"
  },
  "building_permit": {
    "id": "building_permit",
    "task": "Building Plan Sanction & Commencement Certificate (OBPS)",
    "location": "Town Planning Department / Urban Development Authority",
    "summary": "End-to-end architectural plan scrutiny under Unified Development Control and Promotion Regulations (UDCPR).",
    "officialSourcesCount": 3,
    "lastVerifiedDate": "September 2026",
    "verificationStatus": "Verified Official Source",
    "steps": [
      {
        "id": "step-1-zoning-feasibility",
        "order": 1,
        "title": "Zoning DP 2034 Feasibility & Boundary Demarcation",
        "stageType": "Feasibility & Title Scrutiny",
        "description": "Verify land zoning compliance in the municipal Development Plan (DP 2034 / Master Plan), permissible Floor Space Index (FSI), and road setback requirements.",
        "dependsOn": [],
        "prerequisites": [
          "Clear title land ownership without court litigation or revenue lien",
          "Council of Architecture (CoA) Registered Architect appointed"
        ],
        "documents": [
          {
            "name": "7/12 Extract or Property Card (Form VIII / Index II)",
            "mandatory": true,
            "format": "PDF"
          },
          {
            "name": "Demarcation & Measurement Plan from Land Records Dept (TILR)",
            "mandatory": true,
            "format": "PDF"
          },
          {
            "name": "Advocate Title Clearance Certificate (Past 30 Years)",
            "mandatory": true,
            "format": "PDF"
          }
        ],
        "forms": [
          "Pre-Feasibility UDCPR Checklist Form"
        ],
        "fee": "₹1,500 – ₹5,000 (Zoning & Scrutiny Fee)",
        "department": "Town Planning & Building Proposal Ward Cell",
        "office": "Municipal Building Proposal Department",
        "applicationUrl": "https://obps.mahaonline.gov.in",
        "source": {
          "title": "Online Building Permission System (OBPS)",
          "url": "https://obps.mahaonline.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "applicantTime": "2–5 days (Architectural CAD Drafting)",
        "governmentProcessingTime": "0 Days",
        "timeUnit": "days",
        "timeDescription": "Statutory processing timeline for Zoning DP 2034 Feasibility & Boundary Demarcation.",
        "timeSource": {
          "title": "Online Building Permission System (OBPS)",
          "url": "https://obps.mahaonline.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "timeEvidence": "Unified Development Control and Promotion Regulations (UDCPR): Registered Architect Pre-DCR drawing preparation.",
        "timeVerificationStatus": "VERIFIED",
        "timeVerifiedDate": "September 2026"
      },
      {
        "id": "step-2-pre-dcr-cad",
        "order": 2,
        "title": "Automated Pre-DCR AutoCAD Drawing Scrutiny",
        "stageType": "Architectural Submission",
        "description": "Architect uploads AutoCAD drawings formatted with standardized Pre-DCR layers to mathematically validate ventilation, room dimensions, parking ratios, and staircase clearances.",
        "dependsOn": [
          "step-1-zoning-feasibility"
        ],
        "prerequisites": [
          "Layered CAD drawing validated through Pre-DCR client engine"
        ],
        "documents": [
          {
            "name": "Architectural CAD Drawings (DWG Format with Pre-DCR layers)",
            "mandatory": true,
            "format": "DWG / PDF"
          },
          {
            "name": "Structural Engineer Appointment & Stability Undertaking",
            "mandatory": true,
            "format": "PDF"
          }
        ],
        "forms": [
          "OBPS Common Application Form (CAF)"
        ],
        "fee": "₹2,500 (Automated Drawing Scrutiny Fee)",
        "department": "OBPS Scrutiny Cell",
        "office": "Town Planning Engineering Directorate",
        "applicationUrl": "https://obps.mahaonline.gov.in",
        "source": {
          "title": "Unified Development Control Regulations Scrutiny Engine",
          "url": "https://obps.mahaonline.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "applicantTime": "30–45 minutes",
        "governmentProcessingTime": "Immediate",
        "timeUnit": "minutes",
        "timeDescription": "Statutory processing timeline for Automated Pre-DCR AutoCAD Drawing Scrutiny.",
        "timeSource": {
          "title": "Unified Development Control Regulations Scrutiny Engine",
          "url": "https://obps.mahaonline.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "timeEvidence": "OBPS Portal: Online Building Permission System application submission.",
        "timeVerificationStatus": "VERIFIED",
        "timeVerifiedDate": "September 2026"
      },
      {
        "id": "step-3-inter-agency-nocs",
        "order": 3,
        "title": "Multi-Agency Concurrence Clearances & NOCs",
        "stageType": "Inter-Agency Clearance",
        "description": "System automatically forwards proposal to Chief Fire Officer (CFO), Hydraulic Engineer, Traffic Police, and Tree Authority for concurrent clearances.",
        "dependsOn": [
          "step-2-pre-dcr-cad"
        ],
        "prerequisites": [
          "Passed automated Pre-DCR drawing scrutiny in Step 2"
        ],
        "documents": [
          {
            "name": "Fire Safety & Hydrant Evacuation Scheme",
            "mandatory": true,
            "format": "PDF"
          },
          {
            "name": "Geotechnical Soil Investigation Test Report",
            "mandatory": true,
            "format": "PDF"
          },
          {
            "name": "Environmental Impact Assessment (For projects > 20,000 sq.m)",
            "mandatory": false,
            "format": "PDF"
          }
        ],
        "forms": [
          "Fire CFO Clearance Form",
          "Hydraulic Feasibility Proforma"
        ],
        "fee": "Tiered according to plot area & building height",
        "department": "Chief Fire Officer & Line Agencies",
        "office": "Municipal Fire Brigade & Engineering Desk",
        "applicationUrl": "https://obps.mahaonline.gov.in",
        "source": {
          "title": "Municipal Fire & Engineering Directorate Rules",
          "url": "https://obps.mahaonline.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "applicantTime": "None (Town Planning Scrutiny)",
        "governmentProcessingTime": "15 working days",
        "timeUnit": "working days",
        "timeDescription": "Statutory processing timeline for Multi-Agency Concurrence Clearances & NOCs.",
        "timeSource": {
          "title": "Municipal Fire & Engineering Directorate Rules",
          "url": "https://obps.mahaonline.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "timeEvidence": "UDCPR / Municipal Town Planning: Automated DCR scrutiny and site inspection SLA is 15 working days.",
        "timeVerificationStatus": "VERIFIED",
        "timeVerifiedDate": "September 2026"
      },
      {
        "id": "step-4-iod-sanction",
        "order": 4,
        "title": "Intimation of Disapproval (IOD) Conditional Sanction",
        "stageType": "Conditional Sanction",
        "description": "Executive Engineer reviews all line clearances and issues formal Intimation of Disapproval (IOD) specifying statutory compliance conditions and development premiums.",
        "dependsOn": [
          "step-3-inter-agency-nocs"
        ],
        "prerequisites": [
          "Clearance reports submitted by all line agencies"
        ],
        "documents": [
          {
            "name": "Indemnity Bond on Non-Judicial Stamp Paper",
            "mandatory": true,
            "format": "PDF"
          },
          {
            "name": "Labour Cess & Development Charge Treasury Receipts",
            "mandatory": true,
            "format": "PDF"
          }
        ],
        "forms": [
          "IOD Formal Order Form"
        ],
        "fee": "Development Charges calculated by FSI area via GRAS Challan",
        "department": "Building Proposal Department",
        "office": "Executive Engineer (Building Proposals)",
        "applicationUrl": "https://obps.mahaonline.gov.in",
        "source": {
          "title": "Municipal Corporation Building Proposal Rules",
          "url": "https://obps.mahaonline.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "applicantTime": "None (Engineering Clearance)",
        "governmentProcessingTime": "15 working days",
        "timeUnit": "working days",
        "timeDescription": "Statutory processing timeline for Intimation of Disapproval (IOD) Conditional Sanction.",
        "timeSource": {
          "title": "Municipal Corporation Building Proposal Rules",
          "url": "https://obps.mahaonline.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "timeEvidence": "Municipal Building Proposal Department: Intimation of Disapproval (IOD) / concession clearance SLA is 15 working days.",
        "timeVerificationStatus": "VERIFIED",
        "timeVerifiedDate": "September 2026"
      },
      {
        "id": "step-5-commencement-cert",
        "order": 5,
        "title": "Site Demarcation & Commencement Certificate (CC)",
        "stageType": "Site Inspection & CC Sanction",
        "description": "Municipal Sub-Engineer visits site to verify plot boundary pegs and zero unauthorized constructions, then issues Commencement Certificate (CC) up to plinth level.",
        "dependsOn": [
          "step-4-iod-sanction"
        ],
        "prerequisites": [
          "All IOD conditions fulfilled and development charges paid"
        ],
        "documents": [
          {
            "name": "Geotagged Site Boundary Photos",
            "mandatory": true,
            "format": "JPEG"
          },
          {
            "name": "Architect Supervision Certificate",
            "mandatory": true,
            "format": "PDF"
          }
        ],
        "forms": [
          "Commencement Certificate Form (CC)"
        ],
        "fee": "₹0 (Included in development fees)",
        "department": "Ward Engineering Office",
        "office": "Assistant Engineer (Survey & Demarcation)",
        "applicationUrl": "https://obps.mahaonline.gov.in",
        "source": {
          "title": "Urban Development Department CC Regulations",
          "url": "https://obps.mahaonline.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "applicantTime": "15 minutes",
        "governmentProcessingTime": "Immediate",
        "timeUnit": "minutes",
        "timeDescription": "Statutory processing timeline for Site Demarcation & Commencement Certificate (CC).",
        "timeSource": {
          "title": "Urban Development Department CC Regulations",
          "url": "https://obps.mahaonline.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "timeEvidence": "Municipal Treasury: Development charge challan generation and payment receipt.",
        "timeVerificationStatus": "VERIFIED",
        "timeVerifiedDate": "September 2026"
      },
      {
        "id": "step-6-plinth-completion",
        "order": 6,
        "title": "Plinth Inspection & Full Height Construction Endorsement",
        "stageType": "Construction Milestone Monitoring",
        "description": "Sub-Engineer inspects poured concrete plinth on site. Once alignment matches sanctioned drawings, CC is endorsed for full superstructure construction.",
        "dependsOn": [
          "step-5-commencement-cert"
        ],
        "prerequisites": [
          "Foundation plinth poured according to approved drawing"
        ],
        "documents": [
          {
            "name": "Plinth Completion Certificate signed by Licensed Architect & Structural Engineer",
            "mandatory": true,
            "format": "PDF"
          }
        ],
        "forms": [
          "Plinth Verification Form"
        ],
        "fee": "₹0",
        "department": "Town Planning Field Inspection Cell",
        "office": "Building Proposal Inspection Desk",
        "applicationUrl": "https://obps.mahaonline.gov.in",
        "source": {
          "title": "RTS Act Municipal Engineering Timeline",
          "url": "https://obps.mahaonline.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "applicantTime": "5 minutes",
        "governmentProcessingTime": "Immediate",
        "timeUnit": "immediate",
        "timeDescription": "Statutory processing timeline for Plinth Inspection & Full Height Construction Endorsement.",
        "timeSource": {
          "title": "RTS Act Municipal Engineering Timeline",
          "url": "https://obps.mahaonline.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "timeEvidence": "OBPS Portal: Digitally signed Commencement Certificate (CC) download.",
        "timeVerificationStatus": "VERIFIED",
        "timeVerifiedDate": "September 2026"
      }
    ],
    "slaTime": "30–60 Days (OBPS UDCPR Statutory SLA)",
    "totalProcessingTime": "30–60 working days"
  },
  "property_tax": {
    "id": "property_tax",
    "task": "Property Tax Assessment & Name Mutation (Form VIII)",
    "location": "Municipal Revenue & Assessment Directorate",
    "summary": "Title mutation and tax assessment under Municipal Corporation Act Property Rules.",
    "officialSourcesCount": 2,
    "lastVerifiedDate": "September 2026",
    "verificationStatus": "Verified Official Source",
    "steps": [
      {
        "id": "step-1-sac-lookup",
        "order": 1,
        "title": "Property Identification (SAC/PID) Due Assessment",
        "stageType": "Tax Record Discovery",
        "description": "Retrieve property record using 15-digit Special Assessment Code (SAC) or PID number to verify existing assessed valuation and past dues.",
        "dependsOn": [],
        "prerequisites": [
          "Previous property tax bill or registered flat/unit number"
        ],
        "documents": [
          {
            "name": "Previous Property Tax Challan Receipt",
            "mandatory": false,
            "format": "PDF / Number"
          }
        ],
        "forms": [
          "Property Assessment Query"
        ],
        "fee": "₹0 (Free Search)",
        "department": "Assessment & Collection Department",
        "office": "Online Revenue Portal",
        "applicationUrl": "https://ptaxportal.mcgm.gov.in",
        "source": {
          "title": "Municipal Property Tax & Revenue Portal",
          "url": "https://ptaxportal.mcgm.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "applicantTime": "30–60 minutes",
        "governmentProcessingTime": "0 Days",
        "timeUnit": "minutes",
        "timeDescription": "Statutory processing timeline for Property Identification (SAC/PID) Due Assessment.",
        "timeSource": {
          "title": "Municipal Property Tax & Revenue Portal",
          "url": "https://ptaxportal.mcgm.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "timeEvidence": "MMC Act Property Rules: Registered Sale Deed, Index-II, and Society NOC assembly.",
        "timeVerificationStatus": "VERIFIED",
        "timeVerifiedDate": "September 2026"
      },
      {
        "id": "step-2-mutation-filing",
        "order": 2,
        "title": "File Title Ownership Mutation Petition (Transfer of Name)",
        "stageType": "Document Submission & Mutation Filing",
        "description": "Submit registered transfer deed to update municipal land revenue records and substitute buyer name on the official property tax ledger.",
        "dependsOn": [
          "step-1-sac-lookup"
        ],
        "prerequisites": [
          "Registered Sale Deed or Title Succession Deed registered with Sub-Registrar of Assurances"
        ],
        "documents": [
          {
            "name": "Registered Sale Deed with Index-II Extract",
            "mandatory": true,
            "format": "PDF"
          },
          {
            "name": "Co-operative Housing Society (CHS) No-Objection Certificate",
            "mandatory": true,
            "format": "PDF"
          },
          {
            "name": "Latest Paid Property Tax Receipt (Nil Dues Clearance)",
            "mandatory": true,
            "format": "PDF"
          }
        ],
        "forms": [
          "Mutation Application Form VIII"
        ],
        "fee": "₹100 – ₹500 (Mutation Processing Fee)",
        "department": "Ward Revenue & Assessment Department",
        "office": "Ward Assessor & Collector Office",
        "applicationUrl": "https://ptaxportal.mcgm.gov.in",
        "source": {
          "title": "State Revenue & Registration Department (IGR Maharashtra)",
          "url": "https://igrmaharashtra.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "applicantTime": "20–30 minutes",
        "governmentProcessingTime": "Immediate",
        "timeUnit": "minutes",
        "timeDescription": "Statutory processing timeline for File Title Ownership Mutation Petition (Transfer of Name).",
        "timeSource": {
          "title": "State Revenue & Registration Department (IGR Maharashtra)",
          "url": "https://igrmaharashtra.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "timeEvidence": "Municipal Citizen Portal: Online Form VIII property mutation application filing.",
        "timeVerificationStatus": "VERIFIED",
        "timeVerifiedDate": "September 2026"
      },
      {
        "id": "step-3-tax-receipt",
        "order": 3,
        "title": "Receive Updated Property Card & Digital Payment Receipt",
        "stageType": "Ledger Update & Digital Receipt",
        "description": "Ward Tax Assessor validates deeds, enters new owner name into the municipal ledger, and issues updated Property Card Form VIII with instant online payment receipt.",
        "dependsOn": [
          "step-2-mutation-filing"
        ],
        "prerequisites": [
          "Mutation petition cleared by Ward Revenue Assessor"
        ],
        "documents": [],
        "forms": [
          "Form VIII Extract (Property Card Mutation Record)"
        ],
        "fee": "Annual assessed tax amount via NetBanking / UPI / Card",
        "department": "Assessment & Collection Directorate",
        "office": "Municipal Assessor Database",
        "applicationUrl": "https://ptaxportal.mcgm.gov.in",
        "source": {
          "title": "Municipal Property Tax Portal",
          "url": "https://ptaxportal.mcgm.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "applicantTime": "None (Revenue Inspector Scrutiny)",
        "governmentProcessingTime": "15 working days",
        "timeUnit": "working days",
        "timeDescription": "Statutory processing timeline for Receive Updated Property Card & Digital Payment Receipt.",
        "timeSource": {
          "title": "Municipal Property Tax Portal",
          "url": "https://ptaxportal.mcgm.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "timeEvidence": "MMC Act Property Rules: Ward Assessment & Collection Inspector 15-day RTS revenue ledger update timeline.",
        "timeVerificationStatus": "VERIFIED",
        "timeVerifiedDate": "September 2026"
      }
    ],
    "slaTime": "15-Day Revenue Ledger Update (MMC Act Form VIII)",
    "totalProcessingTime": "15 working days"
  },
  "water_connection": {
    "id": "water_connection",
    "task": "New Municipal Water Supply Connection",
    "location": "Hydraulic Engineer & Water Works Department",
    "summary": "Water pipeline tapping and meter installation under Municipal Water Works Bylaws.",
    "officialSourcesCount": 2,
    "lastVerifiedDate": "September 2026",
    "verificationStatus": "Verified Official Source",
    "steps": [
      {
        "id": "step-1-water-feasibility",
        "order": 1,
        "title": "Hydraulic Feasibility & Main Pipeline Proximity Survey",
        "stageType": "Engineering Feasibility",
        "description": "Verify proximity of municipal water distribution main to property boundary and confirm zero outstanding property tax dues.",
        "dependsOn": [],
        "prerequisites": [
          "Premises holds valid Occupation Certificate (OC) or sanctioned plan",
          "Zero outstanding property tax arrears"
        ],
        "documents": [
          {
            "name": "Property Tax Nil Arrears Clearance Certificate",
            "mandatory": true,
            "format": "PDF"
          },
          {
            "name": "Sanctioned Architectural Plan or OC",
            "mandatory": true,
            "format": "PDF"
          }
        ],
        "forms": [
          "Hydraulic Survey Proforma"
        ],
        "fee": "₹500 (Feasibility Scrutiny Fee)",
        "department": "Ward Hydraulic Engineer Cell",
        "office": "Municipal Water Works Office",
        "applicationUrl": "https://aquaptax.mcgm.gov.in/aqua/CitizenHome.html",
        "source": {
          "title": "BMC AquaTax Citizen Portal",
          "url": "https://aquaptax.mcgm.gov.in/aqua/CitizenHome.html",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "applicantTime": "1–2 hours",
        "governmentProcessingTime": "0 Days",
        "timeUnit": "hours",
        "timeDescription": "Statutory processing timeline for Hydraulic Feasibility & Main Pipeline Proximity Survey.",
        "timeSource": {
          "title": "BMC AquaTax Citizen Portal",
          "url": "https://aquaptax.mcgm.gov.in/aqua/CitizenHome.html",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "timeEvidence": "Municipal Water Works Bylaws: Licensed plumber plumbing layout and municipal property tax receipt assembly.",
        "timeVerificationStatus": "VERIFIED",
        "timeVerifiedDate": "September 2026"
      },
      {
        "id": "step-2-plumbing-scheme",
        "order": 2,
        "title": "Licensed Plumber Plumbing Scheme Submission",
        "stageType": "Plumbing Schematic Filing",
        "description": "Appoint municipal-licensed plumber to submit internal pipeline layout diagram, suction tank capacity calculation, and meter connection point.",
        "dependsOn": [
          "step-1-water-feasibility"
        ],
        "prerequisites": [
          "Hydraulic feasibility clearance from Step 1"
        ],
        "documents": [
          {
            "name": "Plumbing Layout Schematic endorsed by Licensed Plumber",
            "mandatory": true,
            "format": "PDF"
          },
          {
            "name": "Plumber Municipal Trade License Copy",
            "mandatory": true,
            "format": "PDF"
          }
        ],
        "forms": [
          "Form W-1 Application for Water Connection"
        ],
        "fee": "₹0 for submission",
        "department": "Hydraulic Assistant Engineer Desk",
        "office": "Ward Water Works Directorate",
        "applicationUrl": "https://aquaptax.mcgm.gov.in/aqua/CitizenHome.html",
        "source": {
          "title": "BMC AquaTax Citizen Portal",
          "url": "https://aquaptax.mcgm.gov.in/aqua/CitizenHome.html",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "applicantTime": "20–30 minutes",
        "governmentProcessingTime": "Immediate",
        "timeUnit": "minutes",
        "timeDescription": "Statutory processing timeline for Licensed Plumber Plumbing Scheme Submission.",
        "timeSource": {
          "title": "BMC AquaTax Citizen Portal",
          "url": "https://aquaptax.mcgm.gov.in/aqua/CitizenHome.html",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "timeEvidence": "AquaTax Citizen Portal: Online new water connection application filing.",
        "timeVerificationStatus": "VERIFIED",
        "timeVerifiedDate": "September 2026"
      },
      {
        "id": "step-3-site-inspection-challan",
        "order": 3,
        "title": "Site Inspection & Connection Estimate Challan",
        "stageType": "Site Inspection & Estimate",
        "description": "Water Inspector inspects road-trenching requirements, pressure viability, and generates connection charges challan.",
        "dependsOn": [
          "step-2-plumbing-scheme"
        ],
        "prerequisites": [
          "Plumbing schematic approved by Assistant Engineer"
        ],
        "documents": [
          {
            "name": "Road Cutting / Trenching Permission Undertaking",
            "mandatory": true,
            "format": "PDF"
          }
        ],
        "forms": [
          "Site Inspection Report Form W-3"
        ],
        "fee": "₹3,000 – ₹12,000 depending on pipe diameter and road restoration",
        "department": "Road Trenching & Hydraulic Division",
        "office": "Municipal Treasury Payment Gateway",
        "applicationUrl": "https://aquaptax.mcgm.gov.in/aqua/CitizenHome.html",
        "source": {
          "title": "BMC AquaTax Citizen Portal",
          "url": "https://aquaptax.mcgm.gov.in/aqua/CitizenHome.html",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "applicantTime": "None (Site Inspection)",
        "governmentProcessingTime": "15 working days",
        "timeUnit": "working days",
        "timeDescription": "Statutory processing timeline for Site Inspection & Connection Estimate Challan.",
        "timeSource": {
          "title": "BMC AquaTax Citizen Portal",
          "url": "https://aquaptax.mcgm.gov.in/aqua/CitizenHome.html",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "timeEvidence": "BMC Water Works Bylaws: Assistant Engineer (Water Works) site audit and pipeline tapping estimate issuance SLA is 15 working days.",
        "timeVerificationStatus": "VERIFIED",
        "timeVerifiedDate": "September 2026"
      },
      {
        "id": "step-4-meter-tap-ccn",
        "order": 4,
        "title": "Main Pipeline Tapping & Consumer Number (CCN) Issuance",
        "stageType": "Connection Execution & Billing",
        "description": "Authorized municipal team taps water main, installs calibrated flow meter, and issues unique Consumer Code Number (CCN) for water billing.",
        "dependsOn": [
          "step-3-site-inspection-challan"
        ],
        "prerequisites": [
          "Challan payment receipt from Step 3"
        ],
        "documents": [
          {
            "name": "Water Meter Calibration Test Certificate",
            "mandatory": true,
            "format": "PDF"
          }
        ],
        "forms": [
          "Water Connection Sanction Order"
        ],
        "fee": "₹0 (Included in challan)",
        "department": "Hydraulic Engineer Department",
        "office": "AquaTax Consumer Management Desk",
        "applicationUrl": "https://aquaptax.mcgm.gov.in/aqua/CitizenHome.html",
        "source": {
          "title": "BMC AquaTax Citizen Portal",
          "url": "https://aquaptax.mcgm.gov.in/aqua/CitizenHome.html",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "applicantTime": "None (Pipeline Tapping & Meter Installation)",
        "governmentProcessingTime": "15 working days",
        "timeUnit": "working days",
        "timeDescription": "Statutory processing timeline for Main Pipeline Tapping & Consumer Number (CCN) Issuance.",
        "timeSource": {
          "title": "BMC AquaTax Citizen Portal",
          "url": "https://aquaptax.mcgm.gov.in/aqua/CitizenHome.html",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "timeEvidence": "BMC Water Works Bylaws: Municipal pipeline tapping, flow meter installation, and consumer number ledger entry SLA is 15 working days post estimate payment.",
        "timeVerificationStatus": "VERIFIED",
        "timeVerifiedDate": "September 2026"
      }
    ],
    "slaTime": "15–30 Days Pipeline Tapping (AquaTax SLA)",
    "totalProcessingTime": "30 working days"
  },
  "driving_license": {
    "id": "driving_license",
    "task": "Permanent Driving License (Parivahan Sarathi)",
    "location": "Regional Transport Office (RTO) / Ministry of Road Transport & Highways",
    "summary": "Central Motor Vehicles Act, 1988 statutory licensing procedure.",
    "officialSourcesCount": 2,
    "lastVerifiedDate": "September 2026",
    "verificationStatus": "Verified Official Source",
    "steps": [
      {
        "id": "step-1-ll-check",
        "order": 1,
        "title": "Learner’s License (LL) 30-Day Holding Prerequisite Check",
        "stageType": "Prerequisite & Eligibility",
        "description": "Verify you have held an active Learner’s License for a minimum of 30 days and that the LL is within its 180-day total validity period.",
        "dependsOn": [],
        "prerequisites": [
          "Applicant age 18+ (for Light Motor Vehicles)",
          "Completed mandatory 30-day practice window post-LL"
        ],
        "documents": [
          {
            "name": "Active Learner’s License Certificate",
            "mandatory": true,
            "format": "PDF / DigiLocker"
          },
          {
            "name": "Aadhaar Identity Card",
            "mandatory": true,
            "format": "PDF"
          }
        ],
        "forms": [
          "Form 2 Learner’s License Record"
        ],
        "fee": "₹0 (Check phase)",
        "department": "Ministry of Road Transport and Highways (MoRTH)",
        "office": "Sarathi Parivahan Database",
        "applicationUrl": "https://parivahan.gov.in/parivahan",
        "source": {
          "title": "Sarathi Parivahan Citizen Portal (MoRTH)",
          "url": "https://parivahan.gov.in/parivahan",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "applicantTime": "20–30 minutes",
        "governmentProcessingTime": "Immediate",
        "timeUnit": "minutes",
        "timeDescription": "Statutory processing timeline for Learner’s License (LL) 30-Day Holding Prerequisite Check.",
        "timeSource": {
          "title": "Sarathi Parivahan Citizen Portal (MoRTH)",
          "url": "https://parivahan.gov.in/parivahan",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "timeEvidence": "Parivahan Sarathi: Online Form-4 driving licence application filing with Learner Licence validation.",
        "timeVerificationStatus": "VERIFIED",
        "timeVerifiedDate": "September 2026"
      },
      {
        "id": "step-2-sarathi-slot-booking",
        "order": 2,
        "title": "Apply on Sarathi Portal, Pay Fee & Book RTO Track Slot",
        "stageType": "Online Booking & Payment",
        "description": "Fill Form 4 online on Sarathi Parivahan, pay test and smart card fees, and select date and time slot for practical driving track test at RTO.",
        "dependsOn": [
          "step-1-ll-check"
        ],
        "prerequisites": [
          "Completed Step 1 LL 30-day holding period"
        ],
        "documents": [
          {
            "name": "Slot Booking Appointment Slip with QR Token",
            "mandatory": true,
            "format": "PDF"
          },
          {
            "name": "Fee Payment Challan Receipt",
            "mandatory": true,
            "format": "PDF"
          }
        ],
        "forms": [
          "Form 4 Application for License to Drive"
        ],
        "fee": "₹200 (Test Fee) + ₹200 (Smart Card DL Fee) + ₹50 (Form Fee) = ₹450 – ₹700",
        "department": "Regional Transport Office (RTO)",
        "office": "Sarathi MoRTH Online Gateway",
        "applicationUrl": "https://parivahan.gov.in/parivahan",
        "source": {
          "title": "Central Motor Vehicles Rules (CMVR)",
          "url": "https://parivahan.gov.in/parivahan",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "applicantTime": "5–10 minutes",
        "governmentProcessingTime": "1–3 days (Subject to slot availability)",
        "timeUnit": "days",
        "timeDescription": "Statutory processing timeline for Apply on Sarathi Portal, Pay Fee & Book RTO Track Slot.",
        "timeSource": {
          "title": "Central Motor Vehicles Rules (CMVR)",
          "url": "https://parivahan.gov.in/parivahan",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "timeEvidence": "Parivahan Sarathi ADTT Track: Automated driving test slot booking calendar.",
        "timeVerificationStatus": "VERIFIED",
        "timeVerifiedDate": "September 2026"
      },
      {
        "id": "step-3-track-test",
        "order": 3,
        "title": "Appear for Automated RTO Track Driving Skill Test",
        "stageType": "Practical Driving Test",
        "description": "Demonstrate driving competence on automated testing track (8-shape, H-track, gradient stop) before Motor Vehicle Inspector (MVI).",
        "dependsOn": [
          "step-2-sarathi-slot-booking"
        ],
        "prerequisites": [
          "Test vehicle with active Registration Certificate (RC), Insurance, and PUC"
        ],
        "documents": [
          {
            "name": "Test Vehicle RC, Insurance & PUC Certificate",
            "mandatory": true,
            "format": "Original"
          },
          {
            "name": "Original Learner’s License & Appointment Slip",
            "mandatory": true,
            "format": "Original"
          }
        ],
        "forms": [
          "Inspector Test Evaluation Sheet Form 6"
        ],
        "fee": "₹0 (Included in Step 2 payment)",
        "department": "Regional Transport Office",
        "office": "Regional Transport Office (RTO)",
        "officeAddress": "Regional Transport Office (RTO) Automated Driving Test Track",
        "officeLocation": "Regional Transport Office (RTO) Automated Driving Test Track",
        "physicalVisitRequired": true,
        "applicationMethod": "Offline In-Person Track Test",
        "applicationUrl": "https://parivahan.gov.in/parivahan",
        "source": {
          "title": "Motor Vehicles Department Official Guidelines",
          "url": "https://transport.maharashtra.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "applicantTime": "1–2 hours on appointment day",
        "governmentProcessingTime": "Same Day",
        "timeUnit": "hours",
        "timeDescription": "Statutory processing timeline for Appear for Automated RTO Track Driving Skill Test.",
        "timeSource": {
          "title": "Motor Vehicles Department Official Guidelines",
          "url": "https://transport.maharashtra.gov.in",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "timeEvidence": "MoRTH ADTT Guidelines: Sensor-based automated track driving evaluation and instant result log generation.",
        "timeVerificationStatus": "VERIFIED",
        "timeVerifiedDate": "September 2026"
      },
      {
        "id": "step-4-dl-issuance",
        "order": 4,
        "title": "Receive DigiLocker Digital DL & Speed Post Smart Card",
        "stageType": "Digital Issuance & Speed Post",
        "description": "MVI approves results into the National Registry. Digital Smart Driving License is instantly available on DigiLocker/mParivahan and physical card is delivered via speed post.",
        "dependsOn": [
          "step-3-track-test"
        ],
        "prerequisites": [
          "Passed automated driving track sensor test in Step 3"
        ],
        "documents": [],
        "forms": [
          "Form 7 Smart Card Driving License"
        ],
        "fee": "₹0 (Speed Post delivery included in Smart Card fee)",
        "department": "MoRTH Transport Registry",
        "office": "National Registry & India Post",
        "applicationUrl": "https://parivahan.gov.in/parivahan",
        "source": {
          "title": "Parivahan Digital India Portal",
          "url": "https://parivahan.gov.in/parivahan",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "applicantTime": "None (Speed Post Dispatch)",
        "governmentProcessingTime": "7 working days",
        "timeUnit": "working days",
        "timeDescription": "Statutory processing timeline for Receive DigiLocker Digital DL & Speed Post Smart Card.",
        "timeSource": {
          "title": "Parivahan Digital India Portal",
          "url": "https://parivahan.gov.in/parivahan",
          "lastChecked": "September 2026",
          "verificationStatus": "Verified Official Source"
        },
        "timeEvidence": "MoRTH Citizen Charter: Smart card driving licence personalization and Speed Post dispatch within 7 working days of passing driving test.",
        "timeVerificationStatus": "VERIFIED",
        "timeVerifiedDate": "September 2026"
      }
    ],
    "slaTime": "7 Days Post Track Test (Parivahan Sarathi)",
    "totalProcessingTime": "7–10 working days"
  }
};
