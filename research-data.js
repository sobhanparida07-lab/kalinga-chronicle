/* Research-grade historical archive for Kalinga Chronicle v2.0
   Primary epigraphy, warfare doctrine, dynastic chronology & scholarly treatises */

export const PRIMARY_SOURCES = [
  {
    id: 'edict-xiii',
    category: 'Epigraphy',
    date: 'c. 258 BCE',
    title: 'Ashoka’s Major Rock Edict XIII & Separate Edicts I–II',
    location: 'Dhauli (Khurda) & Jaugada (Ganjam)',
    script: 'Prakrit in Brahmi Script',
    significance: 'Records Kalinga’s fierce resistance and Ashoka’s deliberate omission of war boasts inside Kalinga itself.',
    details:
      'While Major Rock Edict XIII lists 100,000 slain and 150,000 deported in places like Shahbazgarhi and Girnar, Ashoka intentionally replaced it at Dhauli and Jaugada with Separate Edicts I and II — instructing officials to govern Kalinga’s scarred citizens with paternal compassion rather than fear.'
  },
  {
    id: 'hathigumpha',
    category: 'Epigraphy',
    date: 'c. 1st Century BCE',
    title: 'Hathigumpha Inscription of Emperor Kharavela',
    location: 'Udayagiri Hills, Bhubaneswar',
    script: 'Prakrit in Early Brahmi Script (17 Lines)',
    significance: 'Year-by-year royal chronicle proving Kalinga’s imperial expansion, canal engineering, and civic welfare.',
    details:
      'Chronicles 13 regnal years: repairing storm-damaged gates of Kalinganagari, extending a 300-year-old Nanda canal into the capital, subduing the Satavahanas and Tamil confederacy, marching into Magadha (forcing King Bahasatimita to submit), reclaiming the stolen Kalinga Jina idol, and sponsoring rock-cut monasteries and classical performance arts.'
  },
  {
    id: 'bhauma-charters',
    category: 'Copper Plates',
    date: '8th – 10th Century CE',
    title: 'Bhauma-Kara Copper-Plate Charters (Tamrasasana)',
    location: 'Guhadevapataka (Jajpur region)',
    script: 'Sanskrit in Siddhamatrika / Proto-Odia',
    significance: 'Documents six reigning female sovereigns — a landmark in Indian political history.',
    details:
      'Charters issued by queens such as Tribhuvana Mahadevi I, II, and III, Gauri Mahadevi, Dandi Mahadevi, and Vakula Mahadevi record independent sovereign titles (Paramabhattarika Maharajadhiraja Paramesvari), land grants, guild protection, and patronage of both Buddhism and Shaivism.'
  },
  {
    id: 'shilpa-prakasha',
    category: 'Treatise',
    date: '9th – 12th Century CE',
    title: 'Shilpa Prakasha (Kalinga Architectural Manual)',
    location: 'Palm-leaf Manuscript Tradition, Odisha',
    script: 'Sanskrit in Odia Script',
    significance: 'Rare surviving engineering treatise explaining exact proportions, geometry, and ritual alignment of Kalinga temples.',
    details:
      'Written by Ramachandra Kaulachara, it codifies the mathematical grid (Vastu Purusha Mandala), structural layout of Rekha and Pidha shrines, sculptural motifs, and sacred ratios used by master guild architects (Sthapatis).'
  },
  {
    id: 'madala-panji',
    category: 'Chronicle',
    date: 'Compiled from 12th CE onward',
    title: 'Madala Panji (Chronicle of Puri)',
    location: 'Shree Jagannath Temple Archive, Puri',
    script: 'Odia on Palm Leaf (Talapatra)',
    significance: 'Continuous institutional chronicle documenting dynasties, temple administration, and political sovereignty.',
    details:
      'Preserved by the temple’s traditional record-keepers (Deula Karana), the Madala Panji blends administrative records, land endowments, and royal lineage accounts — anchoring how medieval Odias framed the kingdom as belonging to Lord Jagannath (Rastra Devata).'
  },
  {
    id: 'siddhanta-darpana',
    category: 'Science',
    date: '1869 CE (Published 1899)',
    title: 'Siddhanta Darpana by Pathani Samanta',
    location: 'Khandapada, Nayagarh',
    script: 'Sanskrit Verse (2,500+ Slokas)',
    significance: 'Monumental naked-eye astronomical treatise rivaling contemporary telescopic ephemerides.',
    details:
      'Using handcrafted bamboo instruments (Mana Yantra, Golayantra), Chandrasekhar Simha independently measured lunar inequalities, planetary inclinations, and eclipses with remarkable precision — demonstrating the persistence of Odisha’s mathematical tradition into the modern era.'
  },
  {
    id: 'ewer-commission',
    category: 'Colonial Archive',
    date: '1818 CE',
    title: 'Walter Ewer Commission Report on Paika Bidroha',
    location: 'East India Company Inquiry Record',
    script: 'English Official Dispatch',
    significance: 'British official report admitting colonial policies provoked the 1817 Paika uprising.',
    details:
      'Commissioned after the 1817 Khurda revolt stunned colonial authorities, Ewer’s report documented how forced land confiscations, the sudden replacement of cowrie currency with silver rupees, inflated salt prices, and corrupt revenue courts destroyed the traditional Paika economy — prompting administrative reforms across Odisha.'
  }
];

export const WARFARE_DOCTRINES = [
  {
    code: 'D-01',
    title: 'Twin-River Citadel Defense (Cuttack / Barabati)',
    principle: 'Hydro-Geographic Fortification',
    analysis:
      'Cuttack sits on the deltaic tongue formed where the Mahanadi splits into the Kathajodi. Turning monsoon-swollen rivers into massive natural moats allowed relatively modest garrisons at Barabati Fort to delay and bleed much larger invading armies.'
  },
  {
    code: 'D-02',
    title: 'Decentralized Garhjat Fort Network',
    principle: 'Defense-in-Depth Without Single Point of Failure',
    analysis:
      'Odisha maintained dozens of autonomous regional forts — including Khurda, Raibania (one of eastern India’s largest medieval fort complexes), Sarangagarh, Sisupalgarh, and Athagarh. Even when a royal capital fell, local Dalabeheras kept armed resistance alive for decades.'
  },
  {
    code: 'D-03',
    title: 'Gajapati Armored Elephant Corps',
    principle: 'Shock Breakthrough & Psychological Dominance',
    analysis:
      'Drawing from dense forested corridors of the Eastern Ghats, Odisha fielded disciplined elephant divisions equipped with protective iron/leather plates and archer platforms — disrupting enemy cavalry flanks and smashing timber fort gates during southern and northern campaigns.'
  },
  {
    code: 'D-04',
    title: 'Proactive Forward Counter-Offensive',
    principle: 'Offense-as-Defense (1243–1245 CE)',
    analysis:
      'Emperor Narasimhadeva I refused to fight a passive war inside Odisha’s borders. By marching north into Bengal and engaging Tughral Tughan Khan near Lakhnauti, he kept economic devastation away from the temple heartland and preserved independence for over 200 more years.'
  },
  {
    code: 'D-05',
    title: 'Jagir-Backed Citizen-Militia Economics',
    principle: 'Sustainable Standing Reserve',
    analysis:
      'Rather than draining royal treasuries on volatile mercenaries, Paika families held hereditary rent-free agricultural plots (Jagirs). This bound military readiness directly to community land, ensuring high morale, rapid mobilization, and zero desertion when defending home villages.'
  },
  {
    code: 'D-06',
    title: 'Rastra Devata Psychological Cohesion',
    principle: 'Sacred Sovereignty Doctrine',
    analysis:
      'By positioning the earthly monarch as the mere deputy (Routa) of Lord Jagannath, military duty transcended dynastic loyalty. Farmers, artisans, nobles, and allied tribal communities fought under one shared civilizational banner.'
  }
];

export const DYNASTIC_CHRONOLOGY = [
  { period: 'c. 1st Century BCE', dynasty: 'Mahameghavahana (Chedi)', capital: 'Kalinganagari (Sisupalgarh)', keyRuler: 'Emperor Kharavela', hallmark: 'Imperial expansion to Magadha, Hathigumpha inscription, rock-cut Jain caves.' },
  { period: 'c. 6th – 8th CE', dynasty: 'Sailodbhava', capital: 'Kongoda (Ganjam/Chilika)', keyRuler: 'Madhavaraja II', hallmark: 'Early temple foundations in Bhubaneswar & coastal maritime trade.' },
  { period: 'c. 8th – 10th CE', dynasty: 'Bhauma-Kara', capital: 'Guhadevapataka (Jajpur)', keyRuler: 'Tribhuvana Mahadevi & Dandi Mahadevi', hallmark: '6 reigning sovereign queens; Buddhist–Shaiva synthesis & Ratnagiri flowering.' },
  { period: 'c. 9th – 11th CE', dynasty: 'Somavanshi', capital: 'Yayatinagara & Cuttack', keyRuler: 'Yayati I & Yayati II', hallmark: 'Unified Kosala and Utkala; built Lingaraj, Mukteshwar & Rajarani temples.' },
  { period: '1078 – 1434 CE', dynasty: 'Eastern Ganga', capital: 'Kalingapatnam & Cuttack', keyRuler: 'Chodaganga Deva & Narasimhadeva I', hallmark: 'Golden Age: Puri Jagannath Temple, Konark Sun Temple, halted Sultanate invasions.' },
  { period: '1434 – 1541 CE', dynasty: 'Suryavamsa Gajapati', capital: 'Cuttack (Barabati)', keyRuler: 'Kapilendra Deva & Purushottama Deva', hallmark: 'Peak territorial empire (Ganga to Kaveri); Odia Mahabharata by Sarala Das.' },
  { period: '1568 – 1803 CE', dynasty: 'Bhoi / Khurda Garh', capital: 'Khurda', keyRuler: 'Ramachandra Deva I & Mukunda Deva II', hallmark: 'Protected Jagannath heritage & preserved Paika militia autonomy across 18 Garhs.' },
  { period: '1866 – 1936 CE', dynasty: 'Utkala Renaissance', capital: 'Cuttack', keyRuler: 'Madhusudan Das, Gopabandhu Das & Maharaja Krushna Chandra Gajapati', hallmark: 'Peaceful civic movement creating India’s first linguistic state on 1 April 1936.' }
];
