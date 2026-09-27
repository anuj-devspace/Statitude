/**
 * Multilingual & Hinglish Natural-Language Understanding Service for CivicPath (React)
 * Handles Hindi, Marathi, Hinglish, Marathi-English mixed language, and Devanagari transliteration.
 */
export class MultilingualService {
  // Common conversational fillers and modal verb phrases in Hindi, Hinglish, and Marathi
  static HINGLISH_FILLERS = [
    /\b(mujhe|muze|humko|hume|hum|hamko|ham|main|mai|mera|meri|mere|apna|apni|apne)\b/gi,
    /\b(mala|aamhala|aamhala|aamhi|majha|majhi|majhe|aamcha|aamchi|aamche|swataha)\b/gi,
    /\b(chahiye|chahata\s+hoon|chahati\s+hoon|chahate\s+hai|havay|hava\s+aahe|havi\s+aahe|have\s+aahe)\b/gi,
    /\b(banana\s+hai|banwana\s+hai|banwa\s+do|banaye|banayein|banao|banvavaye|banwao)\b/gi,
    /\b(kadhaycha\s+aahe|kadhaychi\s+aahe|kadhayche\s+aahe|kadhun\s+dya|kadhne|milvaycha\s+aahe)\b/gi,
    /\b(karwana\s+hai|karana\s+hai|karna\s+hai|karni\s+hai|karne\s+hai|karna\s+chahta\s+hu|karna\s+chahti\s+hu)\b/gi,
    /\b(karaycha\s+aahe|karaychi\s+aahe|karayche\s+aahe|karun\s+pahije|karun\s+dya|karne\s+aahe)\b/gi,
    /\b(kaise\s+kare|kaise\s+karen|kaise\s+hoga|kaha\s+se|kaise\s+milega|kya\s+process\s+hai|kya\s+tarika\s+hai)\b/gi,
    /\b(kase\s+karave|kuthe\s+milel|kasa\s+milnar|kasa\s+karaycha|kay\s+process\s+aahe)\b/gi,
    /\b(bataye|bataiye|batao|sangava|sanga|kripya|krupaya|please|madat\s+kara|help\s+karo)\b/gi,
    /\b(hai|hain|tha|the|thi|hoga|hogi|aahe|aahet|hote|hoti|hota|aaste)\b/gi,
    /\b(ka|ki|ke|ko|par|se|ne|var|varcha|varchi|varcha|cha|chi|che|sathi|madhil|pasun)\b/gi
  ];

  // Devanagari conversational fillers
  static DEVANAGARI_FILLERS = [
    /\b(मुझे|हमें|हमे|हमको|मेरा|मेरी|मेरे|अपना|अपनी|अपने)\b/gu,
    /\b(मला|आम्हाला|आम्ही|माझा|माझी|माझे|आमचा|आमची|आमचे)\b/gu,
    /\b(चाहिए|चाहता\s+हूं|चाहती\s+हूं|चाहते\s+हैं|हवं\s+आहे|हवी\s+आहे|हवे\s+आहे|पाहिजे|हवे)\b/gu,
    /\b(बनवाना\s+है|बनाना\s+है|बनवा\s+दो|बनाओ|बनवाओ|काढायचं\s+आहे|काढायची\s+आहे|काढायचे\s+आहे|काढून\s+द्या)\b/gu,
    /\b(करना\s+है|करवाना\s+है|करनी\s+है|करने\s+हैं|करायचं\s+आहे|करायची\s+आहे|करायचे\s+आहे|करावे)\b/gu,
    /\b(बदलना\s+है|बदलवाना\s+है|बदलायचा\s+आहे|बदलायची\s+आहे|बदलायचे\s+आहे|अपडेट\s+करना\s+है|रिन्यू\s+करना\s+है)\b/gu,
    /\b(कैसे\s+करें|कैसे\s+होगा|कहां\s+से|कैसे\s+मिलेगा|क्या\s+प्रक्रिया\s+है|कसे\s+करावे|कुठे\s+मिळेल|कसं\s+मिळणार)\b/gu,
    /\b(बताएं|बताइए|बताओ|सांगा|कृपया|मदत\s+करा|मदत\s+हवी|मदद\s+चाहिए)\b/gu,
    /\b(है|हैं|था|थे|थी|होगा|होगी|आहे|आहेत|होते|होती|होता)\b/gu,
    /\b(का|की|के|को|पर|से|ने|वर|वरचा|वरची|वरचे|चा|ची|चे|साठी|मधील|पासून)\b/gu
  ];

  // Helper to build robust Unicode/Devanagari compatible pattern
  static makePattern(strList) {
    const escaped = strList.map(s => s.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&')).join('|');
    return new RegExp(`(?:^|[^\\u0900-\\u097Fa-zA-Z0-9])(${escaped})(?=[^\\u0900-\\u097Fa-zA-Z0-9]|$)`, 'giu');
  }

  // Multilingual term dictionary mapping Indic terms & phrases to English canonical concepts
  static INDIC_TERM_MAP = [
    // 1. Vital Records
    { patterns: [/(?:^|[^\u0900-\u097Fa-zA-Z0-9])(जन्म\s*प्रमाण(?:\s*पत्र)?|जन्म\s*प्रमाणपत्र|जन्म\s*दाखला|जनम\s*प्रमाण(?:\s*पत्र)?|janma\s*praman(?:\s*patra)?|janma\s*dakhla|janm\s*praman|janma\s*certificate)(?=[^\u0900-\u097Fa-zA-Z0-9]|$)/giu], replace: 'birth certificate' },
    { patterns: [/(?:^|[^\u0900-\u097Fa-zA-Z0-9])(मृत्यू\s*प्रमाण(?:\s*पत्र)?|मृत्यु\s*प्रमाण(?:\s*पत्र)?|मृत्यु\s*प्रमाणपत्र|मरण\s*दाखला|mrityu\s*praman(?:\s*patra)?|mrityu\s*dakhla|maran\s*dakhla|death\s*dakhla)(?=[^\u0900-\u097Fa-zA-Z0-9]|$)/giu], replace: 'death certificate' },
    { patterns: [/(?:^|[^\u0900-\u097Fa-zA-Z0-9])(विवाह\s*नोंदणी|विवाह\s*प्रमाणपत्र|विवाह\s*प्रमाण(?:\s*पत्र)?|लग्न\s*दाखला|शादी\s*सर्टिफिकेट|शादी\s*का\s*सर्टिफिकेट|शादी\s*पंजीकरण|vivah\s*panjiyan|vivah\s*nondani|vivah\s*praman|lagna\s*dakhla|shadi\s*certificate|shadi\s*registration)(?=[^\u0900-\u097Fa-zA-Z0-9]|$)/giu], replace: 'marriage registration certificate' },

    // 2. Revenue Certificates
    { patterns: [/(?:^|[^\u0900-\u097Fa-zA-Z0-9])(उत्पन्न\s*प्रमाणपत्र|उत्पन्नाचा\s*दाखला|उत्पन्न\s*दाखला|आय\s*प्रमाण(?:\s*पत्र)?|आय\s*प्रमाणपत्र|utpanna\s*dakhla|utpannacha\s*dakhla|aay\s*praman(?:\s*patra)?|aay\s*praman|income\s*dakhla)(?=[^\u0900-\u097Fa-zA-Z0-9]|$)/giu], replace: 'income certificate' },
    { patterns: [/(?:^|[^\u0900-\u097Fa-zA-Z0-9])(अधिवास\s*प्रमाणपत्र|रहिवासी\s*दाखला|निवास\s*प्रमाण(?:\s*पत्र)?|रहवासी\s*दाखला|निवास\s*प्रमाणपत्र|domicile\s*dakhla|rahavasi\s*dakhla|nivas\s*praman(?:\s*patra)?|mool\s*niwas)(?=[^\u0900-\u097Fa-zA-Z0-9]|$)/giu], replace: 'domicile residence certificate' },
    { patterns: [/(?:^|[^\u0900-\u097Fa-zA-Z0-9])(जात\s*प्रमाणपत्र|जातीचा\s*दाखला|जाति\s*प्रमाण(?:\s*पत्र)?|जाति\s*दाखिला|जात\s*दाखला|jati\s*praman(?:\s*patra)?|jat\s*dakhla|jaticha\s*dakhla|jaat\s*certificate)(?=[^\u0900-\u097Fa-zA-Z0-9]|$)/giu], replace: 'caste certificate' },
    { patterns: [/(?:^|[^\u0900-\u097Fa-zA-Z0-9])(जात\s*पडताळणी|जाति\s*सत्यापन|jat\s*padtalni|caste\s*validity)(?=[^\u0900-\u097Fa-zA-Z0-9]|$)/giu], replace: 'caste validity certificate' },

    // 3. National Identity
    { patterns: [/(?:^|[^\u0900-\u097Fa-zA-Z0-9])(आधार\s*कार्ड|आधार|aadhar\s*card|aadhaar\s*card|aadhar|aadhaar|uidai|myaadhaar)(?=[^\u0900-\u097Fa-zA-Z0-9]|$)/giu], replace: 'aadhaar card' },
    { patterns: [/(?:^|[^\u0900-\u097Fa-zA-Z0-9])(पासपोर्ट|पारपत्र|passport\s*seva|pasport|passport)(?=[^\u0900-\u097Fa-zA-Z0-9]|$)/giu], replace: 'passport' },
    { patterns: [/(?:^|[^\u0900-\u097Fa-zA-Z0-9])(पॅन\s*कार्ड|पैन\s*कार्ड|pan\s*card|pancard|pan)(?=[^\u0900-\u097Fa-zA-Z0-9]|$)/giu], replace: 'pan card' },
    { patterns: [/(?:^|[^\u0900-\u097Fa-zA-Z0-9])(मतदार\s*ओळखपत्र|मतदाता\s*पहचान\s*पत्र|मतदार\s*कार्ड|इलेक्शन\s*कार्ड|voter\s*id|voter\s*card|matdar\s*card|election\s*card|epic\s*card)(?=[^\u0900-\u097Fa-zA-Z0-9]|$)/giu], replace: 'voter id card' },
    { patterns: [/(?:^|[^\u0900-\u097Fa-zA-Z0-9])(रेशन\s*कार्ड|राशन\s*कार्ड|rashan\s*card|ration\s*card|rashan|ration|pds\s*card)(?=[^\u0900-\u097Fa-zA-Z0-9]|$)/giu], replace: 'ration card' },

    // 4. Transport & Driving
    { patterns: [/(?:^|[^\u0900-\u097Fa-zA-Z0-9])(ड्रायव्हिंग(?:\s*लायसन्स)?|ड्राइविंग(?:\s*लाइसेंस)?|चालक\s*परवाना|driving\s*licence|driving\s*license|driver\s*license|driving\s*parwana|chalak\s*parwana|dl)(?=[^\u0900-\u097Fa-zA-Z0-9]|$)/giu], replace: 'driving licence' },
    { patterns: [/(?:^|[^\u0900-\u097Fa-zA-Z0-9])(लर्निंग(?:\s*लायसन्स)?|लर्नर(?:\s*लाइसेंस)?|learning\s*license|learner\s*license|ll)(?=[^\u0900-\u097Fa-zA-Z0-9]|$)/giu], replace: 'learner licence' },

    // 5. Commercial & Business
    { patterns: [/(?:^|[^\u0900-\u097Fa-zA-Z0-9])(गुमास्ता(?:\s*लायसन्स|\s*नोंदणी)?|दुकान\s*नोंदणी|दुकान\s*पंजीकरण|shop\s*register|shop\s*registration|gumasta\s*registration|gumasta\s*license|gumasta|shop\s*act|dukan\s*registration|dukan\s*panjiyan)(?=[^\u0900-\u097Fa-zA-Z0-9]|$)/giu], replace: 'shop establishment registration' },
    { patterns: [/(?:^|[^\u0900-\u097Fa-zA-Z0-9])(उद्योग\s*नोंदणी|उद्यम\s*रजिस्ट्रेशन|उद्यम(?:\s*नोंदणी)?|msme\s*registration|udyam\s*registration|udyam|msme)(?=[^\u0900-\u097Fa-zA-Z0-9]|$)/giu], replace: 'udyam msme registration' },
    { patterns: [/(?:^|[^\u0900-\u097Fa-zA-Z0-9])(व्यापार\s*परवाना|ट्रेड\s*लाइसेंस|trade\s*licence|trade\s*license|vyapar\s*parwana)(?=[^\u0900-\u097Fa-zA-Z0-9]|$)/giu], replace: 'trade licence' },
    { patterns: [/(?:^|[^\u0900-\u097Fa-zA-Z0-9])(जीएसटी(?:\s*नोंदणी|\s*रजिस्ट्रेशन)?|gst\s*registration|gstin|gst)(?=[^\u0900-\u097Fa-zA-Z0-9]|$)/giu], replace: 'gst registration' },
    { patterns: [/(?:^|[^\u0900-\u097Fa-zA-Z0-9])(अन्न\s*सुरक्षा(?:\s*परवाना)?|खाद्य\s*लाइसेंस|fssai\s*license|fssai\s*licence|food\s*license|foscos)(?=[^\u0900-\u097Fa-zA-Z0-9]|$)/giu], replace: 'fssai food safety license' },

    // 6. Property & Municipal Utilities
    { patterns: [/(?:^|[^\u0900-\u097Fa-zA-Z0-9])(मालमत्ता\s*कर|घरपट्टी|संपत्ति\s*कर|गृहकर|property\s*tax|malamatta\s*kar|ghar\s*patti|sampatti\s*kar|ptax|house\s*tax)(?=[^\u0900-\u097Fa-zA-Z0-9]|$)/giu], replace: 'property tax' },
    { patterns: [/(?:^|[^\u0900-\u097Fa-zA-Z0-9])(पाणी\s*कनेक्शन|पाणी\s*पट्टी|पानी\s*का\s*कनेक्शन|पानी\s*कनेक्शन|जल\s*कर|water\s*connection|pani\s*connection|jal\s*tax|aquatax|water\s*tax)(?=[^\u0900-\u097Fa-zA-Z0-9]|$)/giu], replace: 'water connection' },
    { patterns: [/(?:^|[^\u0900-\u097Fa-zA-Z0-9])(इमारत\s*परवानगी|बांधकाम\s*परवानगी|भवन\s*निर्माण\s*अनुमति|building\s*permission|building\s*sanction|bandhkam\s*parwangi|obps)(?=[^\u0900-\u097Fa-zA-Z0-9]|$)/giu], replace: 'building plan permission' },
    { patterns: [/(?:^|[^\u0900-\u097Fa-zA-Z0-9])(झाडे\s*तोडणे(?:\s*परवानगी)?|झाड\s*छाटणी|पेड़\s*काटने\s*की\s*अनुमति|पेड़\s*कटाई|tree\s*cutting\s*permission|tree\s*trimming|zaad\s*todne|tree\s*authority)(?=[^\u0900-\u097Fa-zA-Z0-9]|$)/giu], replace: 'tree cutting trimming permission' },
    { patterns: [/(?:^|[^\u0900-\u097Fa-zA-Z0-9])(कुत्रा\s*नोंदणी|कुत्ते\s*का\s*लाइसेंस|pet\s*dog\s*license|kutra\s*license|dog\s*registration)(?=[^\u0900-\u097Fa-zA-Z0-9]|$)/giu], replace: 'pet dog registration licence' },
    { patterns: [/(?:^|[^\u0900-\u097Fa-zA-Z0-9])(पोलीस\s*पडताळणी|पोलीस\s*चारित्र्य\s*दाखला|पुलिस\s*सत्यापन|police\s*clearance|police\s*verification|pcc|charitra\s*praman)(?=[^\u0900-\u097Fa-zA-Z0-9]|$)/giu], replace: 'police clearance certificate' },
    { patterns: [/(?:^|[^\u0900-\u097Fa-zA-Z0-9])(बोजा\s*दाखला|भार\s*प्रमाणपत्र|encumbrance\s*certificate|nil\s*encumbrance|ec\s*certificate)(?=[^\u0900-\u097Fa-zA-Z0-9]|$)/giu], replace: 'encumbrance certificate' }
  ];

  // Action / Verb mappings
  static INDIC_ACTION_MAP = [
    // Address Update / Change
    { patterns: [/(?:^|[^\u0900-\u097Fa-zA-Z0-9])(पता\s*बदलना|पत्ता\s*बदलायचा|पत्ता\s*बदल|पता\s*अपडेट|पत्ता\s*बदला|पता\s*बदलो|पत्ता\s*बदलणे|address\s*change|address\s*update|address\s*badalna|patta\s*badlaycha|patta\s*change|address\s*badal|patta\s*badla)(?=[^\u0900-\u097Fa-zA-Z0-9]|$)/giu], action: 'address_change', term: 'address change update' },
    
    // Renewal / Re-issue
    { patterns: [/(?:^|[^\u0900-\u097Fa-zA-Z0-9])(नवीनीकरण|नूतनीकरण|रिन्यू|नया\s*करवाना|नूतनीकरण\s*करणे|renew\s*karna|renew\s*karwana|renew\s*karaycha|renew|renewal|reissue|re-issue)(?=[^\u0900-\u097Fa-zA-Z0-9]|$)/giu], action: 'renewal', term: 'renewal re-issue' },
    
    // Transfer / Migration
    { patterns: [/(?:^|[^\u0900-\u097Fa-zA-Z0-9])(स्थानांतरण|बदली|ट्रांसफर|transfer\s*karna|transfer\s*karaycha|transfer|shift|shifing|sthanantaran)(?=[^\u0900-\u097Fa-zA-Z0-9]|$)/giu], action: 'transfer', term: 'transfer name change' },
    
    // New / Application / Obtain
    { patterns: [/(?:^|[^\u0900-\u097Fa-zA-Z0-9])(नया|नवीन|बनवाना|बनाना|काढायचं|काढायचे|काढणे|आवेदन|नोंदणी|पंजीकरण|banana|banwana|kadhaycha|kadhaychi|apply\s*karna|register\s*karna|nondani|panjiyan|new|apply|register)(?=[^\u0900-\u097Fa-zA-Z0-9]|$)/giu], action: 'apply', term: 'new application registration' },

    // Correction / Update
    { patterns: [/(?:^|[^\u0900-\u097Fa-zA-Z0-9])(सुधार|दुरूस्ती|दुरूस्त|दुरूस्ती\s*करणे|correction|correction\s*karna|durusti|sudhar|update|modify)(?=[^\u0900-\u097Fa-zA-Z0-9]|$)/giu], action: 'correction', term: 'correction update modification' }
  ];

  // Indic script city mapping (Devanagari to Canonical English City Names)
  static INDIC_CITY_MAP = [
    { key: 'mumbai', patterns: [/(?:^|[^\u0900-\u097Fa-zA-Z0-9])(मुंबई|बॉम्बे|mumbai|bombay|mcgm|bmc)(?=[^\u0900-\u097Fa-zA-Z0-9]|$)/giu], clean: 'Mumbai', full: 'Mumbai, Maharashtra' },
    { key: 'pune', patterns: [/(?:^|[^\u0900-\u097Fa-zA-Z0-9])(पुणे|पिंपरी|चिंचवड|pune|pmc|pcmc)(?=[^\u0900-\u097Fa-zA-Z0-9]|$)/giu], clean: 'Pune', full: 'Pune, Maharashtra' },
    { key: 'thane', patterns: [/(?:^|[^\u0900-\u097Fa-zA-Z0-9])(ठाणे|ठाणे\s*शहर|thane|tmc)(?=[^\u0900-\u097Fa-zA-Z0-9]|$)/giu], clean: 'Thane', full: 'Thane, Maharashtra' },
    { key: 'nashik', patterns: [/(?:^|[^\u0900-\u097Fa-zA-Z0-9])(नाशिक|नासिक|nashik|nmc)(?=[^\u0900-\u097Fa-zA-Z0-9]|$)/giu], clean: 'Nashik', full: 'Nashik, Maharashtra' },
    { key: 'nagpur', patterns: [/(?:^|[^\u0900-\u097Fa-zA-Z0-9])(नागपूर|नागपुर|nagpur)(?=[^\u0900-\u097Fa-zA-Z0-9]|$)/giu], clean: 'Nagpur', full: 'Nagpur, Maharashtra' },
    { key: 'delhi', patterns: [/(?:^|[^\u0900-\u097Fa-zA-Z0-9])(दिल्ली|नवी\s*दिल्ली|नई\s*दिल्ली|delhi|new\s*delhi|mcd)(?=[^\u0900-\u097Fa-zA-Z0-9]|$)/giu], clean: 'Delhi', full: 'Delhi' },
    { key: 'bengaluru', patterns: [/(?:^|[^\u0900-\u097Fa-zA-Z0-9])(बेंगलुरु|बंगलोर|bengaluru|bangalore|bbmp)(?=[^\u0900-\u097Fa-zA-Z0-9]|$)/giu], clean: 'Bengaluru', full: 'Bengaluru, Karnataka' },
    { key: 'hyderabad', patterns: [/(?:^|[^\u0900-\u097Fa-zA-Z0-9])(हैदराबाद|hyderabad|ghmc)(?=[^\u0900-\u097Fa-zA-Z0-9]|$)/giu], clean: 'Hyderabad', full: 'Hyderabad, Telangana' },
    { key: 'chennai', patterns: [/(?:^|[^\u0900-\u097Fa-zA-Z0-9])(चेन्नई|मद्रास|chennai|madras)(?=[^\u0900-\u097Fa-zA-Z0-9]|$)/giu], clean: 'Chennai', full: 'Chennai, Tamil Nadu' },
    { key: 'kolkata', patterns: [/(?:^|[^\u0900-\u097Fa-zA-Z0-9])(कोलकाता|कलकत्ता|kolkata|calcutta)(?=[^\u0900-\u097Fa-zA-Z0-9]|$)/giu], clean: 'Kolkata', full: 'Kolkata, West Bengal' },
    { key: 'ahmedabad', patterns: [/(?:^|[^\u0900-\u097Fa-zA-Z0-9])(अहमदाबाद|अमदावाद|ahmedabad)(?=[^\u0900-\u097Fa-zA-Z0-9]|$)/giu], clean: 'Ahmedabad', full: 'Ahmedabad, Gujarat' },
    { key: 'jaipur', patterns: [/(?:^|[^\u0900-\u097Fa-zA-Z0-9])(जयपूर|जयपुर|jaipur)(?=[^\u0900-\u097Fa-zA-Z0-9]|$)/giu], clean: 'Jaipur', full: 'Jaipur, Rajasthan' },
    { key: 'lucknow', patterns: [/(?:^|[^\u0900-\u097Fa-zA-Z0-9])(लखनौ|लखनऊ|lucknow)(?=[^\u0900-\u097Fa-zA-Z0-9]|$)/giu], clean: 'Lucknow', full: 'Lucknow, Uttar Pradesh' },
    { key: 'chandigarh', patterns: [/(?:^|[^\u0900-\u097Fa-zA-Z0-9])(चंदीगड|चंडीगढ़|chandigarh)(?=[^\u0900-\u097Fa-zA-Z0-9]|$)/giu], clean: 'Chandigarh', full: 'Chandigarh' },
    { key: 'navi_mumbai', patterns: [/(?:^|[^\u0900-\u097Fa-zA-Z0-9])(नवी\s*मुंबई|नयी\s*मुंबई|navi\s*mumbai)(?=[^\u0900-\u097Fa-zA-Z0-9]|$)/giu], clean: 'Navi Mumbai', full: 'Navi Mumbai, Maharashtra' },
    { key: 'aurangabad', patterns: [/(?:^|[^\u0900-\u097Fa-zA-Z0-9])(औरंगाबाद|छत्रपती\s*संभाजीनगर|chhatrapati\s*sambhajinagar)(?=[^\u0900-\u097Fa-zA-Z0-9]|$)/giu], clean: 'Chhatrapati Sambhajinagar', full: 'Chhatrapati Sambhajinagar, Maharashtra' },
    { key: 'solapur', patterns: [/(?:^|[^\u0900-\u097Fa-zA-Z0-9])(सोलापूर|सोलापुर|solapur)(?=[^\u0900-\u097Fa-zA-Z0-9]|$)/giu], clean: 'Solapur', full: 'Solapur, Maharashtra' },
    { key: 'kolhapur', patterns: [/(?:^|[^\u0900-\u097Fa-zA-Z0-9])(कोल्हापूर|कोल्हापुर|kolhapur)(?=[^\u0900-\u097Fa-zA-Z0-9]|$)/giu], clean: 'Kolhapur', full: 'Kolhapur, Maharashtra' },
    { key: 'surat', patterns: [/(?:^|[^\u0900-\u097Fa-zA-Z0-9])(सुरत|सूरत|surat)(?=[^\u0900-\u097Fa-zA-Z0-9]|$)/giu], clean: 'Surat', full: 'Surat, Gujarat' },
    { key: 'varanasi', patterns: [/(?:^|[^\u0900-\u097Fa-zA-Z0-9])(वाराणसी|बनारस|काशी|varanasi|banaras)(?=[^\u0900-\u097Fa-zA-Z0-9]|$)/giu], clean: 'Varanasi', full: 'Varanasi, Uttar Pradesh' },
    { key: 'patna', patterns: [/(?:^|[^\u0900-\u097Fa-zA-Z0-9])(पाटणा|पटना|patna)(?=[^\u0900-\u097Fa-zA-Z0-9]|$)/giu], clean: 'Patna', full: 'Patna, Bihar' },
    { key: 'kochi', patterns: [/(?:^|[^\u0900-\u097Fa-zA-Z0-9])(कोची|कोचीन|kochi|cochin)(?=[^\u0900-\u097Fa-zA-Z0-9]|$)/giu], clean: 'Kochi', full: 'Kochi, Kerala' }
  ];

  /**
   * Detect language family of input string
   * @param {string} text
   * @returns {string} 'devanagari_hi' | 'devanagari_mr' | 'hinglish' | 'marathi_mixed' | 'en'
   */
  static detectLanguage(text) {
    if (!text || typeof text !== 'string') return 'en';
    const isDevanagari = /[\u0900-\u097F]/.test(text);

    if (isDevanagari) {
      if (/\b(मला|आम्हाला|काढायचं|करायचं|दाखला|पडताळणी|नोंदणी|आहे|नाही|वरचा|साठी)\b/u.test(text)) {
        return 'devanagari_mr';
      }
      return 'devanagari_hi';
    }

    // Check Latin script Hinglish / Marathi keywords
    if (/\b(mujhe|muze|humko|hume|banana|banwana|karna\s+hai|chahiye|batao|kaise|mein|me)\b/i.test(text)) {
      return 'hinglish';
    }
    if (/\b(mala|aamhala|karaycha|kadhaycha|dakhla|aahe|madhe|madhye|padtalni|nondani)\b/i.test(text)) {
      return 'marathi_mixed';
    }

    return 'en';
  }

  /**
   * Extract location from multilingual text supporting Indic script, spatial prepositions and postpositions
   * e.g. "Mumbai mein", "Mumbai me", "Mumbai madhe", "मुंबई मध्ये", "मुंबईत", "in Mumbai"
   * @param {string} rawText
   * @param {Set<string>} nonGeographicalTokens
   * @returns {Object|null} { full, clean, key }
   */
  static extractMultilingualLocation(rawText, nonGeographicalTokens = new Set()) {
    if (!rawText || typeof rawText !== 'string') return null;
    const text = rawText.trim();

    // 1. Check Known Indic City Mappings
    for (const city of MultilingualService.INDIC_CITY_MAP) {
      if (city.patterns.some(pat => pat.test(text))) {
        return {
          full: city.full,
          clean: city.clean,
          key: city.key
        };
      }
    }

    // 2. Hinglish / Marathi Spatial Postposition Pattern:
    // e.g. "<City> mein", "<City> me", "<City> mai", "<City> madhe", "<City> madhye", "<City> se", "<City> pasun"
    // e.g. "<City> में", "<City> मध्ये", "<City> पासून"
    const postpositionRegex = /\b([A-Za-z\u0900-\u097F]+)\s+(?:mein|me|mai|main|madhe|madhye|madhil|pasun|se|में|मध्ये|मधील|पासून|से)\b/gi;
    let postMatch;
    while ((postMatch = postpositionRegex.exec(text)) !== null) {
      const candidate = postMatch[1].trim().toLowerCase();
      if (candidate.length >= 3 && !nonGeographicalTokens.has(candidate)) {
        // Format title case for clean presentation
        const cleanName = candidate.charAt(0).toUpperCase() + candidate.slice(1);
        return {
          full: cleanName,
          clean: cleanName,
          key: candidate
        };
      }
    }

    // 3. Spatial Preposition Pattern:
    // e.g. "mein <City>", "me <City>", "madhe <City>", "में <City>", "मध्ये <City>"
    const prepRegex = /\b(?:in|at|near|around|from|to|mein|me|madhe|में|मध्ये)\s+([A-Za-z\u0900-\u097F]+)\b/gi;
    let prepMatch;
    while ((prepMatch = prepRegex.exec(text)) !== null) {
      const candidate = prepMatch[1].trim().toLowerCase();
      if (candidate.length >= 3 && !nonGeographicalTokens.has(candidate)) {
        const cleanName = candidate.charAt(0).toUpperCase() + candidate.slice(1);
        return {
          full: cleanName,
          clean: cleanName,
          key: candidate
        };
      }
    }

    return null;
  }

  /**
   * Normalize an Indic, Hinglish, Marathi, or mixed query into standard semantic English tokens
   * @param {string} query
   * @returns {Object} { normalizedText, detectedLanguage, detectedAction, detectedService }
   */
  static normalizeQuery(query) {
    if (!query || typeof query !== 'string') {
      return { normalizedText: '', detectedLanguage: 'en', detectedAction: null, detectedService: null };
    }

    const raw = query.trim();
    const lang = MultilingualService.detectLanguage(raw);

    let workingText = raw;

    // 1. Identify and Translate Civic Services / Instruments (run first so compound phrases like 'shop register' remain intact)
    let detectedService = null;
    for (const termItem of MultilingualService.INDIC_TERM_MAP) {
      if (termItem.patterns.some(p => p.test(workingText))) {
        detectedService = termItem.replace;
        termItem.patterns.forEach(p => {
          workingText = workingText.replace(p, ` ${termItem.replace} `);
        });
      }
    }

    // 2. Identify specific Action / Verb intent
    let detectedAction = null;
    let actionReplacement = '';
    for (const actionItem of MultilingualService.INDIC_ACTION_MAP) {
      if (actionItem.patterns.some(p => p.test(workingText))) {
        detectedAction = actionItem.action;
        actionReplacement = actionItem.term;
        actionItem.patterns.forEach(p => {
          workingText = workingText.replace(p, ` ${actionReplacement} `);
        });
        break;
      }
    }

    // 3. Remove conversational filler phrases in Hinglish, Marathi, and Devanagari
    MultilingualService.HINGLISH_FILLERS.forEach(pat => {
      workingText = workingText.replace(pat, ' ');
    });
    MultilingualService.DEVANAGARI_FILLERS.forEach(pat => {
      workingText = workingText.replace(pat, ' ');
    });

    // 4. Normalize spaces
    const cleanNormalized = workingText.replace(/\s+/g, ' ').trim();

    return {
      rawQuery: raw,
      normalizedText: cleanNormalized || raw,
      detectedLanguage: lang,
      detectedAction,
      detectedService
    };
  }
}

export default MultilingualService;
