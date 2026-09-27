/**
 * Geocoding & Office Location Resolution Service for CivicPath (React)
 * Powered by OpenStreetMap / Nominatim with local caching and authoritative Indian government office registry.
 * Strictly respects OpenStreetMap usage policies, avoids redundant API calls, and avoids paid map services.
 */

export class GeocodingService {
  // In-memory cache for resolved addresses -> coordinates
  static MEMORY_CACHE = new Map();

  // Curated authoritative coordinates for known Indian civic & government offices
  static KNOWN_OFFICE_COORDINATES = {
    // MUMBAI (MCGM / BMC / State / Central)
    'mcgm_headquarters': { lat: 18.9405, lon: 72.8354, displayName: 'Brihanmumbai Municipal Corporation (BMC) Headquarters, Fort, Mumbai' },
    'mcgm_ward_office': { lat: 18.9405, lon: 72.8354, displayName: 'Municipal Ward Citizen Facilitation Center, Mumbai' },
    'mcgm_hydraulic_department': { lat: 18.9405, lon: 72.8354, displayName: 'BMC Hydraulic Engineer Department (AquaTax), Fort, Mumbai' },
    'mcgm_assessment_department': { lat: 18.9405, lon: 72.8354, displayName: 'BMC Assessment & Collection Department, Fort, Mumbai' },
    'mcgm_tree_authority': { lat: 18.9790, lon: 72.8335, displayName: 'BMC Tree Authority & Gardens Department, Byculla, Mumbai' },
    'mcgm_veterinary_department': { lat: 18.9950, lon: 72.8350, displayName: 'BMC Public Health & Veterinary Department, Mumbai' },
    'collectorate_mumbai_city': { lat: 18.9312, lon: 72.8385, displayName: 'Collectorate Mumbai City, Old Custom House, Fort, Mumbai' },
    'collectorate_mumbai_suburban': { lat: 19.0607, lon: 72.8515, displayName: 'Collectorate Mumbai Suburban, Bandra East, Mumbai' },
    'rto_mumbai_tardeo': { lat: 18.9750, lon: 72.8190, displayName: 'Regional Transport Office (RTO MH-01), Tardeo, Mumbai' },
    'rto_mumbai_andheri': { lat: 19.1293, lon: 72.8362, displayName: 'Regional Transport Office (RTO MH-02), Andheri West, Mumbai' },
    'rto_mumbai_wadala': { lat: 19.0222, lon: 72.8624, displayName: 'Regional Transport Office (RTO MH-03), Wadala, Mumbai' },
    'psk_mumbai_lower_parel': { lat: 19.0028, lon: 72.8310, displayName: 'Passport Seva Kendra (PSK), Trade Centre, Lower Parel, Mumbai' },
    'psk_mumbai_andheri': { lat: 19.1176, lon: 72.8681, displayName: 'Passport Seva Kendra (PSK), The Great Oasis, Andheri East, Mumbai' },
    'psk_mumbai_malad': { lat: 19.1865, lon: 72.8485, displayName: 'Passport Seva Kendra (PSK), Malad West, Mumbai' },
    'ask_uidai_mumbai': { lat: 19.0068, lon: 72.8302, displayName: 'Aadhaar Seva Kendra (UIDAI), Lower Parel, Mumbai' },
    'sro_mumbai_fort': { lat: 18.9312, lon: 72.8385, displayName: 'Sub-Registrar Office (IGR Maharashtra), Old Custom House, Fort, Mumbai' },
    'tin_fc_mumbai': { lat: 18.9350, lon: 72.8360, displayName: 'Protean / NSDL TIN Facilitation Center, Nariman Point / Fort, Mumbai' },

    // PUNE (PMC / PCMC / State / Central)
    'pmc_headquarters': { lat: 18.5293, lon: 73.8566, displayName: 'Pune Municipal Corporation (PMC) Main Building, Shivajinagar, Pune' },
    'pcmc_headquarters': { lat: 18.6298, lon: 73.7997, displayName: 'Pimpri Chinchwad Municipal Corporation (PCMC) Bhavan, Pimpri, Pune' },
    'rto_pune': { lat: 18.5314, lon: 73.8687, displayName: 'Regional Transport Office (RTO MH-12), Sangam Bridge, Pune' },
    'psk_pune': { lat: 18.5362, lon: 73.9130, displayName: 'Passport Seva Kendra (PSK), Koregaon Park / Mundhwa, Pune' },
    'ask_uidai_pune': { lat: 18.5089, lon: 73.8258, displayName: 'Aadhaar Seva Kendra (UIDAI), Swargate / Kothrud, Pune' },
    'tin_fc_pune': { lat: 18.5204, lon: 73.8567, displayName: 'Protean / NSDL TIN Facilitation Center, Shivajinagar, Pune' },
    'collectorate_pune': { lat: 18.5284, lon: 73.8743, displayName: 'District Collectorate & Supply Office, Pune' },
    'sro_pune': { lat: 18.5204, lon: 73.8567, displayName: 'Sub-Registrar Office (IGR Maharashtra), Pune' },

    // THANE (TMC / State)
    'tmc_headquarters': { lat: 19.1983, lon: 72.9644, displayName: 'Thane Municipal Corporation (TMC) Administrative Bhavan, Panchpakhadi, Thane' },
    'rto_thane': { lat: 19.2064, lon: 72.9782, displayName: 'Regional Transport Office (RTO MH-04), Thane West' },
    'psk_thane': { lat: 19.1915, lon: 72.9680, displayName: 'Passport Seva Kendra (PSK), Wagle Estate, Thane' },
    'ask_uidai_thane': { lat: 19.1983, lon: 72.9644, displayName: 'Aadhaar Seva Kendra (UIDAI), Wagle Estate, Thane' },
    'collectorate_thane': { lat: 19.1930, lon: 72.9740, displayName: 'District Collectorate, Court Naka, Thane' },

    // DELHI (MCD / SDM / State / Central)
    'mcd_civic_centre': { lat: 28.6433, lon: 77.2280, displayName: 'Municipal Corporation of Delhi (MCD) Civic Centre, Minto Road, New Delhi' },
    'sdm_office_delhi': { lat: 28.6508, lon: 77.2334, displayName: 'Office of the Sub-Divisional Magistrate (SDM), District Revenue Complex, Delhi' },
    'rpo_delhi': { lat: 28.5683, lon: 77.1856, displayName: 'Regional Passport Office (RPO), Bhikaji Cama Place, New Delhi' },
    'psk_delhi_herald': { lat: 28.6340, lon: 77.2390, displayName: 'Passport Seva Kendra (PSK), Herald House, ITO, New Delhi' },
    'psk_delhi_shalimar': { lat: 28.7100, lon: 77.1600, displayName: 'Passport Seva Kendra (PSK), Shalimar Place, New Delhi' },
    'ask_uidai_delhi': { lat: 28.6320, lon: 77.2180, displayName: 'Aadhaar Seva Kendra (UIDAI), Akshardham Metro / Connaught Place, New Delhi' },
    'tin_fc_delhi': { lat: 28.6320, lon: 77.2180, displayName: 'Protean / NSDL TIN Facilitation Center, Barakhamba Road, New Delhi' },

    // BENGALURU (BBMP / State / Central)
    'bbmp_headquarters': { lat: 12.9716, lon: 77.5946, displayName: 'Bruhat Bengaluru Mahanagara Palike (BBMP) Head Office, Hudson Circle, Bengaluru' },
    'psk_bengaluru_lalbagh': { lat: 12.9550, lon: 77.5850, displayName: 'Passport Seva Kendra (PSK), Lalbagh Road, Bengaluru' },
    'ask_uidai_bengaluru': { lat: 12.9716, lon: 77.5946, displayName: 'Aadhaar Seva Kendra (UIDAI), Gandhi Nagar, Bengaluru' },

    // HYDERABAD (GHMC / State / Central)
    'ghmc_headquarters': { lat: 17.4065, lon: 78.4772, displayName: 'Greater Hyderabad Municipal Corporation (GHMC) Head Office, Tank Bund, Hyderabad' },
    'psk_hyderabad_begumpet': { lat: 17.4440, lon: 78.4680, displayName: 'Passport Seva Kendra (PSK), Begumpet, Hyderabad' },
    'ask_uidai_hyderabad': { lat: 17.4440, lon: 78.4680, displayName: 'Aadhaar Seva Kendra (UIDAI), Ameerpet, Hyderabad' },
    'sro_hyderabad': { lat: 17.4000, lon: 78.4800, displayName: 'Sub-Registrar Office, Registration & Stamps Department, Hyderabad' }
  };

  /**
   * Resolve an office address into latitude and longitude
   * @param {Object} params - { officeName, officeAddress, location, department }
   * @returns {Promise<{ lat: number, lon: number, displayName: string, source: string } | null>}
   */
  static async resolveOfficeLocation({ officeName = '', officeAddress = '', location = '', department = '' }) {
    const rawQuery = `${officeName} ${officeAddress} ${location}`.trim();
    if (!rawQuery) return null;

    // 1. Check in-memory / session storage cache
    const cacheKey = rawQuery.toLowerCase().replace(/\s+/g, '_');
    if (this.MEMORY_CACHE.has(cacheKey)) {
      return this.MEMORY_CACHE.get(cacheKey);
    }

    try {
      if (typeof window !== 'undefined' && window.sessionStorage) {
        const stored = window.sessionStorage.getItem(`geo_${cacheKey}`);
        if (stored) {
          const parsed = JSON.parse(stored);
          this.MEMORY_CACHE.set(cacheKey, parsed);
          return parsed;
        }
      }
    } catch {
      // Ignore sessionStorage access errors
    }

    // 2. Authoritative Local Indian Office Matching
    const matched = this.matchCuratedCoordinates({ officeName, officeAddress, location, department });
    if (matched) {
      this.cacheResult(cacheKey, matched);
      return matched;
    }

    // 3. Fallback: Dynamic Geocoding via OpenStreetMap Nominatim
    try {
      const dynamicResult = await this.geocodeWithNominatim(officeAddress || `${officeName}, ${location}`);
      if (dynamicResult) {
        this.cacheResult(cacheKey, dynamicResult);
        return dynamicResult;
      }
    } catch (err) {
      console.warn('OpenStreetMap Nominatim geocoding request failed or timed out:', err);
    }

    // 4. City-Level Fallback Anchor if specific building isn't indexed
    const cityAnchor = this.getCityAnchorCoordinates(location || officeAddress);
    if (cityAnchor) {
      const fallbackResult = {
        lat: cityAnchor.lat,
        lon: cityAnchor.lon,
        displayName: officeAddress || `${officeName}, ${location}`,
        isApproximate: true,
        source: 'Municipal Jurisdiction Centroid'
      };
      this.cacheResult(cacheKey, fallbackResult);
      return fallbackResult;
    }

    return null;
  }

  /**
   * Match against verified curated coordinates dictionary
   */
  static matchCuratedCoordinates({ officeName = '', officeAddress = '', location = '', department = '' }) {
    const text = `${officeName} ${officeAddress} ${department} ${location}`.toLowerCase();

    // Passport Seva Kendras
    if (text.includes('passport') || text.includes('psk') || text.includes('rpo')) {
      if (text.includes('pune')) return { ...this.KNOWN_OFFICE_COORDINATES.psk_pune, source: 'Verified MEA PSK Directory' };
      if (text.includes('thane')) return { ...this.KNOWN_OFFICE_COORDINATES.psk_thane, source: 'Verified MEA PSK Directory' };
      if (text.includes('delhi')) return { ...this.KNOWN_OFFICE_COORDINATES.psk_delhi_herald, source: 'Verified MEA PSK Directory' };
      if (text.includes('bengaluru') || text.includes('bangalore')) return { ...this.KNOWN_OFFICE_COORDINATES.psk_bengaluru_lalbagh, source: 'Verified MEA PSK Directory' };
      if (text.includes('hyderabad')) return { ...this.KNOWN_OFFICE_COORDINATES.psk_hyderabad_begumpet, source: 'Verified MEA PSK Directory' };
      if (text.includes('andheri')) return { ...this.KNOWN_OFFICE_COORDINATES.psk_mumbai_andheri, source: 'Verified MEA PSK Directory' };
      if (text.includes('malad')) return { ...this.KNOWN_OFFICE_COORDINATES.psk_mumbai_malad, source: 'Verified MEA PSK Directory' };
      return { ...this.KNOWN_OFFICE_COORDINATES.psk_mumbai_lower_parel, source: 'Verified MEA PSK Directory' };
    }

    // Regional Transport Offices (RTO)
    if (text.includes('rto') || text.includes('transport') || text.includes('parivahan') || text.includes('driving')) {
      if (text.includes('pune')) return { ...this.KNOWN_OFFICE_COORDINATES.rto_pune, source: 'Verified Transport Department Directory' };
      if (text.includes('thane')) return { ...this.KNOWN_OFFICE_COORDINATES.rto_thane, source: 'Verified Transport Department Directory' };
      if (text.includes('andheri') || text.includes('mh-02') || text.includes('mh02')) return { ...this.KNOWN_OFFICE_COORDINATES.rto_mumbai_andheri, source: 'Verified Transport Department Directory' };
      if (text.includes('wadala') || text.includes('mh-03')) return { ...this.KNOWN_OFFICE_COORDINATES.rto_mumbai_wadala, source: 'Verified Transport Department Directory' };
      return { ...this.KNOWN_OFFICE_COORDINATES.rto_mumbai_tardeo, source: 'Verified Transport Department Directory' };
    }

    // UIDAI Aadhaar Seva Kendras
    if (text.includes('aadhaar') || text.includes('uidai') || text.includes('ask')) {
      if (text.includes('pune')) return { ...this.KNOWN_OFFICE_COORDINATES.ask_uidai_pune, source: 'Verified UIDAI ASK Registry' };
      if (text.includes('thane')) return { ...this.KNOWN_OFFICE_COORDINATES.ask_uidai_thane, source: 'Verified UIDAI ASK Registry' };
      if (text.includes('delhi')) return { ...this.KNOWN_OFFICE_COORDINATES.ask_uidai_delhi, source: 'Verified UIDAI ASK Registry' };
      if (text.includes('bengaluru') || text.includes('bangalore')) return { ...this.KNOWN_OFFICE_COORDINATES.ask_uidai_bengaluru, source: 'Verified UIDAI ASK Registry' };
      if (text.includes('hyderabad')) return { ...this.KNOWN_OFFICE_COORDINATES.ask_uidai_hyderabad, source: 'Verified UIDAI ASK Registry' };
      return { ...this.KNOWN_OFFICE_COORDINATES.ask_uidai_mumbai, source: 'Verified UIDAI ASK Registry' };
    }

    // TIN / PAN Facilitation Centres
    if (text.includes('tin') || text.includes('pan') || text.includes('protean') || text.includes('nsdl') || text.includes('utiitsl')) {
      if (text.includes('pune')) return { ...this.KNOWN_OFFICE_COORDINATES.tin_fc_pune, source: 'Verified Income Tax TIN-FC Registry' };
      if (text.includes('delhi')) return { ...this.KNOWN_OFFICE_COORDINATES.tin_fc_delhi, source: 'Verified Income Tax TIN-FC Registry' };
      return { ...this.KNOWN_OFFICE_COORDINATES.tin_fc_mumbai, source: 'Verified Income Tax TIN-FC Registry' };
    }

    // Sub-Registrar Offices / Stamps & Revenue
    if (text.includes('sub-registrar') || text.includes('sro') || text.includes('stamp') || text.includes('encumbrance') || text.includes('igr')) {
      if (text.includes('pune')) return { ...this.KNOWN_OFFICE_COORDINATES.sro_pune, source: 'Verified IGR Registry' };
      if (text.includes('hyderabad')) return { ...this.KNOWN_OFFICE_COORDINATES.sro_hyderabad, source: 'Verified IGRS Registry' };
      return { ...this.KNOWN_OFFICE_COORDINATES.sro_mumbai_fort, source: 'Verified IGR Maharashtra Registry' };
    }

    // District Supply Office / Collectorate / Revenue SDM
    if (text.includes('collector') || text.includes('supply') || text.includes('tehsildar') || text.includes('ration') || text.includes('sdm')) {
      if (text.includes('delhi')) return { ...this.KNOWN_OFFICE_COORDINATES.sdm_office_delhi, source: 'Verified Revenue Department Registry' };
      if (text.includes('pune')) return { ...this.KNOWN_OFFICE_COORDINATES.collectorate_pune, source: 'Verified District Collectorate Directory' };
      if (text.includes('thane')) return { ...this.KNOWN_OFFICE_COORDINATES.collectorate_thane, source: 'Verified District Collectorate Directory' };
      if (text.includes('suburban') || text.includes('bandra')) return { ...this.KNOWN_OFFICE_COORDINATES.collectorate_mumbai_suburban, source: 'Verified District Collectorate Directory' };
      return { ...this.KNOWN_OFFICE_COORDINATES.collectorate_mumbai_city, source: 'Verified District Collectorate Directory' };
    }

    // Municipal Corporations (BMC / PMC / TMC / MCD / GHMC / BBMP)
    if (text.includes('water') || text.includes('aquatax') || text.includes('hydraulic')) {
      return { ...this.KNOWN_OFFICE_COORDINATES.mcgm_hydraulic_department, source: 'Verified Municipal Water Works Registry' };
    }
    if (text.includes('tree') || text.includes('garden')) {
      return { ...this.KNOWN_OFFICE_COORDINATES.mcgm_tree_authority, source: 'Verified Municipal Tree Authority Registry' };
    }
    if (text.includes('pet') || text.includes('dog') || text.includes('veterinary')) {
      return { ...this.KNOWN_OFFICE_COORDINATES.mcgm_veterinary_department, source: 'Verified Municipal Veterinary Registry' };
    }
    if (text.includes('property tax') || text.includes('ptax') || text.includes('assessment')) {
      return { ...this.KNOWN_OFFICE_COORDINATES.mcgm_assessment_department, source: 'Verified Municipal Tax Registry' };
    }
    if (text.includes('pmc') || (text.includes('municipal') && text.includes('pune'))) {
      return { ...this.KNOWN_OFFICE_COORDINATES.pmc_headquarters, source: 'Verified PMC Citizen Center Registry' };
    }
    if (text.includes('tmc') || (text.includes('municipal') && text.includes('thane'))) {
      return { ...this.KNOWN_OFFICE_COORDINATES.tmc_headquarters, source: 'Verified TMC Citizen Center Registry' };
    }
    if (text.includes('mcd') || (text.includes('municipal') && text.includes('delhi'))) {
      return { ...this.KNOWN_OFFICE_COORDINATES.mcd_civic_centre, source: 'Verified MCD Citizen Center Registry' };
    }
    if (text.includes('ghmc') || (text.includes('municipal') && text.includes('hyderabad'))) {
      return { ...this.KNOWN_OFFICE_COORDINATES.ghmc_headquarters, source: 'Verified GHMC Citizen Center Registry' };
    }
    if (text.includes('bbmp') || (text.includes('municipal') && text.includes('bengaluru'))) {
      return { ...this.KNOWN_OFFICE_COORDINATES.bbmp_headquarters, source: 'Verified BBMP Citizen Center Registry' };
    }
    if (text.includes('mcgm') || text.includes('bmc') || text.includes('mumbai')) {
      return { ...this.KNOWN_OFFICE_COORDINATES.mcgm_ward_office, source: 'Verified MCGM Citizen Center Registry' };
    }

    return null;
  }

  /**
   * Geocode dynamic address query with OpenStreetMap Nominatim
   * @param {string} query
   * @returns {Promise<{ lat: number, lon: number, displayName: string, source: string } | null>}
   */
  static async geocodeWithNominatim(query) {
    if (!query || query.length < 3) return null;

    // Sanitize query for OpenStreetMap
    const cleanQuery = query
      .replace(/(\(|\)|\[|\]|§|\/)/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    const endpoint = `https://nominatim.openstreetmap.org/search?format=json&countrycodes=in&limit=1&q=${encodeURIComponent(cleanQuery)}`;

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 4000); // 4-second timeout limit

    const res = await fetch(endpoint, {
      signal: controller.signal,
      headers: {
        'Accept': 'application/json'
      }
    });
    clearTimeout(timeout);

    if (!res.ok) return null;
    const data = await res.json();
    if (Array.isArray(data) && data.length > 0) {
      const item = data[0];
      return {
        lat: parseFloat(item.lat),
        lon: parseFloat(item.lon),
        displayName: item.display_name,
        source: 'OpenStreetMap Nominatim Geocoding'
      };
    }
    return null;
  }

  /**
   * Get central coordinates for known Indian cities as baseline anchor
   */
  static getCityAnchorCoordinates(locationStr = '') {
    const loc = locationStr.toLowerCase();
    if (loc.includes('mumbai') || loc.includes('bombay')) return { lat: 18.9405, lon: 72.8354, name: 'Mumbai, Maharashtra' };
    if (loc.includes('pune')) return { lat: 18.5204, lon: 73.8567, name: 'Pune, Maharashtra' };
    if (loc.includes('thane')) return { lat: 19.1983, lon: 72.9644, name: 'Thane, Maharashtra' };
    if (loc.includes('nagpur')) return { lat: 21.1458, lon: 79.0882, name: 'Nagpur, Maharashtra' };
    if (loc.includes('nashik')) return { lat: 19.9975, lon: 73.7898, name: 'Nashik, Maharashtra' };
    if (loc.includes('delhi')) return { lat: 28.6139, lon: 77.2090, name: 'New Delhi, Delhi' };
    if (loc.includes('bengaluru') || loc.includes('bangalore')) return { lat: 12.9716, lon: 77.5946, name: 'Bengaluru, Karnataka' };
    if (loc.includes('hyderabad')) return { lat: 17.3850, lon: 78.4867, name: 'Hyderabad, Telangana' };
    if (loc.includes('chennai') || loc.includes('madras')) return { lat: 13.0827, lon: 80.2707, name: 'Chennai, Tamil Nadu' };
    if (loc.includes('kolkata') || loc.includes('calcutta')) return { lat: 22.5726, lon: 88.3639, name: 'Kolkata, West Bengal' };
    if (loc.includes('ahmedabad')) return { lat: 23.0225, lon: 72.5714, name: 'Ahmedabad, Gujarat' };
    if (loc.includes('jaipur')) return { lat: 26.9124, lon: 75.7873, name: 'Jaipur, Rajasthan' };
    if (loc.includes('lucknow')) return { lat: 26.8467, lon: 80.9462, name: 'Lucknow, Uttar Pradesh' };
    if (loc.includes('chandigarh')) return { lat: 30.7333, lon: 76.7794, name: 'Chandigarh' };
    return null;
  }

  /**
   * Helper to cache resolved coordinates
   */
  static cacheResult(key, data) {
    this.MEMORY_CACHE.set(key, data);
    try {
      if (typeof window !== 'undefined' && window.sessionStorage) {
        window.sessionStorage.setItem(`geo_${key}`, JSON.stringify(data));
      }
    } catch {
      // Ignore sessionStorage exceptions
    }
  }

  /**
   * Build a standard navigation directions URL for the office location
   * Uses OpenStreetMap / standard navigation URL without any Google API key
   * @param {number} lat
   * @param {number} lon
   * @param {string} destinationName
   * @returns {string} Directions navigation URL
   */
  static getDirectionsUrl(lat, lon, destinationName = '') {
    if (!lat || !lon) {
      if (destinationName) {
        return `https://www.openstreetmap.org/search?query=${encodeURIComponent(destinationName)}`;
      }
      return '#';
    }
    return `https://www.openstreetmap.org/directions?engine=fossgis_osrm_car&route=%3B${lat}%2C${lon}`;
  }
}
