import { COUNTRY_COORDINATES, type FlagGlobeMarker } from '@/components/ui/flag-globe'
import { resolveIndianAddressCoordinates } from './indiaCoordinates'

export interface BranchItem {
  id?: string | null
  name: string
  line1?: string | null
  line2?: string | null
  mapLink?: string | null
}

const DEFAULT_HEAD_BRANCH = {
  id: 'hq-khambra',
  name: 'HEAD BRANCH PUNJAB KHAMBRA',
  code: 'IN',
  location: [31.2739, 75.5607] as [number, number],
}

const DEFAULT_NATIONAL_BRANCHES: BranchItem[] = [
  { id: 'in-1', name: 'ANM FEROZEPUR CHURCH', line1: 'Ferozepur Faridkot Road, Nurpur Sethha', line2: 'near R.S. Selar Ke, opposite.' },
  { id: 'in-2', name: 'ANM JALALABAD (FAZILKA) CHURCH', line1: 'Village Mahmu Joyia, Jalalabad', line2: 'District Fazilka, PIN code 152024.' },
  { id: 'in-3', name: 'ANM MANSA CHURCH', line1: 'Village Barnala Road, Mansa Kenchiyaan', line2: 'District Mansa, PIN code 151505.' },
  { id: 'in-4', name: 'ANM HOSHIARPUR CHURCH', line1: 'Village Fattowal, Bulhowal Road', line2: 'District Hoshiarpur, PIN code 146113.' },
  { id: 'in-5', name: 'ANM LUDHIANA CHURCH', line1: 'Village Mohi, Jangpur Road, Mullanpur', line2: 'Ludhiana, Punjab.' },
  { id: 'in-6', name: 'ANM AMRITSAR CHURCH', line1: 'Village Khabe Dogra, Jandiala Road', line2: 'Tarn Taran, Amritsar, Punjab.' },
  { id: 'in-7', name: 'ANM GURDASPUR CHURCH', line1: 'Village Dhariwal, Japowal P.O. Sohal', line2: 'District Gurdaspur, PIN code 143520.' },
  { id: 'in-8', name: 'ANM BARNALA CHURCH', line1: 'Gupta Marriage Palace, Raikot Road', line2: 'Barnala, Punjab.' },
  { id: 'in-9', name: 'ANM PATIALA CHURCH', line1: 'Bhadson Road, Village Lachkani', line2: 'Patiala.' },
  { id: 'in-10', name: 'ANM NADALA CHURCH', line1: 'Bhulath to Nadala Road', line2: 'Bhulath, Kapurthala, PIN code 144622.' },
  { id: 'in-11', name: 'ANM ABOHAR, FAZILKA CHURCH', line1: 'Malout Road, Abohar City', line2: 'District Fazilka, Punjab, PIN code 152116.' },
  { id: 'in-12', name: 'ANM BATHINDA CHURCH', line1: 'Bhucho Mandi, Bathinda to Barnala Road', line2: 'District Bathinda, PIN code 151101.' },
  { id: 'in-13', name: 'ANM MOGA CHURCH', line1: 'Ferozepur Road', line2: 'Moga, Punjab.' },
  { id: 'in-14', name: 'ANM CHANDIGARH CHURCH', line1: 'Chunni to Morinda Road, Chunni Kalan', line2: 'District Fatehgarh Sahib, PIN code 140406.' },
  { id: 'in-15', name: 'ANM RUPNAGAR CHURCH', line1: 'Bhufra Chowk', line2: 'Rajpura (Patiala).' },
  { id: 'in-16', name: 'ANM RAJPURA CHURCH', line1: 'Village Uppal Heri, Sirhind to Rajpura Road', line2: 'Rajpura, Patiala, PIN code 140401.' },
  { id: 'in-17', name: 'ANM SANGRUR CHURCH', line1: 'Phaguwala Kanchian, Bhawanigarh', line2: 'District Sangrur, PIN code 148001.' },
  { id: 'in-18', name: 'ANM BATALA CHURCH', line1: 'Sunaiya Aliwal Road', line2: 'Batala, District Gurdaspur, PIN code 143505.' },
  { id: 'in-19', name: 'ANM AJNALA CHURCH', line1: 'Chogawan Road, Ajnala', line2: 'District Amritsar.' },
  { id: 'in-20', name: 'ANM FARIDKOT CHURCH', line1: 'Kotkapura, Talwandi Bypass', line2: 'District Faridkot.' },
]

const DEFAULT_INTERNATIONAL_BRANCHES: BranchItem[] = [
  { id: 'intl-1', name: 'ANM OTTAWA, CANADA CHURCH', line1: '1489 Merivale Rd, Nepean, ON K2E 5P3' },
  { id: 'intl-2', name: 'ANM LONDON CITY, CANADA CHURCH', line1: '1057 Oxford Street East, London, Ontario, N5Y3L2' },
  { id: 'intl-3', name: 'ANM CALGARY, CANADA CHURCH', line1: '3016 5 Ave NE, Calgary, AB – T2A 6K4, Canada' },
  { id: 'intl-4', name: 'ANM NOVA SCOTIA, CANADA CHURCH', line1: '65 Cromarty Dr, Dartmouth, NS, B3N 0G2' },
  { id: 'intl-5', name: 'ANM TORONTO, CANADA CHURCH', line1: '2360 Lucknow Dr, Mississauga, ON L5S 1H3' },
  { id: 'intl-6', name: 'ANM SURREY, CANADA CHURCH', line1: '14853 60 Avenue, Surrey, BC V35 3H8' },
  { id: 'intl-7', name: 'ANM EDMONTON, CANADA CHURCH', line1: '9158 23 Ave NW, Edmonton, AB T6N 1H9' },
  { id: 'intl-8', name: 'ANM MONTREAL, CANADA CHURCH', line1: '8386 Boul. Saint Laurent, Montreal, QC H2P 2M3' },
  { id: 'intl-9', name: 'ANM WINNIPEG, CANADA CHURCH', line1: '56 Keewaten St, Winnipeg, MB R3E 3C4' },
  { id: 'intl-10', name: 'ANM MANCHESTER, UK CHURCH', line1: '27-29 Maine Rd, Rusholme, Manchester M14 4FS' },
  { id: 'intl-11', name: 'ANM LEICESTER, UK CHURCH', line1: 'Cort Cres, Leicester LE3 1QZ' },
  { id: 'intl-12', name: 'ANM ILFORD, UK CHURCH', line1: '1 Cricklefield Place, Ilford IG1 1FY' },
  { id: 'intl-13', name: 'ANM BIRMINGHAM, UK CHURCH', line1: 'Great Hampton Row, Birmingham B19 3JG' },
  { id: 'intl-14', name: 'ANM OXFORD, UK CHURCH', line1: 'Diamond Place, Summertown, Oxford OX2 7DP' },
  { id: 'intl-15', name: 'ANM SOUTHALL, LONDON, UK CHURCH', line1: 'Boyd Ave, Southall UB1 3BT' },
  { id: 'intl-16', name: 'ANM HARROW, LONDON, UK CHURCH', line1: 'Christchurch Ave, Harrow HA3 5BD' },
  { id: 'intl-17', name: 'ANM GLASGOW, SCOTLAND, UK CHURCH', line1: '37 S Portland Street, Glasgow – G5 9JL, United Kingdom' },
  { id: 'intl-18', name: 'ANM DALLAS, TEXAS, USA CHURCH', line1: '1981 N Central Expy, Richardson, Dallas, TX 75080, USA' },
  { id: 'intl-19', name: 'ANM SEATTLE, WASHINGTON, USA CHURCH', line1: '11925 SE 238th Pl, Kent, WA 98031, USA' },
  { id: 'intl-20', name: 'ANM SUGAR LAND, TEXAS, USA CHURCH', line1: '722 Bonaventure Pl, Sugar Land, TX 77479, USA' },
]

const KNOWN_INTERNATIONAL_LOCATIONS: Array<{
  keywords: string[]
  code: string
  location: [number, number]
}> = [
  // Canada
  { keywords: ['OTTAWA', 'NEPEAN'], code: 'CA', location: [45.3506, -75.7366] },
  { keywords: ['LONDON CITY, CANADA', 'LONDON, ONTARIO'], code: 'CA', location: [43.0031, -81.2197] },
  { keywords: ['CALGARY'], code: 'CA', location: [51.0573, -113.9912] },
  { keywords: ['NOVA SCOTIA', 'DARTMOUTH', 'HALIFAX'], code: 'CA', location: [44.7061, -63.5724] },
  { keywords: ['BRAMPTON'], code: 'CA', location: [43.7315, -79.7624] },
  { keywords: ['TORONTO', 'MISSISSAUGA'], code: 'CA', location: [43.6888, -79.6446] },
  { keywords: ['ABBOTSFORD'], code: 'CA', location: [49.0504, -122.3045] },
  { keywords: ['SURREY', 'VANCOUVER'], code: 'CA', location: [49.1121, -122.8105] },
  { keywords: ['EDMONTON'], code: 'CA', location: [53.4541, -113.4735] },
  { keywords: ['MONTREAL'], code: 'CA', location: [45.5398, -73.6358] },
  { keywords: ['WINNIPEG'], code: 'CA', location: [49.9142, -97.1897] },
  { keywords: ['REGINA', 'SASKATOON', 'SASKATCHEWAN'], code: 'CA', location: [52.1332, -106.67] },

  // United Kingdom
  { keywords: ['MANCHESTER', 'RUSHOLME'], code: 'GB', location: [53.4551, -2.2269] },
  { keywords: ['LEICESTER'], code: 'GB', location: [52.6335, -1.1868] },
  { keywords: ['ILFORD', 'SEVEN KINGS'], code: 'GB', location: [51.5608, 0.0815] },
  { keywords: ['WOLVERHAMPTON', 'COVENTRY', 'DERBY', 'NOTTINGHAM'], code: 'GB', location: [52.5862, -2.1288] },
  { keywords: ['BIRMINGHAM'], code: 'GB', location: [52.4912, -1.908] },
  { keywords: ['OXFORD'], code: 'GB', location: [51.7775, -1.2638] },
  { keywords: ['SOUTHALL', 'HOUNSLOW', 'SLOUGH'], code: 'GB', location: [51.5126, -0.3768] },
  { keywords: ['HARROW', 'WEMBLEY'], code: 'GB', location: [51.592, -0.334] },
  { keywords: ['GLASGOW', 'SCOTLAND', 'EDINBURGH'], code: 'GB', location: [55.8535, -4.2592] },
  { keywords: ['LEEDS', 'BRADFORD', 'SHEFFIELD'], code: 'GB', location: [53.8008, -1.5491] },

  // United States
  { keywords: ['DALLAS', 'RICHARDSON'], code: 'US', location: [32.9749, -96.7269] },
  { keywords: ['SEATTLE', 'KENT, WA'], code: 'US', location: [47.3887, -122.1815] },
  { keywords: ['SUGAR LAND', 'SUGARLAND', 'HOUSTON'], code: 'US', location: [29.6197, -95.6349] },
  { keywords: ['NEW YORK', 'QUEENS', 'NEW JERSEY', 'CARTERET'], code: 'US', location: [40.7128, -74.006] },
  { keywords: ['FRESNO', 'BAKERSFIELD'], code: 'US', location: [36.7378, -119.7871] },
  { keywords: ['SACRAMENTO', 'YUBA CITY', 'STOCKTON'], code: 'US', location: [38.5816, -121.4944] },
  { keywords: ['SAN JOSE', 'FREMONT', 'SAN FRANCISCO'], code: 'US', location: [37.3382, -121.8863] },
  { keywords: ['LOS ANGELES', 'CALIFORNIA'], code: 'US', location: [34.0522, -118.2437] },
  { keywords: ['CHICAGO', 'INDIANA', 'INDIANAPOLIS'], code: 'US', location: [41.8781, -87.6298] },

  // Europe, Middle East, South/SE Asia & Oceania
  { keywords: ['DUBAI', 'SHARJAH', 'AJMAN', 'RAS AL KHAIMAH'], code: 'AE', location: [25.2048, 55.2708] },
  { keywords: ['ABU DHABI', 'AL AIN'], code: 'AE', location: [24.4539, 54.3773] },
  { keywords: ['TEL AVIV', 'ISRAEL', 'JERUSALEM', 'HAIFA'], code: 'IL', location: [32.0853, 34.7818] },
  { keywords: ['KATHMANDU', 'NEPAL', 'POKHARA'], code: 'NP', location: [27.7172, 85.324] },
  { keywords: ['DHAKA', 'BANGLADESH'], code: 'BD', location: [23.8103, 90.4125] },
  { keywords: ['HONG KONG', 'KOWLOON'], code: 'HK', location: [22.3193, 114.1694] },
  { keywords: ['SUVA', 'NADROGA', 'NADI', 'LAUTOKA', 'FIJI'], code: 'FJ', location: [-18.1416, 178.4419] },
  { keywords: ['MILAN', 'MILANO', 'BERGAMO'], code: 'IT', location: [45.4642, 9.19] },
  { keywords: ['BRESCIA', 'CREMONA'], code: 'IT', location: [45.5416, 10.2118] },
  { keywords: ['VERONA', 'VICENZA', 'PADOVA', 'TREVISO'], code: 'IT', location: [45.4384, 10.9916] },
  { keywords: ['MANTOVA', 'MANTUA', 'REGGIO', 'PARMA', 'MODENA', 'BOLOGNA'], code: 'IT', location: [44.6471, 10.9252] },
  { keywords: ['ROME', 'ROMA', 'LATINA', 'APRILIA'], code: 'IT', location: [41.9028, 12.4964] },
  { keywords: ['SYDNEY', 'PARRAMATTA', 'BLACKTOWN'], code: 'AU', location: [-33.8688, 151.2093] },
  { keywords: ['MELBOURNE'], code: 'AU', location: [-37.8136, 144.9631] },
  { keywords: ['BRISBANE', 'GOLD COAST'], code: 'AU', location: [-27.4705, 153.026] },
  { keywords: ['PERTH'], code: 'AU', location: [-31.9505, 115.8605] },
  { keywords: ['ADELAIDE'], code: 'AU', location: [-34.9285, 138.6007] },
  { keywords: ['CANBERRA', 'WOOLGOOLGA', 'COFFS HARBOUR'], code: 'AU', location: [-35.2809, 149.13] },
  { keywords: ['AUCKLAND'], code: 'NZ', location: [-36.8485, 174.7633] },
  { keywords: ['WELLINGTON'], code: 'NZ', location: [-41.2866, 174.7756] },
  { keywords: ['CHRISTCHURCH'], code: 'NZ', location: [-43.532, 172.6306] },
  { keywords: ['HAMILTON', 'TAURANGA', 'HASTINGS'], code: 'NZ', location: [-37.787, 175.2793] },
  { keywords: ['KUALA LUMPUR', 'SELANGOR', 'KLANG', 'PENANG', 'JOHOR', 'IPOH', 'MALAYSIA'], code: 'MY', location: [3.139, 101.6869] },
  { keywords: ['SINGAPORE'], code: 'SG', location: [1.3521, 103.8198] },
  { keywords: ['FRANKFURT'], code: 'DE', location: [50.1109, 8.6821] },
  { keywords: ['BERLIN'], code: 'DE', location: [52.52, 13.405] },
  { keywords: ['MUNICH', 'MÜNCHEN'], code: 'DE', location: [48.1351, 11.582] },
  { keywords: ['HAMBURG', 'COLOGNE', 'STUTTGART', 'DORTMUND'], code: 'DE', location: [53.5511, 9.9937] },
  { keywords: ['VIENNA', 'WIEN'], code: 'AT', location: [48.2082, 16.3738] },
  { keywords: ['PARIS'], code: 'FR', location: [48.8566, 2.3522] },
  { keywords: ['MADRID'], code: 'ES', location: [40.4168, -3.7038] },
  { keywords: ['BARCELONA', 'VALENCIA', 'LOGROÑO'], code: 'ES', location: [41.3874, 2.1686] },
  { keywords: ['LISBON', 'PORTUGAL', 'PORTO'], code: 'PT', location: [38.7223, -9.1393] },
  { keywords: ['ATHENS'], code: 'GR', location: [37.9838, 23.7275] },
  { keywords: ['NICOSIA', 'LIMASSOL', 'CYPRUS'], code: 'CY', location: [35.1856, 33.3823] },
  { keywords: ['MANILA', 'CEBU', 'PHILIPPINES'], code: 'PH', location: [14.5995, 120.9842] },
  { keywords: ['BANGKOK', 'THAILAND'], code: 'TH', location: [13.7563, 100.5018] },
]

let countryNameEntries: Array<[string, string]> | null = null

function getCountryNameEntries(): Array<[string, string]> {
  if (countryNameEntries) return countryNameEntries
  const list: Array<[string, string]> = []
  try {
    const display = new Intl.DisplayNames(['en'], { type: 'region' })
    for (const code of Object.keys(COUNTRY_COORDINATES)) {
      const name = display.of(code)
      if (name && name.length > 2) {
        list.push([name.toUpperCase(), code])
      }
    }
    list.sort((a, b) => b[0].length - a[0].length)
  } catch {
    // Fallback if Intl.DisplayNames is unavailable
  }
  countryNameEntries = list
  return list
}

function extractCoordinatesFromMapUrl(input?: string | null): [number, number] | null {
  if (!input || typeof input !== 'string') return null
  let text = input.trim()
  try {
    text = decodeURIComponent(text)
  } catch {
    // Ignore malformed URI sequences
  }

  const atMatch = text.match(/@(-?\d{1,2}\.\d+),(-?\d{1,3}\.\d+)/)
  if (atMatch) {
    const lat = Number(atMatch[1])
    const lng = Number(atMatch[2])
    if (Math.abs(lat) <= 90 && Math.abs(lng) <= 180) return [lat, lng]
  }

  const latPb = text.match(/!3d(-?\d{1,2}\.\d+)/)
  const lngPb = text.match(/!(?:2d|4d)(-?\d{1,3}\.\d+)/)
  if (latPb && lngPb) {
    const lat = Number(latPb[1])
    const lng = Number(lngPb[1])
    if (Math.abs(lat) <= 90 && Math.abs(lng) <= 180) return [lat, lng]
  }

  const queryMatch = text.match(/[?&](?:q|query|ll)=(-?\d{1,2}\.\d+)\s*,\s*(-?\d{1,3}\.\d+)/)
  if (queryMatch) {
    const lat = Number(queryMatch[1])
    const lng = Number(queryMatch[2])
    if (Math.abs(lat) <= 90 && Math.abs(lng) <= 180) return [lat, lng]
  }

  return null
}

function inferCountryCode(
  branch: BranchItem,
  isInternational: boolean,
  coords?: [number, number] | null,
): string {
  if (!isInternational) return 'IN'

  const haystack = `${branch.name || ''} ${branch.line1 || ''} ${branch.line2 || ''}`.toUpperCase()
  if (/\b(CANADA|ONTARIO|ALBERTA|CALGARY|TORONTO|OTTAWA|WINNIPEG|MONTREAL|EDMONTON|SURREY|NOVA SCOTIA)\b/.test(haystack)) {
    return 'CA'
  }
  if (/\b(UK|UNITED KINGDOM|ENGLAND|SCOTLAND|WALES|GLASGOW|MANCHESTER|LEICESTER|BIRMINGHAM|OXFORD|LONDON|ILFORD|SOUTHALL|HARROW)\b/.test(haystack)) {
    return 'GB'
  }
  if (/\b(USA|U\.S\.A|UNITED STATES|TEXAS|WASHINGTON|DALLAS|SEATTLE|SUGAR LAND|CALIFORNIA)\b/.test(haystack)) {
    return 'US'
  }
  if (/\b(UAE|U\.A\.E|DUBAI|ABU DHABI|SHARJAH)\b/.test(haystack)) {
    return 'AE'
  }

  for (const [countryUpper, code] of getCountryNameEntries()) {
    const escaped = countryUpper.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    if (new RegExp(`\\b${escaped}\\b`).test(haystack)) {
      return code
    }
  }

  if (coords) {
    let bestCode = 'GB'
    let bestDist = Infinity
    for (const [code, [cLat, cLng]] of Object.entries(COUNTRY_COORDINATES)) {
      const dist = Math.hypot(coords[0] - cLat, coords[1] - cLng)
      if (dist < bestDist) {
        bestDist = dist
        bestCode = code
      }
    }
    return bestCode
  }

  return 'GB'
}

const GOLDEN_ANGLE = 2.399963229728653 // 137.507764° in radians

/**
 * Applies a subtle deterministic golden-angle spiral offset ONLY when multiple
 * branches resolve to within 0.14° of the exact same coordinate (e.g. several
 * branches inside the same city), preventing dots from stacking invisibly on one pixel.
 */
function spreadCoLocatedMarkers(markers: FlagGlobeMarker[]): FlagGlobeMarker[] {
  const buckets = new Map<string, number>()

  return markers.map((marker) => {
    const loc = marker.location ?? COUNTRY_COORDINATES[marker.code]
    if (!loc) return marker

    // Bucket into ~0.16° cells
    const cellKey = `${Math.round(loc[0] / 0.16)},${Math.round(loc[1] / 0.16)}`
    const seenIndex = buckets.get(cellKey) ?? 0
    buckets.set(cellKey, seenIndex + 1)

    if (seenIndex === 0) {
      return { ...marker, location: loc }
    }

    const radius = 0.22 * Math.sqrt(seenIndex)
    const angle = seenIndex * GOLDEN_ANGLE
    const cosLat = Math.max(0.25, Math.cos((loc[0] * Math.PI) / 180))
    const offsetLat = Math.max(-85, Math.min(85, loc[0] + radius * Math.sin(angle)))
    const offsetLng = loc[1] + (radius * Math.cos(angle)) / cosLat

    return {
      ...marker,
      location: [Number(offsetLat.toFixed(4)), Number(offsetLng.toFixed(4))],
    }
  })
}

export function resolveBranchGlobeMarkers(params: {
  nationalBranches?: BranchItem[] | null
  internationalBranches?: BranchItem[] | null
  headBranchTitle?: string | null
  headBranchMapIframe?: string | null
}): FlagGlobeMarker[] {
  const natList =
    params.nationalBranches && params.nationalBranches.length > 0
      ? params.nationalBranches
      : DEFAULT_NATIONAL_BRANCHES
  const intlList =
    params.internationalBranches && params.internationalBranches.length > 0
      ? params.internationalBranches
      : DEFAULT_INTERNATIONAL_BRANCHES

  const rawMarkers: FlagGlobeMarker[] = [
    {
      id: DEFAULT_HEAD_BRANCH.id,
      code: 'IN',
      location:
        extractCoordinatesFromMapUrl(params.headBranchMapIframe) ?? DEFAULT_HEAD_BRANCH.location,
      label: params.headBranchTitle?.trim() || DEFAULT_HEAD_BRANCH.name,
    },
  ]

  // 1. Plot every Indian national branch individually across India (no numbers / no hub grouping)
  natList.forEach((branch, index) => {
    const haystack = `${branch.name || ''} ${branch.line1 || ''} ${branch.line2 || ''} ${branch.mapLink || ''}`.toUpperCase()
    const urlCoords = extractCoordinatesFromMapUrl(branch.mapLink)
    const location =
      urlCoords ??
      resolveIndianAddressCoordinates(haystack) ??
      [31.1471, 75.3412] // Punjab fallback centroid for ANM national branches

    rawMarkers.push({
      id: branch.id ? `nat-${branch.id}` : `nat-${index}`,
      code: 'IN',
      location,
      label: branch.name,
    })
  })

  // 2. Plot every international branch individually across the world
  intlList.forEach((branch, index) => {
    const haystack = `${branch.name || ''} ${branch.line1 || ''} ${branch.line2 || ''} ${branch.mapLink || ''}`.toUpperCase()
    const matched = KNOWN_INTERNATIONAL_LOCATIONS.find((entry) =>
      entry.keywords.some((kw) => haystack.includes(kw)),
    )
    const urlCoords = extractCoordinatesFromMapUrl(branch.mapLink)
    const code = matched?.code ?? inferCountryCode(branch, true, urlCoords)
    const location =
      urlCoords ??
      matched?.location ??
      (code === 'IN' ? resolveIndianAddressCoordinates(haystack) : null) ??
      COUNTRY_COORDINATES[code]

    rawMarkers.push({
      id: branch.id ? `intl-${branch.id}` : `intl-${index}`,
      code,
      location,
      label: branch.name,
    })
  })

  return spreadCoLocatedMarkers(rawMarkers)
}

export function computeBranchSummaryStats(params: {
  nationalBranches?: BranchItem[] | null
  internationalBranches?: BranchItem[] | null
}) {
  const natList =
    params.nationalBranches && params.nationalBranches.length > 0
      ? params.nationalBranches
      : DEFAULT_NATIONAL_BRANCHES
  const intlList =
    params.internationalBranches && params.internationalBranches.length > 0
      ? params.internationalBranches
      : DEFAULT_INTERNATIONAL_BRANCHES

  const countries = new Set<string>(['IN'])
  for (const branch of intlList) {
    const haystack = `${branch.name || ''} ${branch.line1 || ''} ${branch.line2 || ''}`.toUpperCase()
    const matched = KNOWN_INTERNATIONAL_LOCATIONS.find((entry) =>
      entry.keywords.some((kw) => haystack.includes(kw)),
    )
    const urlCoords = extractCoordinatesFromMapUrl(branch.mapLink)
    const code = matched?.code ?? inferCountryCode(branch, true, urlCoords)
    countries.add(code)
  }

  const nationalCount = natList.length + 1 // Includes Khambra Apostolic HQ
  const internationalCount = intlList.length
  const totalCenters = nationalCount + internationalCount

  return {
    totalCenters,
    nationsCount: countries.size,
    nationalCount,
    internationalCount,
  }
}
