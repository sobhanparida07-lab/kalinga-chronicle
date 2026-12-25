/* Doctoral Atlas & Historiographical Apparatus — Kalinga Chronicle v2.2
   Interactive historical map regions (schematic SVG coordinates on 640x480 canvas) */

export const ATLAS_ERAS = [
  {
    id: 'kalinga-261',
    label: '261 BCE · Kalinga',
    title: 'Independent Kalinga Republic / Kingdom (261 BCE)',
    extent: 'Mahanadi Delta to Godavari Estuary',
    capital: 'Tosali / Kalinganagari (Sisupalgarh)',
    color: '#d9a441',
    fill: 'rgba(217, 164, 65, 0.34)',
    polygon: '315,215 352,202 368,236 335,292 292,315 270,275 288,232',
    routes: [
      { d: 'M345,250 Q420,270 468,365', label: 'To Sri Lanka' },
      { d: 'M350,235 Q460,245 555,315', label: 'To Suvarnadvipa' }
    ],
    markers: [
      { x: 332, y: 230, name: 'Dhauli / Tosali' },
      { x: 315, y: 280, name: 'Kalingapatnam' },
      { x: 345, y: 252, name: 'Palur Port' }
    ],
    note:
      'Bounded by dense forests inland and the Bay of Bengal on the east, independent Kalinga resisted Mauryan expansion along the Daya River (Dhauli) before Ashoka pivoted to Dhamma.'
  },
  {
    id: 'kharavela',
    label: '1st c. BCE · Kharavela',
    title: 'Emperor Kharavela’s Mahameghavahana Campaign Reach',
    extent: 'From Kalinganagari to Magadha, Deccan & Tamil Lands',
    capital: 'Kalinganagari (Sisupalgarh)',
    color: '#e56f4d',
    fill: 'rgba(229, 111, 77, 0.3)',
    polygon: '245,140 335,148 370,210 342,298 282,368 232,320 202,245 225,180',
    routes: [
      { d: 'M325,230 L282,158', label: 'North Campaign to Magadha' },
      { d: 'M315,245 L215,252', label: 'West Campaign (Satavahana)' },
      { d: 'M312,265 L270,358', label: 'South Campaign (Tamil Conf.)' }
    ],
    markers: [
      { x: 330, y: 232, name: 'Kalinganagari (Udayagiri)' },
      { x: 282, y: 158, name: 'Pataliputra (Magadha)' },
      { x: 270, y: 358, name: 'Southern Campaign Reach' }
    ],
    note:
      'Per the 17-line Hathigumpha inscription, Kharavela launched strategic campaigns in three directions, reclaiming the Kalinga Jina from Magadha and expanding civic irrigation at home.'
  },
  {
    id: 'eastern-ganga',
    label: '1250 CE · Eastern Ganga',
    title: 'Eastern Ganga Golden Age Empire (c. 1078–1434 CE)',
    extent: 'Lower Ganga (Hooghly) to Godavari Delta',
    capital: 'Cuttack (Abhinava Baranasi Kataka)',
    color: '#e8bc5c',
    fill: 'rgba(232, 188, 92, 0.35)',
    polygon: '310,175 375,180 385,220 352,272 295,308 258,262 276,210',
    routes: [
      { d: 'M345,205 L368,162', label: 'Narasimhadeva Counter-Strike (Bengal)' }
    ],
    markers: [
      { x: 338, y: 215, name: 'Cuttack (Barabati)' },
      { x: 344, y: 238, name: 'Puri & Konark' },
      { x: 368, y: 162, name: 'Lakhnauti Frontier' }
    ],
    note:
      'Anantavarman Chodaganga Deva unified northern and southern Kalinga; Narasimhadeva I struck directly into Bengal (1243–1245 CE) and erected Konark Sun Temple to commemorate sovereignty.'
  },
  {
    id: 'gajapati',
    label: '1467 CE · Gajapati Peak',
    title: 'Suryavamsa Gajapati Imperial Zenith (Ganga → Kaveri)',
    extent: 'Bengal Frontier to Tiruchirappalli (Kaveri Delta)',
    capital: 'Cuttack (Barabati Citadel)',
    color: '#c2422f',
    fill: 'rgba(194, 66, 47, 0.32)',
    polygon: '285,168 380,175 385,225 340,315 288,388 238,342 230,262 262,202',
    routes: [
      { d: 'M338,215 L290,378', label: 'Southern Imperial Corridor (Kanchi–Kaveri)' }
    ],
    markers: [
      { x: 338, y: 215, name: 'Cuttack (Capital)' },
      { x: 342, y: 240, name: 'Puri (Rastra Devata)' },
      { x: 288, y: 378, name: 'Kaveri Frontier' }
    ],
    note:
      'Under Gajapati Kapilendra Deva, Odisha reached its largest contiguous territorial extent — stretching from the River Ganga to the Kaveri while birthing Sarala Das’s Odia Mahabharata.'
  },
  {
    id: 'modern-1936',
    label: '1936 · Modern Odisha',
    title: 'Unified Linguistic Province of Odisha (1 April 1936)',
    extent: 'Modern State Boundaries Reunified From 3 British Provinces',
    capital: 'Cuttack (Later Bhubaneswar)',
    color: '#5ec990',
    fill: 'rgba(94, 201, 144, 0.28)',
    polygon: '295,206 346,198 358,230 330,268 278,282 266,248 282,216',
    routes: [],
    markers: [
      { x: 332, y: 224, name: 'Cuttack (1936 Capital)' },
      { x: 336, y: 242, name: 'Puri' },
      { x: 288, y: 230, name: 'Sambalpur' }
    ],
    note:
      'After colonial partition split Odia speakers across Bengal, Madras, and the Central Provinces, the Utkal Sammilani united Odisha peacefully as India’s first linguistic state.'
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
