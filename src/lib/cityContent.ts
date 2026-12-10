import { BUSINESS, type City, type Route } from './data';

// ═══════════════════════════════════════════════════════════════
// CITY CONTENT GENERATION ENGINE v2
// Natural, varied, E-E-A-T-compliant content for every city page
// ═══════════════════════════════════════════════════════════════

interface CityContentInput {
  city: City;
  stateName: string;
  stateSlug: string;
  routesFrom: Route[];
  routesTo: Route[];
}

export interface CityArea {
  name: string;
  areas: string;
  zoneType?: 'Transit' | 'IT & Business' | 'Residential' | 'Commercial' | 'Landmark' | 'Suburb';
  eta?: string;
  href?: string;
}

// ─── Kolkata-specific neighbourhood coverage ───
const KOLKATA_AREAS: CityArea[] = [
  { name: 'Salt Lake (Bidhannagar)', areas: 'Sector I–V, City Centre, Karunamoyee, Salt Lake Stadium', zoneType: 'IT & Business', eta: '15 min', href: '/kolkata/salt-lake' },
  { name: 'New Town (Rajarhat)', areas: 'Action Area I–III, Eco Park, Biswa Bangla Gate, DLF IT Park', zoneType: 'IT & Business', eta: '15–20 min', href: '/kolkata/new-town' },
  { name: 'Howrah', areas: 'Howrah Station, Shibpur, Belur, Bally, Liluah', zoneType: 'Transit', eta: '15–20 min', href: '/kolkata/howrah' },
  { name: 'Dum Dum', areas: 'NSCBI Airport (CCU), Nagerbazar, Dum Dum Cantonment, Jessore Rd', zoneType: 'Transit', eta: '10–15 min', href: '/kolkata/dum-dum' },
  { name: 'Park Street', areas: 'Park Circus, Camac Street, Free School St, Mullick Bazar', zoneType: 'Commercial', eta: '15 min', href: '/kolkata/park-street' },
  { name: 'Ballygunge', areas: 'Gariahat, Golpark, Dhakuria, Lake Market, Ballygunge Phari', zoneType: 'Residential', eta: '15–20 min', href: '/kolkata/ballygunge' },
  { name: 'Esplanade / BBD Bagh', areas: 'Dalhousie, Writers Building, GPO, Chowringhee, Maidan', zoneType: 'Commercial', eta: '15–20 min', href: '/kolkata/esplanade' },
  { name: 'Tollygunge', areas: 'Rashbehari, Bhawanipur, Hazra, Kalighat, Golf Green', zoneType: 'Residential', eta: '20 min', href: '/kolkata/tollygunge' },
  { name: 'Gariahat', areas: 'Ballygunge Place, Hindustan Park, Fern Road, Southern Ave', zoneType: 'Commercial', eta: '15–20 min', href: '/kolkata/gariahat' },
  { name: 'Jadavpur / Garia', areas: 'Jadavpur University, Santoshpur, Patuli, Garia Station', zoneType: 'Residential', eta: '20–25 min', href: '/kolkata/jadavpur' },
  { name: 'Behala', areas: 'Joka, Thakurpukur, Sakherbazar, Parnashree, New Alipore', zoneType: 'Suburb', eta: '20–25 min', href: '/kolkata/behala' },
  { name: 'Barasat', areas: 'Madhyamgram, Hridaypur, Barasat Court, Colony More', zoneType: 'Suburb', eta: '25 min', href: '/kolkata/barasat' },
  { name: 'Ultadanga / Sealdah', areas: 'Sealdah Station, Maniktala, Phoolbagan, Kankurgachi, CIT Rd', zoneType: 'Transit', eta: '15 min' },
  { name: 'Lake Town / VIP Road', areas: 'Bangur Avenue, Baguiati, Kaikhali, Chinar Park', zoneType: 'Residential', eta: '15 min' },
  { name: 'South & Central Kolkata', areas: 'Alipore, Chetla, Topsia, Science City, EM Bypass', zoneType: 'Residential', eta: '15–20 min' },
];

// ─── Major East India city neighborhood & pickup zone coverage ───
const CITY_AREAS_MAP: Record<string, CityArea[]> = {
  ranchi: [
    { name: 'Birsa Munda Airport (IXR)', areas: 'Hinoo, Airport Road, Doranda, Shukla Colony', zoneType: 'Transit', eta: '15 min' },
    { name: 'Ranchi Jn & Station Rd', areas: 'Main Road, Albert Ekka Chowk, Chutia, Bahu Bazar', zoneType: 'Transit', eta: '15 min' },
    { name: 'Lalpur & Circular Road', areas: 'Lalpur Chowk, Morabadi, Bariatu, RIMS Hospital', zoneType: 'Commercial', eta: '15–20 min' },
    { name: 'Kanke & Morabadi', areas: 'Kanke Road, Rock Garden, CMPDI, Tagore Hill', zoneType: 'Residential', eta: '20 min' },
    { name: 'Hatia & Dhurwa', areas: 'Hatia Station, HEC Township, JSCA Stadium, Smart City', zoneType: 'Suburb', eta: '20–25 min' },
    { name: 'Harmu & Ashok Nagar', areas: 'Harmu Housing Colony, Argora Chowk, Kadru, Ratu Road', zoneType: 'Residential', eta: '15–20 min' },
    { name: 'Booty More & Kokar', areas: 'Kokar Industrial Area, Namkum, Tatisilwai, NH-33', zoneType: 'Suburb', eta: '20–25 min' },
    { name: 'Patratu & Ormanjhi Corridor', areas: 'Ormanjhi Zoo, Birsa Jaivik Udyan, Patratu Valley', zoneType: 'Landmark', eta: '25–30 min' },
  ],
  jamshedpur: [
    { name: 'Bistupur & Sakchi', areas: 'Bistupur Main Rd, Sakchi Golchakkar, Jubilee Park, Keenan Stadium', zoneType: 'Commercial', eta: '15 min' },
    { name: 'Tatanagar Station (TATA)', areas: 'Station Road, Jugsalai, Khasmahal, Burmamines', zoneType: 'Transit', eta: '15 min' },
    { name: 'Sonari & Kadma', areas: 'Sonari Airport Area, Kadma Market, Marine Drive, Bhatia Park', zoneType: 'Residential', eta: '15–20 min' },
    { name: 'Adityapur & Gamharia', areas: 'Adityapur Industrial Area, NIT Jamshedpur, RIT More', zoneType: 'IT & Business', eta: '20 min' },
    { name: 'Telco & Golmuri', areas: 'Telco Colony, Tata Motors Gate, Baridih, Sidhgora', zoneType: 'Residential', eta: '20 min' },
    { name: 'Mango & Dimna', areas: 'Mango Bus Stand, Dimna Road, Dimna Lake, NH-33', zoneType: 'Suburb', eta: '20–25 min' },
    { name: 'CH Area & Circuit House', areas: 'Northern Town, TMH Hospital, XLRI Campus, Beldih', zoneType: 'Residential', eta: '15 min' },
    { name: 'Pardih & Chandil Gate', areas: 'Pardih Kali Mandir, Dalma Wildlife Foothills, NH-18', zoneType: 'Landmark', eta: '25 min' },
  ],
  bhubaneswar: [
    { name: 'Biju Patnaik Airport (BBI)', areas: 'Aerodrome Area, Forest Park, Pokhariput, Khandagiri', zoneType: 'Transit', eta: '15 min' },
    { name: 'Master Canteen & Station', areas: 'Bhubaneswar Railway Station, Ashok Nagar, Bapuji Nagar, Janpath', zoneType: 'Transit', eta: '15 min' },
    { name: 'Patia & Infocity', areas: 'KIIT Square, Infocity IT Park, Chandrasekharpur, Sailashree Vihar', zoneType: 'IT & Business', eta: '15–20 min' },
    { name: 'Jaydev Vihar & Nayapalli', areas: 'CRP Square, IRC Village, Ekamra Park, Kalinga Stadium', zoneType: 'Commercial', eta: '15 min' },
    { name: 'Saheed Nagar & Vani Vihar', areas: 'Utkal University, Satya Nagar, Rasulgarh, Bomikhal', zoneType: 'Residential', eta: '15–20 min' },
    { name: 'Old Town & Lingaraj', areas: 'Lingaraj Temple, Bindu Sagar, Ravi Talkies, Lewis Road', zoneType: 'Landmark', eta: '20 min' },
    { name: 'Baramunda & Kalinga Nagar', areas: 'Baramunda ISBT, AIIMS Bhubaneswar, Ghatikia, Udayagiri', zoneType: 'Suburb', eta: '20–25 min' },
    { name: 'Nandankanan & Dhauli', areas: 'Nandankanan Zoo Rd, Raghunathpur, Dhauli Shanti Stupa', zoneType: 'Landmark', eta: '25 min' },
  ],
  durgapur: [
    { name: 'City Centre & Gandhi More', areas: 'Junction Mall, Bidhannagar, Non-Company Housing, Recol Park', zoneType: 'Commercial', eta: '15 min' },
    { name: 'Durgapur Station & Muchipara', areas: 'Station Bazaar, Andal Airport Rd, NH-19 Bypass', zoneType: 'Transit', eta: '15–20 min' },
    { name: 'Steel Township (DSP)', areas: 'A-Zone, B-Zone, C-Zone, Benachity Market, Bhiringi', zoneType: 'Residential', eta: '15–20 min' },
    { name: 'NIT & Fuljhore', areas: 'NIT Durgapur, MAMC, IQ City Medical College, Sovapur', zoneType: 'IT & Business', eta: '20 min' },
    { name: 'Durgapur Barrage & Damodar', areas: 'Durgapur Barrage, Troika Park, Bamunara Industrial Park', zoneType: 'Landmark', eta: '20–25 min' },
    { name: 'Kanksa & Panagarh', areas: 'Panagarh Industrial Hub, Rajbandh, Andal Kazi Nazrul Airport', zoneType: 'Suburb', eta: '25 min' },
  ],
  asansol: [
    { name: 'Asansol Jn & Burnpur Rd', areas: 'Asansol Station, Hutton Road, BNR More, Court Area', zoneType: 'Transit', eta: '15 min' },
    { name: 'Burnpur & Riverside', areas: 'IISCO Steel Township, Bari Maidan, Nehru Park, Hirapur', zoneType: 'Residential', eta: '15–20 min' },
    { name: 'Chittaranjan & Kulti', areas: 'Kalyaneshwari Temple, Maithon Dam Approach, Barakar', zoneType: 'Landmark', eta: '25 min' },
    { name: 'Sen Raleigh & Ushagram', areas: 'GT Road, Galaxy Mall, Chelidanga, Kumarpur', zoneType: 'Commercial', eta: '15–20 min' },
    { name: 'Raniganj & Jamuria', areas: 'Raniganj Bazaar, Punjabi More, NH-19 Industrial Belt', zoneType: 'Suburb', eta: '25 min' },
  ],
  siliguri: [
    { name: 'Bagdogra Airport (IXB)', areas: 'Airport Terminal, Shiv Mandir, Medical More, Matigara', zoneType: 'Transit', eta: '15–20 min' },
    { name: 'NJP Railway Station', areas: 'New Jalpaiguri, Bhakti Nagar, Teenbatti More, Fulbari', zoneType: 'Transit', eta: '15 min' },
    { name: 'Sevoke Road & City Centre', areas: 'Cosmos Mall, Vega Circle, Punjabi Para, Iskcon Mandir', zoneType: 'Commercial', eta: '15 min' },
    { name: 'Hill Cart Rd & Hong Kong Mkt', areas: 'Siliguri Junction, Tenzing Norgay Bus Terminus, Pradhan Nagar', zoneType: 'Transit', eta: '15 min' },
    { name: 'Salugara & Sukna', areas: 'Sevoke Coronation Bridge Rd, Bengal Safari, Mahananda Sanctuary', zoneType: 'Landmark', eta: '20–25 min' },
    { name: 'Champasari & Kawakhali', areas: 'North Bengal Medical College, Biswa Bangla Shilpi Haat', zoneType: 'Suburb', eta: '20 min' },
  ],
  darjeeling: [
    { name: 'Mall Road & Chowrasta', areas: 'Observatory Hill, Keventer’s, Glenary’s, Nehru Road', zoneType: 'Landmark', eta: '15 min' },
    { name: 'Darjeeling Station & Taxi Stand', areas: 'Chauk Bazaar, Clubside Stand, Motor Stand, Gandhi Rd', zoneType: 'Transit', eta: '15 min' },
    { name: 'Ghoom & Batasia Loop', areas: 'Ghoom Monastery, Batasia Loop, Jorebungalow, Tiger Hill Rd', zoneType: 'Landmark', eta: '20 min' },
    { name: 'Happy Valley & Lebong', areas: 'Tea Estate Road, Himalayan Mountaineering Inst., Zoo', zoneType: 'Landmark', eta: '20 min' },
    { name: 'Kurseong & Sonada Corridor', areas: 'Sonada, Tung, Kurseong Town, Dow Hill Approach', zoneType: 'Suburb', eta: '25–30 min' },
  ],
  dhanbad: [
    { name: 'Dhanbad Jn & Bank More', areas: 'Railway Station, Shastri Nagar, Purana Bazaar, Hirapur', zoneType: 'Transit', eta: '15 min' },
    { name: 'Saraidhela & IIT (ISM)', areas: 'IIT ISM Gate, Big Bazaar, Steel Gate, SNMMCH Hospital', zoneType: 'IT & Business', eta: '15–20 min' },
    { name: 'Bartand & City Centre', areas: 'Bartand Bus Stand, Luby Circular Rd, Police Line, Bekarbandh', zoneType: 'Commercial', eta: '15 min' },
    { name: 'Govindpur & GT Road', areas: 'Govindpur More, NH-19, Maithon Dam Rd, Nirsa', zoneType: 'Suburb', eta: '20–25 min' },
    { name: 'Jharia & Sindri', areas: 'Jharia Main Rd, Digwadih, Sindri Township, Katras', zoneType: 'Suburb', eta: '25 min' },
  ],
  bokaro: [
    { name: 'Sector 1–4 & City Centre', areas: 'City Centre, Bokaro Mall, Jagannath Temple, Bokaro General Hospital', zoneType: 'Commercial', eta: '15 min' },
    { name: 'Bokaro Steel City Station', areas: 'Balidih, Naya More Bus Stand, BIADA Industrial Area', zoneType: 'Transit', eta: '15–20 min' },
    { name: 'Chas & Sector 5–12', areas: 'Chas Main Road, Sector 6, Sector 9, Sector 12', zoneType: 'Residential', eta: '15–20 min' },
    { name: 'Garga Dam & Thermal Belt', areas: 'Garga Dam, City Park, Chandrapura, Gomia Approach', zoneType: 'Landmark', eta: '20–25 min' },
  ],
  deoghar: [
    { name: 'Baidyanath Dham Temple Zone', areas: 'Tower Chowk, Shivganga, VIP Chowk, Temple Approach', zoneType: 'Landmark', eta: '15 min' },
    { name: 'Deoghar Airport (DGH) & Jasidih', areas: 'Jasidih Jn, Airport Road, Kunda, Daburgram', zoneType: 'Transit', eta: '15–20 min' },
    { name: 'Castairs Town & B.Deoghar', areas: 'Baidyanathdham Station, Bus Stand, Satsang Nagar', zoneType: 'Residential', eta: '15 min' },
    { name: 'Trikut & Tapovan Circuit', areas: 'Trikut Parvat, Nandan Pahar, Naulakha Mandir, Tapovan', zoneType: 'Landmark', eta: '20–25 min' },
  ],
  puri: [
    { name: 'Jagannath Temple & Grand Rd', areas: 'Bada Danda, Swargadwar, Balagandi, Dolamandap Sahi', zoneType: 'Landmark', eta: '15 min' },
    { name: 'Marine Drive & Golden Beach', areas: 'Chakra Tirtha Rd, Puri Beach Hotels, Baliapanda', zoneType: 'Landmark', eta: '15 min' },
    { name: 'Puri Railway Station & Bus Stand', areas: 'Station Road, Gundicha Temple, Atharanala', zoneType: 'Transit', eta: '15 min' },
    { name: 'Konark & Chilika Corridor', areas: 'Marine Drive Eco Retreat, Ramchandi, Satapada Rd', zoneType: 'Suburb', eta: '25 min' },
  ],
  cuttack: [
    { name: 'Cuttack Jn & Badambadi', areas: 'Railway Station, Badambadi Bus Stand, Link Road, Madhupatna', zoneType: 'Transit', eta: '15 min' },
    { name: 'Buxi Bazar & College Square', areas: 'Ravenshaw Univ., SCB Medical, Choudhury Bazar, Mangalabag', zoneType: 'Commercial', eta: '15 min' },
    { name: 'CDA Sectors & Mahanadi', areas: 'CDA Sector 6–11, Barabati Stadium, Chandi Mandir, Jobra', zoneType: 'Residential', eta: '15–20 min' },
    { name: 'Trisulia & Dhabaleswar Rd', areas: 'Netaji Subhas Bridge, Naraj, Dhabaleswar Approach', zoneType: 'Suburb', eta: '20–25 min' },
  ],
  patna: [
    { name: 'Jay Prakash Narayan Airport (PAT)', areas: 'Sheikhpura, Bailey Road, Airport Gate, Veterinary College', zoneType: 'Transit', eta: '15 min' },
    { name: 'Patna Jn & Dakbungalow', areas: 'Fraser Road, Gandhi Maidan, Exhibition Rd, Kankarbagh', zoneType: 'Transit', eta: '15 min' },
    { name: 'Boring Road & Patliputra', areas: 'Boring Canal Rd, Patliputra Colony, Kurji, Digha Ghat', zoneType: 'Commercial', eta: '15–20 min' },
    { name: 'Rajendra Nagar & Danapur', areas: 'Rajendra Nagar Terminal, Danapur Cantt, Saguna More, AIIMS', zoneType: 'Suburb', eta: '20–25 min' },
    { name: 'Patna Sahib & Kumhrar', areas: 'Takht Sri Patna Sahib, Ashok Rajpath, PMCH, NIT Ghat', zoneType: 'Landmark', eta: '20 min' },
  ],
  varanasi: [
    { name: 'Lal Bahadur Shastri Airport (VNS)', areas: 'Babatpur, NH-31 Airport Rd, Shivpur, Harhua', zoneType: 'Transit', eta: '20 min' },
    { name: 'Varanasi Jn (Cantt) & Sigra', areas: 'Cantt Station, Sigra, Mahmoorganj, Rathyatra, Godowlia Approach', zoneType: 'Transit', eta: '15 min' },
    { name: 'Assi Ghat & BHU Lanka', areas: 'BHU Campus, Lanka Gate, Ravindrapuri, Tulsi Manas', zoneType: 'Landmark', eta: '15–20 min' },
    { name: 'Kashi Vishwanath & Dashashwamedh', areas: 'Maidagin, Chowk Drop Point, Namo Ghat, Rajghat', zoneType: 'Landmark', eta: '15–20 min' },
    { name: 'Sarnath & Pandepur', areas: 'Dhamek Stupa, Sarnath Museum, Paharia, Pandeypur', zoneType: 'Landmark', eta: '20–25 min' },
  ],
  howrah: [
    { name: 'Howrah Junction & Maidan', areas: 'Howrah Station Platforms 1–23, Nabanna, Howrah Maidan', zoneType: 'Transit', eta: '10–15 min' },
    { name: 'Shibpur & Botanical Garden', areas: 'IIEST Shibpur, Avani Riverside Mall, Mandirtala, Foreshore Rd', zoneType: 'Residential', eta: '15 min' },
    { name: 'Belur Math & Bally', areas: 'Belur Station, Bally Khal, Liluah, Dakshineswar Bridge', zoneType: 'Landmark', eta: '15–20 min' },
    { name: 'Santragachi & Kona Expressway', areas: 'Santragachi Junction, Alampur, Domjur, NH-16 Corridor', zoneType: 'Suburb', eta: '20 min' },
  ],
  kharagpur: [
    { name: 'Kharagpur Jn & Golbazar', areas: 'Station Road, Inda, Malancha, Prembazar', zoneType: 'Transit', eta: '15 min' },
    { name: 'IIT Kharagpur & Hijli', areas: 'IIT Main Gate, Hijli, Tech Market, Nehru Museum', zoneType: 'IT & Business', eta: '15 min' },
    { name: 'Kalaikunda & Vidyasagar Park', areas: 'NH-16 Bypass, Nimpura Industrial Estate, Salua', zoneType: 'Suburb', eta: '20 min' },
  ],
  haldia: [
    { name: 'Haldia Township & Port', areas: 'Durgachak, Ranichak, Haldia Dock Complex, Marine Drive', zoneType: 'IT & Business', eta: '15 min' },
    { name: 'HIT Campus & City Centre', areas: 'Haldia Inst. of Technology, Kshudiram Nagar, Hatiberia', zoneType: 'Commercial', eta: '15–20 min' },
    { name: 'Manjushree & Sutahata', areas: 'Haldia Station, Sutahata, Bhabanipur, NH-116', zoneType: 'Transit', eta: '20 min' },
  ],
  digha: [
    { name: 'Old Digha & Sea Beach', areas: 'Old Digha Beach, Biswa Bangla Park, Marine Aquarium', zoneType: 'Landmark', eta: '10–15 min' },
    { name: 'New Digha & Station', areas: 'New Digha Beach, Digha Railway Station, Science Centre, Amarabati Park', zoneType: 'Transit', eta: '10–15 min' },
    { name: 'Shankarpur & Udaipur', areas: 'Shankarpur Fishing Harbour, Tajpur, Mandarmani Link Rd', zoneType: 'Suburb', eta: '20–25 min' },
  ],
  'bolpur-shantiniketan': [
    { name: 'Shantiniketan & Visva-Bharati', areas: 'Uttarayan Complex, Kala Bhavana, Upasana Griha, Sonajhuri Haat', zoneType: 'Landmark', eta: '15 min' },
    { name: 'Bolpur Station & Sriniketan', areas: 'Bolpur Shantiniketan Station, Jambuni, Prantik, Kopai River', zoneType: 'Transit', eta: '15 min' },
  ],
  rourkela: [
    { name: 'Rourkela Station & Bisra Chowk', areas: 'Main Road, Daily Market, Uditnagar, Panposh', zoneType: 'Transit', eta: '15 min' },
    { name: 'NIT Rourkela & Sector 1–19', areas: 'Sector 2, Sector 5, Ispat General Hospital, Civil Township', zoneType: 'Residential', eta: '15–20 min' },
    { name: 'Chhend Colony & Vedvyas', areas: 'Chhend, Koel Nagar, Hanuman Vatika, Vedvyas Confluence', zoneType: 'Suburb', eta: '20 min' },
  ],
  gaya: [
    { name: 'Gaya Airport (GAY) & Bodh Gaya Rd', areas: 'Airport Terminal, Cherki, Domuhan, Mahabodhi Approach', zoneType: 'Transit', eta: '15–20 min' },
    { name: 'Gaya Jn & Vishnupad', areas: 'Station Road, Vishnupad Temple, Falgu Ghat, AP Colony', zoneType: 'Landmark', eta: '15 min' },
    { name: 'Delha & Magadh Colony', areas: 'Anugrah Narayan Magadh Medical, Gandhi Maidan, Rampur', zoneType: 'Residential', eta: '15–20 min' },
  ],
  prayagraj: [
    { name: 'Prayagraj Airport (IXD) & Bamrauli', areas: 'Airport Road, Jhalwa, Subedarganj, Mundera', zoneType: 'Transit', eta: '20 min' },
    { name: 'Prayagraj Jn & Civil Lines', areas: 'Civil Lines, Subhash Chowk, Hanuman Mandir, Katra', zoneType: 'Commercial', eta: '15 min' },
    { name: 'Sangam, Daraganj & Naini', areas: 'Triveni Sangam, Akshayavat, Anand Bhavan, Jhunsi', zoneType: 'Landmark', eta: '15–20 min' },
  ],
};

// ─── Get neighbourhood areas ───
export function getCityAreas(city: City): CityArea[] {
  if (city.slug === 'kolkata') return KOLKATA_AREAS;
  if (CITY_AREAS_MAP[city.slug]) return CITY_AREAS_MAP[city.slug];

  const areas: CityArea[] = [];
  if (city.railway) {
    areas.push({
      name: `${city.railway} & Station Rd`,
      areas: 'Main station exit, bus terminus, highway approach and nearby hotels',
      zoneType: 'Transit',
      eta: '15 min',
    });
  }
  if (city.airport) {
    areas.push({
      name: `${city.airport} Terminal`,
      areas: 'Arrivals pickup gate, departure drop-off and airport link road',
      zoneType: 'Transit',
      eta: '15–20 min',
    });
  }

  areas.push({
    name: `${city.name} City Centre & Market`,
    areas: 'Main bazaar, commercial chowk, banks and civic / court complex',
    zoneType: 'Commercial',
    eta: '15 min',
  });

  if (city.landmarks && city.landmarks.length > 0) {
    const firstBatch = city.landmarks.slice(0, 3);
    areas.push({
      name: `${firstBatch[0]} & Landmarks`,
      areas: firstBatch.join(', '),
      zoneType: 'Landmark',
      eta: '15–20 min',
    });
    if (city.landmarks.length > 3) {
      areas.push({
        name: `Sightseeing & Heritage Belt`,
        areas: city.landmarks.slice(3, 6).join(', '),
        zoneType: 'Landmark',
        eta: '20 min',
      });
    }
  }

  areas.push({
    name: `${city.name} Medical & College Zone`,
    areas: 'District hospitals, clinics, schools and college campuses',
    zoneType: 'Residential',
    eta: '15–20 min',
  });

  areas.push({
    name: `Residential Colonies & Suburbs`,
    areas: `Housing blocks, industrial sectors and outer highway junctions around ${city.name}`,
    zoneType: 'Suburb',
    eta: '20–25 min',
  });

  return areas.slice(0, 8);
}

// ══════════════════════════════════════════════════════════════
// BRAND SEED — shifts template selection away from source site.
// Since both sites share the same city slugs, we add a brand-
// specific offset so NK Cab & Taxi always picks a different
// template variant than the original site for every city/route.
// ══════════════════════════════════════════════════════════════
const NK_BRAND_SEED = 13;

function getCityHash(name: string): number {
  let hash = NK_BRAND_SEED;
  for (let i = 0; i < name.length; i++) {
    hash = (hash * 31 + name.charCodeAt(i)) % 1000003;
  }
  return hash;
}

// ─── Generate unique, data-grounded "About Cab Service" content ───
function getAboutCityContent(input: CityContentInput): string[] {
  const { city, stateName, routesFrom, routesTo } = input;
  const isKolkata = city.slug === 'kolkata';
  const paragraphs: string[] = [];
  const hash = getCityHash(city.slug);
  const v = hash % 6;
  const areaList = getCityAreas(city);
  const areaNames = areaList.slice(0, 5).map((a) => a.name).join(', ');
  const altNote = city.alternateNames && city.alternateNames.length > 0
    ? ` (commonly searched as ${city.alternateNames.slice(0, 2).join(' / ')})`
    : '';

  // 1. Opening anchored in real city role
  if (isKolkata) {
    paragraphs.push(
      `NK Cab & Taxi operates 24/7 across Kolkata from Dum Dum Airport (CCU) and Salt Lake Sector V to Howrah, Park Street, New Town, and South Kolkata — offering flat upfront quotes with zero surge during monsoon rain, festival nights, or 3 AM airport transfers.`
    );
  } else if (city.type === 'hub') {
    const hubOpeners = [
      `Operating as a primary regional dispatch hub in ${stateName}, ${city.name}${altNote} connects both intra-city commuters and intercity travellers across Sedan, Ertiga SUV, Innova Crysta, and Tempo Traveller fleets.`,
      `Direct cab dispatch in ${city.name}${altNote}, ${stateName}: call ${BUSINESS.phone} with zero app download or surge pricing, and confirm verified driver assignment with a small booking token.`,
      `Serving residential sectors, transit stations, and commercial belts throughout ${city.name}${altNote} (${stateName}), NK Cab & Taxi runs point-to-point drops, hourly local slabs, and outstation routes round the clock.`,
    ];
    paragraphs.push(hubOpeners[v % 3]);
  } else if (city.tourist) {
    const touristOpeners = [
      `Visitors arriving in ${city.name}${altNote}, ${stateName} rely on dedicated AC cabs to cover ${city.landmarks.slice(0, 3).join(', ') || 'key heritage and sightseeing stops'} smoothly without local auto haggling.`,
      `Whether planning local sightseeing in ${city.name}${altNote} or departing overland across ${stateName}, NK Cab & Taxi assigns local-route chauffeurs on pre-confirmed quotations via ${BUSINESS.phone}.`,
      `Designed for families and pilgrimage or leisure travellers visiting ${city.name}${altNote}, our cabs operate 24/7 with zero peak-holiday surge and direct doorstep pickups.`,
    ];
    paragraphs.push(touristOpeners[v % 3]);
  } else {
    const townOpeners = [
      `Residents and visitors in ${city.name}${altNote}, ${stateName} book NK Cab & Taxi for early-morning station transfers, hospital visits, and direct one-way highway travel with verified drivers.`,
      `24/7 private cab hire in ${city.name}${altNote} (${stateName}): skip unscheduled local transport by locking an AC Sedan, Ertiga, or Innova Crysta directly on ${BUSINESS.phone}.`,
      `Serving all wards and nearby blocks around ${city.name}${altNote} in ${stateName}, our dispatch confirms pickup time and vehicle details on WhatsApp after a small booking token.`,
    ];
    paragraphs.push(townOpeners[v % 3]);
  }

  // 2. City factual profile + authentic landmarks
  const landmarkClause = city.landmarks && city.landmarks.length > 0
    ? ` Chauffeurs cover ${city.landmarks.join(', ')} for sightseeing, errands, and drop-offs.`
    : '';
  paragraphs.push(`${city.description}${landmarkClause}`);

  // 3. Real transit & neighborhood zones
  const transitParts: string[] = [];
  if (city.airport) {
    transitParts.push(`${city.airport} arrivals and departures include flight-time tracking and terminal pickup`);
  }
  if (city.railway) {
    transitParts.push(`${city.railway} pickups coordinate with train arrival schedules 24/7`);
  }
  const zoneText = areaNames
    ? `Doorstep local pickups cover ${areaNames}${areaList.length > 5 ? `, plus ${areaList.length - 5} adjoining zones` : ''}.`
    : `Doorstep pickups cover all central residential and commercial pockets across ${city.name}.`;
  paragraphs.push(
    `${transitParts.length > 0 ? `${transitParts.join('; ')}. ` : ''}${zoneText}`
  );

  // 4. Real highway connectivity grounded in actual routesFrom / routesTo
  if (routesFrom.length > 0) {
    const sortedByDist = [...routesFrom].sort((a, b) => a.distance - b.distance);
    const shortLinks = sortedByDist.slice(0, 3).map((r) => `${r.toName} (${r.distance} km, ~${r.duration})`).join(', ');
    const longLinks = sortedByDist.slice(-2).map((r) => `${r.toName} (${r.distance} km)`).join(' and ');
    const inboundNote = routesTo.length > 0
      ? ` Inbound drops regularly arrive from ${routesTo.slice(0, 3).map((r) => r.fromName).join(', ')}.`
      : '';
    paragraphs.push(
      `Outstation coverage from ${city.name} includes quick nearby runs to ${shortLinks}${sortedByDist.length > 4 ? ` as well as longer highway corridors toward ${longLinks}` : ''}, available as one-way directional drops or multi-day round trips.${inboundNote}`
    );
  }

  // 5. Local city hourly slabs & booking token clarity
  paragraphs.push(
    `Inside ${city.name}, single-city travel runs on 4 Hrs / 40 Km, 8 Hrs / 80 Km, 10 Hrs / 100 Km, and 12 Hrs / 120 Km packages — ideal for hospital appointments, multi-stop errands, or corporate visits with monthly GST billing. Lock vehicle dispatch via ${BUSINESS.phone} with a nominal UPI confirmation token (deducted from total fare) and pay the balance at trip end by Cash, UPI, or Card.`
  );

  return paragraphs;
}

// ─── Extended FAQs — grounded in city data ───
export function getCityExtendedFAQs(input: CityContentInput): { question: string; answer: string }[] {
  const { city, stateName, routesFrom } = input;
  const hash = getCityHash(city.slug);
  const v = hash % 3;
  const topOutstation = routesFrom.slice(0, 4).map((r) => `${r.toName} (${r.distance} km)`).join(', ');
  const areas = getCityAreas(city).slice(0, 4).map((a) => a.name).join(', ');

  const faqs: { question: string; answer: string }[] = [
    {
      question: `How can I book a local or outstation cab in ${city.name}?`,
      answer: `Call or WhatsApp ${BUSINESS.phone} or submit the online form with your pickup area${areas ? ` (e.g. ${areas})` : ''}, date, and car choice. Once you approve the upfront quote, a small UPI booking token locks driver dispatch within minutes.`,
    },
    {
      question: `What local taxi packages are available inside ${city.name}?`,
      answer: `Within ${city.name}, choose from 4 Hrs / 40 Km, 8 Hrs / 80 Km, 10 Hrs / 100 Km, and 12 Hrs / 120 Km packages with AC Sedan, Ertiga, or Innova Crysta — zero destination city needed.`,
    },
    {
      question: `Can I book a one-way outstation cab from ${city.name}?`,
      answer: topOutstation
        ? `Yes — directional one-way drops run 24/7 from ${city.name} to corridors like ${topOutstation} across ${stateName} and neighboring states with zero return-leg charge.`
        : `Yes — directional one-way drops run 24/7 from ${city.name} across ${stateName} and East India without empty return fees. WhatsApp ${BUSINESS.phone} for your route quote.`,
    },
    {
      question: `Which cab types operate in ${city.name}?`,
      answer: [
        `Fleet in ${city.name}: AC Sedan (Dzire/Amaze, 4 pax), Maruti Ertiga (6 pax), Toyota Innova Crysta (7 pax, captain seats), and 12-seater Tempo Traveller — all GPS-tracked and sanitized.`,
        `Pick between 4-seater AC Sedans, 6–7 seater Ertiga/Innova Crysta SUVs, or 12–17 seater Tempo Travellers in ${city.name}. Fuel and chauffeur allowance are included in every quote.`,
        `Available vehicles in ${city.name}: economy Sedans for solo/couples, Ertiga & Innova Crysta for families, luxury wedding cars, and Tempo Travellers for groups.`,
      ][v],
    },
    {
      question: `What payment and advance token rules apply in ${city.name}?`,
      answer: `Confirm cab allocation with a small booking token via UPI/bank transfer (adjusted in your final bill). Settle the remaining balance at trip end via Cash, UPI, or Card; corporate accounts receive GST invoices.`,
    },
  ];

  if (city.airport) {
    faqs.push({
      question: `Do you provide 24/7 airport taxi transfers at ${city.airport}?`,
      answer: `Yes — pickups and drops at ${city.airport} run 24/7 with flight delay tracking and zero rain or midnight surge. Call ${BUSINESS.phone} to reserve.`,
    });
  }

  if (city.railway) {
    faqs.push({
      question: `Do your drivers pick up at ${city.railway}?`,
      answer: `Yes — chauffeurs coordinate directly with your train ETA at ${city.railway} for doorstep local or outstation transfers anytime.`,
    });
  }

  if (city.landmarks && city.landmarks.length > 0) {
    faqs.push({
      question: `Can I hire a sightseeing cab covering ${city.landmarks.slice(0, 3).join(', ')}?`,
      answer: `Yes — book an 8-hour or full-day ${city.name} sightseeing package to cover ${city.landmarks.join(', ')} at your own pace with the same chauffeur.`,
    });
  }

  faqs.push({
    question: `Is cab service in ${city.name} safe for families and late-night pickups?`,
    answer: `Every driver in ${city.name} is police-verified with a commercial licence, and live vehicle/driver credentials reach you on WhatsApp before pickup for family GPS sharing.`,
  });

  return faqs;
}

// ─── Hindi FAQs ───
export function getCityHindiFAQs(input: CityContentInput): { question: string; answer: string }[] {
  const { city } = input;
  const hash = getCityHash(city.slug);
  const v = hash % 3;

  const sets = [
    [
      { question: `${city.name} mein local aur outstation cab kaise book karein?`, answer: `${BUSINESS.phone} par call ya WhatsApp karein, pickup area aur date batayein. Quote pasand aane par chhota UPI booking token advance bhejne par 2 minute mein driver details mil jaati hain.` },
      { question: `Kya ${city.name} mein 8 ghante / 80 km ka local package milta hai?`, answer: `Haan, ${city.name} mein 4hr/40km, 8hr/80km, 10hr/100km aur 12hr/120km AC cab packages available hain — hospital, shopping aur office travel ke liye.` },
    ],
    [
      { question: `${city.name} se one-way cab ki suvidha hai kya?`, answer: `Bilkul — ${city.name} se one-way drop par sirf ek side ka safar quote hota hai, return fare nahi lagta. Call ${BUSINESS.phone}.` },
      { question: `Raat ya subah 4 baje ${city.name} mein taxi milegi?`, answer: `Haan, ${BUSINESS.name} 24/7 chalti hai${city.airport ? ` aur ${city.airport} pickups` : ''} par koi night surge nahi lagta.` },
    ],
    [
      { question: `${city.name} mein kaun-kaun si AC gaadiyan uplabdh hain?`, answer: `Swift Dzire / Amaze Sedan (4 seat), Ertiga SUV (6 seat), Innova Crysta (7 seat) aur 12-seater Tempo Traveller clean AC condition mein milti hain.` },
      { question: `Payment kaise hota hai?`, answer: `Booking confirmation token UPI se aur baaki balance safar khatam hone par Cash, UPI ya Card se de sakte hain.` },
    ],
  ];

  return sets[v];
}

// ─── "Why Choose Us" ───
export function getCityWhyChooseUs(cityName: string): { title: string; description: string }[] {
  const hash = getCityHash(cityName);
  const v = hash % 4;

  const driverSets = [
    `Police-verified ${cityName} chauffeurs with 5+ years of commercial driving across local wards and highways.`,
    `Experienced drivers familiar with ${cityName}'s station exits, hospital gates, and peak-hour bypasses.`,
    `Background-checked, licensed drivers assigned with live phone contact before departure from ${cityName}.`,
    `Courteous, highway-tested chauffeurs stationed across ${cityName} for rapid 15–20 minute dispatch.`,
  ];

  const pricingSets = [
    `Flat quotes sent on WhatsApp before departure — tolls itemized upfront, zero peak or monsoon surge.`,
    `Pay one direction only on outstation drops from ${cityName}, or fixed 4h–12h slabs for local city runs.`,
    `Token advance locks confirmed driver dispatch (deducted in total fare); settle balance at trip end.`,
    `Direct operator booking (${BUSINESS.phone}) with GST invoices available for corporate accounts.`,
  ];

  return [
    { title: 'Verified Local Drivers', description: driverSets[v] },
    { title: 'AC & GPS Fleet', description: `Sanitized Sedan, Ertiga, Innova Crysta & Tempo Traveller cabs ready around ${cityName}.` },
    { title: 'Zero Surge Pricing', description: pricingSets[v] },
    { title: '24/7 Human Support', description: `Direct operator dispatch in ${cityName} at 3 AM, holidays, and peak festival dates.` },
    { title: 'Token Confirmation', description: 'Nominal UPI booking token confirms vehicle staging immediately — balance due at trip end.' },
    { title: 'All-Zone Coverage', description: `Doorstep pickups from homes, hotels, hospitals, stations & airports across ${cityName}.` },
  ];
}

// ─── Main export ───
export function generateCityPageContent(input: CityContentInput) {
  const { city, routesFrom } = input;

  return {
    aboutContent: getAboutCityContent(input),
    areas: getCityAreas(city),
    faqs: [...getCityExtendedFAQs(input), ...getCityHindiFAQs(input)],
    whyChooseUs: getCityWhyChooseUs(city.name),
    isKolkata: city.slug === 'kolkata',
    popularSearches: [
      `Cab service in ${city.name}`,
      `Local taxi ${city.name} (8hr / 80km)`,
      `One way cab from ${city.name}`,
      ...(city.airport ? [`${city.airport} taxi pickup`] : []),
      ...(city.railway ? [`${city.railway} cab drop`] : []),
      ...routesFrom.slice(0, 4).map((r) => `${city.name} to ${r.toName} cab`),
      `Innova Crysta hire ${city.name}`,
    ],
  };
}
