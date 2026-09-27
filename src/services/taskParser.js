import { MultilingualService } from './multilingualService.js';

/**
 * Natural Language Task Parser & Missing Info Detector for CivicPath (React)
 */
export class TaskParser {
  // Known conversational fillers, politeness markers, noise, and non-civic terms
  static FILLER_PATTERNS = [
    /\b(please\s+help(\s+me)?|help\s+me(\s+please)?|please|kindly|thank\s+you|thanks(\s+a\s+lot)?)\b/gi,
    /\b(how\s+to|how\s+do\s+i|where\s+can\s+i|can\s+you(\s+tell\s+me)?|could\s+you|tell\s+me(\s+about)?)\b/gi,
    /\b(i\s+want\s+to|i\s+need\s+to|i\s+want|i\s+need|i\s+would\s+like\s+to|looking\s+to|looking\s+for|want\s+to|need\s+to|get\s+me|show\s+me)\b/gi,
    /\b(urgent(ly)?|asap|fast|quick(ly)?|immediate(ly)?|today|now)\b/gi,
    /\b(sir|madam|bro|dude|dear|hello|hi|hey|greetings|good\s+morning|good\s+evening|how\s+are\s+you)\b/gi,
    /\b(xyz|abc|test|testing|foo|bar|blah(\s+blah)?|random|pizza|football|cricket|movie|song|game|weather)\b/gi
  ];

  static NON_CIVIC_STOPWORDS = [
    'weather', 'cricket', 'football', 'pizza', 'burger', 'movie', 'song', 'game',
    'joke', 'funny', 'hello', 'greetings', 'morning', 'evening', 'night', 'today',
    'tomorrow', 'yesterday', 'thanks', 'thank', 'please', 'help', 'about', 'tell',
    'get', 'got', 'give', 'given', 'want', 'need', 'have', 'has', 'how', 'who',
    'why', 'what', 'where', 'when', 'can', 'could', 'would', 'should', 'will',
    'shall', 'is', 'am', 'are', 'was', 'were', 'be', 'been', 'do', 'does', 'did',
    'done', 'for', 'with', 'from', 'to', 'at', 'in', 'on', 'of', 'by', 'as',
    'an', 'a', 'the', 'and', 'or', 'but', 'if', 'my', 'your', 'our', 'his', 'her'
  ];

  static CIVIC_DICTIONARY = [
    'certificate', 'registration', 'license', 'licence', 'permit', 'permission',
    'sanction', 'intimation', 'approval', 'mutation', 'connection', 'application',
    'renewal', 'transfer', 'clearance', 'noc', 'challan', 'assessment', 'report',
    'birth', 'driving', 'driver', 'water', 'property', 'building', 'restaurant',
    'eating', 'fssai', 'foscos', 'fire', 'business', 'shop', 'establishment',
    'gumasta', 'udyam', 'msme', 'trade', 'gst', 'gstin', 'marriage', 'encumbrance',
    'ration', 'tree', 'cutting', 'trimming', 'pet', 'dog', 'death', 'caste', 'income',
    'domicile', 'patta', 'khata', 'satbara', 'hawker', 'vendor', 'pension', 'voter',
    'passport', 'aadhaar', 'aadhar', 'uidai', 'pan', 'epic', 'epfo', 'police',
    'electricity', 'sewage', 'drainage', 'road', 'pipeline', 'meter',
    'mumbai', 'bombay', 'thane', 'pune', 'delhi', 'bengaluru', 'bangalore',
    'hyderabad', 'chennai', 'kolkata', 'ahmedabad', 'jaipur', 'lucknow', 'chandigarh'
  ];

  static damerauLevenshtein(a, b) {
    if (a === b) return 0;
    if (!a.length) return b.length;
    if (!b.length) return a.length;

    const al = a.length;
    const bl = b.length;
    const d = [];

    for (let i = 0; i <= al; i++) d[i] = [i];
    for (let j = 0; j <= bl; j++) d[0][j] = j;

    for (let i = 1; i <= al; i++) {
      for (let j = 1; j <= bl; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        d[i][j] = Math.min(
          d[i - 1][j] + 1,       // deletion
          d[i][j - 1] + 1,       // insertion
          d[i - 1][j - 1] + cost // substitution
        );

        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
          d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1); // transposition
        }
      }
    }

    return d[al][bl];
  }

  static fuzzyNormalizeToken(token) {
    if (!token) return token;
    // If token contains Devanagari characters, preserve without ASCII stripping
    if (/[\u0900-\u097F]/.test(token)) return token;

    const clean = token.toLowerCase().replace(/[^a-z0-9]/g, '');
    if (!clean || clean.length <= 3) return token;

    if (TaskParser.NON_CIVIC_STOPWORDS.includes(clean)) return token;
    if (TaskParser.CIVIC_DICTIONARY.includes(clean)) return clean;

    let bestMatch = null;
    let minDistance = Infinity;

    const maxAllowedDist = clean.length <= 4 ? 1 : clean.length <= 7 ? 2 : 2;

    for (const target of TaskParser.CIVIC_DICTIONARY) {
      if (target.length <= 3) continue; // Require >=4 chars for fuzzy distance matching
      if (Math.abs(clean.length - target.length) > maxAllowedDist) continue;
      if (clean[0] !== target[0] && clean[1] !== target[0] && clean[0] !== target[1]) continue;

      const dist = TaskParser.damerauLevenshtein(clean, target);
      if (dist <= maxAllowedDist && dist < minDistance) {
        minDistance = dist;
        bestMatch = target;
        if (dist === 1 && Math.abs(clean.length - target.length) <= 1) break;
      }
    }

    return (bestMatch && minDistance <= maxAllowedDist) ? bestMatch : token;
  }

  static fuzzyNormalizeQuery(query) {
    if (!query) return '';
    const tokens = query.split(/\s+/);
    const normalizedTokens = tokens.map(t => {
      if (/[\u0900-\u097F]/.test(t)) return t;
      const stripped = t.replace(/^[^a-zA-Z0-9]+|[^a-zA-Z0-9]+$/g, '');
      const matched = TaskParser.fuzzyNormalizeToken(stripped);
      return matched !== stripped ? matched : t;
    });
    return normalizedTokens.join(' ');
  }

  static getBusinessServiceOptions() {
    return [
      {
        title: 'Shop & Establishment Registration',
        canonicalKey: 'business_gumasta_registration',
        actOrSection: 'Maharashtra Shops Act 2017 §7',
        department: 'Municipal Corporation Labour & Shops Cell',
        fee: '₹120 – ₹500 (GRAS Treasury Challan)',
        timeline: '5-Day Statutory RTS SLA',
        description: 'Mandatory statutory registration certificate for commercial establishments, offices, showrooms, and shops.'
      },
      {
        title: 'MSME / Udyam Registration',
        canonicalKey: 'business_udyam_msme',
        actOrSection: 'MSMED Act 2006 (MoMSME)',
        department: 'Ministry of MSME, Government of India',
        fee: '₹0 Fee (Completely Free & Paperless)',
        timeline: 'Instant Lifetime Certificate',
        description: 'National recognition certificate for small & micro enterprises to access collateral-free priority bank credit and government subsidies.'
      },
      {
        title: 'Trade Licence',
        canonicalKey: 'business_trade_license_sec394',
        actOrSection: 'MMC Act 1888 §394',
        department: 'BMC Public Health & Licensing Department',
        fee: '₹1,500 – ₹10,000 (Based on HP & Schedule)',
        timeline: '15-Day Ward Inspection SLA',
        description: 'Mandatory municipal license for manufacturing, factories, workshops, commodity storage, or premises with power machinery.'
      },
      {
        title: 'GST Registration',
        canonicalKey: 'business_gst_registration',
        actOrSection: 'CGST / SGST Act 2017',
        department: 'Goods and Services Tax Network (GSTN)',
        fee: '₹0 Fee (Zero Government Fee)',
        timeline: '3–7 Working Days',
        description: 'Mandatory indirect tax identification number for businesses with turnover exceeding statutory threshold or inter-state sales.'
      },
      {
        title: 'Other',
        canonicalKey: 'business_registration',
        actOrSection: 'Statutory Business Framework',
        department: 'Aaple Sarkar / State Citizen Gateway',
        fee: 'Standard Statutory Schedule',
        timeline: '5–10 Working Days',
        description: 'Complete standard commercial setup roadmap covering statutory eligibility, premises verification, and digital certificate issuance.'
      }
    ];
  }

  static getRestaurantServiceOptions() {
    return [
      {
        title: 'BMC Health Eating House License (MMC Act §394)',
        canonicalKey: 'restaurant_eating_house_bmc',
        actOrSection: 'MMC Act 1888 §394',
        department: 'MCGM Public Health Department (Ward MOH)',
        fee: '₹2,500 – ₹15,000 (Based on Area & Seating)',
        timeline: '15-Day Inspection SLA',
        description: 'Mandatory municipal health, sanitation, and kitchen hygiene clearance to prepare, cook, and serve food within Mumbai municipal limits.'
      },
      {
        title: 'FSSAI Central Food Safety License (FoSCoS Portal)',
        canonicalKey: 'restaurant_fssai_license',
        actOrSection: 'Food Safety & Standards Act 2006',
        department: 'Food Safety and Standards Authority of India (FSSAI)',
        fee: '₹100/yr (Registration) or ₹2,000–₹5,000/yr (License)',
        timeline: '7–30 Days Statutory SLA',
        description: '14-digit national statutory Food Business Operator (FBO) license ensuring compliance with national food storage and handling safety.'
      },
      {
        title: 'Chief Fire Officer (CFO) Fire Safety NOC',
        canonicalKey: 'restaurant_fire_noc',
        actOrSection: 'Maharashtra Fire Prevention Act',
        department: 'Mumbai Fire Brigade Directorate',
        fee: 'Calculated by kitchen footprint & LPG storage',
        timeline: '10-Day On-Site Audit',
        description: 'Mandatory fire suppression, gas manifold safety, and emergency exit clearance for commercial kitchens and eating houses.'
      }
    ];
  }

  static getGeneralServiceOptions() {
    return [
      {
        title: 'Birth Certificate Registration & Certified Copy',
        canonicalKey: 'birth_certificate',
        actOrSection: 'RBD Act 1969 §8/13',
        department: 'Civil Registration System (CRS) / Health Dept',
        fee: '₹0 – ₹25 (Statutory Window)',
        timeline: 'Instant to 7 Days',
        description: 'Official registration of birth and issuance of digital QR-verified Birth Certificate.'
      },
      {
        title: 'Shop & Establishment Registration (Gumasta)',
        canonicalKey: 'business_gumasta_registration',
        actOrSection: 'Maharashtra Shops Act 2017 §7',
        department: 'Municipal Labour & Shops Division',
        fee: '₹120 – ₹500 (GRAS Treasury Challan)',
        timeline: '5-Day Statutory RTS SLA',
        description: 'Statutory registration certificate for commercial shops, offices, and businesses.'
      },
      {
        title: 'New Municipal Water Supply Connection',
        canonicalKey: 'water_connection',
        actOrSection: 'Municipal Water Works Bylaws',
        department: 'Hydraulic Engineer Department (AquaTax)',
        fee: 'Connection Estimate Challan',
        timeline: '15–30 Days Pipeline Tapping',
        description: 'Municipal water pipeline tapping, flow meter installation, and consumer number allocation.'
      },
      {
        title: 'Permanent Driving License (Parivahan Sarathi)',
        canonicalKey: 'driving_license',
        actOrSection: 'Motor Vehicles Act 1988',
        department: 'Regional Transport Office (RTO / MoRTH)',
        fee: '₹450 – ₹700 (Test & Smart Card Fee)',
        timeline: '7 Days Post Track Test',
        description: 'Automated track driving test slot booking and digital smart card driving license issuance.'
      },
      {
        title: 'Property Tax Assessment & Name Mutation',
        canonicalKey: 'property_tax',
        actOrSection: 'MMC Act Property Rules (Form VIII)',
        department: 'Assessment & Collection Department',
        fee: '₹100 – ₹500 Processing Fee',
        timeline: '15-Day Revenue Ledger Update',
        description: 'Property card ownership name transfer and annual municipal property tax dues assessment.'
      },
      {
        title: 'Udyam National MSME Registration',
        canonicalKey: 'business_udyam_msme',
        actOrSection: 'MSMED Act 2006 (MoMSME)',
        department: 'Ministry of MSME, Govt of India',
        fee: '₹0 (Completely Free & Paperless)',
        timeline: 'Instant Lifetime Certificate',
        description: 'Central micro/small enterprise certificate for priority bank credit and government subsidies.'
      }
    ];
  }

  // Comprehensive blacklist of non-geographical tokens (civic services, processes, documents, stopwords, attributes)
  static NON_GEOGRAPHICAL_TOKENS = new Set([
    // Services, documents, identity instruments & certificates
    'passport', 'passports', 'aadhaar', 'aadhar', 'uidai', 'ssup', 'pan', 'card', 'cards',
    'driving', 'driver', 'drivers', 'dl', 'rto', 'parivahan', 'sarathi', 'ration', 'rashan',
    'pds', 'nfsa', 'rcms', 'birth', 'death', 'marriage', 'marriages', 'vivah', 'wedding',
    'property', 'tax', 'taxes', 'ptax', 'water', 'connection', 'connections', 'supply',
    'pipeline', 'meter', 'tap', 'aquatax', 'caste', 'jati', 'validity', 'income', 'domicile',
    'residence', 'nationality', 'residential', 'encumbrance', 'ec', 'building', 'permit',
    'permits', 'permission', 'sanction', 'commencement', 'iod', 'obps', 'udcpr', 'trade',
    'gumasta', 'shop', 'shops', 'establishment', 'establishments', 'business', 'businesses',
    'firm', 'firms', 'company', 'companies', 'enterprise', 'enterprises', 'msme', 'udyam',
    'gst', 'gstin', 'fssai', 'foscos', 'restaurant', 'restaurants', 'eating', 'food', 'fire',
    'cfo', 'tree', 'trees', 'cutting', 'felling', 'trimming', 'pruning', 'pet', 'pets', 'dog',
    'dogs', 'cat', 'cats', 'animal', 'animals', 'pension', 'pensions', 'epfo', 'uan', 'pf',
    'provident', 'fund', 'police', 'pcc', 'character', 'verification', 'solvency', 'succession',
    'heir', 'mutation', 'mutations', 'satbara', '7/12', 'patta', 'khata', 'bpl', 'apl',
    'e-shram', 'challan', 'challans', 'voter', 'voters', 'epic', 'election', 'nvsp', 'eci',

    // Action verbs, nouns, and administrative processes
    'apply', 'applying', 'application', 'applications', 'register', 'registering', 'registration',
    'registrations', 'update', 'updating', 'change', 'changing', 'modify', 'modifying',
    'modification', 'modifications', 'correct', 'correction', 'corrections', 'renew', 'renewing',
    'renewal', 'renewals', 'reissue', 're-issue', 'reissuing', 'transfer', 'transferring',
    'surrender', 'shift', 'shifting', 'download', 'verify', 'verifying', 'check', 'checking',
    'status', 'track', 'tracking', 'appointment', 'appointments', 'slot', 'slots', 'booking',
    'scrutiny', 'clearance', 'clearances', 'noc', 'approval', 'approvals', 'intimation',
    'intimations', 'license', 'licenses', 'licence', 'licences', 'certificate', 'certificates',
    'cert', 'certs', 'proof', 'proofs', 'document', 'documents', 'docket', 'form', 'forms',
    'slip', 'slips', 'receipt', 'receipts', 'token', 'tokens', 'process', 'procedure',
    'procedures', 'rule', 'rules', 'law', 'laws', 'act', 'acts', 'bylaws', 'guideline',
    'guidelines', 'statutory', 'gazette', 'portal', 'portals', 'website', 'websites',
    'online', 'offline', 'mode', 'modes', 'center', 'centers', 'centre', 'centres', 'kendra',
    'kendras', 'office', 'offices', 'department', 'departments', 'ministry', 'ministries',
    'directorate', 'directorates', 'ward', 'wards', 'cell', 'cells', 'desk', 'counter',
    'counters', 'officer', 'officers', 'authority', 'authorities', 'council', 'board',
    'fee', 'fees', 'charge', 'charges', 'cost', 'costs', 'rate', 'rates', 'price',

    // Personal details, attributes, pronouns, stopwords & time markers
    'name', 'names', 'address', 'addresses', 'dob', 'age', 'date', 'dates', 'photo', 'photos',
    'photograph', 'photographs', 'biometric', 'biometrics', 'fingerprint', 'fingerprints',
    'mobile', 'phone', 'email', 'signature', 'signatures', 'detail', 'details', 'particular',
    'particulars', 'duplicate', 'fresh', 'new', 'old', 'lost', 'damaged', 'expired', 'first',
    'urgent', 'tatkaal', 'normal', 'fast', 'speed', 'post', 'courier', 'money', 'free', 'paper',
    'papers', 'copy', 'copies', 'record', 'records', 'head', 'family', 'self', 'child',
    'children', 'adult', 'adults', 'male', 'female', 'man', 'woman', 'person', 'individual',
    'citizen', 'citizens', 'resident', 'residents', 'worker', 'workers', 'employee', 'employees',
    'employer', 'employers', 'owner', 'owners', 'proprietor', 'proprietors', 'partner',
    'partners', 'applicant', 'applicants', 'user', 'users', 'consumer', 'consumers', 'holder',
    'holders', 'member', 'members', 'vendor', 'vendors', 'hawker', 'hawkers', 'merchant',
    'today', 'now', 'tomorrow', 'yesterday', 'year', 'years', 'month', 'months', 'week',
    'weeks', 'day', 'days', 'hour', 'hours', 'minute', 'minutes', 'time', 'schedule', 'period',
    'step', 'steps', 'a', 'an', 'the', 'my', 'your', 'our', 'his', 'her', 'their', 'this',
    'that', 'these', 'those', 'me', 'us', 'him', 'them', 'it', 'its', 'i', 'you', 'we', 'they',
    'he', 'she', 'want', 'need', 'like', 'help', 'please', 'kindly', 'thanks', 'thank', 'sir',
    'madam', 'tell', 'show', 'get', 'give', 'how', 'what', 'where', 'when', 'why', 'which',
    'who', 'whom', 'whose', 'can', 'could', 'would', 'should', 'will', 'shall', 'is', 'am',
    'are', 'was', 'were', 'be', 'been', 'being', 'do', 'does', 'did', 'done', 'have', 'has',
    'had', 'for', 'of', 'to', 'from', 'in', 'at', 'on', 'by', 'with', 'about', 'into',
    'through', 'during', 'before', 'after', 'above', 'below', 'under', 'india', 'indian',
    'sarkari', 'state', 'central', 'national', 'local', 'municipal', 'government', 'gov', 'nic'
  ]);

  static formatDetectedLocation(rawCityName) {
    if (!rawCityName || typeof rawCityName !== 'string') return null;
    const cleanTokens = rawCityName.trim().split(/[\s,]+/).filter(Boolean);
    if (cleanTokens.length === 0) return null;

    // Reject if any token is a known non-geographical word
    const lowerTokens = cleanTokens.map(t => t.toLowerCase());
    if (lowerTokens.some(tok => TaskParser.NON_GEOGRAPHICAL_TOKENS.has(tok))) {
      return null;
    }

    const titleCased = cleanTokens
      .map(t => t.charAt(0).toUpperCase() + t.slice(1).toLowerCase())
      .join(' ');
    const lowerKey = lowerTokens.join('_');

    // Standard state mappings for top recognized metros
    const topMetroStandards = {
      mumbai: { full: 'Mumbai, Maharashtra', clean: 'Mumbai', key: 'mumbai' },
      bombay: { full: 'Mumbai, Maharashtra', clean: 'Mumbai', key: 'mumbai' },
      pune: { full: 'Pune, Maharashtra', clean: 'Pune', key: 'pune' },
      delhi: { full: 'Delhi', clean: 'Delhi', key: 'delhi' },
      new_delhi: { full: 'Delhi', clean: 'Delhi', key: 'delhi' },
      bengaluru: { full: 'Bengaluru, Karnataka', clean: 'Bengaluru', key: 'bengaluru' },
      bangalore: { full: 'Bengaluru, Karnataka', clean: 'Bengaluru', key: 'bengaluru' },
      hyderabad: { full: 'Hyderabad, Telangana', clean: 'Hyderabad', key: 'hyderabad' },
      secunderabad: { full: 'Hyderabad, Telangana', clean: 'Hyderabad', key: 'hyderabad' },
      chennai: { full: 'Chennai, Tamil Nadu', clean: 'Chennai', key: 'chennai' },
      madras: { full: 'Chennai, Tamil Nadu', clean: 'Chennai', key: 'chennai' },
      kolkata: { full: 'Kolkata, West Bengal', clean: 'Kolkata', key: 'kolkata' },
      calcutta: { full: 'Kolkata, West Bengal', clean: 'Kolkata', key: 'kolkata' },
      ahmedabad: { full: 'Ahmedabad, Gujarat', clean: 'Ahmedabad', key: 'ahmedabad' },
      jaipur: { full: 'Jaipur, Rajasthan', clean: 'Jaipur', key: 'jaipur' },
      lucknow: { full: 'Lucknow, Uttar Pradesh', clean: 'Lucknow', key: 'lucknow' },
      chandigarh: { full: 'Chandigarh', clean: 'Chandigarh', key: 'chandigarh' },
      thane: { full: 'Thane, Maharashtra', clean: 'Thane', key: 'thane' },
      nashik: { full: 'Nashik, Maharashtra', clean: 'Nashik', key: 'nashik' },
      nagpur: { full: 'Nagpur, Maharashtra', clean: 'Nagpur', key: 'nagpur' },
      navi_mumbai: { full: 'Navi Mumbai, Maharashtra', clean: 'Navi Mumbai', key: 'navi_mumbai' }
    };

    if (topMetroStandards[lowerKey]) {
      return topMetroStandards[lowerKey];
    }

    // For any other genuine geographical city in India (e.g. Thane, Nashik, Nagpur, Surat, Gorakhpur, etc.)
    return {
      full: titleCased,
      clean: titleCased,
      key: lowerKey
    };
  }

  static extractLocationFromQueryText(lowerText, rawText = '') {
    if (!lowerText && !rawText) return null;

    // 0. Multilingual / Indic location extraction (Hinglish, Marathi, Devanagari postpositions & prepositions)
    const multiLoc = MultilingualService.extractMultilingualLocation(rawText || lowerText, TaskParser.NON_GEOGRAPHICAL_TOKENS);
    if (multiLoc) {
      const formatted = TaskParser.formatDetectedLocation(multiLoc.key || multiLoc.clean);
      if (formatted) return formatted;
    }

    // 1. Check Known Standalone Metros and Major Cities (Whole word boundary regex)
    const standaloneMetros = [
      { key: 'mumbai', patterns: [/\b(mumbai|bombay|mcgm|bmc)\b/i] },
      { key: 'pune', patterns: [/\b(pune|pmc|pcmc|pimpri|chinchwad)\b/i] },
      { key: 'delhi', patterns: [/\b(delhi|new\s+delhi|mcd|ndmc)\b/i] },
      { key: 'bengaluru', patterns: [/\b(bengaluru|bangalore|bbmp)\b/i] },
      { key: 'hyderabad', patterns: [/\b(hyderabad|ghmc|secunderabad)\b/i] },
      { key: 'chennai', patterns: [/\b(chennai|madras|gcc)\b/i] },
      { key: 'kolkata', patterns: [/\b(kolkata|calcutta|kmc)\b/i] },
      { key: 'ahmedabad', patterns: [/\b(ahmedabad|amc)\b/i] },
      { key: 'jaipur', patterns: [/\b(jaipur|jmc)\b/i] },
      { key: 'lucknow', patterns: [/\b(lucknow|lmc)\b/i] },
      { key: 'chandigarh', patterns: [/\b(chandigarh)\b/i] },
      { key: 'thane', patterns: [/\b(thane|tmc|thanecity)\b/i] },
      { key: 'nashik', patterns: [/\b(nashik|nmc)\b/i] },
      { key: 'nagpur', patterns: [/\b(nagpur|nmc)\b/i] },
      { key: 'navi_mumbai', patterns: [/\b(navi\s+mumbai|nmmc)\b/i] },
      { key: 'aurangabad', patterns: [/\b(aurangabad|chhatrapati\s+sambhajinagar)\b/i] },
      { key: 'solapur', patterns: [/\b(solapur)\b/i] },
      { key: 'kolhapur', patterns: [/\b(kolhapur)\b/i] },
      { key: 'surat', patterns: [/\b(surat|smc)\b/i] },
      { key: 'vadodara', patterns: [/\b(vadodara|baroda)\b/i] },
      { key: 'rajkot', patterns: [/\b(rajkot)\b/i] },
      { key: 'kanpur', patterns: [/\b(kanpur)\b/i] },
      { key: 'varanasi', patterns: [/\b(varanasi|banaras|kashi)\b/i] },
      { key: 'agra', patterns: [/\b(agra)\b/i] },
      { key: 'prayagraj', patterns: [/\b(prayagraj|allahabad)\b/i] },
      { key: 'noida', patterns: [/\b(noida|greater\s+noida)\b/i] },
      { key: 'ghaziabad', patterns: [/\b(ghaziabad)\b/i] },
      { key: 'bhopal', patterns: [/\b(bhopal)\b/i] },
      { key: 'indore', patterns: [/\b(indore)\b/i] },
      { key: 'patna', patterns: [/\b(patna)\b/i] },
      { key: 'kochi', patterns: [/\b(kochi|cochin)\b/i] },
      { key: 'thiruvananthapuram', patterns: [/\b(thiruvananthapuram|trivandrum)\b/i] },
      { key: 'coimbatore', patterns: [/\b(coimbatore)\b/i] },
      { key: 'visakhapatnam', patterns: [/\b(visakhapatnam|vizag)\b/i] },
      { key: 'vijayawada', patterns: [/\b(vijayawada)\b/i] },
      { key: 'ludhiana', patterns: [/\b(ludhiana)\b/i] },
      { key: 'amritsar', patterns: [/\b(amritsar)\b/i] },
      { key: 'gurugram', patterns: [/\b(gurugram|gurgaon)\b/i] },
      { key: 'faridabad', patterns: [/\b(faridabad)\b/i] },
      { key: 'dehradun', patterns: [/\b(dehradun)\b/i] },
      { key: 'ranchi', patterns: [/\b(ranchi)\b/i] },
      { key: 'bhubaneswar', patterns: [/\b(bhubaneswar)\b/i] },
      { key: 'raipur', patterns: [/\b(raipur)\b/i] },
      { key: 'guwahati', patterns: [/\b(guwahati)\b/i] },
      { key: 'goa', patterns: [/\b(goa|panaji)\b/i] },
      { key: 'maharashtra', patterns: [/\b(maharashtra)\b/i] },
      { key: 'karnataka', patterns: [/\b(karnataka)\b/i] },
      { key: 'telangana', patterns: [/\b(telangana)\b/i] },
      { key: 'tamil_nadu', patterns: [/\b(tamil\s+nadu|tamilnadu)\b/i] },
      { key: 'west_bengal', patterns: [/\b(west\s+bengal)\b/i] },
      { key: 'gujarat', patterns: [/\b(gujarat)\b/i] },
      { key: 'rajasthan', patterns: [/\b(rajasthan)\b/i] },
      { key: 'uttar_pradesh', patterns: [/\b(uttar\s+pradesh)\b/i] },
      { key: 'madhya_pradesh', patterns: [/\b(madhya\s+pradesh)\b/i] },
      { key: 'bihar', patterns: [/\b(bihar)\b/i] },
      { key: 'kerala', patterns: [/\b(kerala)\b/i] },
      { key: 'andhra_pradesh', patterns: [/\b(andhra\s+pradesh)\b/i] },
      { key: 'punjab', patterns: [/\b(punjab)\b/i] },
      { key: 'haryana', patterns: [/\b(haryana)\b/i] }
    ];

    for (const metro of standaloneMetros) {
      if (metro.patterns.some(pat => pat.test(lowerText))) {
        return TaskParser.formatDetectedLocation(metro.key);
      }
    }

    // 2. Comma-separated Pattern: "<City>, <State>" (e.g. "Thane, Maharashtra", "Nashik, MH")
    const commaRegex = /\b([A-Za-z]+(?:\s+[A-Za-z]+)?),\s*([A-Za-z]+)\b/gi;
    let commaMatch;
    const textToScan = rawText || lowerText;
    while ((commaMatch = commaRegex.exec(textToScan)) !== null) {
      const cityPart = commaMatch[1].trim();
      const statePart = commaMatch[2].trim();
      const cityLower = cityPart.toLowerCase();
      const stateLower = statePart.toLowerCase();
      if (
        !TaskParser.NON_GEOGRAPHICAL_TOKENS.has(cityLower) &&
        !TaskParser.NON_GEOGRAPHICAL_TOKENS.has(stateLower) &&
        cityLower.length >= 3 &&
        stateLower.length >= 2
      ) {
        const cleanCity = cityPart.charAt(0).toUpperCase() + cityPart.slice(1).toLowerCase();
        const cleanState = statePart.charAt(0).toUpperCase() + statePart.slice(1).toLowerCase();
        return {
          full: `${cleanCity}, ${cleanState}`,
          clean: cleanCity,
          key: cityLower
        };
      }
    }

    // 3. Spatial Preposition Pattern: "in <Location>", "at <Location>", "near <Location>", "around <Location>", "from <Location>", "to <Location>"
    // NOTE: "for" and "of" are intentionally NOT included because in civic requests they introduce services/tasks ("for passport", "of birth certificate")
    const spatialPrepRegex = /\b(?:in|at|near|around|from|to)\s+([A-Za-z0-9\.\-]+(?:\s+[A-Za-z0-9\.\-]+){0,2})\b/gi;
    let match;
    while ((match = spatialPrepRegex.exec(textToScan)) !== null) {
      let candidate = match[1].trim();
      candidate = candidate.replace(/[^a-zA-Z0-9\s\-]/g, '').trim();
      const candLower = candidate.toLowerCase();
      const candTokens = candLower.split(/\s+/).filter(Boolean);

      // Must be at least 3 chars, not purely numeric, and NO token may belong to NON_GEOGRAPHICAL_TOKENS
      const isCleanGeographical = candTokens.length > 0 &&
        candTokens.every(tok => !TaskParser.NON_GEOGRAPHICAL_TOKENS.has(tok) && tok.length >= 3 && !/^\d+$/.test(tok));

      if (isCleanGeographical) {
        return TaskParser.formatDetectedLocation(candidate);
      }
    }

    return null;
  }

  static normalizeLocationKey(loc) {
    if (!loc || typeof loc !== 'string') return null;
    const l = loc.toLowerCase().trim();
    if (!l || l.includes('auto-detect') || l === 'other') return null;

    // Dropdown standard options check
    if (/\b(mumbai|bombay|bmc|mcgm)\b/i.test(l)) {
      return { full: 'Mumbai, Maharashtra', clean: 'Mumbai', key: 'mumbai' };
    } else if (/\b(pune|pmc|pcmc|pimpri)\b/i.test(l)) {
      return { full: 'Pune, Maharashtra', clean: 'Pune', key: 'pune' };
    } else if (/\b(delhi|mcd|ndmc|new\s+delhi)\b/i.test(l)) {
      return { full: 'Delhi', clean: 'Delhi', key: 'delhi' };
    } else if (/\b(bengaluru|bangalore|bbmp)\b/i.test(l)) {
      return { full: 'Bengaluru, Karnataka', clean: 'Bengaluru', key: 'bengaluru' };
    }

    return TaskParser.formatDetectedLocation(loc);
  }

  static cleanDynamicTaskName(raw, location, altLocation = null) {
    const multiNorm = MultilingualService.normalizeQuery(raw);
    let clean = TaskParser.fuzzyNormalizeQuery(multiNorm.normalizedText || raw);
    TaskParser.FILLER_PATTERNS.forEach(pat => {
      clean = clean.replace(pat, ' ');
    });
    clean = clean.replace(/\b(apply\s+for|apply|applying|application\s+for|how\s+to\s+get|get|obtain|register\s+for|issue\s+of|issuance\s+of)\b/gi, ' ');
    // Remove location words
    const locationsToClean = [location, altLocation].filter(Boolean);
    locationsToClean.forEach(locStr => {
      const locWords = locStr.toLowerCase().split(/[\s,]+/);
      locWords.forEach(w => {
        if (w.length > 2) {
          clean = clean.replace(new RegExp(`\\b${w}\\b`, 'gi'), ' ');
        }
      });
    });
    // Remove prepositions and noise particles at boundaries
    clean = clean.replace(/\b(in|at|for|of|from|my|the|a|an|to|mein|me|madhe|madhye|se|pasun|ko|par|var|sathi)\b/gi, ' ');
    clean = clean.replace(/\s+/g, ' ').trim();
    if (!clean) return 'Civic Service Request';
    // Title Case
    return clean.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(' ');
  }

  static parseUserQuery(query, userLocationOverride = null) {
    const raw = (query || '').trim();
    if (!raw) {
      return {
        rawQuery: '',
        task: '',
        location: '',
        serviceCategory: '',
        serviceType: '',
        canonicalKey: null,
        isDynamicProcedure: false,
        relevantDetails: [],
        irrelevantText: [],
        isMissingLocation: true,
        hasLocationConflict: false,
        detectedLocation: null,
        detectedLocationClean: null,
        selectedLocation: null,
        selectedLocationClean: null,
        needsClarification: true,
        clarificationType: 'civic_intent_missing',
        clarificationTitle: 'What civic service do you need?',
        clarificationSubtitle: 'Please enter a government or municipal service you want to apply for.',
        clarificationReason: 'Search query is empty.',
        serviceOptions: TaskParser.getGeneralServiceOptions(),
        confidence: 0,
        detectedLanguage: 'en',
        understoodAs: null
      };
    }

    // 0. Multilingual & Hinglish Normalization (Hindi, Marathi, Hinglish, Mixed)
    const multiResult = MultilingualService.normalizeQuery(raw);
    const combinedForIntent = `${raw} ${multiResult.normalizedText}`.trim();

    // Apply typo-tolerant fuzzy normalization for intent and entity detection
    const normalizedQuery = TaskParser.fuzzyNormalizeQuery(combinedForIntent);
    const lower = normalizedQuery.toLowerCase();

    // 1. Location Detection & Conflict Check (Query Detected vs Selected Override)
    const queryLocObj = TaskParser.extractLocationFromQueryText(lower, raw);
    const selectedLocObj = TaskParser.normalizeLocationKey(userLocationOverride);

    // Conflict exists if BOTH are present and point to different municipal jurisdictions
    const hasLocationConflict = !!(queryLocObj && selectedLocObj && queryLocObj.key !== selectedLocObj.key);

    let extractedLocation = '';
    if (queryLocObj) {
      extractedLocation = queryLocObj.full;
    } else if (selectedLocObj) {
      extractedLocation = selectedLocObj.full;
    }

    const isMissingLocation = !extractedLocation || extractedLocation === 'Auto-detect from query';

    // 2. Extract Irrelevant / Filler Tokens
    const irrelevantText = [];
    TaskParser.FILLER_PATTERNS.forEach(pat => {
      const matches = lower.match(pat);
      if (matches) {
        matches.forEach(m => {
          const trimmed = m.trim();
          if (trimmed && !irrelevantText.includes(trimmed)) {
            irrelevantText.push(trimmed);
          }
        });
      }
    });

    // 3. Extract & Disambiguate Civic Service Intent
    let extractedTask = '';
    let serviceCategory = 'General Municipal Service';
    let serviceType = '';
    let canonicalKey = null;
    let relevantDetails = [];
    let needsClarification = false;
    let clarificationType = null;
    let clarificationTitle = '';
    let clarificationSubtitle = '';
    let clarificationReason = '';
    let serviceOptions = [];
    let confidence = 0;

    // A. Birth Certificate & Vital Records
    if (/\b(birth(\s+certificate|\s+cert|\s+registration)?|janma\s+praman|crsorgi|baby\s+born|newborn|vital\s+record)\b/i.test(lower)) {
      extractedTask = 'Birth Certificate Registration & Certified Copy';
      serviceCategory = 'Vital Records & Civil Registration';
      serviceType = 'Civil Birth Registration';
      canonicalKey = 'birth_certificate';
      relevantDetails.push('Birth Certificate Registration', 'Civil Registration System');
      confidence = 0.95;
      needsClarification = false;
    }

    // B. Driving License (Parivahan Sarathi)
    else if (/\b(driving\s+licen[sc]e|driver\s+licen[sc]e|drivers\s+licen[sc]e|permanent\s+dl|learning\s+licen[sc]e|learners\s+licen[sc]e|sarathi|parivahan|rto\s+slot|rto\s+test)\b/i.test(lower) || (/\b(driving|driver|dl|rto)\b/i.test(lower) && /\b(licen[sc]e|renew|test|slot|apply)\b/i.test(lower))) {
      extractedTask = 'Permanent Driving License (Parivahan Sarathi)';
      serviceCategory = 'Transport & Motor Vehicles';
      serviceType = 'Driving License (Sarathi)';
      canonicalKey = 'driving_license';
      relevantDetails.push('Driving License', 'Parivahan Sarathi Portal');
      confidence = 0.95;
      needsClarification = false;
    }

    // C. Municipal Water Supply Connection
    else if (/\b(water\s+connection|water\s+meter|water\s+supply|water\s+pipeline|aquatax|tap\s+connection|drinking\s+water)\b/i.test(lower) || (/\bwater\b/i.test(lower) && /\b(connection|meter|pipe|tap|supply|aquatax)\b/i.test(lower))) {
      extractedTask = 'New Municipal Water Supply Connection';
      serviceCategory = 'Utilities & Public Works';
      serviceType = 'Water Connection (AquaTax)';
      canonicalKey = 'water_connection';
      relevantDetails.push('Municipal Water Connection', 'AquaTax Portal');
      confidence = 0.95;
      needsClarification = false;
    }

    // D. Property Tax Assessment & Mutation
    else if (/\b(property\s+tax|house\s+tax|tax\s+assessment|property\s+mutation|name\s+mutation|form\s+viii|property\s+card|ptax)\b/i.test(lower)) {
      extractedTask = 'Property Tax Assessment & Name Mutation (Form VIII)';
      serviceCategory = 'Revenue & Assessment';
      serviceType = 'Property Tax Mutation';
      canonicalKey = 'property_tax';
      relevantDetails.push('Property Tax Assessment', 'Form VIII Mutation');
      confidence = 0.95;
      needsClarification = false;
    }

    // E. Building Permission / Sanction (OBPS UDCPR)
    else if (/\b(building\s+permission|building\s+sanction|building\s+permit|commencement\s+certificate|obps|iod|building\s+plan\s+approval|pre-dcr)\b/i.test(lower)) {
      extractedTask = 'Building Plan Sanction & Commencement Certificate (OBPS)';
      serviceCategory = 'Urban Planning & Architecture';
      serviceType = 'Building Sanction (OBPS)';
      canonicalKey = 'building_permit';
      relevantDetails.push('Building Sanction', 'OBPS UDCPR');
      confidence = 0.95;
      needsClarification = false;
    }

    // F. Restaurant / Food Establishment Clearances
    else if (/\b(restaurant|cafe|cafeteria|food\s+business|eating\s+house|dhaba|hotel|fssai|foscos|cloud\s+kitchen)\b/i.test(lower)) {
      serviceCategory = 'Food Safety & Public Health';

      if (/\b(fssai|foscos|food\s+safety)\b/i.test(lower)) {
        extractedTask = 'FSSAI Central Food Safety License (FoSCoS Portal)';
        serviceType = 'FSSAI Food License';
        canonicalKey = 'restaurant_fssai_license';
        relevantDetails.push('FSSAI Food Safety License', 'FoSCoS');
        confidence = 0.95;
        needsClarification = false;
      } else if (/\b(eating\s+house|health\s+licen[sc]e|moh|section\s+394|sec\s+394)\b/i.test(lower)) {
        extractedTask = 'BMC Health Eating House License (MMC Act §394)';
        serviceType = 'Municipal Health Eating House License';
        canonicalKey = 'restaurant_eating_house_bmc';
        relevantDetails.push('Eating House License', 'MMC Act §394');
        confidence = 0.95;
        needsClarification = false;
      } else if (/\b(fire|cfo|fire\s+noc)\b/i.test(lower)) {
        extractedTask = 'Chief Fire Officer (CFO) Fire Safety NOC for Eating Houses';
        serviceType = 'Fire Safety NOC';
        canonicalKey = 'restaurant_fire_noc';
        relevantDetails.push('CFO Fire NOC', 'Maharashtra Fire Services');
        confidence = 0.95;
        needsClarification = false;
      } else {
        extractedTask = 'Restaurant & Food Service Clearances';
        canonicalKey = 'restaurant_eating_house_bmc';
        relevantDetails.push('Restaurant Hospitality Clearance');
        confidence = 0.70;
        needsClarification = true;
        clarificationType = 'service_selection';
        clarificationTitle = 'Select Specific Restaurant / Food Clearance';
        clarificationSubtitle = 'Operating a food establishment in Mumbai requires distinct statutory clearances from municipal and central authorities:';
        clarificationReason = 'Multiple independent statutory licenses apply to restaurants and food outlets.';
        serviceOptions = TaskParser.getRestaurantServiceOptions();
      }
    }

    // G. Commercial Business / Shop / Gumasta / GST / Trade License
    else if (/\b(shop(\s+and|\s+&)?\s+establishment|gumasta|udyam|msme|trade\s+licen[sc]e|gst(\s+registration)?|gstin|business|commercial|firm|enterprise|startup|company)\b/i.test(lower)) {
      serviceCategory = 'Commercial & Labour';

      // G1. Clear Unambiguous: Shop & Establishment Registration (10+ workers / Form B/C / Gumasta registration)
      if (/\b(shop(\s+and|\s+&)?\s+establishment\s+registration|gumasta\s+registration|shop\s+registration|form\s+b|form\s+c|10\+|\b10\s+or\s+more\b|\b10\s+workers\b|\b10\s+employees\b|\bmore\s+than\s+10\b)\b/i.test(lower)) {
        extractedTask = 'Shop & Establishment Registration Certificate (Form B/C – 10+ Employees)';
        serviceType = 'Shop Registration (Form B/C - 10+ Employees)';
        canonicalKey = 'business_gumasta_registration';
        relevantDetails.push('Shop & Establishment Registration', 'Maharashtra Shops Act §7');
        confidence = 0.95;
        needsClarification = false;
      }
      // G2. Clear Unambiguous: Shop & Establishment Intimation (<10 workers / Form F / intimation)
      else if (/\b(shop(\s+and|\s+&)?\s+establishment\s+intimation|gumasta\s+intimation|shop\s+intimation|form\s+f|intimation\s+notice|\b<10\b|\bless\s+than\s+10\b|\bunder\s+10\b|micro(\s+business)?|freelanc|home\s+business)\b/i.test(lower)) {
        extractedTask = 'Shop & Establishment Intimation Notice (Form F – <10 Employees)';
        serviceType = 'Shop Intimation (Form F - Under 10 Employees)';
        canonicalKey = 'business_gumasta_intimation';
        relevantDetails.push('Shop & Establishment Intimation', 'Maharashtra Shops Act §6');
        confidence = 0.95;
        needsClarification = false;
      }
      // G3. Clear Unambiguous: Udyam / MSME Registration
      else if (/\b(udyam(\s+registration)?|msme(\s+registration)?)\b/i.test(lower)) {
        extractedTask = 'Udyam National MSME Registration (Central Portal)';
        serviceType = 'Udyam MSME Registration';
        canonicalKey = 'business_udyam_msme';
        relevantDetails.push('Udyam MSME Registration', 'Ministry of MSME');
        confidence = 0.95;
        needsClarification = false;
      }
      // G4. Clear Unambiguous: Municipal Health Trade License (MMC §394)
      else if (/\b(trade\s+licen[sc]e|health\s+trade|section\s+394|sec\s+394|factory\s+licen[sc]e|storage\s+licen[sc]e|power\s+machinery)\b/i.test(lower)) {
        extractedTask = 'Municipal Health Trade License (MMC Act §394)';
        serviceType = 'Municipal Health Trade License (§394)';
        canonicalKey = 'business_trade_license_sec394';
        relevantDetails.push('Trade License', 'MMC Act §394');
        confidence = 0.95;
        needsClarification = false;
      }
      // G5. Clear Unambiguous: GST Registration
      else if (/\b(gst(\s+registration)?|goods\s+and\s+services\s+tax|gstin)\b/i.test(lower)) {
        extractedTask = 'GST (Goods & Services Tax) Registration (GST Portal)';
        serviceType = 'GST Registration';
        canonicalKey = 'business_gst_registration';
        relevantDetails.push('GST Registration', 'GSTN Portal');
        confidence = 0.95;
        needsClarification = false;
      }
      // G6. Ambiguous Business Registration (e.g. "I want to register a small business in Mumbai")
      else {
        extractedTask = 'Business & Commercial Registration';
        canonicalKey = 'business_gumasta_registration';
        relevantDetails.push('Commercial Business Setup');
        confidence = 0.70;
        needsClarification = true;
        clarificationType = 'service_selection';
        clarificationTitle = 'What type of business service do you need?';
        clarificationSubtitle = 'Multiple official government procedures and statutory licenses apply depending on your business activity:';
        clarificationReason = 'Business registration is ambiguous because different statutory procedures apply based on workforce size and activity.';
        serviceOptions = TaskParser.getBusinessServiceOptions();
      }
    }

    // H. Dynamic Civic Tasks (Genuine unlisted civic tasks with specific domain/service intent)
    else if (
      /\b(passport(\s+application|\s+sewa|\s+seva|\s+renewal|\s+reissue|\s+card)?)\b/i.test(lower) ||
      /\b(aadhaar|aadhar|uidai|myaadhaar)\b/i.test(lower) ||
      /\b(pan(\s+card|\s+application|\s+update|\s+correction)?|tin-nsdl|protean|utiitsl)\b/i.test(lower) ||
      /\b(voter(\s+id|\s+card)?|epic\s+card|election\s+card|nvsp|eci)\b/i.test(lower) ||
      /\b(epfo|provident\s+fund|pf\s+withdrawal|uan)\b/i.test(lower) ||
      /\b(police\s+clearance|pcc|police\s+verification|character\s+certificate)\b/i.test(lower) ||
      /\b(marriage(\s+certificate|\s+cert|\s+registration)?|vivah(\s+panjiyan)?)\b/i.test(lower) ||
      /\b(encumbrance(\s+certificate|\s+cert|\s+ec)?|nil\s+encumbrance)\b/i.test(lower) ||
      /\b(ration(\s+card)?|rashan(\s+card)?|pds(\s+card)?|food\s+security\s+card)\b/i.test(lower) ||
      /\b(tree(\s+cutting|\s+felling|\s+trimming|\s+pruning)?|tree\s+permit)\b/i.test(lower) ||
      /\b(pet(\s+dog|\s+cat|\s+animal)?\s+(registration|licen[sc]e)|dog\s+(licen[sc]e|registration|token)|register(\s+my)?\s+pet(\s+dog)?)\b/i.test(lower) ||
      /\b(death(\s+certificate|\s+cert|\s+registration)?|mrityu\s+praman)\b/i.test(lower) ||
      /\b(caste(\s+certificate|\s+validity)?|jati\s+praman|income(\s+certificate)?|domicile(\s+certificate)?|residence\s+certificate)\b/i.test(lower) ||
      /\b(patta|khata|7\/12|satbara|property\s+card|land\s+mutation|mutation\s+entry)\b/i.test(lower) ||
      /\b(hawker|street\s+vendor|vendor\s+licen[sc]e|vending\s+certificate|feri\s+wala)\b/i.test(lower) ||
      /\b(pension|epic\s+card|solvency\s+certificate|legal\s+heir|succession\s+certificate|non-creamy\s+layer|disability\s+certificate|senior\s+citizen(\s+card|\s+certificate)?|e-shram)\b/i.test(lower) ||
      (/\b(certificate|licen[sc]e|registration|permit|approval|application|apply|renewal|renew|update|correction|transfer|mutation|connection|noc|clearance|sanction|card)\b/i.test(lower) && /\b(municipal|civic|government|sarkari|nagar|ward|corporation|tehsil|rto|rts|panchayat|electricity|gas|pipeline|water|drainage|sewage|property|road|signboard|hoarding|passport|aadhaar|aadhar|uidai|pan|voter|tax|pension|epfo|police)\b/i.test(lower))
    ) {
      // Extract specific task name dynamically
      if (/\b(passport)\b/i.test(lower)) {
        const isReissue = /\b(renew|reissue|renewal|re-issue|lost|damaged|expired)\b/i.test(lower);
        extractedTask = isReissue ? 'Passport Renewal & Re-issue' : 'Passport Application (Fresh / Re-issue)';
        serviceCategory = 'Consular, Passport & Visa Services';
        serviceType = 'Passport Application (Passport Seva)';
        relevantDetails.push('Passport Seva', 'Ministry of External Affairs');
      } else if (/\b(aadhaar|aadhar|uidai|myaadhaar)\b/i.test(lower)) {
        const isUpdate = /\b(update|address|change|modify|correction|name|dob|mobile|phone|photo|biometric)\b/i.test(lower);
        extractedTask = isUpdate ? 'Aadhaar Card Address & Details Update' : 'Aadhaar Enrolment & Update';
        serviceCategory = 'Unique Identification & Citizen Registry';
        serviceType = isUpdate ? 'Aadhaar Address Update (SSUP)' : 'Aadhaar Enrolment';
        relevantDetails.push('Aadhaar Update', 'UIDAI / myAadhaar Portal');
      } else if (/\b(pan(\s+card|\s+application|\s+update|\s+correction)?|tin-nsdl|protean|utiitsl)\b/i.test(lower)) {
        const isPanUpdate = /\b(update|change|correction|modify|reprint|lost)\b/i.test(lower);
        extractedTask = isPanUpdate ? 'PAN Card Changes & Correction (Form 49A/49AA)' : 'New PAN Card Application (Form 49A / e-PAN)';
        serviceCategory = 'Direct Taxation & Financial Identification';
        serviceType = isPanUpdate ? 'PAN Card Correction' : 'New PAN Card Application';
        relevantDetails.push('PAN Card Application', 'Income Tax Department / Protean / NSDL');
      } else if (/\b(voter|epic|election)\b/i.test(lower)) {
        extractedTask = 'Voter ID Registration & Card (Form 6 / Form 8)';
        serviceCategory = 'Electoral & Citizen Franchise';
        serviceType = 'Voter ID Card (ECI)';
        relevantDetails.push('Voter ID Card', 'Election Commission of India');
      } else if (/\b(police\s+clearance|pcc|police\s+verification|character\s+certificate)\b/i.test(lower)) {
        extractedTask = 'Police Clearance Certificate (PCC) & Verification';
        serviceCategory = 'Law Enforcement & Citizen Verification';
        serviceType = 'Police Clearance';
        relevantDetails.push('Police Verification', 'State Police Citizen Portal');
      } else if (/\b(epfo|provident\s+fund|pf\s+withdrawal|uan)\b/i.test(lower)) {
        extractedTask = 'EPFO Provident Fund Withdrawal & UAN Services';
        serviceCategory = 'Labour Welfare & Social Security';
        serviceType = 'Provident Fund (EPFO)';
        relevantDetails.push('EPFO Portal', 'Ministry of Labour');
      } else if (/\b(marriage)\b/i.test(lower)) {
        extractedTask = 'Marriage Certificate Registration';
        serviceCategory = 'Vital Records & Civil Registration';
        serviceType = 'Civil Marriage Registration';
        relevantDetails.push('Marriage Certificate', 'Special Marriage Act / Compulsory Registration');
      } else if (/\b(encumbrance|ec)\b/i.test(lower)) {
        extractedTask = 'Encumbrance Certificate (EC)';
        serviceCategory = 'Registration & Stamps (Revenue)';
        serviceType = 'Property Title Search / Encumbrance';
        relevantDetails.push('Encumbrance Certificate', 'Sub-Registrar Office Revenue Search');
      } else if (/\b(ration)\b/i.test(lower)) {
        const isTransfer = /\b(transfer|surrender|shift|change)\b/i.test(lower);
        extractedTask = isTransfer ? 'Ration Card Transfer & Name Modification' : 'Ration Card Application & Modification';
        serviceCategory = 'Food, Civil Supplies & Consumer Protection';
        serviceType = isTransfer ? 'Ration Card Transfer' : 'Public Distribution System';
        relevantDetails.push('Ration Card Service', 'Civil Supplies Department');
      } else if (/\b(tree)\b/i.test(lower)) {
        extractedTask = 'Tree Cutting & Trimming Permission (Tree Authority)';
        serviceCategory = 'Gardens & Tree Authority';
        serviceType = 'Tree Authority Permission';
        relevantDetails.push('Tree Preservation Act', 'Municipal Tree Authority Permission');
      } else if (/\b(dog|pet)\b/i.test(lower)) {
        extractedTask = 'Pet Dog Registration & Municipal License';
        serviceCategory = 'Public Health & Veterinary Cell';
        serviceType = 'Pet Registration & Rabies Verification';
        relevantDetails.push('Pet Dog License', 'Municipal Veterinary Department');
      } else if (/\b(death)\b/i.test(lower)) {
        extractedTask = 'Death Certificate Registration & Certified Copy';
        serviceCategory = 'Vital Records & Civil Registration';
        serviceType = 'Civil Death Registration';
        relevantDetails.push('Death Certificate', 'Civil Registration System (CRS)');
      } else if (/\b(caste)\b/i.test(lower)) {
        extractedTask = 'Caste Certificate & Validity Certificate';
        serviceCategory = 'Revenue & Social Welfare';
        serviceType = 'Statutory Social Category Certificate';
        relevantDetails.push('Caste Certificate', 'Revenue / Tehsildar Division');
      } else if (/\b(domicile|income)\b/i.test(lower)) {
        extractedTask = /\bdomicile\b/i.test(lower) ? 'Domicile & Nationality Certificate' : 'Income Certificate (Tehsildar)';
        serviceCategory = 'Revenue & Citizen Facilitation';
        serviceType = 'Statutory State Certificate';
        relevantDetails.push('Revenue Tehsildar Certificate');
      } else {
        extractedTask = TaskParser.cleanDynamicTaskName(raw, extractedLocation);
        serviceCategory = 'Civil & Municipal Services';
        serviceType = 'Dynamic Civic Procedure';
        relevantDetails.push('Dynamic Civic Service Request');
      }

      canonicalKey = 'dynamic_civic_task';
      confidence = 0.90;
      needsClarification = false;
    }

    // I. Generic Ambiguous Registration / License Request (e.g. "I want registration pizza football Mumbai" or generic without specific domain)
    else if (/\b(registration|licen[sc]e|certificate|permit|sanction|noc)\b/i.test(lower)) {
      extractedTask = 'Government Citizen Registration / Certificate';
      canonicalKey = null;
      relevantDetails.push('General Citizen Service');
      confidence = 0.35;
      needsClarification = true;
      clarificationType = 'service_selection';
      clarificationTitle = 'What type of government service do you need?';
      clarificationSubtitle = 'You mentioned a registration or certificate, but the specific service was not specified:';
      clarificationReason = 'Generic registration/certificate request without specific civic domain.';
      serviceOptions = TaskParser.getGeneralServiceOptions();
    }

    // J. Non-Civic / Conversational / Unrecognized Queries (e.g. "hello how are you", "tell me about cricket", "pizza football")
    else {
      extractedTask = '';
      canonicalKey = null;
      confidence = 0.0;
      needsClarification = true;
      clarificationType = 'civic_intent_missing';
      clarificationTitle = 'What civic service do you need help with?';
      clarificationSubtitle = 'No municipal or government procedure was detected in your query. CivicPath helps you navigate official citizen procedures in India.';
      clarificationReason = 'No genuine civic or municipal service detected in query.';
      serviceOptions = TaskParser.getGeneralServiceOptions();
      if (!irrelevantText.includes(raw)) {
        irrelevantText.push(raw);
      }
    }

    // 4. Location Conflict or Missing Location Check for Genuine Intent
    if (hasLocationConflict && confidence > 0) {
      needsClarification = true;
      clarificationType = 'location_conflict';
      clarificationTitle = 'We found two different locations. Which location do you want to use?';
      clarificationSubtitle = `Location in request: ${queryLocObj.clean} · Selected location: ${selectedLocObj.clean}`;
      clarificationReason = `You typed "${queryLocObj.clean}", but "${selectedLocObj.clean}" was selected in the location picker.`;
      serviceOptions = [
        {
          title: `Use ${queryLocObj.clean}`,
          location: queryLocObj.full,
          canonicalKey: canonicalKey,
          description: `Location detected from your request: ${queryLocObj.clean}`,
          isLocationChoice: true
        },
        {
          title: `Use ${selectedLocObj.clean}`,
          location: selectedLocObj.full,
          canonicalKey: canonicalKey,
          description: `Selected location: ${selectedLocObj.clean}`,
          isLocationChoice: true
        }
      ];
    } else if (confidence >= 0.8 && isMissingLocation && !needsClarification) {
      needsClarification = true;
      clarificationType = 'location_selection';
      clarificationTitle = 'Select Your City or Municipal Jurisdiction';
      clarificationSubtitle = `To find the exact official municipal procedure for "${extractedTask}", please select your jurisdiction:`;
      clarificationReason = 'Municipal procedures vary by municipal corporation jurisdiction.';
    }

    // Generate human-readable understoodAs label if multilingual or action identified
    let understoodAs = null;
    if (extractedTask) {
      const actionLabel = multiResult.detectedAction ? 
        multiResult.detectedAction.replace('_', ' ').replace(/\b\w/g, c => c.toUpperCase()) : '';
      understoodAs = actionLabel ? `${extractedTask} — ${actionLabel}` : extractedTask;
    }

    return {
      rawQuery: raw,
      task: extractedTask,
      location: extractedLocation,
      serviceCategory,
      serviceType,
      canonicalKey,
      isDynamicProcedure: canonicalKey === 'dynamic_civic_task',
      relevantDetails,
      irrelevantText,
      isMissingLocation,
      hasLocationConflict,
      detectedLocation: queryLocObj ? queryLocObj.full : null,
      detectedLocationClean: queryLocObj ? queryLocObj.clean : null,
      selectedLocation: selectedLocObj ? selectedLocObj.full : null,
      selectedLocationClean: selectedLocObj ? selectedLocObj.clean : null,
      needsClarification,
      clarificationType,
      clarificationTitle,
      clarificationSubtitle,
      clarificationReason,
      serviceOptions,
      clarificationOptions: serviceOptions,
      confidence,
      detectedLanguage: multiResult.detectedLanguage,
      understoodAs
    };
  }
}

export default TaskParser;
