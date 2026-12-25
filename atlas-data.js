/* 9-Reign Interactive Empire Atlas & Historiographical Apparatus — Kalinga Chronicle v3.8
   Schematic SVG coordinates on 640x460 canvas */

export const ATLAS_ERAS = [
  {
    id: 'kalinga-261',
    label: '261 BCE · Kalinga',
    title: 'Independent Kalinga Republic / Kingdom (261 BCE)',
    extent: 'Mahanadi Delta → Godavari Estuary',
    capital: 'Tosali / Kalinganagari (Sisupalgarh)',
    spanScore: 42,
    color: '#d9a441',
    fill: 'rgba(217, 164, 65, 0.36)',
    polygon: '315,215 352,202 368,236 335,292 292,315 270,275 288,232',
    routes: [
      { d: 'M345,250 Q420,270 468,365' },
      { d: 'M350,235 Q460,245 555,315' }
    ],
    markers: [
      { x: 332, y: 230, name: 'Dhauli / Tosali' },
      { x: 315, y: 280, name: 'Kalingapatnam' },
      { x: 345, y: 252, name: 'Palur Port' }
    ],
    note: 'Independent Kalinga defied Mauryan expansion along the Daya River (Dhauli) before Ashoka pivoted from war to Dhamma.'
  },
  {
    id: 'kharavela',
    label: '1st c. BCE · Kharavela',
    title: 'Emperor Kharavela’s Campaign Reach (Hathigumpha)',
    extent: 'Kalinganagari → Magadha, Deccan & Tamil Lands',
    capital: 'Kalinganagari (Sisupalgarh)',
    spanScore: 88,
    color: '#e56f4d',
    fill: 'rgba(229, 111, 77, 0.30)',
    polygon: '245,140 335,148 370,210 342,298 282,368 232,320 202,245 225,180',
    routes: [
      { d: 'M325,230 L282,158' },
      { d: 'M315,245 L215,252' },
      { d: 'M312,265 L270,358' }
    ],
    markers: [
      { x: 330, y: 232, name: 'Kalinganagari' },
      { x: 282, y: 158, name: 'Pataliputra' },
      { x: 270, y: 358, name: 'Tamil Confed.' }
    ],
    note: 'Per the 17-line Hathigumpha inscription, Kharavela projected power north to Magadha (reclaiming the Kalinga Jina), west past Satakarni, and south to break the Tamil confederacy.'
  },
  {
    id: 'matharas',
    label: '4th c. CE · Matharas',
    title: 'Mathara Dynasty of Kalinga (c. 350–498 CE)',
    extent: 'Mahanadi → Krishna–Godavari Coastal Belt',
    capital: 'Simhapura / Pistapura',
    spanScore: 38,
    color: '#c98a5b',
    fill: 'rgba(201, 138, 91, 0.32)',
    polygon: '312,238 352,234 342,292 296,326 276,296 292,256',
    routes: [{ d: 'M335,270 Q415,295 468,365' }],
    markers: [
      { x: 318, y: 278, name: 'Simhapura' },
      { x: 300, y: 312, name: 'Pistapura' }
    ],
    note: 'Bridged the post-Kharavela centuries by standardizing Sanskrit copper-plate land grants and keeping southern Kalinga sea ports prosperous.'
  },
  {
    id: 'bhauma-kara',
    label: '9th c. CE · Bhauma-Karas',
    title: 'Bhauma-Kara Dynasty & Six Sovereign Queens',
    extent: 'Coastal & Central Odisha (Tosali)',
    capital: 'Guhadevapataka (Jajpur)',
    spanScore: 46,
    color: '#a87bd4',
    fill: 'rgba(168, 123, 212, 0.30)',
    polygon: '312,196 364,200 368,242 332,272 288,256 292,216',
    routes: [{ d: 'M348,218 Q445,240 555,315' }],
    markers: [
      { x: 342, y: 214, name: 'Jajpur / Ratnagiri' },
      { x: 332, y: 238, name: 'Hirapur Yogini' }
    ],
    note: 'Celebrated for six reigning female sovereigns, Pushpagiri & Diamond Triangle Buddhist universities, and early Shakta-Tantric architecture.'
  },
  {
    id: 'chodaganga',
    label: '1110 CE · Chodaganga',
    title: 'Anantavarman Chodaganga Deva (Eastern Ganga Unification)',
    extent: 'Hooghly (Ganga) → Godavari Delta',
    capital: 'Kalingapatnam → Cuttack',
    spanScore: 68,
    color: '#e8bc5c',
    fill: 'rgba(232, 188, 92, 0.34)',
    polygon: '312,180 374,184 378,224 348,284 294,316 266,268 282,216',
    routes: [{ d: 'M340,242 L312,286' }],
    markers: [
      { x: 338, y: 224, name: 'Cuttack' },
      { x: 342, y: 242, name: 'Puri Jagannath' },
      { x: 312, y: 286, name: 'Kalingapatnam' }
    ],
    note: 'Unified northern and southern Kalinga under Eastern Ganga rule and initiated the monumental Shree Jagannath Temple at Puri.'
  },
  {
    id: 'narasimhadeva',
    label: '1250 CE · Narasimhadeva I',
    title: 'Emperor Narasimhadeva I — Eastern Shield & Konark',
    extent: 'Lower Bengal Frontier → Godavari',
    capital: 'Cuttack (Barabati)',
    spanScore: 72,
    color: '#f0b849',
    fill: 'rgba(240, 184, 73, 0.36)',
    polygon: '306,162 378,166 385,220 352,272 296,308 262,258 278,200',
    routes: [{ d: 'M345,205 L368,158' }],
    markers: [
      { x: 338, y: 215, name: 'Barabati' },
      { x: 346, y: 238, name: 'Konark & Puri' },
      { x: 368, y: 158, name: 'Lakhnauti' }
    ],
    note: 'Counter-attacked directly into Bengal (1243–1245 CE) to defeat Tughral Tughan Khan and erected the Konark Sun Temple to celebrate sovereignty.'
  },
  {
    id: 'gajapati',
    label: '1467 CE · Kapilendra Deva',
    title: 'Suryavamsa Gajapati Zenith (Ganga → Kaveri)',
    extent: 'Bengal Frontier → Tiruchirappalli (Kaveri Delta)',
    capital: 'Cuttack (Barabati Citadel)',
    spanScore: 100,
    color: '#c2422f',
    fill: 'rgba(194, 66, 47, 0.34)',
    polygon: '285,166 380,174 385,225 340,315 288,388 238,342 230,262 262,202',
    routes: [{ d: 'M338,215 L290,378' }],
    markers: [
      { x: 338, y: 215, name: 'Cuttack' },
      { x: 342, y: 240, name: 'Puri (Rastra Devata)' },
      { x: 288, y: 378, name: 'Kaveri Frontier' }
    ],
    note: 'The largest contiguous territorial empire in Odisha’s history — paired with anti-corruption welfare decrees, canal expansion, and Sarala Das’s Odia Mahabharata.'
  },
  {
    id: 'khurda-1568',
    label: '1568–1817 · Khurda Garhs',
    title: 'Mukunda Deva & Autonomous Khurda Paika Network',
    extent: 'Central Coastal Core & 18 Fortified Garhs',
    capital: 'Khurda Garh',
    spanScore: 34,
    color: '#d97855',
    fill: 'rgba(217, 120, 85, 0.32)',
    polygon: '310,214 352,216 356,248 332,268 302,256 298,230',
    routes: [],
    markers: [
      { x: 326, y: 236, name: 'Khurda Garh' },
      { x: 340, y: 248, name: 'Puri' },
      { x: 312, y: 256, name: 'Banpur' }
    ],
    note: 'After the tragic 1568 stand at Gohira Tikiri, Khurda’s decentralized Paika Garhs safeguarded Jagannath heritage and sparked the 1817 Paika Bidroha.'
  },
  {
    id: 'modern-1936',
    label: '1936 · Modern Odisha',
    title: 'Unified Linguistic Province of Odisha (1 April 1936)',
    extent: 'Modern State Reunified From 3 British Provinces',
    capital: 'Cuttack → Bhubaneswar',
    spanScore: 44,
    color: '#5ec990',
    fill: 'rgba(94, 201, 144, 0.28)',
    polygon: '295,206 346,198 358,230 330,268 278,282 266,248 282,216',
    routes: [],
    markers: [
      { x: 332, y: 224, name: 'Cuttack' },
      { x: 336, y: 242, name: 'Puri' },
      { x: 288, y: 230, name: 'Sambalpur' }
    ],
    note: 'India’s very first linguistic state — achieved peacefully through the Utkal Sammilani under Madhusudan Das, Gopabandhu Das, and Maharaja Krushna Chandra Gajapati.'
  }
];

export const HISTORIOGRAPHY_DEBATES = [
  {
    topic: '1. Omission of Edict XIII in Kalinga',
    question: 'Why did Ashoka exclude his remorseful Kalinga War edict from Dhauli and Jaugada?',
    synthesis:
      'Scholars note that publicly inscribing mass slaughter (100,000 killed, 150,000 deported) inside Kalinga itself risked reopening trauma and rebellion. Separate Edicts I and II instead emphasize judicial fairness and conciliation — a calculated imperial pacification strategy.'
  },
  {
    topic: '2. Dating & Chronology of Kharavela',
    question: 'Was the Hathigumpha inscription carved in the 2nd century BCE or 1st century BCE?',
    synthesis:
      'Early epigraphers (Jayaswal, Banerji) placed Kharavela in the 2nd century BCE; later paleographic re-evaluations by D.C. Sircar and N.K. Sahu favor the late 1st century BCE based on script evolution and synchronisms with Satakarni I.'
  },
  {
    topic: '3. Imperial Centralization vs. Ritual Kingship',
    question: 'How did the Gajapatis maintain cohesion across such diverse geographies?',
    synthesis:
      'Following the landmark Orissa Research Project (Kulke, Eschmann, von Stietencron), historians show the Eastern Gangas and Gajapatis combined military power with "ritual sovereignty" — framing Lord Jagannath as the supreme monarch and integrating tribal, regional, and royal elites.'
  },
  {
    topic: '4. Classifying the 1817 Paika Bidroha',
    question: 'Should Paika Bidroha be classed as a regional agrarian revolt or an early war of independence?',
    synthesis:
      'Colonial inquiries (Walter Ewer, 1818) framed it around land and cowrie currency disruption, while modern historians highlight its cross-class alliance (Paikas, Kandha tribals, royals, citizens) liberating Puri under traditional sovereignty — forty years before 1857.'
  }
];

export const ACADEMIC_BIBLIOGRAPHY = [
  { author: 'Panigrahi, K.C.', year: '1981', work: 'History of Orissa (Hindu Period)', note: 'Foundational political and cultural synthesis of ancient & medieval Odisha.' },
  { author: 'Banerji, R.D.', year: '1930–31', work: 'History of Orissa from the Earliest Times to the British Period (2 vols.)', note: 'Pioneering archival chronicle integrating epigraphy and temple records.' },
  { author: 'Eschmann, A., Kulke, H., & Tripathi, G.C. (eds.)', year: '1978', work: 'The Cult of Jagannath and the Regional Tradition of Orissa', note: 'Landmark Orissa Research Project study on ritual kingship and tribal origins.' },
  { author: 'Sahu, N.K.', year: '1964', work: 'Utkal University History of Orissa, Vol. I', note: 'Essential reference for ancient Kalinga, Mahameghavahanas, and Buddhism.' },
  { author: 'Ray, B.C.', year: '1989', work: 'Orissa Under the Mughals / British Rule in Orissa', note: 'Detailed primary analysis of pre-colonial resistance and early British annexation.' },
  { author: 'Behera, K.S.', year: '1996', work: 'Konarak: The Heritage of Mankind (2 vols.)', note: 'Definitive architectural, metallurgical, and iconographic study of the Sun Temple.' },
  { author: 'Boner, A. & Rath Sarma, S.', year: '1966', work: 'Silpa Prakasa: Medieval Orissan Sanskrit Text on Temple Architecture', note: 'Critical translation of the primary Kalinga temple engineering treatise.' },
  { author: 'Kulke, H.', year: '1993', work: 'Kings and Cults: State Formation and Legitimation in India and Southeast Asia', note: 'Comparative framework placing Odisha within Indo-Pacific statehood.' },
  { author: 'Acharya, P.', year: '1969', work: 'Studies in Orissan History, Archaeology and Archives', note: 'Collected essays on epigraphy, copper plates, and historical geography.' },
  { author: 'Dash, G.N.', year: '1978–98', work: 'Essays on Jagannath, Odia Identity & Madala Panji', note: 'Rigorous textual criticism of Puri’s palm-leaf chronicle tradition.' }
];
