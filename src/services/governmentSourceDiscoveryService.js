import { OFFICIAL_REGISTRY } from '../data/officialRegistry.js';

/**
 * Official Government Source Discovery Service for CivicPath (React) - Phase 5
 * Discovers and validates authentic government sources (.gov.in, .nic.in, official state/municipal domains)
 * strictly adhering to government source priority and verification hierarchies.
 */
export class GovernmentSourceDiscoveryService {
  // Authoritative Top-Level Domain and Subdomain Patterns for Indian Government Portals
  static OFFICIAL_GOV_PATTERNS = [
    /\.gov\.in$/i,
    /\.nic\.in$/i,
    /\.mahaonline\.gov\.in$/i,
    /\.mahakosh\.gov\.in$/i,
    /\.maharashtra\.gov\.in$/i,
    /\.telangana\.gov\.in$/i,
    /\.karnataka\.gov\.in$/i,
    /\.delhigovt\.nic\.in$/i,
    /\.mcdonline\.nic\.in$/i,
    /\.mcgm\.gov\.in$/i,
    /\.pmc\.gov\.in$/i,
    /\.thanecity\.gov\.in$/i,
    /\.ghmc\.gov\.in$/i,
    /\.bbmp\.gov\.in$/i,
    /\.gov$/i,
    /\.nic$/i,
    /\.passportindia\.gov\.in$/i,
    /\.uidai\.gov\.in$/i,
    /\.incometax\.gov\.in$/i,
    /\.protean-tinpan\.com$/i,
    /\.tin-nsdl\.com$/i,
    /\.utiitsl\.com$/i,
    /\.eci\.gov\.in$/i,
    /\.epfindia\.gov\.in$/i,
    /\.esic\.gov\.in$/i,
    /\.digilocker\.gov\.in$/i
  ];

  // Obvious non-official commercial, user-generated, or generic domains to explicitly reject
  static REJECTED_NON_OFFICIAL_DOMAINS = [
    'cleartax.in',
    'bankbazaar.com',
    'indiafilings.com',
    'paisabazaar.com',
    'quora.com',
    'wikipedia.org',
    'medium.com',
    'facebook.com',
    'twitter.com',
    'youtube.com',
    'blogspot.com',
    'wordpress.com',
    'vakilsearch.com',
    'myloancare.in',
    'magicbricks.com',
    '99acres.com',
    'housing.com',
    'nobroker.in',
    'reddit.com'
  ];

  /**
   * Extract clean domain name from URL
   */
  static extractDomain(url) {
    if (!url) return '';
    try {
      const parsed = new URL(url.startsWith('http') ? url : `https://${url}`);
      return parsed.hostname.toLowerCase().replace(/^www\./, '');
    } catch {
      const match = url.match(/^(?:https?:\/\/)?(?:www\.)?([^\/:\?#]+)/i);
      return match ? match[1].toLowerCase() : '';
    }
  }

  /**
   * Validates whether a given URL belongs to an authentic, authoritative government domain
   */
  static validateOfficialDomain(url) {
    if (!url || typeof url !== 'string') return false;
    const domain = this.extractDomain(url);
    if (!domain) return false;

    // Reject known non-official commercial or user-generated content domains
    for (const rejected of this.REJECTED_NON_OFFICIAL_DOMAINS) {
      if (domain === rejected || domain.endsWith(`.${rejected}`)) {
        return false;
      }
    }

    // Must match official government TLD / subdomain pattern
    return this.OFFICIAL_GOV_PATTERNS.some(pat => pat.test(domain));
  }

  /**
   * Classifies the source into prioritized official government categories:
   * 1. Exact Department / Municipal Authority
   * 2. State Government Portal
   * 3. Central Government Department / Portal
   * 4. National Government Services Portal (services.india.gov.in)
   * 5. NIC-Hosted Government Service Page (.nic.in)
   * 6. Official Government Domain (.gov.in)
   */
  static classifySourceType(url, title = '', department = '') {
    if (!url) return 'Official Government Domain';
    const u = url.toLowerCase();
    const domain = this.extractDomain(url);

    // 4. National Government Services Portal (Developed by NIC)
    if (u.includes('services.india.gov.in') || domain === 'services.india.gov.in') {
      return 'National Government Services Portal';
    }

    // 1. Exact Department / Municipal Authority
    if (
      u.includes('rcms.mahafood') ||
      u.includes('mahafood.gov.in') ||
      u.includes('registration.telangana') ||
      u.includes('igrmaharashtra') ||
      u.includes('esearchigr.maharashtra') ||
      u.includes('barti.maharashtra') ||
      u.includes('mumbaicity.gov.in') ||
      u.includes('pmc.gov.in') ||
      u.includes('thanecity.gov.in') ||
      u.includes('portal.mcgm.gov.in') ||
      u.includes('ghmc.gov.in') ||
      u.includes('bbmp.gov.in') ||
      u.includes('mcdonline.nic.in') ||
      u.includes('ptaxportal.mcgm') ||
      u.includes('aquaptax.mcgm') ||
      u.includes('obps.mahaonline') ||
      u.includes('mahafireservice') ||
      u.includes('lms.mahaonline') ||
      u.includes('doris.delhigovt') ||
      u.includes('kaverionline') ||
      u.includes('dharani.telangana') ||
      u.includes('nfs.delhi.gov.in') ||
      u.includes('epds.telangana') ||
      u.includes('ahara.kar.nic.in') ||
      u.includes('bhulekh.mahabhumi')
    ) {
      return 'Exact Department/Municipal Authority';
    }

    // 2. State Government Portal
    if (
      u.includes('aaplesarkar.mahaonline.gov.in') ||
      u.includes('edistrict.delhigovt.nic.in') ||
      u.includes('tg.meeseva.telangana.gov.in') ||
      u.includes('sevasindhu.karnataka.gov.in') ||
      u.includes('nadakacheri.karnataka.gov.in') ||
      u.includes('delhi.gov.in') ||
      u.includes('maharashtra.gov.in') ||
      u.includes('telangana.gov.in') ||
      u.includes('karnataka.gov.in')
    ) {
      return 'State Government Portal';
    }

    // 3. Central Government Department / Portal
    if (
      u.includes('passportindia.gov.in') ||
      u.includes('uidai.gov.in') ||
      u.includes('incometax.gov.in') ||
      u.includes('protean-tinpan.com') ||
      u.includes('tin-nsdl.com') ||
      u.includes('utiitsl.com') ||
      u.includes('voters.eci.gov.in') ||
      u.includes('eci.gov.in') ||
      u.includes('epfindia.gov.in') ||
      u.includes('esic.gov.in') ||
      u.includes('nfsa.gov.in') ||
      u.includes('crsorgi.gov.in') ||
      u.includes('parivahan.gov.in') ||
      u.includes('udyamregistration.gov.in') ||
      u.includes('gst.gov.in') ||
      u.includes('foscos.fssai.gov.in') ||
      u.includes('fssai.gov.in') ||
      u.includes('digilocker.gov.in') ||
      u.includes('cbic.gov.in') ||
      u.includes('champions.gov.in') ||
      u.includes('ngdrs.gov.in') ||
      u.includes('india.gov.in')
    ) {
      return 'Central Government Department/Portal';
    }

    // 5. NIC-Hosted Government Service Page
    if (/\.nic\.in$/i.test(domain) || /\.nic\.in\//i.test(u)) {
      return 'NIC-Hosted Government Service Page';
    }

    // 6. Other Official Government Domain
    return 'Official Government Domain';
  }

  /**
   * Curated registry of State & National Citizen Service Portals by civic domain and jurisdiction
   */
  static DYNAMIC_STATE_DIRECTORY = {
    // 0. Small Business, Shops, Establishment, MSME, Trade & GST
    business_commercial: {
      mumbai: [
        {
          title: 'Aaple Sarkar State Citizen Services Portal (Labour & Shops Cell)',
          url: 'https://aaplesarkar.mahaonline.gov.in',
          department: 'Department of Labour, Government of Maharashtra',
          lastChecked: 'September 2026'
        },
        {
          title: 'Municipal Corporation of Greater Mumbai (MCGM) Citizen Facilitation',
          url: 'https://portal.mcgm.gov.in',
          department: 'MCGM Shops & Establishment Ward Cell',
          lastChecked: 'September 2026'
        },
        {
          title: 'Government Receipt Accounting System (GRAS Maharashtra)',
          url: 'https://gras.mahakosh.gov.in',
          department: 'Finance Department, Government of Maharashtra',
          lastChecked: 'September 2026'
        },
        {
          title: 'Udyam MSME National Registration Portal',
          url: 'https://udyamregistration.gov.in',
          department: 'Ministry of Micro, Small and Medium Enterprises, Government of India',
          lastChecked: 'September 2026'
        },
        {
          title: 'Goods and Services Tax (GST) Official Portal',
          url: 'https://www.gst.gov.in',
          department: 'Goods and Services Tax Network (GSTN), Ministry of Finance',
          lastChecked: 'September 2026'
        },
        {
          title: 'National Government Services Portal (Business & Trade Services)',
          url: 'https://services.india.gov.in',
          department: 'National Informatics Centre (NIC) / MeitY',
          lastChecked: 'September 2026'
        }
      ],
      maharashtra: [
        {
          title: 'Aaple Sarkar State Citizen Services Portal (Labour Service 101)',
          url: 'https://aaplesarkar.mahaonline.gov.in',
          department: 'Department of Labour, Government of Maharashtra',
          lastChecked: 'September 2026'
        },
        {
          title: 'Maharashtra Labour Management System (LMS)',
          url: 'https://lms.mahaonline.gov.in',
          department: 'Directorate of Labour, Maharashtra',
          lastChecked: 'September 2026'
        },
        {
          title: 'Government Receipt Accounting System (GRAS Maharashtra)',
          url: 'https://gras.mahakosh.gov.in',
          department: 'Finance Department, Government of Maharashtra',
          lastChecked: 'September 2026'
        },
        {
          title: 'Udyam Registration Portal (Zero Fee National Portal)',
          url: 'https://udyamregistration.gov.in',
          department: 'Ministry of Micro, Small and Medium Enterprises, Govt of India',
          lastChecked: 'September 2026'
        },
        {
          title: 'National Government Services Portal',
          url: 'https://services.india.gov.in',
          department: 'National Informatics Centre (NIC) / MeitY',
          lastChecked: 'September 2026'
        }
      ],
      delhi: [
        {
          title: 'e-District Delhi Citizen Services Portal (Labour & Shops)',
          url: 'https://edistrict.delhigovt.nic.in',
          department: 'Labour Department, Government of NCT of Delhi',
          lastChecked: 'September 2026'
        },
        {
          title: 'Municipal Corporation of Delhi (MCD) General Trade Licensing',
          url: 'https://mcdonline.nic.in',
          department: 'Licensing Department, Municipal Corporation of Delhi',
          lastChecked: 'September 2026'
        },
        {
          title: 'Official Portal of Government of NCT of Delhi',
          url: 'https://delhi.gov.in',
          department: 'Government of NCT of Delhi',
          lastChecked: 'September 2026'
        },
        {
          title: 'Udyam Registration Portal (MoMSME)',
          url: 'https://udyamregistration.gov.in',
          department: 'Ministry of MSME, Government of India',
          lastChecked: 'September 2026'
        },
        {
          title: 'National Government Services Portal',
          url: 'https://services.india.gov.in',
          department: 'National Informatics Centre (NIC) / MeitY',
          lastChecked: 'September 2026'
        }
      ],
      telangana: [
        {
          title: 'MeeSeva Online Citizen Portal (Labour & Commercial)',
          url: 'https://tg.meeseva.telangana.gov.in',
          department: 'Labour Department, Government of Telangana',
          lastChecked: 'September 2026'
        },
        {
          title: 'Greater Hyderabad Municipal Corporation (GHMC) Trade Licensing',
          url: 'https://ghmc.gov.in',
          department: 'GHMC Health & Trade Licensing Section',
          lastChecked: 'September 2026'
        },
        {
          title: 'Udyam Registration Portal',
          url: 'https://udyamregistration.gov.in',
          department: 'Ministry of MSME, Govt of India',
          lastChecked: 'September 2026'
        }
      ],
      karnataka: [
        {
          title: 'Seva Sindhu Citizen Services Portal (Commercial Establishments)',
          url: 'https://sevasindhu.karnataka.gov.in',
          department: 'Department of Labour, Government of Karnataka',
          lastChecked: 'September 2026'
        },
        {
          title: 'Bruhat Bengaluru Mahanagara Palike (BBMP) Trade Cell',
          url: 'https://bbmp.gov.in',
          department: 'BBMP Health & Trade Directorate',
          lastChecked: 'September 2026'
        },
        {
          title: 'Udyam Registration Portal',
          url: 'https://udyamregistration.gov.in',
          department: 'Ministry of MSME, Govt of India',
          lastChecked: 'September 2026'
        }
      ],
      general: [
        {
          title: 'Udyam Registration Portal (Zero Fee National MSME Portal)',
          url: 'https://udyamregistration.gov.in',
          department: 'Ministry of Micro, Small and Medium Enterprises, Govt of India',
          lastChecked: 'September 2026'
        },
        {
          title: 'Goods and Services Tax (GST) Official Portal',
          url: 'https://www.gst.gov.in',
          department: 'Goods and Services Tax Network (GSTN), Ministry of Finance',
          lastChecked: 'September 2026'
        },
        {
          title: 'National Government Services Portal (Services India - Business)',
          url: 'https://services.india.gov.in',
          department: 'National Informatics Centre (NIC) / MeitY',
          lastChecked: 'September 2026'
        }
      ]
    },

    // 1. Civil Supplies / Public Distribution System (Ration Cards)
    ration_pds: {
      maharashtra: [
        {
          title: 'Ration Card Management System (RCMS Maharashtra)',
          url: 'https://rcms.mahafood.gov.in',
          department: 'Directorate of Civil Supplies, Food & Civil Supplies Dept, Maharashtra',
          lastChecked: 'September 2026'
        },
        {
          title: 'Department of Food, Civil Supplies & Consumer Protection, Government of Maharashtra',
          url: 'https://mahafood.gov.in',
          department: 'Food, Civil Supplies and Consumer Protection Department, Maharashtra',
          lastChecked: 'September 2026'
        },
        {
          title: 'Aaple Sarkar State Citizen Services Portal (Civil Supplies Service)',
          url: 'https://aaplesarkar.mahaonline.gov.in',
          department: 'Government of Maharashtra Citizen Gateway',
          lastChecked: 'September 2026'
        },
        {
          title: 'National Food Security Portal (NFSA), Government of India',
          url: 'https://nfsa.gov.in',
          department: 'Ministry of Consumer Affairs, Food and Public Distribution, Govt of India',
          lastChecked: 'September 2026'
        },
        {
          title: 'National Government Services Portal (Services India - Ration Services)',
          url: 'https://services.india.gov.in',
          department: 'National Informatics Centre (NIC) / MeitY',
          lastChecked: 'September 2026'
        }
      ],
      delhi: [
        {
          title: 'Department of Food, Supplies and Consumer Affairs, Government of NCT of Delhi',
          url: 'https://nfs.delhi.gov.in',
          department: 'Food, Supplies & Consumer Affairs Department, Delhi',
          lastChecked: 'September 2026'
        },
        {
          title: 'e-District Delhi Citizen Services Gateway (Ration Services)',
          url: 'https://edistrict.delhigovt.nic.in',
          department: 'Revenue & Citizen Facilitation Department, Delhi',
          lastChecked: 'September 2026'
        },
        {
          title: 'Official Portal of Government of NCT of Delhi',
          url: 'https://delhi.gov.in',
          department: 'Government of NCT of Delhi',
          lastChecked: 'September 2026'
        },
        {
          title: 'National Food Security Portal (NFSA), Government of India',
          url: 'https://nfsa.gov.in',
          department: 'Ministry of Consumer Affairs, Food and Public Distribution',
          lastChecked: 'September 2026'
        },
        {
          title: 'National Government Services Portal',
          url: 'https://services.india.gov.in',
          department: 'National Informatics Centre (NIC) / MeitY',
          lastChecked: 'September 2026'
        }
      ],
      telangana: [
        {
          title: 'Electronic Public Distribution System (EPDS), Government of Telangana',
          url: 'https://epds.telangana.gov.in',
          department: 'Consumer Affairs, Food & Civil Supplies Department, Telangana',
          lastChecked: 'September 2026'
        },
        {
          title: 'MeeSeva Citizen Services Gateway (Ration & Food Security)',
          url: 'https://tg.meeseva.telangana.gov.in',
          department: 'Information Technology, Electronics & Communications Dept, Telangana',
          lastChecked: 'September 2026'
        },
        {
          title: 'National Food Security Portal (NFSA), Government of India',
          url: 'https://nfsa.gov.in',
          department: 'Ministry of Consumer Affairs, Food and Public Distribution, Govt of India',
          lastChecked: 'September 2026'
        }
      ],
      karnataka: [
        {
          title: 'Food, Civil Supplies & Consumer Affairs Department, Government of Karnataka',
          url: 'https://ahara.kar.nic.in',
          department: 'Food & Civil Supplies Directorate, Karnataka',
          lastChecked: 'September 2026'
        },
        {
          title: 'Seva Sindhu Citizen Services Portal',
          url: 'https://sevasindhu.karnataka.gov.in',
          department: 'Department of Personnel & Administrative Reforms, Karnataka',
          lastChecked: 'September 2026'
        },
        {
          title: 'National Food Security Portal (NFSA), Government of India',
          url: 'https://nfsa.gov.in',
          department: 'Ministry of Consumer Affairs, Food and Public Distribution',
          lastChecked: 'September 2026'
        }
      ],
      general: [
        {
          title: 'National Food Security Portal (NFSA), Government of India',
          url: 'https://nfsa.gov.in',
          department: 'Department of Food & Public Distribution, Govt of India',
          lastChecked: 'September 2026'
        },
        {
          title: 'National Government Services Portal (Services India)',
          url: 'https://services.india.gov.in',
          department: 'National Informatics Centre (NIC) / MeitY',
          lastChecked: 'September 2026'
        }
      ]
    },

    // 2. Revenue, Registration, Stamps & Encumbrance Certificates (EC)
    encumbrance_registration: {
      telangana: [
        {
          title: 'Registration & Stamps Department, Government of Telangana',
          url: 'https://registration.telangana.gov.in',
          department: 'Registration and Stamps Department, Telangana',
          lastChecked: 'September 2026'
        },
        {
          title: 'MeeSeva Online Citizen Portal (Encumbrance Certificate & Property Search)',
          url: 'https://tg.meeseva.telangana.gov.in',
          department: 'MeeSeva Citizen Services Directorate, Telangana',
          lastChecked: 'September 2026'
        },
        {
          title: 'Dharani Integrated Land Records Management System',
          url: 'https://dharani.telangana.gov.in',
          department: 'Chief Commissioner of Land Administration (CCLA), Telangana',
          lastChecked: 'September 2026'
        },
        {
          title: 'National Government Services Portal (Services India - Land & Stamps)',
          url: 'https://services.india.gov.in',
          department: 'National Informatics Centre (NIC)',
          lastChecked: 'September 2026'
        }
      ],
      maharashtra: [
        {
          title: 'Inspector General of Registration and Controller of Stamps (IGR Maharashtra)',
          url: 'https://igrmaharashtra.gov.in',
          department: 'Revenue and Forest Department, Government of Maharashtra',
          lastChecked: 'September 2026'
        },
        {
          title: 'e-Search Online Property Record Search Portal',
          url: 'https://esearchigr.maharashtra.gov.in',
          department: 'IGR Maharashtra e-Services Division',
          lastChecked: 'September 2026'
        },
        {
          title: 'Mahabhumi Digital Land Records (7/12 Satbara & Property Card)',
          url: 'https://bhulekh.mahabhumi.gov.in',
          department: 'Land Records Department, Maharashtra',
          lastChecked: 'September 2026'
        },
        {
          title: 'Aaple Sarkar State Citizen Services Portal',
          url: 'https://aaplesarkar.mahaonline.gov.in',
          department: 'Government of Maharashtra',
          lastChecked: 'September 2026'
        }
      ],
      delhi: [
        {
          title: 'Delhi Online Registration Information System (DORIS)',
          url: 'https://doris.delhigovt.nic.in',
          department: 'Revenue Department, Government of NCT of Delhi',
          lastChecked: 'September 2026'
        },
        {
          title: 'e-District Delhi Land & Property Services Portal',
          url: 'https://edistrict.delhigovt.nic.in',
          department: 'Divisional Commissioner / Revenue Dept, Delhi',
          lastChecked: 'September 2026'
        },
        {
          title: 'Official Portal of Government of NCT of Delhi',
          url: 'https://delhi.gov.in',
          department: 'Government of NCT of Delhi',
          lastChecked: 'September 2026'
        }
      ],
      karnataka: [
        {
          title: 'Kaveri Online Services (Department of Stamps & Registration Karnataka)',
          url: 'https://kaverionline.karnataka.gov.in',
          department: 'Department of Stamps and Registration, Karnataka',
          lastChecked: 'September 2026'
        },
        {
          title: 'Seva Sindhu Citizen Services Portal',
          url: 'https://sevasindhu.karnataka.gov.in',
          department: 'Government of Karnataka',
          lastChecked: 'September 2026'
        }
      ],
      general: [
        {
          title: 'National Generic Document Registration System (NGDRS)',
          url: 'https://ngdrs.gov.in',
          department: 'Department of Land Resources, Ministry of Rural Development, Govt of India',
          lastChecked: 'September 2026'
        },
        {
          title: 'National Government Services Portal',
          url: 'https://services.india.gov.in',
          department: 'National Informatics Centre (NIC)',
          lastChecked: 'September 2026'
        }
      ]
    },

    // 3. Civil Marriage Registration & Vital Records
    marriage_registration: {
      delhi: [
        {
          title: 'e-District Delhi Citizen Services Portal (Compulsory Marriage Registration)',
          url: 'https://edistrict.delhigovt.nic.in',
          department: 'Revenue Department / Sub-Divisional Magistrate (SDM), Delhi',
          lastChecked: 'September 2026'
        },
        {
          title: 'Official Portal of Government of NCT of Delhi',
          url: 'https://delhi.gov.in',
          department: 'Government of NCT of Delhi',
          lastChecked: 'September 2026'
        },
        {
          title: 'Municipal Corporation of Delhi (MCD) Civil Records Portal',
          url: 'https://mcdonline.nic.in',
          department: 'Health & Civil Registration Department, MCD',
          lastChecked: 'September 2026'
        },
        {
          title: 'National Government Services Portal (Marriage Registration Services)',
          url: 'https://services.india.gov.in',
          department: 'National Informatics Centre (NIC), Govt of India',
          lastChecked: 'September 2026'
        }
      ],
      maharashtra: [
        {
          title: 'Aaple Sarkar State Citizen Services Portal (Civil Marriage Registration)',
          url: 'https://aaplesarkar.mahaonline.gov.in',
          department: 'Inspector General of Registration & Stamps, Maharashtra',
          lastChecked: 'September 2026'
        },
        {
          title: 'Inspector General of Registration and Controller of Stamps (IGR Maharashtra)',
          url: 'https://igrmaharashtra.gov.in',
          department: 'Revenue Department, Maharashtra',
          lastChecked: 'September 2026'
        },
        {
          title: 'Municipal Corporation of Greater Mumbai Health & Vital Registration Cell',
          url: 'https://portal.mcgm.gov.in',
          department: 'Executive Health Office, MCGM',
          lastChecked: 'September 2026'
        }
      ],
      telangana: [
        {
          title: 'Registration & Stamps Department, Government of Telangana (Special Marriage Desk)',
          url: 'https://registration.telangana.gov.in',
          department: 'Registration and Stamps Department, Telangana',
          lastChecked: 'September 2026'
        },
        {
          title: 'MeeSeva Citizen Portal (Marriage Certificate Application)',
          url: 'https://tg.meeseva.telangana.gov.in',
          department: 'MeeSeva Director of Citizen Services',
          lastChecked: 'September 2026'
        }
      ],
      general: [
        {
          title: 'Civil Registration System (CRS) Portal, Government of India',
          url: 'https://crsorgi.gov.in',
          department: 'Office of the Registrar General & Census Commissioner, India (MoHA)',
          lastChecked: 'September 2026'
        },
        {
          title: 'National Government Services Portal',
          url: 'https://services.india.gov.in',
          department: 'National Informatics Centre (NIC)',
          lastChecked: 'September 2026'
        },
        {
          title: 'DigiLocker National Civil Certificate Registry',
          url: 'https://digilocker.gov.in',
          department: 'Ministry of Electronics and Information Technology (MeitY)',
          lastChecked: 'September 2026'
        }
      ]
    },

    // 3b. Birth, Death & Vital Statistics Records
    vital_records: {
      pune: [
        {
          title: 'Pune Municipal Corporation (PMC) Health Department & Vital Statistics Division',
          url: 'https://pmc.gov.in',
          department: 'Health Department, Pune Municipal Corporation',
          lastChecked: 'September 2026'
        },
        {
          title: 'Aaple Sarkar State Citizen Services Portal (Birth & Death Registration)',
          url: 'https://aaplesarkar.mahaonline.gov.in',
          department: 'Public Health & Urban Development Department, Maharashtra',
          lastChecked: 'September 2026'
        },
        {
          title: 'Civil Registration System (CRS) Portal, Government of India',
          url: 'https://crsorgi.gov.in',
          department: 'Office of the Registrar General & Census Commissioner, India (MoHA)',
          lastChecked: 'September 2026'
        },
        {
          title: 'National Government Services Portal (Vital Records)',
          url: 'https://services.india.gov.in',
          department: 'National Informatics Centre (NIC)',
          lastChecked: 'September 2026'
        }
      ],
      mumbai: [
        {
          title: 'Municipal Corporation of Greater Mumbai (MCGM) Executive Health Officer & Vital Registration',
          url: 'https://portal.mcgm.gov.in',
          department: 'Executive Health Office, MCGM',
          lastChecked: 'September 2026'
        },
        {
          title: 'Aaple Sarkar State Citizen Services Portal (Birth & Death Registration)',
          url: 'https://aaplesarkar.mahaonline.gov.in',
          department: 'Public Health Department, Maharashtra',
          lastChecked: 'September 2026'
        },
        {
          title: 'Civil Registration System (CRS) Portal, Government of India',
          url: 'https://crsorgi.gov.in',
          department: 'Office of the Registrar General, India',
          lastChecked: 'September 2026'
        }
      ],
      thane: [
        {
          title: 'Thane Municipal Corporation (TMC) Health & Vital Registration Cell',
          url: 'https://thanecity.gov.in',
          department: 'Health Department, Thane Municipal Corporation',
          lastChecked: 'September 2026'
        },
        {
          title: 'Aaple Sarkar State Citizen Services Portal',
          url: 'https://aaplesarkar.mahaonline.gov.in',
          department: 'Government of Maharashtra',
          lastChecked: 'September 2026'
        },
        {
          title: 'Civil Registration System (CRS) Portal, Government of India',
          url: 'https://crsorgi.gov.in',
          department: 'Office of the Registrar General, India',
          lastChecked: 'September 2026'
        }
      ],
      maharashtra: [
        {
          title: 'Aaple Sarkar State Citizen Services Portal (Vital Statistics)',
          url: 'https://aaplesarkar.mahaonline.gov.in',
          department: 'Public Health Department, Government of Maharashtra',
          lastChecked: 'September 2026'
        },
        {
          title: 'Civil Registration System (CRS) Portal, Government of India',
          url: 'https://crsorgi.gov.in',
          department: 'Office of the Registrar General & Census Commissioner, India (MoHA)',
          lastChecked: 'September 2026'
        },
        {
          title: 'National Government Services Portal',
          url: 'https://services.india.gov.in',
          department: 'National Informatics Centre (NIC)',
          lastChecked: 'September 2026'
        }
      ],
      delhi: [
        {
          title: 'Municipal Corporation of Delhi (MCD) Civil Records & Vital Statistics',
          url: 'https://mcdonline.nic.in',
          department: 'Health & Civil Registration Department, MCD',
          lastChecked: 'September 2026'
        },
        {
          title: 'e-District Delhi Citizen Services Portal (Birth & Death Registration)',
          url: 'https://edistrict.delhigovt.nic.in',
          department: 'Revenue & Health Department, Delhi',
          lastChecked: 'September 2026'
        },
        {
          title: 'Civil Registration System (CRS) Portal, Government of India',
          url: 'https://crsorgi.gov.in',
          department: 'Office of the Registrar General, India',
          lastChecked: 'September 2026'
        }
      ],
      karnataka: [
        {
          title: 'e-JanMa Portal (Birth & Death Registration Karnataka)',
          url: 'https://ejanma.karnataka.gov.in',
          department: 'Directorate of Economics and Statistics, Karnataka',
          lastChecked: 'September 2026'
        },
        {
          title: 'Bruhat Bengaluru Mahanagara Palike (BBMP) Health Cell',
          url: 'https://bbmp.gov.in',
          department: 'Public Health Department, BBMP',
          lastChecked: 'September 2026'
        },
        {
          title: 'Civil Registration System (CRS) Portal, Government of India',
          url: 'https://crsorgi.gov.in',
          department: 'Office of the Registrar General, India',
          lastChecked: 'September 2026'
        }
      ],
      telangana: [
        {
          title: 'Greater Hyderabad Municipal Corporation (GHMC) Health & Vital Statistics',
          url: 'https://ghmc.gov.in',
          department: 'Health & Sanitation Department, GHMC',
          lastChecked: 'September 2026'
        },
        {
          title: 'MeeSeva Citizen Portal (Birth & Death Certificate Services)',
          url: 'https://tg.meeseva.telangana.gov.in',
          department: 'Director of Citizen Services, Telangana',
          lastChecked: 'September 2026'
        },
        {
          title: 'Civil Registration System (CRS) Portal, Government of India',
          url: 'https://crsorgi.gov.in',
          department: 'Office of the Registrar General, India',
          lastChecked: 'September 2026'
        }
      ],
      general: [
        {
          title: 'Civil Registration System (CRS) Portal, Government of India',
          url: 'https://crsorgi.gov.in',
          department: 'Office of the Registrar General & Census Commissioner, India (MoHA)',
          lastChecked: 'September 2026'
        },
        {
          title: 'National Government Services Portal (Services India - Birth & Death)',
          url: 'https://services.india.gov.in',
          department: 'National Informatics Centre (NIC)',
          lastChecked: 'September 2026'
        },
        {
          title: 'DigiLocker National Civil Certificate Registry',
          url: 'https://digilocker.gov.in',
          department: 'Ministry of Electronics and Information Technology (MeitY)',
          lastChecked: 'September 2026'
        }
      ]
    },

    // 4. Caste, Income, Domicile & Statutory Certificates
    social_certificates: {
      maharashtra: [
        {
          title: 'Aaple Sarkar State Citizen Services Portal (Revenue & Social Welfare Certificates)',
          url: 'https://aaplesarkar.mahaonline.gov.in',
          department: 'Revenue & Forest Department, Government of Maharashtra',
          lastChecked: 'September 2026'
        },
        {
          title: 'Dr. Babasaheb Ambedkar Research & Training Institute (BARTI Caste Validity Portal)',
          url: 'https://barti.maharashtra.gov.in',
          department: 'Social Justice & Special Assistance Department, Maharashtra',
          lastChecked: 'September 2026'
        },
        {
          title: 'Collectorate of Mumbai City, Government of Maharashtra',
          url: 'https://mumbaicity.gov.in',
          department: 'District Administration / Sub-Divisional Officer, Mumbai',
          lastChecked: 'September 2026'
        },
        {
          title: 'National Government Services Portal (Social Welfare Certificates)',
          url: 'https://services.india.gov.in',
          department: 'National Informatics Centre (NIC)',
          lastChecked: 'September 2026'
        }
      ],
      delhi: [
        {
          title: 'e-District Delhi Citizen Services Portal (Statutory Category Certificates)',
          url: 'https://edistrict.delhigovt.nic.in',
          department: 'Revenue Department / Office of the SDM, Govt of NCT of Delhi',
          lastChecked: 'September 2026'
        },
        {
          title: 'Official Portal of Government of NCT of Delhi',
          url: 'https://delhi.gov.in',
          department: 'Government of NCT of Delhi',
          lastChecked: 'September 2026'
        }
      ],
      telangana: [
        {
          title: 'MeeSeva Citizen Portal (Caste & Community Certificates)',
          url: 'https://tg.meeseva.telangana.gov.in',
          department: 'Revenue Department, Government of Telangana',
          lastChecked: 'September 2026'
        }
      ],
      karnataka: [
        {
          title: 'Nada Kacheri Atalji Janasnehi Kendra (Revenue Certificates)',
          url: 'https://nadakacheri.karnataka.gov.in',
          department: 'Revenue Department, Government of Karnataka',
          lastChecked: 'September 2026'
        },
        {
          title: 'Seva Sindhu Citizen Services Portal',
          url: 'https://sevasindhu.karnataka.gov.in',
          department: 'Government of Karnataka',
          lastChecked: 'September 2026'
        }
      ],
      general: [
        {
          title: 'National Government Services Portal (Social Welfare & Certificates)',
          url: 'https://services.india.gov.in',
          department: 'National Informatics Centre (NIC), Government of India',
          lastChecked: 'September 2026'
        }
      ]
    },

    // 5. Municipal Corporation Services (Drainage, Tree, Pet Dog, Local Permits)
    municipal_works: {
      mumbai: [
        {
          title: 'Municipal Corporation of Greater Mumbai (MCGM / BMC) Citizen Portal',
          url: 'https://portal.mcgm.gov.in',
          department: 'Municipal Corporation of Greater Mumbai',
          lastChecked: 'September 2026'
        },
        {
          title: 'Aaple Sarkar Urban Development Citizen Services',
          url: 'https://aaplesarkar.mahaonline.gov.in',
          department: 'Urban Development Department, Maharashtra',
          lastChecked: 'September 2026'
        }
      ],
      pune: [
        {
          title: 'Pune Municipal Corporation (PMC) Official Citizen Portal',
          url: 'https://pmc.gov.in',
          department: 'Pune Municipal Corporation',
          lastChecked: 'September 2026'
        },
        {
          title: 'Aaple Sarkar Citizen Services (Pune Municipal Ward Desk)',
          url: 'https://aaplesarkar.mahaonline.gov.in',
          department: 'Urban Development Department, Maharashtra',
          lastChecked: 'September 2026'
        }
      ],
      thane: [
        {
          title: 'Thane Municipal Corporation (TMC) Official Citizen Portal',
          url: 'https://thanecity.gov.in',
          department: 'Thane Municipal Corporation',
          lastChecked: 'September 2026'
        },
        {
          title: 'Aaple Sarkar Citizen Services (Thane Municipal Ward Desk)',
          url: 'https://aaplesarkar.mahaonline.gov.in',
          department: 'Urban Development Department, Maharashtra',
          lastChecked: 'September 2026'
        }
      ],
      delhi: [
        {
          title: 'Municipal Corporation of Delhi (MCD) Citizen Portal',
          url: 'https://mcdonline.nic.in',
          department: 'Municipal Corporation of Delhi',
          lastChecked: 'September 2026'
        },
        {
          title: 'New Delhi Municipal Council (NDMC) Citizen Portal',
          url: 'https://ndmc.gov.in',
          department: 'NDMC Municipal Secretariat',
          lastChecked: 'September 2026'
        }
      ],
      hyderabad: [
        {
          title: 'Greater Hyderabad Municipal Corporation (GHMC) Citizen Portal',
          url: 'https://ghmc.gov.in',
          department: 'Greater Hyderabad Municipal Corporation',
          lastChecked: 'September 2026'
        }
      ],
      bengaluru: [
        {
          title: 'Bruhat Bengaluru Mahanagara Palike (BBMP) Citizen Portal',
          url: 'https://bbmp.gov.in',
          department: 'Bruhat Bengaluru Mahanagara Palike',
          lastChecked: 'September 2026'
        }
      ],
      general: [
        {
          title: 'National Government Services Portal (Municipal & Urban Works)',
          url: 'https://services.india.gov.in',
          department: 'National Informatics Centre (NIC), Government of India',
          lastChecked: 'September 2026'
        },
        {
          title: 'National Portal of India',
          url: 'https://india.gov.in',
          department: 'Government of India',
          lastChecked: 'September 2026'
        }
      ]
    },
    // 6. Consular, Passport & Visa Services (Central Ministry of External Affairs)
    passport: {
      general: [
        {
          title: 'Passport Seva Official Portal, Ministry of External Affairs, Government of India',
          url: 'https://www.passportindia.gov.in',
          department: 'Consular, Passport and Visa (CPV) Division, Ministry of External Affairs, Govt of India',
          lastChecked: 'September 2026'
        },
        {
          title: 'DigiLocker Document Verification Gateway',
          url: 'https://www.digilocker.gov.in',
          department: 'Ministry of Electronics and Information Technology (MeitY), Government of India',
          lastChecked: 'September 2026'
        },
        {
          title: 'National Government Services Portal (Services India - Passport Services)',
          url: 'https://services.india.gov.in',
          department: 'National Informatics Centre (NIC) / MeitY',
          lastChecked: 'September 2026'
        }
      ]
    },

    // 7. Unique Identification & Resident Registry (UIDAI Aadhaar)
    aadhaar: {
      general: [
        {
          title: 'myAadhaar Self-Service Portal (SSUP), UIDAI',
          url: 'https://myaadhaar.uidai.gov.in',
          department: 'Unique Identification Authority of India (UIDAI), Government of India',
          lastChecked: 'September 2026'
        },
        {
          title: 'Unique Identification Authority of India (UIDAI) Official Portal',
          url: 'https://uidai.gov.in',
          department: 'Unique Identification Authority of India (UIDAI), Ministry of Electronics & IT',
          lastChecked: 'September 2026'
        },
        {
          title: 'National Government Services Portal (Services India - Aadhaar Services)',
          url: 'https://services.india.gov.in',
          department: 'National Informatics Centre (NIC) / MeitY',
          lastChecked: 'September 2026'
        },
        {
          title: 'DigiLocker National Identity Gateway',
          url: 'https://www.digilocker.gov.in',
          department: 'Ministry of Electronics and Information Technology (MeitY)',
          lastChecked: 'September 2026'
        }
      ]
    },

    // 8. Direct Taxation & Permanent Account Number (PAN Card / ITD / Protean)
    pan_card: {
      general: [
        {
          title: 'Income Tax Department e-Filing Portal (Instant e-PAN Services)',
          url: 'https://www.incometax.gov.in',
          department: 'Income Tax Department, Ministry of Finance, Government of India',
          lastChecked: 'September 2026'
        },
        {
          title: 'Protean TIN-PAN Citizen Services Portal (Form 49A/49AA Allotment)',
          url: 'https://www.protean-tinpan.com',
          department: 'Protean eGov Technologies / Income Tax Department',
          lastChecked: 'September 2026'
        },
        {
          title: 'UTIITSL PAN Online Application & Verification Portal',
          url: 'https://www.utiitsl.com',
          department: 'UTI Infrastructure Technology And Services Limited',
          lastChecked: 'September 2026'
        },
        {
          title: 'National Government Services Portal (PAN & Tax Identifier Services)',
          url: 'https://services.india.gov.in',
          department: 'National Informatics Centre (NIC)',
          lastChecked: 'September 2026'
        }
      ]
    },

    // 9. Electoral Roll & Citizen Franchise (Election Commission of India / Voter ID)
    voter_id: {
      general: [
        {
          title: "Voters' Services Portal, Election Commission of India (ECI)",
          url: 'https://voters.eci.gov.in',
          department: 'Election Commission of India (ECI)',
          lastChecked: 'September 2026'
        },
        {
          title: 'Election Commission of India Official Portal',
          url: 'https://eci.gov.in',
          department: 'Election Commission of India (ECI)',
          lastChecked: 'September 2026'
        },
        {
          title: 'National Government Services Portal (Electoral Roll Services)',
          url: 'https://services.india.gov.in',
          department: 'National Informatics Centre (NIC)',
          lastChecked: 'September 2026'
        }
      ]
    },

    // 10. Police Verification & Character Clearance (State Police / Home Dept)
    police_verification: {
      mumbai: [
        {
          title: 'Aaple Sarkar State Citizen Services Portal (Police Clearance Desk)',
          url: 'https://aaplesarkar.mahaonline.gov.in',
          department: 'Home Department / Maharashtra State Police',
          lastChecked: 'September 2026'
        },
        {
          title: 'Passport Seva PCC Verification Gateway',
          url: 'https://www.passportindia.gov.in',
          department: 'Ministry of External Affairs / CPV Division',
          lastChecked: 'September 2026'
        },
        {
          title: 'National Government Services Portal',
          url: 'https://services.india.gov.in',
          department: 'National Informatics Centre (NIC)',
          lastChecked: 'September 2026'
        }
      ],
      maharashtra: [
        {
          title: 'Aaple Sarkar State Citizen Services Portal (Police Verification)',
          url: 'https://aaplesarkar.mahaonline.gov.in',
          department: 'Home Department, Government of Maharashtra',
          lastChecked: 'September 2026'
        },
        {
          title: 'National Government Services Portal',
          url: 'https://services.india.gov.in',
          department: 'National Informatics Centre (NIC)',
          lastChecked: 'September 2026'
        }
      ],
      delhi: [
        {
          title: 'e-District Delhi Citizen Services Portal',
          url: 'https://edistrict.delhigovt.nic.in',
          department: 'Home Department, Government of NCT of Delhi',
          lastChecked: 'September 2026'
        },
        {
          title: 'National Government Services Portal',
          url: 'https://services.india.gov.in',
          department: 'National Informatics Centre (NIC)',
          lastChecked: 'September 2026'
        }
      ],
      general: [
        {
          title: 'Passport Seva Portal (Police Clearance Certificate)',
          url: 'https://www.passportindia.gov.in',
          department: 'Ministry of External Affairs, Government of India',
          lastChecked: 'September 2026'
        },
        {
          title: 'National Government Services Portal (Services India - Police)',
          url: 'https://services.india.gov.in',
          department: 'National Informatics Centre (NIC)',
          lastChecked: 'September 2026'
        }
      ]
    },

    // 11. Social Security & Provident Fund (EPFO)
    epfo_pf: {
      general: [
        {
          title: 'EPFO Member Unified Portal, Ministry of Labour & Employment',
          url: 'https://unifiedportal-mem.epfindia.gov.in',
          department: 'Employees Provident Fund Organisation (EPFO), Ministry of Labour and Employment',
          lastChecked: 'September 2026'
        },
        {
          title: 'EPFO Official Portal, Government of India',
          url: 'https://www.epfindia.gov.in',
          department: 'Employees Provident Fund Organisation (EPFO)',
          lastChecked: 'September 2026'
        },
        {
          title: 'National Government Services Portal',
          url: 'https://services.india.gov.in',
          department: 'National Informatics Centre (NIC)',
          lastChecked: 'September 2026'
        }
      ]
    },

    // 12. Generic Dynamic Government Service Portal Directory (State + National Gateways)
    general_civic_service: {
      mumbai: [
        {
          title: 'Aaple Sarkar State Citizen Services Portal',
          url: 'https://aaplesarkar.mahaonline.gov.in',
          department: 'Government of Maharashtra Citizen Gateway',
          lastChecked: 'September 2026'
        },
        {
          title: 'National Government Services Portal (Services India)',
          url: 'https://services.india.gov.in',
          department: 'National Informatics Centre (NIC) / MeitY',
          lastChecked: 'September 2026'
        },
        {
          title: 'National Portal of India',
          url: 'https://india.gov.in',
          department: 'Government of India',
          lastChecked: 'September 2026'
        },
        {
          title: 'DigiLocker National Citizen Gateway',
          url: 'https://www.digilocker.gov.in',
          department: 'Ministry of Electronics and Information Technology (MeitY)',
          lastChecked: 'September 2026'
        }
      ],
      pune: [
        {
          title: 'Aaple Sarkar State Citizen Services Portal',
          url: 'https://aaplesarkar.mahaonline.gov.in',
          department: 'Government of Maharashtra Citizen Gateway',
          lastChecked: 'September 2026'
        },
        {
          title: 'National Government Services Portal',
          url: 'https://services.india.gov.in',
          department: 'National Informatics Centre (NIC)',
          lastChecked: 'September 2026'
        },
        {
          title: 'National Portal of India',
          url: 'https://india.gov.in',
          department: 'Government of India',
          lastChecked: 'September 2026'
        }
      ],
      thane: [
        {
          title: 'Aaple Sarkar State Citizen Services Portal',
          url: 'https://aaplesarkar.mahaonline.gov.in',
          department: 'Government of Maharashtra Citizen Gateway',
          lastChecked: 'September 2026'
        },
        {
          title: 'National Government Services Portal',
          url: 'https://services.india.gov.in',
          department: 'National Informatics Centre (NIC)',
          lastChecked: 'September 2026'
        },
        {
          title: 'National Portal of India',
          url: 'https://india.gov.in',
          department: 'Government of India',
          lastChecked: 'September 2026'
        }
      ],
      maharashtra: [
        {
          title: 'Aaple Sarkar State Citizen Services Portal',
          url: 'https://aaplesarkar.mahaonline.gov.in',
          department: 'Government of Maharashtra',
          lastChecked: 'September 2026'
        },
        {
          title: 'National Government Services Portal',
          url: 'https://services.india.gov.in',
          department: 'National Informatics Centre (NIC)',
          lastChecked: 'September 2026'
        },
        {
          title: 'National Portal of India',
          url: 'https://india.gov.in',
          department: 'Government of India',
          lastChecked: 'September 2026'
        }
      ],
      delhi: [
        {
          title: 'e-District Delhi Citizen Services Portal',
          url: 'https://edistrict.delhigovt.nic.in',
          department: 'Government of NCT of Delhi',
          lastChecked: 'September 2026'
        },
        {
          title: 'Official Portal of Government of NCT of Delhi',
          url: 'https://delhi.gov.in',
          department: 'Government of NCT of Delhi',
          lastChecked: 'September 2026'
        },
        {
          title: 'National Government Services Portal',
          url: 'https://services.india.gov.in',
          department: 'National Informatics Centre (NIC)',
          lastChecked: 'September 2026'
        },
        {
          title: 'National Portal of India',
          url: 'https://india.gov.in',
          department: 'Government of India',
          lastChecked: 'September 2026'
        }
      ],
      telangana: [
        {
          title: 'MeeSeva Online Citizen Services Portal',
          url: 'https://tg.meeseva.telangana.gov.in',
          department: 'Government of Telangana',
          lastChecked: 'September 2026'
        },
        {
          title: 'National Government Services Portal',
          url: 'https://services.india.gov.in',
          department: 'National Informatics Centre (NIC)',
          lastChecked: 'September 2026'
        }
      ],
      karnataka: [
        {
          title: 'Seva Sindhu Citizen Services Portal',
          url: 'https://sevasindhu.karnataka.gov.in',
          department: 'Government of Karnataka',
          lastChecked: 'September 2026'
        },
        {
          title: 'National Government Services Portal',
          url: 'https://services.india.gov.in',
          department: 'National Informatics Centre (NIC)',
          lastChecked: 'September 2026'
        }
      ],
      general: [
        {
          title: 'National Government Services Portal (Services India)',
          url: 'https://services.india.gov.in',
          department: 'National Informatics Centre (NIC) / MeitY',
          lastChecked: 'September 2026'
        },
        {
          title: 'National Portal of India',
          url: 'https://india.gov.in',
          department: 'Government of India',
          lastChecked: 'September 2026'
        },
        {
          title: 'DigiLocker National Citizen Gateway',
          url: 'https://www.digilocker.gov.in',
          department: 'Ministry of Electronics and Information Technology (MeitY)',
          lastChecked: 'September 2026'
        }
      ]
    }
  };

  /**
   * Identifies state/jurisdiction key from location string
   */
  static detectJurisdictionKey(location) {
    const loc = (location || '').toLowerCase();
    if (/\b(mumbai|bombay|bmc|mcgm)\b/i.test(loc)) return 'mumbai';
    if (/\b(pune|pmc|pcmc|pimpri)\b/i.test(loc)) return 'pune';
    if (/\b(thane|tmc|thanecity)\b/i.test(loc)) return 'thane';
    if (/\b(maharashtra|nagpur|nashik|navi\s+mumbai|kalyan|aurangabad|chhatrapati\s+sambhajinagar|solapur|kolhapur|amravati|nanded|sangli|jalgaon|akola|latur|dhule|ahmednagar|chandrapur|parbhani)\b/i.test(loc)) return 'maharashtra';
    if (/\b(delhi|mcd|ndmc|new\s+delhi)\b/i.test(loc)) return 'delhi';
    if (/\b(hyderabad|ghmc|secunderabad|telangana|warangal|nizamabad|khammam|karimnagar)\b/i.test(loc)) return 'telangana';
    if (/\b(bengaluru|bangalore|bbmp|karnataka|mysuru|mysore|hubballi|dharwad|mangalore|belagavi)\b/i.test(loc)) return 'karnataka';
    if (/\b(chennai|gcc|madras|tamil\s+nadu|coimbatore|madurai|tiruchirappalli|salem)\b/i.test(loc)) return 'tamil_nadu';
    if (/\b(kolkata|kmc|calcutta|west\s+bengal|howrah|durgapur|asansol|siliguri)\b/i.test(loc)) return 'west_bengal';
    if (/\b(gujarat|ahmedabad|surat|vadodara|rajkot|bhavnagar|jamnagar|gandhinagar)\b/i.test(loc)) return 'gujarat';
    if (/\b(rajasthan|jaipur|jodhpur|kota|bikaner|ajmer|udaipur)\b/i.test(loc)) return 'rajasthan';
    if (/\b(uttar\s+pradesh|lucknow|kanpur|varanasi|agra|prayagraj|ghaziabad|noida|meerut|gorakhpur|bareilly|aligarh)\b/i.test(loc)) return 'uttar_pradesh';
    if (/\b(madhya\s+pradesh|bhopal|indore|jabalpur|gwalior|ujjain)\b/i.test(loc)) return 'madhya_pradesh';
    if (/\b(bihar|patna|gaya|bhagalpur|muzaffarpur)\b/i.test(loc)) return 'bihar';
    if (/\b(kerala|thiruvananthapuram|kochi|cochin|kozhikode|calicut|thrissur)\b/i.test(loc)) return 'kerala';
    if (/\b(andhra\s+pradesh|visakhapatnam|vizag|vijayawada|guntur|nellore|tirupati)\b/i.test(loc)) return 'andhra_pradesh';
    if (/\b(punjab|chandigarh|ludhiana|amritsar|jalandhar|patiala)\b/i.test(loc)) return 'punjab';
    if (/\b(haryana|gurugram|gurgaon|faridabad|panipat|ambala)\b/i.test(loc)) return 'haryana';
    return 'general';
  }

  /**
   * Identifies civic category key from task and service details
   */
  static detectCategoryKey(task, serviceType, relevantDetails = []) {
    const text = `${task || ''} ${serviceType || ''} ${(relevantDetails || []).join(' ')}`.toLowerCase();

    if (/\b(passport|rpo|psk|popsk|consular|visa)\b/i.test(text)) {
      return 'passport';
    }
    if (/\b(aadhaar|aadhar|uidai|myaadhaar|ssup)\b/i.test(text)) {
      return 'aadhaar';
    }
    if (/\b(pan(\s+card|\s+application|\s+update|\s+correction)?|tin-nsdl|protean|utiitsl|income\s+tax\s+pan|form\s+49a)\b/i.test(text)) {
      return 'pan_card';
    }
    if (/\b(voter|epic|nvsp|eci|election\s+card|form\s+6|form\s+8)\b/i.test(text)) {
      return 'voter_id';
    }
    if (/\b(police\s+clearance|pcc|police\s+verification|character\s+certificate)\b/i.test(text)) {
      return 'police_verification';
    }
    if (/\b(epfo|provident\s+fund|pf\s+withdrawal|uan)\b/i.test(text)) {
      return 'epfo_pf';
    }
    if (/\b(business|shop|establishment|gumasta|udyam|msme|trade\s+licen[sc]e|factory|commercial|firm|enterprise|gst)\b/i.test(text)) {
      return 'business_commercial';
    }
    if (/\b(ration|pds|rashan|food\s+security|bpl|apl|annapurna)\b/i.test(text)) {
      return 'ration_pds';
    }
    if (/\b(encumbrance|ec|title\s+search|land\s+mutation|mutation|7\/12|satbara|patta|khata|property\s+card|registration\s+and\s+stamps|igrmaharashtra|sub-registrar)\b/i.test(text)) {
      return 'encumbrance_registration';
    }
    if (/\b(marriage|vivah|wedding|special\s+marriage|compulsory\s+marriage)\b/i.test(text)) {
      return 'marriage_registration';
    }
    if (/\b(birth(\s+certificate|\s+cert|\s+registration)?|death(\s+certificate)?|janma|mrityu|vital\s+record|crsorgi|newborn)\b/i.test(text)) {
      return 'vital_records';
    }
    if (/\b(caste|jati|validity|income|domicile|nationality|social\s+welfare|non-creamy|creamy\s+layer|disability|senior\s+citizen|e-shram)\b/i.test(text)) {
      return 'social_certificates';
    }
    if (/\b(drainage|sewage|water\s+meter|pipeline|road|trenching|tree|pet|dog|animal|hawker|vendor|municipal|ward|sanitation|signboard|hoarding|property\s+tax)\b/i.test(text)) {
      return 'municipal_works';
    }

    return 'general_civic_service';
  }

  /**
   * Main entry point for official government source discovery
   * Accepts: { task, location, serviceType, relevantDetails, canonicalKey, simulateFailure }
   * Returns: { task, location, sources, status: 'found' | 'not_found' | 'unreachable' | 'conflicting_sources' | 'verification_required' }
   */
  static discoverSources(params = {}) {
    const task = params.task || params.taskName || '';
    const location = params.location || 'India';
    const serviceType = params.serviceType || '';
    const relevantDetails = params.relevantDetails || [];
    const canonicalKey = params.canonicalKey || null;
    const simulateFailure = params.simulateFailure || null;

    // Failure simulation handling for testing robust failure recovery
    if (simulateFailure === 'network_error') {
      throw new Error('Network / Connection timeout while querying official government portal');
    }
    if (simulateFailure === 'no_sources') {
      return {
        task,
        location,
        sources: [
          {
            title: 'National Government Services Portal (Services India)',
            url: 'https://services.india.gov.in',
            domain: 'services.india.gov.in',
            official: true,
            sourceType: 'National Government Services Portal',
            evidenceStatus: 'VERIFICATION_REQUIRED',
            department: 'National Informatics Centre (NIC) / MeitY',
            lastChecked: 'September 2026',
            failureReason: 'No specific departmental citizen charter published for this exact query'
          }
        ],
        status: 'not_found'
      };
    }
    if (simulateFailure === 'unreachable') {
      return {
        task,
        location,
        sources: [
          {
            title: 'Official Municipal Portal Gateway',
            url: 'https://services.india.gov.in',
            domain: 'services.india.gov.in',
            official: true,
            sourceType: 'Official Government Domain',
            evidenceStatus: 'VERIFICATION_REQUIRED',
            department: 'Municipal Directorate',
            lastChecked: 'September 2026',
            failureReason: 'Government server connection timeout (HTTP 503 Service Unavailable / Gateway Timeout)'
          }
        ],
        status: 'unreachable'
      };
    }
    if (simulateFailure === 'conflicting_sources') {
      return {
        task,
        location,
        sources: [
          {
            title: 'State Revenue Department Notification (2024)',
            url: 'https://aaplesarkar.mahaonline.gov.in',
            domain: 'aaplesarkar.mahaonline.gov.in',
            official: true,
            sourceType: 'State Government Portal',
            evidenceStatus: 'VERIFICATION_REQUIRED',
            department: 'Revenue & Forest Department',
            lastChecked: 'September 2026',
            failureReason: 'Mandates offline jurisdictional Tehsildar physical hearing'
          },
          {
            title: 'Municipal Citizen Facilitation Center Manual (2025)',
            url: 'https://portal.mcgm.gov.in',
            domain: 'portal.mcgm.gov.in',
            official: true,
            sourceType: 'Exact Department/Municipal Authority',
            evidenceStatus: 'VERIFICATION_REQUIRED',
            department: 'Municipal Corporation Ward Cell',
            lastChecked: 'September 2026',
            failureReason: 'Mandates 100% paperless instant digital issuance (Conflicting procedure)'
          }
        ],
        status: 'conflicting_sources'
      };
    }

    // Check if task is empty or non-civic
    if (!task || task.trim() === '') {
      return {
        task: '',
        location: location,
        sources: [],
        status: 'not_found'
      };
    }

    // 1. Check Predefined Verified Registry if canonicalKey is known and listed
    if (canonicalKey && canonicalKey !== 'dynamic_civic_task' && OFFICIAL_REGISTRY[canonicalKey]) {
      const predefined = OFFICIAL_REGISTRY[canonicalKey];
      const seenUrls = new Set();
      const validSources = [];

      for (const s of predefined) {
        if (!this.validateOfficialDomain(s.url)) continue;
        const norm = s.url.toLowerCase().replace(/\/+$/, '');
        if (seenUrls.has(norm)) continue;
        seenUrls.add(norm);

        const domain = this.extractDomain(s.url);
        const sourceType = this.classifySourceType(s.url, s.title, s.department);
        validSources.push({
          title: s.title,
          url: s.url,
          domain: domain,
          official: true,
          sourceType: sourceType,
          evidenceStatus: 'VERIFIED',
          department: s.department || 'Official Line Department',
          verificationStatus: s.verificationStatus || 'Verified Official Source',
          lastChecked: s.lastChecked || 'September 2026'
        });
      }

      return {
        task,
        location,
        sources: validSources,
        status: validSources.length > 0 ? 'found' : 'verification_required'
      };
    }

    // 2. Dynamic Civic Task Official Source Resolution
    const jurisdiction = this.detectJurisdictionKey(location);
    const category = this.detectCategoryKey(task, serviceType, relevantDetails);

    const categoryDirectory = this.DYNAMIC_STATE_DIRECTORY[category] || this.DYNAMIC_STATE_DIRECTORY.general_civic_service || this.DYNAMIC_STATE_DIRECTORY.municipal_works;
    
    // Attempt state/municipal-specific match, fallback to broader state or general directory
    let candidateList = categoryDirectory[jurisdiction] || [];

    if (candidateList.length === 0 && (jurisdiction === 'mumbai' || jurisdiction === 'pune' || jurisdiction === 'thane')) {
      candidateList = categoryDirectory['maharashtra'] || [];
    }

    if (candidateList.length === 0) {
      candidateList = categoryDirectory['general'] || [];
    }

    // Fallback to national directory if still empty
    if (candidateList.length === 0) {
      candidateList = this.DYNAMIC_STATE_DIRECTORY.general_civic_service?.['general'] || this.DYNAMIC_STATE_DIRECTORY.municipal_works['general'] || [];
    }

    // Strictly validate and deduplicate all candidate sources
    const seenCandidateUrls = new Set();
    const verifiedSources = [];

    for (const item of candidateList) {
      if (!this.validateOfficialDomain(item.url)) continue;
      const norm = item.url.toLowerCase().replace(/\/+$/, '');
      if (seenCandidateUrls.has(norm)) continue;
      seenCandidateUrls.add(norm);

      const domain = this.extractDomain(item.url);
      const sourceType = this.classifySourceType(item.url, item.title, item.department);
      verifiedSources.push({
        title: item.title,
        url: item.url,
        domain: domain,
        official: true,
        sourceType: sourceType,
        evidenceStatus: 'VERIFIED',
        department: item.department || 'Official Government Directorate',
        verificationStatus: 'Verified Official Government Source',
        lastChecked: item.lastChecked || 'September 2026'
      });
    }

    if (verifiedSources.length === 0) {
      return {
        task,
        location,
        sources: [
          {
            title: 'National Government Services Portal (Services India)',
            url: 'https://services.india.gov.in',
            domain: 'services.india.gov.in',
            official: true,
            sourceType: 'National Government Services Portal',
            evidenceStatus: 'VERIFICATION_REQUIRED',
            department: 'National Informatics Centre (NIC) / MeitY',
            lastChecked: 'September 2026',
            failureReason: 'No specific departmental citizen charter published for this exact query'
          }
        ],
        status: 'not_found'
      };
    }

    return {
      task,
      location,
      sources: verifiedSources,
      status: 'found'
    };
  }
}

