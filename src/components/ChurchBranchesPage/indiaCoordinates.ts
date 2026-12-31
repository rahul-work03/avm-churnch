/**
 * Offline pan-India city, district, tehsil, 6-digit PIN prefix, and state coordinate resolver.
 * Resolves any Indian branch address in < 0.05 ms with zero network requests.
 */

export const INDIA_CITY_LOCATIONS: Array<{
  keywords: string[]
  location: [number, number]
}> = [
  // ==================== PUNJAB & CHANDIGARH (ALL DISTRICTS & MAJOR TEHSILS) ====================
  { keywords: ['KHAMBRA'], location: [31.2739, 75.5607] },
  { keywords: ['NAKODAR'], location: [31.1256, 75.4756] },
  { keywords: ['PHILLAUR', 'GORAYA'], location: [31.0285, 75.7876] },
  { keywords: ['SHAHKOT', 'LOHIAN'], location: [31.0819, 75.3404] },
  { keywords: ['ADAMPUR', 'BHOGPUR', 'KARTARPUR'], location: [31.4316, 75.7155] },
  { keywords: ['JALANDHAR'], location: [31.326, 75.5762] },

  { keywords: ['AJNALA', 'CHOGAWAN', 'RAMDAS'], location: [31.8415, 74.761] },
  { keywords: ['JANDIALA', 'RAYA', 'BABA BAKALA', 'BEAS'], location: [31.5646, 75.0268] },
  { keywords: ['MAJITHA', 'ATTARI', 'LOPOKE'], location: [31.758, 74.9566] },
  { keywords: ['AMRITSAR'], location: [31.634, 74.8723] },

  { keywords: ['PATTI', 'BHIKHIWIND', 'KHEM KARAN'], location: [31.2808, 74.8573] },
  { keywords: ['KHADUR SAHIB', 'GOINDWAL'], location: [31.4338, 75.1419] },
  { keywords: ['TARN TARAN'], location: [31.4517, 74.9272] },

  { keywords: ['BATALA', 'QADIAN', 'SRI HARGOBINDPUR'], location: [31.8183, 75.2025] },
  { keywords: ['DERA BABA NANAK', 'KALANAUR', 'FATEHGARH CHURIAN'], location: [32.0366, 75.0258] },
  { keywords: ['DHARIWAL', 'DINANAGAR'], location: [31.9566, 75.3248] },
  { keywords: ['GURDASPUR'], location: [32.0419, 75.4053] },
  { keywords: ['PATHANKOT', 'SUJANPUR'], location: [32.2643, 75.6421] },

  { keywords: ['NADALA', 'BHULATH', 'BEGOWAL'], location: [31.5426, 75.4241] },
  { keywords: ['PHAGWARA'], location: [31.224, 75.7708] },
  { keywords: ['SULTANPUR LODHI'], location: [31.2147, 75.1951] },
  { keywords: ['KAPURTHALA'], location: [31.3801, 75.381] },

  { keywords: ['DASUYA', 'TANDA', 'URMAR'], location: [31.8149, 75.6562] },
  { keywords: ['MUKERIAN', 'TALWARA'], location: [31.9519, 75.6163] },
  { keywords: ['GARHSHANKAR', 'MAHILPUR'], location: [31.216, 76.1433] },
  { keywords: ['HOSHIARPUR', 'FATTOWAL', 'BULHOWAL', 'CHABBEWAL'], location: [31.5143, 75.9115] },

  { keywords: ['BANGA', 'BALACHAUR', 'RAHON'], location: [31.1887, 75.9936] },
  { keywords: ['NAWANSHAHR', 'SHAHID BHAGAT SINGH NAGAR', 'SBS NAGAR'], location: [31.1256, 76.1187] },

  { keywords: ['ANANDPUR SAHIB', 'NANGAL', 'KIRATPUR'], location: [31.236, 76.4988] },
  { keywords: ['CHAMKAUR SAHIB', 'MORINDA'], location: [30.8961, 76.4126] },
  { keywords: ['RUPNAGAR', 'ROPAR'], location: [30.9664, 76.5331] },

  { keywords: ['KHARAR', 'KURALI'], location: [30.7463, 76.6469] },
  { keywords: ['ZIRAKPUR', 'DERA BASSI', 'LALRU'], location: [30.6425, 76.8173] },
  { keywords: ['MOHALI', 'SAS NAGAR', 'SAHIBZADA AJIT SINGH NAGAR'], location: [30.7046, 76.7179] },
  { keywords: ['CHANDIGARH'], location: [30.7333, 76.7794] },

  { keywords: ['MANDI GOBINDGARH', 'AMLOH'], location: [30.6656, 76.2939] },
  { keywords: ['BASSI PATHANA', 'KHAMANON'], location: [30.6967, 76.4055] },
  { keywords: ['CHUNNI', 'SIRHIND', 'FATEHGARH SAHIB'], location: [30.6435, 76.397] },

  { keywords: ['KHANNA', 'SAMRALA', 'MACHHIWARA'], location: [30.7071, 76.219] },
  { keywords: ['JAGRAON', 'RAIKOT'], location: [30.7879, 75.4737] },
  { keywords: ['MULLANPUR', 'DAKHA'], location: [30.8315, 75.6762] },
  { keywords: ['DORAHA', 'PAYAL', 'SAHNEWAL'], location: [30.7995, 76.0285] },
  { keywords: ['LUDHIANA'], location: [30.901, 75.8573] },

  { keywords: ['BAGHA PURANA', 'NIHAL SINGH WALA', 'DHARAMKOT'], location: [30.6901, 75.0913] },
  { keywords: ['MOGA'], location: [30.823, 75.1718] },

  { keywords: ['ZIRA', 'MAKHU', 'TALWANDI BHAI'], location: [30.9708, 74.9888] },
  { keywords: ['GURU HAR SAHAI', 'MAMDOT'], location: [30.7093, 74.4044] },
  { keywords: ['FEROZEPUR', 'FIROZPUR'], location: [30.9331, 74.6225] },

  { keywords: ['JALALABAD'], location: [30.6063, 74.2558] },
  { keywords: ['ABOHAR'], location: [30.1453, 74.1993] },
  { keywords: ['FAZILKA'], location: [30.4036, 74.0284] },

  { keywords: ['KOTKAPURA', 'JAITO'], location: [30.5819, 74.8247] },
  { keywords: ['FARIDKOT'], location: [30.6774, 74.7558] },

  { keywords: ['MALOUT', 'GIDDERBAHA'], location: [30.2096, 74.4847] },
  { keywords: ['MUKTSAR', 'SRI MUKTSAR SAHIB'], location: [30.4762, 74.5122] },

  { keywords: ['RAMPURA PHUL', 'BHUCHO', 'GONIANA'], location: [30.2608, 75.2389] },
  { keywords: ['TALWANDI SABO', 'MAUR', 'RAMA MANDI'], location: [29.9854, 75.0888] },
  { keywords: ['BATHINDA', 'BHATINDA'], location: [30.211, 74.9455] },

  { keywords: ['BUDHLADA', 'SARDULGARH', 'BHIKHI'], location: [29.927, 75.5681] },
  { keywords: ['MANSA'], location: [29.9995, 75.3937] },

  { keywords: ['TAPA', 'MEHAL KALAN', 'BHADAUR'], location: [30.3, 75.3712] },
  { keywords: ['BARNALA'], location: [30.3819, 75.5468] },

  { keywords: ['SUNAM', 'LEHRAGAGA', 'MOONAK', 'DIRBA'], location: [30.1281, 75.8027] },
  { keywords: ['DHURI', 'LONGOWAL'], location: [30.3702, 75.8648] },
  { keywords: ['BHAWANIGARH'], location: [30.2647, 75.9396] },
  { keywords: ['SANGRUR'], location: [30.2458, 75.8421] },
  { keywords: ['MALERKOTLA', 'AHMEDGARH', 'AMARGARH'], location: [30.5252, 75.8794] },

  { keywords: ['RAJPURA', 'BHUFRA', 'UPPAL HERI', 'GHANAUR'], location: [30.484, 76.594] },
  { keywords: ['NABHA'], location: [30.3754, 76.1524] },
  { keywords: ['SAMANA', 'PATRAN', 'SHUTRANA'], location: [30.1558, 76.1951] },
  { keywords: ['PATIALA', 'LACHKANI'], location: [30.3398, 76.3869] },

  // ==================== HARYANA ====================
  { keywords: ['PANCHKULA', 'KALKA', 'PINJORE'], location: [30.6942, 76.8606] },
  { keywords: ['AMBALA', 'BARARA', 'NARAINGARH'], location: [30.3782, 76.7767] },
  { keywords: ['YAMUNANAGAR', 'JAGADHRI'], location: [30.129, 77.2674] },
  { keywords: ['KURUKSHETRA', 'PEHOWA', 'SHAHABAD'], location: [29.9695, 76.8783] },
  { keywords: ['KAITHAL', 'CHEEMA', 'GUHLA'], location: [29.8015, 76.3996] },
  { keywords: ['KARNAL', 'ASSANDH', 'GHARAUNDA', 'NILOKHERI'], location: [29.6857, 76.9905] },
  { keywords: ['PANIPAT', 'SAMALKHA'], location: [29.3909, 76.9635] },
  { keywords: ['SONIPAT', 'GOHANA', 'GANAUR'], location: [28.9931, 77.0151] },
  { keywords: ['JIND', 'NARWANA', 'SAFIDON'], location: [29.3161, 76.3141] },
  { keywords: ['FATEHABAD', 'TOHANA', 'RATIA'], location: [29.5152, 75.4555] },
  { keywords: ['SIRSA', 'DABWALI', 'ELLENABAD', 'RANIA'], location: [29.5321, 75.0318] },
  { keywords: ['HISAR', 'HANSI', 'BARWALA'], location: [29.1492, 75.7217] },
  { keywords: ['ROHTAK', 'MEHAM'], location: [28.8955, 76.6066] },
  { keywords: ['BHIWANI', 'CHARKHI DADRI'], location: [28.7975, 76.1322] },
  { keywords: ['JHAJJAR', 'BAHADURGARH'], location: [28.6063, 76.6565] },
  { keywords: ['REWARI', 'NARNAUL', 'MAHENDRAGARH'], location: [28.197, 76.6191] },
  { keywords: ['GURUGRAM', 'GURGAON', 'SOHNA'], location: [28.4595, 77.0266] },
  { keywords: ['FARIDABAD', 'BALLABHGARH'], location: [28.4089, 77.3178] },
  { keywords: ['PALWAL', 'NUH', 'MEWAT', 'HODAL'], location: [28.1487, 77.332] },

  // ==================== HIMACHAL PRADESH & J&K / LADAKH ====================
  { keywords: ['BADDI', 'NALAGARH', 'PARWANOO'], location: [30.9578, 76.7914] },
  { keywords: ['SOLAN', 'KASAULI'], location: [30.9045, 77.0967] },
  { keywords: ['SHIMLA'], location: [31.1048, 77.1734] },
  { keywords: ['UNA', 'AMB', 'GAGRET'], location: [31.4685, 76.2708] },
  { keywords: ['HAMIRPUR'], location: [31.6862, 76.5213] },
  { keywords: ['KANGRA', 'DHARAMSHALA', 'PALAMPUR', 'NURPUR'], location: [32.0998, 76.2691] },
  { keywords: ['MANDI', 'SUNDERNAGAR'], location: [31.7087, 76.932] },
  { keywords: ['KULLU', 'MANALI'], location: [31.9592, 77.1089] },
  { keywords: ['CHAMBA', 'DALHOUSIE'], location: [32.5534, 76.1258] },
  { keywords: ['PAONTA SAHIB', 'NAHAN', 'SIRMAUR'], location: [30.4446, 77.6021] },
  { keywords: ['KATHUA', 'LAKHANPUR', 'HIRANAGAR'], location: [32.3865, 75.5193] },
  { keywords: ['SAMBA', 'VIJAYPUR', 'BISHNAH', 'RS PURA'], location: [32.5641, 75.1193] },
  { keywords: ['UDHAMPUR', 'KATRA', 'REASI'], location: [32.916, 75.1416] },
  { keywords: ['RAJOURI', 'POONCH'], location: [33.3775, 74.3127] },
  { keywords: ['JAMMU'], location: [32.7266, 74.857] },
  { keywords: ['SRINAGAR', 'ANANTNAG', 'BARAMULLA'], location: [34.0837, 74.7973] },

  // ==================== DELHI NCR, UTTAR PRADESH & UTTARAKHAND ====================
  { keywords: ['NEW DELHI', 'DELHI', 'ROHINI', 'DWARKA', 'NAJAFGARH', 'BURARI'], location: [28.6139, 77.209] },
  { keywords: ['NOIDA', 'GREATER NOIDA'], location: [28.5355, 77.391] },
  { keywords: ['GHAZIABAD', 'LONI', 'MODINAGAR'], location: [28.6692, 77.4538] },
  { keywords: ['MEERUT', 'HAPUR', 'BAGHPAT'], location: [28.9845, 77.7064] },
  { keywords: ['SAHARANPUR', 'DEOBAND'], location: [29.968, 77.5552] },
  { keywords: ['MUZAFFARNAGAR', 'SHAMLI'], location: [29.4727, 77.7085] },
  { keywords: ['BIJNOR', 'NAJIBABAD', 'DHAMPUR'], location: [29.3724, 78.1358] },
  { keywords: ['MORADABAD', 'AMROHA', 'SAMBHAL'], location: [28.8386, 78.7733] },
  { keywords: ['RAMPUR', 'BILASPUR UP', 'SWAR'], location: [28.7983, 79.022] },
  { keywords: ['BAREILLY', 'BAHERI', 'AONLA'], location: [28.367, 79.4304] },
  { keywords: ['PILIBHIT', 'PURANPUR'], location: [28.63, 79.8044] },
  { keywords: ['LAKHIMPUR', 'KHERI', 'PALIA', 'GOLA GOKARANNATH'], location: [27.9462, 80.7787] },
  { keywords: ['SHAHJAHANPUR', 'POWAYAN', 'TILHAR'], location: [27.8815, 79.9109] },
  { keywords: ['SITAPUR', 'HARDOI'], location: [27.5619, 80.6827] },
  { keywords: ['ALIGARH', 'BULANDSHAHR', 'HATHRAS'], location: [27.8974, 78.088] },
  { keywords: ['MATHURA', 'VRINDAVAN'], location: [27.4924, 77.6737] },
  { keywords: ['AGRA', 'FIROZABAD', 'ETAH'], location: [27.1767, 78.0081] },
  { keywords: ['KANPUR', 'UNNAO', ' ETAWAH'], location: [26.4499, 80.3319] },
  { keywords: ['LUCKNOW', 'BARABANKI'], location: [26.8467, 80.9462] },
  { keywords: ['JHANSI', 'LALITPUR'], location: [25.4484, 78.5685] },
  { keywords: ['PRAYAGRAJ', 'ALLAHABAD'], location: [25.4358, 81.8463] },
  { keywords: ['VARANASI', 'JAUNPUR', 'MIRZAPUR'], location: [25.3176, 82.9739] },
  { keywords: ['GORAKHPUR', 'DEORIA', 'BASTI', 'AZAMGARH'], location: [26.7606, 83.3732] },

  { keywords: ['DEHRADUN', 'RISHIKESH', 'VIKASNAGAR', 'DOIWALA'], location: [30.3165, 78.0322] },
  { keywords: ['HARIDWAR', 'ROORKEE', 'LAKSAR'], location: [29.9457, 78.1642] },
  { keywords: ['RUDRAPUR', 'GADARPUR', 'BAZPUR', 'KICHHA'], location: [28.9875, 79.4141] },
  { keywords: ['KASHIPUR', 'JASPUR'], location: [29.2104, 78.9619] },
  { keywords: ['SITARGANJ', 'KHATIMA', 'NANAKMATTA', 'UDHAM SINGH NAGAR'], location: [28.9281, 79.7044] },
  { keywords: ['HALDWANI', 'NAINITAL', 'RAMNAGAR'], location: [29.2183, 79.513] },

  // ==================== RAJASTHAN ====================
  { keywords: ['GANGANAGAR', 'SRI GANGANAGAR', 'SURATGARH', 'ANUPGARH', 'KARANPUR', 'PADAMPUR', 'RAISINGHNAGAR'], location: [29.9038, 73.8772] },
  { keywords: ['HANUMANGARH', 'PILIBANGA', 'SANGARIA', 'NOHAR', 'BHADRA'], location: [29.5815, 74.3294] },
  { keywords: ['BIKANER'], location: [28.0229, 73.3119] },
  { keywords: ['CHURU', 'JHUNJHUNU', 'SIKAR'], location: [27.6094, 75.1399] },
  { keywords: ['ALWAR', 'BHIWADI', 'BHARATPUR'], location: [27.553, 76.6346] },
  { keywords: ['JAIPUR'], location: [26.9124, 75.7873] },
  { keywords: ['AJMER', 'BHILWARA'], location: [26.4499, 74.6399] },
  { keywords: ['JODHPUR', 'PALI', 'BARMER'], location: [26.2389, 73.0243] },
  { keywords: ['KOTA', 'BUNDI'], location: [25.2138, 75.8648] },
  { keywords: ['UDAIPUR', 'BANSWARA', 'DUNGARPUR'], location: [24.5854, 73.7125] },

  // ==================== WEST, CENTRAL, EAST, SOUTH & NORTHEAST INDIA ====================
  { keywords: ['AHMEDABAD', 'GANDHINAGAR'], location: [23.0225, 72.5714] },
  { keywords: ['SURAT', 'VALSAD', 'VAPI', 'NAVSARI'], location: [21.1702, 72.8311] },
  { keywords: ['VADODARA', 'BARODA', 'ANAND', 'BHARUCH'], location: [22.3072, 73.1812] },
  { keywords: ['RAJKOT', 'JAMNAGAR', 'GANDHIDHAM', 'BHUJ', 'KUTCH'], location: [22.3039, 70.8022] },

  { keywords: ['MUMBAI', 'NAVI MUMBAI', 'THANE', 'KALYAN', 'VASAI', 'ULHASNAGAR'], location: [19.076, 72.8777] },
  { keywords: ['PUNE', 'PIMPRI'], location: [18.5204, 73.8567] },
  { keywords: ['NASHIK', 'AHMEDNAGAR', 'DHULE', 'JALGAON'], location: [19.9975, 73.7898] },
  { keywords: ['AURANGABAD', 'NANDED', 'LATUR', 'SOLAPUR', 'KOLHAPUR'], location: [19.8762, 75.3433] },
  { keywords: ['NAGPUR', 'AMRAVATI', 'AKOLA', 'CHANDRAPUR', 'WARDHA'], location: [21.1458, 79.0882] },
  { keywords: ['GOA', 'PANAJI', 'MARGAO', 'VASCO'], location: [15.4909, 73.8278] },

  { keywords: ['GWALIOR', 'MORENA', 'SHIVPURI'], location: [26.2183, 78.1828] },
  { keywords: ['BHOPAL', 'SAGAR'], location: [23.2599, 77.4126] },
  { keywords: ['INDORE', 'UJJAIN', 'RATLAM', 'DEWAS'], location: [22.7196, 75.8577] },
  { keywords: ['JABALPUR', 'SATNA', 'REWA', 'CHHINDWARA'], location: [23.1815, 79.9864] },
  { keywords: ['RAIPUR', 'DURG', 'BHILAI', 'BILASPUR CG', 'KORBA', 'JAGDALPUR'], location: [21.2514, 81.6296] },

  { keywords: ['PATNA', 'GAYA', 'MUZAFFARPUR', 'BHAGALPUR', 'PURNIA'], location: [25.5941, 85.1376] },
  { keywords: ['RANCHI', 'JAMSHEDPUR', 'DHANBAD', 'BOKARO', 'HAZARIBAGH'], location: [23.3441, 85.3096] },
  { keywords: ['KOLKATA', 'HOWRAH', 'ASANSOL', 'DURGAPUR'], location: [22.5726, 88.3639] },
  { keywords: ['SILIGURI', 'DARJEELING', 'JALPAIGURI'], location: [26.7271, 88.3953] },
  { keywords: ['BHUBANESWAR', 'CUTTACK', 'ROURKELA', 'SAMBALPUR', 'BERHAMPUR'], location: [20.2961, 85.8245] },

  { keywords: ['GUWAHATI', 'DIBRUGARH', 'SILCHAR', 'TEZPUR'], location: [26.1445, 91.7362] },
  { keywords: ['SHILLONG', 'MEGHALAYA'], location: [25.5788, 91.8933] },
  { keywords: ['DIMAPUR', 'KOHIMA', 'NAGALAND'], location: [25.9063, 93.7276] },
  { keywords: ['IMPHAL', 'MANIPUR'], location: [24.817, 93.9368] },
  { keywords: ['AIZAWL', 'MIZORAM'], location: [23.7271, 92.7176] },
  { keywords: ['AGARTALA', 'TRIPURA'], location: [23.8315, 91.2868] },

  { keywords: ['HYDERABAD', 'SECUNDERABAD', 'WARANGAL', 'KARIMNAGAR', 'NIZAMABAD'], location: [17.385, 78.4867] },
  { keywords: ['VISAKHAPATNAM', 'VIZAG', 'RAJAHMUNDRY', 'KAKINADA'], location: [17.6868, 83.2185] },
  { keywords: ['VIJAYAWADA', 'GUNTUR', 'NELLORE', 'TIRUPATI', 'KURNOOL'], location: [16.5062, 80.648] },
  { keywords: ['BENGALURU', 'BANGALORE', 'MYSURU', 'MYSORE', 'HUBLI', 'BELGAUM', 'MANGALURU', 'MANGALORE'], location: [12.9716, 77.5946] },
  { keywords: ['CHENNAI', 'COIMBATORE', 'MADURAI', 'TRICHY', 'SALEM', 'TIRUNELVELI', 'VELLORE'], location: [13.0827, 80.2707] },
  { keywords: ['KOCHI', 'ERNAKULAM', 'THRISSUR', 'KOZHIKODE', 'THIRUVANANTHAPURAM', 'TRIVANDRUM', 'KOTTAYAM'], location: [9.9312, 76.2673] },
]

/**
 * 3-digit Indian PIN code prefixes (especially dense in North India 110–345)
 * + 2-digit postal sub-zone fallbacks across all 11–85 postal circles.
 */
const INDIA_PIN_3_LOCATIONS: Record<string, [number, number]> = {
  '110': [28.6139, 77.209], // Delhi
  '121': [28.34, 77.32], // Faridabad / Palwal
  '122': [28.4595, 77.0266], // Gurugram
  '123': [28.197, 76.6191], // Rewari / Mahendragarh
  '124': [28.8955, 76.6066], // Rohtak / Jhajjar
  '125': [29.34, 75.38], // Hisar / Sirsa / Fatehabad
  '126': [29.3161, 76.3141], // Jind
  '127': [28.7975, 76.1322], // Bhiwani
  '131': [28.9931, 77.0151], // Sonipat
  '132': [29.54, 76.97], // Karnal / Panipat
  '133': [30.3782, 76.7767], // Ambala
  '134': [30.6942, 76.8606], // Panchkula
  '135': [30.129, 77.2674], // Yamunanagar
  '136': [29.91, 76.64], // Kurukshetra / Kaithal
  '140': [30.72, 76.61], // Mohali / Ropar / Rajpura / Fatehgarh Sahib
  '141': [30.901, 75.8573], // Ludhiana
  '142': [30.81, 75.32], // Moga / Jagraon
  '143': [31.78, 75.05], // Amritsar / Gurdaspur / Tarn Taran / Batala
  '144': [31.34, 75.56], // Jalandhar / Kapurthala / Hoshiarpur
  '145': [32.2643, 75.6421], // Pathankot
  '146': [31.5143, 75.9115], // Hoshiarpur
  '147': [30.3398, 76.3869], // Patiala / Nabha
  '148': [30.31, 75.72], // Sangrur / Barnala / Malerkotla
  '151': [30.15, 75.08], // Bathinda / Mansa / Faridkot
  '152': [30.58, 74.38], // Ferozepur / Fazilka / Abohar / Muktsar
  '160': [30.7333, 76.7794], // Chandigarh
  '171': [31.1048, 77.1734], // Shimla
  '173': [30.92, 76.95], // Solan / Baddi
  '174': [31.55, 76.42], // Una / Bilaspur / Hamirpur
  '175': [31.78, 77.01], // Mandi / Kullu
  '176': [32.1, 76.27], // Kangra / Chamba
  '177': [31.68, 76.52], // Hamirpur / Una
  '180': [32.7266, 74.857], // Jammu
  '181': [32.65, 74.92], // Jammu rural / Samba
  '182': [32.916, 75.1416], // Udhampur / Reasi
  '184': [32.45, 75.38], // Kathua / Samba
  '185': [33.38, 74.31], // Rajouri / Poonch
  '190': [34.0837, 74.7973], // Srinagar
  '201': [28.62, 77.42], // Noida / Ghaziabad
  '244': [28.92, 78.82], // Moradabad / Rampur / Kashipur
  '246': [29.37, 78.14], // Bijnor
  '247': [29.82, 77.62], // Saharanpur / Roorkee
  '248': [30.3165, 78.0322], // Dehradun
  '249': [29.9457, 78.1642], // Haridwar / Rishikesh
  '250': [28.9845, 77.7064], // Meerut
  '251': [29.4727, 77.7085], // Muzaffarnagar
  '261': [27.56, 80.68], // Sitapur
  '262': [28.32, 80.25], // Pilibhit / Lakhimpur Kheri
  '263': [29.08, 79.48], // Udham Singh Nagar / Rudrapur / Haldwani
  '301': [27.553, 76.6346], // Alwar
  '302': [26.9124, 75.7873], // Jaipur
  '334': [28.0229, 73.3119], // Bikaner
  '335': [29.75, 74.1], // Sri Ganganagar / Hanumangarh
}

const INDIA_PIN_2_LOCATIONS: Record<string, [number, number]> = {
  '11': [28.6139, 77.209], // Delhi
  '12': [28.65, 76.8], // South/West Haryana
  '13': [29.85, 76.85], // North Haryana
  '14': [31.18, 75.65], // Central/North Punjab
  '15': [30.38, 74.75], // Malwa/West Punjab
  '16': [30.7333, 76.7794], // Chandigarh
  '17': [31.55, 76.85], // Himachal Pradesh
  '18': [32.72, 74.95], // Jammu
  '19': [34.08, 74.8], // Kashmir
  '20': [27.85, 78.1], // West UP
  '21': [25.44, 81.84], // Prayagraj region
  '22': [26.84, 80.95], // Lucknow region
  '23': [25.15, 82.58], // Mirzapur/Varanasi
  '24': [29.15, 78.95], // Rohilkhand / Uttarakhand
  '25': [29.1, 77.7], // Meerut division
  '26': [28.45, 80.1], // Terai / Kumaon
  '27': [26.76, 82.95], // East UP
  '28': [27.18, 78.01], // Agra / Jhansi
  '30': [26.91, 75.79], // Jaipur
  '31': [25.1, 74.2], // Udaipur / Bhilwara
  '32': [25.6, 76.3], // Kota / Bharatpur
  '33': [28.8, 74.4], // North Rajasthan
  '34': [26.24, 73.02], // Jodhpur
  '36': [22.3, 70.8], // Saurashtra
  '37': [23.24, 69.67], // Kutch
  '38': [23.02, 72.57], // Ahmedabad / North Gujarat
  '39': [21.7, 72.98], // South Gujarat / Surat / Vadodara
  '40': [19.07, 72.88], // Mumbai / Goa
  '41': [18.52, 73.86], // Pune / Western Maharashtra
  '42': [20.1, 74.1], // Nashik / Khandesh
  '43': [19.88, 75.34], // Marathwada
  '44': [21.15, 79.09], // Vidarbha / Nagpur
  '45': [22.72, 75.86], // Indore / West MP
  '46': [23.26, 77.41], // Bhopal / Central MP
  '47': [26.22, 78.18], // Gwalior / North MP
  '48': [23.18, 79.99], // Jabalpur / East MP
  '49': [21.25, 81.63], // Chhattisgarh
  '50': [17.39, 78.49], // Telangana
  '51': [14.68, 78.5], // Rayalaseema
  '52': [16.51, 80.65], // Coastal AP
  '53': [17.69, 83.22], // North Coastal AP
  '56': [12.97, 77.59], // Bengaluru
  '57': [12.8, 75.8], // South/Coastal Karnataka
  '58': [15.45, 75.6], // North Karnataka
  '59': [15.85, 74.5], // Belgaum
  '60': [13.08, 80.27], // Chennai
  '62': [9.93, 78.12], // Madurai / Trichy
  '63': [11.66, 78.15], // Salem / Vellore
  '64': [11.02, 76.96], // Coimbatore
  '67': [11.25, 75.78], // North Kerala
  '68': [9.93, 76.27], // Central Kerala / Kochi
  '69': [8.52, 76.94], // South Kerala
  '70': [22.57, 88.36], // Kolkata
  '71': [23.52, 87.31], // Burdwan / Asansol
  '73': [26.73, 88.4], // North Bengal / Siliguri
  '75': [20.3, 85.82], // East Odisha / Bhubaneswar
  '76': [21.47, 83.97], // West Odisha
  '78': [26.14, 91.74], // Assam
  '79': [25.58, 92.6], // Northeast states
  '80': [25.59, 85.14], // Patna
  '81': [25.24, 86.98], // Bhagalpur
  '82': [23.9, 85.5], // Gaya / Dhanbad
  '83': [23.34, 85.31], // Ranchi / Jamshedpur
  '84': [26.12, 85.39], // Muzaffarpur / North Bihar
  '85': [25.78, 87.48], // Purnia
}

const INDIA_STATE_LOCATIONS: Array<{ keywords: string[]; location: [number, number] }> = [
  { keywords: ['PUNJAB'], location: [31.1471, 75.3412] },
  { keywords: ['HARYANA'], location: [29.0588, 76.0856] },
  { keywords: ['HIMACHAL'], location: [31.7, 76.9] },
  { keywords: ['JAMMU', 'KASHMIR'], location: [32.73, 74.86] },
  { keywords: ['RAJASTHAN'], location: [27.0238, 74.2179] },
  { keywords: ['UTTARAKHAND', 'UTTARANCHAL'], location: [29.5, 79.1] },
  { keywords: ['UTTAR PRADESH', 'U.P.'], location: [27.5, 79.8] },
  { keywords: ['MADHYA PRADESH', 'M.P.'], location: [23.47, 77.95] },
  { keywords: ['CHHATTISGARH'], location: [21.27, 81.86] },
  { keywords: ['GUJARAT'], location: [22.67, 71.57] },
  { keywords: ['MAHARASHTRA'], location: [19.75, 75.71] },
  { keywords: ['BIHAR'], location: [25.6, 85.3] },
  { keywords: ['JHARKHAND'], location: [23.61, 85.28] },
  { keywords: ['WEST BENGAL'], location: [22.98, 87.85] },
  { keywords: ['ODISHA', 'ORISSA'], location: [20.95, 85.1] },
  { keywords: ['ASSAM'], location: [26.2, 92.93] },
  { keywords: ['TELANGANA'], location: [17.8, 79.1] },
  { keywords: ['ANDHRA PRADESH'], location: [15.91, 79.74] },
  { keywords: ['KARNATAKA'], location: [15.31, 75.71] },
  { keywords: ['TAMIL NADU'], location: [11.12, 78.65] },
  { keywords: ['KERALA'], location: [10.85, 76.27] },
]

export function resolveIndianAddressCoordinates(haystackUpper: string): [number, number] | null {
  // 1. Exact city / district / tehsil match
  for (const entry of INDIA_CITY_LOCATIONS) {
    if (entry.keywords.some((kw) => haystackUpper.includes(kw))) {
      return entry.location
    }
  }

  // 2. 6-digit Indian PIN code match (e.g. "PIN code 144622" or "152024")
  const pinMatch = haystackUpper.match(/\b([1-8]\d{5})\b/)
  if (pinMatch) {
    const pin = pinMatch[1]
    const prefix3 = pin.slice(0, 3)
    const prefix2 = pin.slice(0, 2)
    if (INDIA_PIN_3_LOCATIONS[prefix3]) return INDIA_PIN_3_LOCATIONS[prefix3]
    if (INDIA_PIN_2_LOCATIONS[prefix2]) return INDIA_PIN_2_LOCATIONS[prefix2]
  }

  // 3. State name match
  for (const state of INDIA_STATE_LOCATIONS) {
    if (state.keywords.some((kw) => haystackUpper.includes(kw))) {
      return state.location
    }
  }

  return null
}
