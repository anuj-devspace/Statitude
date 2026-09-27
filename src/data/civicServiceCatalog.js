/**
 * Authoritative Civic Service Suggestion Catalog for CivicPath (React)
 * Maintainable dataset of citizen tasks across Central, State, and Municipal jurisdictions.
 */
export const CIVIC_SERVICE_CATALOG = [
  // 1. Vital Records & Statutory Certificates
  {
    id: 'birth_cert',
    title: 'Birth Certificate',
    category: 'Certificate',
    keywords: ['birth', 'certificate', 'cert', 'janma', 'baby', 'newborn', 'crsorgi', 'registration'],
    description: 'Civil registration and issuance of official digital birth certificate'
  },
  {
    id: 'death_cert',
    title: 'Death Certificate',
    category: 'Certificate',
    keywords: ['death', 'certificate', 'cert', 'mrityu', 'vital', 'records', 'registration'],
    description: 'Civil death registration and certified digital copy'
  },
  {
    id: 'marriage_cert',
    title: 'Marriage Certificate',
    category: 'Certificate',
    keywords: ['marriage', 'certificate', 'cert', 'vivah', 'wedding', 'special marriage'],
    description: 'Statutory marriage registration certificate under Civil Marriage Act'
  },
  {
    id: 'marriage_reg',
    title: 'Marriage Registration',
    category: 'Registration',
    keywords: ['marriage', 'registration', 'register', 'vivah', 'wedding', 'special marriage', 'sdm'],
    description: 'Compulsory marriage registration and SDM appointment'
  },
  {
    id: 'income_cert',
    title: 'Income Certificate',
    category: 'Certificate',
    keywords: ['income', 'certificate', 'cert', 'tehsildar', 'revenue', 'income proof', 'salary'],
    description: 'Revenue Tehsildar income certification for scholarships and welfare'
  },
  {
    id: 'domicile_cert',
    title: 'Domicile / Residence Certificate',
    category: 'Certificate',
    keywords: ['domicile', 'residence', 'certificate', 'cert', 'nationality', 'residential proof', 'citizen'],
    description: 'Official State Domicile and Permanent Residence Certificate'
  },
  {
    id: 'caste_cert',
    title: 'Caste Certificate',
    category: 'Certificate',
    keywords: ['caste', 'certificate', 'cert', 'jati', 'praman', 'social welfare', 'category', 'sc', 'st', 'obc'],
    description: 'Statutory caste certificate issuance by Revenue Sub-Divisional Officer'
  },
  {
    id: 'caste_validity',
    title: 'Caste Validity Certificate',
    category: 'Certificate',
    keywords: ['caste', 'validity', 'certificate', 'cert', 'barti', 'scrutiny committee', 'verification'],
    description: 'Divisional Caste Scrutiny Committee validity verification'
  },

  // 2. National Identity & Citizen Registry (Aadhaar, Passport, PAN, Voter)
  {
    id: 'aadhaar_enrol',
    title: 'Aadhaar Enrolment / Create Aadhaar',
    category: 'Identity',
    keywords: ['aadhaar', 'aadhar', 'enrolment', 'enrollment', 'create', 'new', 'uidai', 'identity', 'apply'],
    description: 'Fresh 12-digit Unique Identification (Aadhaar) biometric enrollment'
  },
  {
    id: 'aadhaar_addr',
    title: 'Update Aadhaar Address',
    category: 'Identity',
    keywords: ['aadhaar', 'aadhar', 'address', 'update', 'change', 'ssup', 'uidai', 'modify', 'correction'],
    description: 'Online Self-Service Update Portal (SSUP) address change with PoA'
  },
  {
    id: 'aadhaar_details',
    title: 'Update Aadhaar Details',
    category: 'Identity',
    keywords: ['aadhaar', 'aadhar', 'update', 'details', 'name', 'mobile', 'biometric', 'photo', 'dob', 'uidai'],
    description: 'Demographic and biometric correction at Aadhaar Seva Kendra'
  },
  {
    id: 'passport_new',
    title: 'New Passport Application',
    category: 'Passport',
    keywords: ['passport', 'new', 'fresh', 'apply', 'application', 'mea', 'passport seva', 'rpo', 'psk'],
    description: 'Fresh 36/60-page Indian passport application via Passport Seva'
  },
  {
    id: 'passport_reissue',
    title: 'Passport Re-issue / Renewal',
    category: 'Passport',
    keywords: ['passport', 'reissue', 're-issue', 'renewal', 'renew', 'expired', 'lost', 'damaged', 'mea'],
    description: 'Passport renewal upon expiry, exhaustion of pages, or damage'
  },
  {
    id: 'pan_new',
    title: 'New PAN Card Application',
    category: 'Tax & Identity',
    keywords: ['pan', 'new', 'card', 'apply', 'form 49a', 'e-pan', 'income tax', 'protean', 'tin', 'nsdl'],
    description: 'Allotment of 10-digit alphanumeric Permanent Account Number'
  },
  {
    id: 'pan_update',
    title: 'PAN Card Correction / Update',
    category: 'Tax & Identity',
    keywords: ['pan', 'card', 'correction', 'update', 'change', 'modify', 'reprint', 'income tax', 'protean'],
    description: 'Demographic changes and reprint of physical laminated PAN card'
  },
  {
    id: 'voter_new',
    title: 'New Voter Registration',
    category: 'Electoral',
    keywords: ['voter', 'voters', 'registration', 'new', 'register', 'form 6', 'epic', 'eci', 'election'],
    description: 'First-time inclusion of name in electoral roll and EPIC issuance'
  },
  {
    id: 'voter_update',
    title: 'Voter ID Update / Correction',
    category: 'Electoral',
    keywords: ['voter', 'voters', 'id', 'update', 'correction', 'change', 'form 8', 'epic', 'eci'],
    description: 'Demographic modifications and digital e-EPIC download'
  },
  {
    id: 'voter_addr',
    title: 'Address Change in Voter ID',
    category: 'Electoral',
    keywords: ['voter', 'voters', 'address', 'change', 'shifting', 'constituency', 'form 8', 'epic', 'eci'],
    description: 'Constituency shifting and residential address update on voter roll'
  },

  // 3. Transport & Driving Licences
  {
    id: 'driving_new',
    title: 'New Driving Licence',
    category: 'Licence',
    keywords: ['driving', 'driver', 'licence', 'license', 'new', 'permanent dl', 'sarathi', 'parivahan', 'rto', 'apply'],
    description: 'Automated track driving test and smart card permanent driving license'
  },
  {
    id: 'driving_renew',
    title: 'Driving Licence Renewal',
    category: 'Licence',
    keywords: ['driving', 'driver', 'licence', 'license', 'renewal', 'renew', 'expired', 'sarathi', 'rto'],
    description: 'Periodic validity extension of smart card driving licence'
  },
  {
    id: 'driving_addr',
    title: 'Driving Licence Address Change',
    category: 'Licence',
    keywords: ['driving', 'driver', 'licence', 'license', 'address', 'change', 'update', 'transfer', 'rto'],
    description: 'Jurisdictional RTO address transfer on driving license smart card'
  },
  {
    id: 'learning_license',
    title: 'Learner Licence Application',
    category: 'Licence',
    keywords: ['learning', 'learner', 'licence', 'license', 'driving', 'll', 'parivahan', 'sarathi', 'rto'],
    description: 'Online computer test and preliminary learner licence issuance'
  },

  // 4. Commercial & Business Registration
  {
    id: 'shop_act',
    title: 'Shop & Establishment Registration',
    category: 'Business',
    keywords: ['shop', 'establishment', 'gumasta', 'business', 'registration', 'register', 'labour', 'commercial'],
    description: 'Mandatory commercial establishment registration under State Shops Act'
  },
  {
    id: 'trade_license',
    title: 'Trade Licence',
    category: 'Business & Licence',
    keywords: ['trade', 'licence', 'license', 'business', 'municipal', 'section 394', 'factory', 'storage', 'commercial'],
    description: 'Municipal public health trade clearance for commercial premises'
  },
  {
    id: 'udyam_msme',
    title: 'MSME / Udyam Registration',
    category: 'Business',
    keywords: ['msme', 'udyam', 'business', 'registration', 'micro', 'small', 'enterprise', 'free', 'central'],
    description: 'Zero-fee national MSME recognition for priority sector benefits'
  },
  {
    id: 'gst_reg',
    title: 'GST Registration',
    category: 'Business & Tax',
    keywords: ['gst', 'gstin', 'registration', 'goods and services tax', 'business', 'tax', 'indirect tax'],
    description: 'National 15-digit Goods and Services Tax Identification Number'
  },
  {
    id: 'fssai_food',
    title: 'Food Safety Licence / Registration (FSSAI)',
    category: 'Business & Licence',
    keywords: ['fssai', 'foscos', 'food', 'restaurant', 'eating', 'licence', 'license', 'safety', 'cafe', 'hotel'],
    description: 'Statutory 14-digit Food Business Operator (FBO) license'
  },

  // 5. Property & Land Records
  {
    id: 'property_tax',
    title: 'Property Tax',
    category: 'Property & Tax',
    keywords: ['property', 'tax', 'property tax', 'house tax', 'assessment', 'ptax', 'mutation', 'bill', 'payment'],
    description: 'Municipal property tax assessment return, SAC number, and bill payment'
  },
  {
    id: 'property_reg',
    title: 'Property Registration',
    category: 'Property',
    keywords: ['property', 'registration', 'register', 'sale deed', 'stamps', 'sub-registrar', 'igrmaharashtra'],
    description: 'Stamp duty adjudication and Sub-Registrar deed registration'
  },
  {
    id: 'encumbrance_cert',
    title: 'Encumbrance Certificate (EC)',
    category: 'Property & Certificate',
    keywords: ['encumbrance', 'ec', 'property', 'certificate', 'cert', 'title search', 'nil encumbrance'],
    description: 'Sub-Registrar verified property title search and liability certification'
  },

  // 6. Utilities & Municipal Works
  {
    id: 'water_new',
    title: 'New Water Connection',
    category: 'Utilities',
    keywords: ['water', 'connection', 'new', 'water supply', 'pipeline', 'meter', 'aquatax', 'municipal', 'tap'],
    description: 'Municipal drinking water pipeline tapping and consumer water meter installation'
  },
  {
    id: 'water_bill_tax',
    title: 'Water Bill / Property Water Tax',
    category: 'Utilities & Tax',
    keywords: ['water', 'tax', 'water tax', 'water bill', 'bill', 'meter', 'aquatax', 'dues', 'payment', 'charges'],
    description: 'Municipal water assessment billing and online tariff ledger clearance'
  },
  {
    id: 'water_transfer',
    title: 'Water Connection Transfer',
    category: 'Utilities',
    keywords: ['water', 'connection', 'transfer', 'name change', 'mutation', 'ownership'],
    description: 'Municipal water connection ownership transfer and consumer ledger update'
  },
  {
    id: 'building_permit',
    title: 'Building Plan Sanction & Permission',
    category: 'Urban Planning',
    keywords: ['building', 'permission', 'permit', 'sanction', 'obps', 'commencement', 'iod', 'architectural'],
    description: 'Online Building Permission System (OBPS) approval under UDCPR'
  },
  {
    id: 'tree_cutting',
    title: 'Tree Trimming / Cutting Permission',
    category: 'Municipal',
    keywords: ['tree', 'cutting', 'trimming', 'pruning', 'felling', 'tree authority', 'gardens'],
    description: 'Tree Authority inspection and statutory pruning permission'
  },
  {
    id: 'pet_dog_license',
    title: 'Pet Dog Registration & Licence',
    category: 'Municipal & Licence',
    keywords: ['pet', 'dog', 'license', 'licence', 'registration', 'animal', 'veterinary', 'rabies'],
    description: 'Municipal veterinary pet license and anti-rabies verification token'
  },

  // 7. Civil Supplies (Ration Card)
  {
    id: 'ration_card',
    title: 'Ration Card',
    category: 'Civil Supplies',
    keywords: ['ration', 'rashan', 'card', 'new', 'apply', 'pds', 'nfsa', 'food security', 'rcms', 'bpl'],
    description: 'National Food Security and Public Distribution System ration card enrollment'
  },
  {
    id: 'ration_transfer',
    title: 'Ration Card Transfer',
    category: 'Civil Supplies',
    keywords: ['ration', 'rashan', 'card', 'transfer', 'surrender', 'shift', 'pds', 'rcms', 'migration'],
    description: 'Inter-district/state ration card transfer and migration certificate'
  },
  {
    id: 'ration_update',
    title: 'Ration Card Update',
    category: 'Civil Supplies',
    keywords: ['ration', 'rashan', 'card', 'update', 'member', 'addition', 'name', 'pds', 'rcms', 'change'],
    description: 'Inclusion or deletion of family beneficiaries on existing ration card'
  },

  // 8. Police Verification & Clearances
  {
    id: 'police_clearance',
    title: 'Police Clearance Certificate (PCC)',
    category: 'Police & Verification',
    keywords: ['police', 'clearance', 'pcc', 'verification', 'character', 'certificate', 'cert', 'mea', 'background'],
    description: 'Jurisdictional police character verification and PCC issuance for passport/employment'
  }
];
