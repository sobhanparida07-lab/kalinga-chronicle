import fs from 'node:fs';
import path from 'node:path';
import {
  TIMELINE_EVENTS,
  WAR_SOCIETY_PILLARS,
  EXPANDED_WARS,
  PAIKA_BRANCHES,
  PAIKA_HEROES,
  PAIKA_REVOLT_TIMELINE,
  ODISHA_FOOD_ITEMS,
  ODIA_LEGENDS,
  FESTIVALS_CALENDAR,
  ANCIENT_PORTS,
  MARITIME_DESTINATIONS,
  GLOBAL_TRADE_MATRIX,
  TEMPLE_ARCHITECTURE_PARTS,
  MONUMENTAL_WONDERS,
  LIVING_ARTS_LIST,
  GREATER_INDIA_PILLARS,
  JAGANNATH_FACTS
} from './data.js';
import { DEEP_ORIGINS, DEEP_TIME_ADDITIONS, FOUR_ANCIENT_REGIONS } from './origins-data.js';
import { ANCIENT_TECH_ITEMS } from './technologies-data.js';
import { KHARAVELA_REGNAL_YEARS, ODISHA_ETHOS_PILLARS } from './ethos-data.js';
import { LANDMARKS } from './landmarks-data.js';
import { UNTOLD_STORIES } from './stories-data.js';
import { PRIMARY_SOURCES, WARFARE_DOCTRINES, DYNASTIC_CHRONOLOGY } from './research-data.js';
import { HISTORIOGRAPHY_DEBATES, ACADEMIC_BIBLIOGRAPHY } from './atlas-data.js';

const outDir = path.resolve('book');
fs.mkdirSync(outDir, { recursive: true });

/* ---------------- Markdown Manuscript ---------------- */
let md = `# KALINGA CHRONICLE
## The Unconquered Spirit of Odisha: From Paleolithic Toolmakers to Modern India

*Compiled Edition · English Reference Volume (with Trilingual Web Companion: English · ଓଡ଼ିଆ · हिन्दी)*
*Companion Live Website:* https://sobhanparida07-lab.github.io/kalinga-chronicle/
*Companion Android App (v3.0.0):* https://github.com/sobhanparida07-lab/kalinga-chronicle/releases/latest/download/KalingaChronicle.apk

---

## Preface

Odisha’s true story is far larger, older, and fiercer than the brief paragraph most textbooks reserve for the Kalinga War of 261 BCE. Across half a million years of human continuity, four historic regions — **Kalinga, Utkala, Odra, and Dakshina Kosala** — forged a maritime empire, perfected seismic-resilient stone architecture, built a formidable decentralized war society, and preserved one of India’s oldest unbroken classical languages and literary traditions.

This volume unifies the complete historical narrative, primary epigraphy, warfare doctrine, ancient technologies, untold chronicles, sacred landmarks, culinary heritage, and academic bibliography of the **Kalinga Chronicle** project.

---

## Table of Contents

1. Deep Origins: Paleolithic Odisha to the Early Dynasties
2. Chronicle Timeline: Kalinga to Modern Odisha (1936)
3. The War Society: 10 Major Campaigns & Strategic Doctrines
4. The Paika Legacy & the 1817 Rebellion
5. Maritime Empire, Shipbuilding & Global Trade
6. Sacred Architecture, Metallurgy & Ancient Technologies
7. Sacred Landmarks of Kalinga
8. Shree Jagannath Dham & Living Equality
9. Food Culture, Living Arts & Seasonal Festivals
10. Hall of Odia Legends
11. Untold Chronicles: Stories Textbooks Left Behind
12. Appendix: Epigraphy, Historiographical Debates, Dynastic Table & Bibliography

---

## Chapter 1 — Deep Origins: Paleolithic Odisha to the Early Dynasties

### Four Ancient Lands Unified
${FOUR_ANCIENT_REGIONS.map((r) => `- **${r.name}** (*${r.span}*): ${r.note}`).join('\n')}

### Prehistoric & Early Historic Foundations
${[...DEEP_TIME_ADDITIONS, ...DEEP_ORIGINS].map((d) => `#### ${d.title} (${d.period})\n*Site:* ${d.site}\n\n${d.summary}\n\n${d.details.join('\n\n')}`).join('\n\n')}

---

## Chapter 2 — Chronicle Timeline: Kalinga to Modern Odisha

${TIMELINE_EVENTS.map((e) => `### ${e.year} — ${e.title} (${e.label})\n*Location:* ${e.location} | *Key Figure:* ${e.keyFigure}\n\n${e.details.join('\n\n')}\n\n> **Legacy:** ${e.legacy}`).join('\n\n')}

---

## Chapter 3 — The War Society: Campaigns & Strategic Doctrines

### Six Pillars of Odisha’s War Society
${WAR_SOCIETY_PILLARS.map((p) => `- **${p.icon}. ${p.title}:** ${p.text}`).join('\n')}

### Strategic Warfare Doctrines
${WARFARE_DOCTRINES.map((w) => `- **${w.code} — ${w.title}** (*${w.principle}*): ${w.analysis}`).join('\n')}

### 10 Major Wars, Conquests & Defenses
${EXPANDED_WARS.map((w) => `### ${w.title} (${w.tag})\n*Opponent:* ${w.opponent} | *Outcome:* ${w.outcome}\n\n${w.details.join('\n\n')}\n\n> **Legacy:** ${w.legacy}`).join('\n\n')}

---

## Chapter 4 — The Paika Legacy & the 1817 Rebellion

### Three Martial Divisions
${PAIKA_BRANCHES.map((b) => `- **${b.name}** (*${b.weapon}*): ${b.role}`).join('\n')}

### Commanders & Martyrs
${PAIKA_HEROES.map((h) => `- **${h.name}** (*${h.role}*): ${h.summary}`).join('\n')}

### Chronology of the Paika Bidroha (1803–1825)
${PAIKA_REVOLT_TIMELINE.map((t) => `- **${t.year} — ${t.title}:** ${t.text}`).join('\n')}

---

## Chapter 5 — Maritime Empire, Shipbuilding & Global Trade

### Ancient Ports of Kalinga
${ANCIENT_PORTS.map((p) => `- **${p.name}** (*${p.era}*): ${p.desc}`).join('\n')}

### Indo-Pacific & Global Reach
${MARITIME_DESTINATIONS.map((m) => `- **${m.region}** (*${m.exchange}*): ${m.detail}`).join('\n')}

### Global Trade Matrix Across Six World Regions
| Region | Trade Corridor | Exports | Imports | Archaeological / Textual Proof |
|---|---|---|---|---|
${GLOBAL_TRADE_MATRIX.map((r) => `| ${r.region} | ${r.ports} | ${r.exports} | ${r.imports} | ${r.evidence} |`).join('\n')}

---

## Chapter 6 — Sacred Architecture, Metallurgy & Ancient Technologies

### Grammar of Kalinga Architecture
${TEMPLE_ARCHITECTURE_PARTS.map((p) => `- **${p.term}** (*${p.role}*): ${p.detail}`).join('\n')}

### Monumental Wonders
${MONUMENTAL_WONDERS.map((w) => `- **${w.name}** (*${w.period}*, ${w.location}): ${w.desc} *Highlight:* ${w.highlight}`).join('\n')}

### Advanced Ancient Technologies of Kalinga
${ANCIENT_TECH_ITEMS.map((t) => `#### ${t.title.en} (${t.period.en})\n${t.desc.en}\n- **ଓଡ଼ିଆ:** ${t.title.or} — ${t.desc.or}\n- **हिन्दी:** ${t.title.hi} — ${t.desc.hi}`).join('\n\n')}

---

## Chapter 7 — Sacred Landmarks of Kalinga

${LANDMARKS.map((l) => `### ${l.title} (${l.tag})\n*Location:* ${l.location} | *Highlight:* ${l.highlight}\n\n${l.paragraphs.join('\n\n')}`).join('\n\n')}

---

## Chapter 8 — Shree Jagannath Dham & Greater India

### Pillars of Shree Jagannath Tradition
${JAGANNATH_FACTS.map((f) => `- **${f.title}:** ${f.text}`).join('\n')}

### How Odisha Shaped Greater India
${GREATER_INDIA_PILLARS.map((p) => `- **${p.number}. ${p.title}:** ${p.text}`).join('\n')}

---

## Chapter 9 — Food Culture, Living Arts & Festivals

### Culinary Treasures of Odisha
${ODISHA_FOOD_ITEMS.map((f) => `- **${f.name}** (*${f.category}*, ${f.origin}): ${f.description} *${f.culturalNote}*`).join('\n')}

### Living Arts & Crafts
${LIVING_ARTS_LIST.map((a) => `- **${a.name}** (*${a.category}*, ${a.origin}): ${a.desc}`).join('\n')}

### Seasonal Festival Calendar
${FESTIVALS_CALENDAR.map((f) => `- **${f.name}** (*${f.season}*): ${f.desc}`).join('\n')}

---

## Chapter 10 — Hall of Odia Legends

${ODIA_LEGENDS.map((l) => `- **${l.title}** (*${l.role}*): ${l.summary}`).join('\n')}

---

## Chapter 11 — Untold Chronicles: Stories Textbooks Left Behind

${UNTOLD_STORIES.map((s) => `### ${s.title} (${s.tag} · ${s.era})\n\n${s.paragraphs.join('\n\n')}\n\n> **Historical Note:** ${s.fact}`).join('\n\n')}

---

## Chapter 12 — Humanity, Learning & Complete Kharavela (Verified Deep Research)

### Pillars of Odisha’s Nobility, Equality & Global Learning
${ODISHA_ETHOS_PILLARS.map((p) => `#### ${p.title} (${p.tag})\n${p.text}`).join('\n\n')}

### Emperor Kharavela’s Complete 13-Year Hathigumpha Chronicle
${KHARAVELA_REGNAL_YEARS.map((y) => `- **${y.year} — ${y.title}:** ${y.text}`).join('\n')}

---

## Chapter 12 — Research Appendix

### Primary Epigraphy, Treatises & Archives
${PRIMARY_SOURCES.map((s) => `- **${s.title}** (*${s.category}*, ${s.date}, ${s.location}): ${s.details}`).join('\n')}

### Key Historiographical Debates
${HISTORIOGRAPHY_DEBATES.map((d) => `- **${d.topic} — ${d.question}**\n  ${d.synthesis}`).join('\n')}

### Dynastic Chronology
| Period | Dynasty | Capital | Key Ruler | Hallmark |
|---|---|---|---|---|
${DYNASTIC_CHRONOLOGY.map((r) => `| ${r.period} | ${r.dynasty} | ${r.capital} | ${r.keyRuler} | ${r.hallmark} |`).join('\n')}

### Core Academic Bibliography
${ACADEMIC_BIBLIOGRAPHY.map((b) => `- **${b.author}** (${b.year}). *${b.work}.* ${b.note}`).join('\n')}
`;

fs.writeFileSync(path.join(outDir, 'Kalinga_Chronicle_Book.md'), md, 'utf8');

/* ---------------- Print-Ready HTML Book ---------------- */
const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Kalinga Chronicle — The Complete Book</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700&family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400&family=Noto+Sans+Devanagari:wght@400;600&family=Noto+Sans+Oriya:wght@400;600&display=swap" rel="stylesheet" />
  <style>
    :root { --gold: #b07d24; --ink: #1e1914; --muted: #5a5044; --paper: #faf6ee; }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      background: #e9e2d4;
      color: var(--ink);
      font-family: 'Cormorant Garamond', 'Noto Sans Oriya', 'Noto Sans Devanagari', Georgia, serif;
      font-size: 18px;
      line-height: 1.65;
    }
    .toolbar {
      position: sticky;
      top: 0;
      z-index: 20;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0.75rem 1.5rem;
      background: #14100d;
      color: #f5efe4;
      font-family: system-ui, sans-serif;
      font-size: 0.85rem;
      border-bottom: 1px solid #d9a441;
    }
    .toolbar button, .toolbar a {
      background: #d9a441;
      color: #14100d;
      border: 0;
      padding: 0.45rem 0.95rem;
      border-radius: 5px;
      font-weight: 700;
      cursor: pointer;
      text-decoration: none;
      margin-left: 0.5rem;
    }
    .book {
      max-width: 820px;
      margin: 2rem auto;
      background: var(--paper);
      padding: clamp(1.8rem, 5vw, 4rem);
      box-shadow: 0 20px 60px rgba(0,0,0,0.18);
    }
    .cover {
      text-align: center;
      padding: 2rem 1rem 3rem;
      border-bottom: 2px solid var(--gold);
      margin-bottom: 2.5rem;
    }
    .cover img {
      width: 100%;
      max-height: 360px;
      object-fit: cover;
      border-radius: 6px;
      border: 2px solid var(--gold);
      margin-bottom: 1.8rem;
    }
    .cover h1 {
      font-family: 'Cinzel', serif;
      font-size: clamp(2.1rem, 5vw, 3.2rem);
      letter-spacing: 0.08em;
      margin: 0 0 0.5rem;
      color: #17120c;
    }
    .cover h2 {
      font-size: 1.35rem;
      font-weight: 400;
      font-style: italic;
      color: var(--muted);
      margin: 0 0 1rem;
    }
    .chapter {
      margin-top: 2.6rem;
      page-break-before: always;
    }
    .chapter h2 {
      font-family: 'Cinzel', serif;
      font-size: 1.65rem;
      color: #6b470c;
      border-bottom: 1px solid #d9a441;
      padding-bottom: 0.35rem;
      margin-bottom: 1.2rem;
    }
    .entry {
      margin-bottom: 1.4rem;
    }
    .entry h3 {
      margin: 0 0 0.25rem;
      font-size: 1.25rem;
      color: #1e1914;
    }
    .meta {
      font-size: 0.92rem;
      color: var(--muted);
      font-style: italic;
      margin-bottom: 0.45rem;
    }
    blockquote {
      margin: 0.7rem 0 0;
      padding: 0.55rem 0.9rem;
      border-left: 3px solid var(--gold);
      background: rgba(217, 164, 65, 0.1);
      font-style: italic;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.92rem;
      margin: 1rem 0;
    }
    th, td {
      border: 1px solid #d6c8ad;
      padding: 0.45rem 0.6rem;
      text-align: left;
      vertical-align: top;
    }
    th {
      background: #efe5cf;
      font-family: 'Cinzel', serif;
      font-size: 0.78rem;
    }
    @media print {
      body { background: #fff; font-size: 12pt; }
      .toolbar { display: none; }
      .book { box-shadow: none; margin: 0; max-width: none; padding: 0.5in; }
      .cover { page-break-after: always; border: 0; }
    }
  </style>
</head>
<body>
  <div class="toolbar">
    <span><strong>KALINGA CHRONICLE</strong> — Print-Ready Digital Book</span>
    <div>
      <a href="../index.html">← Website</a>
      <button type="button" onclick="window.print()">Print / Save as PDF</button>
    </div>
  </div>
  <main class="book">
    <section class="cover">
      <img src="../assets/hero-kalinga.jpg" alt="Ancient Kalinga Boita fleet crossing the golden Bay of Bengal" />
      <h1>KALINGA CHRONICLE</h1>
      <h2>The Unconquered Spirit of Odisha: From Paleolithic Toolmakers to Modern India</h2>
      <p><em>Complete Reference Book · With Trilingual Technology Notes (English · ଓଡ଼ିଆ · हिन्दी)</em></p>
    </section>

    <section>
      <h2>Preface</h2>
      <p>Odisha’s true story is far larger, older, and fiercer than the brief paragraph most textbooks reserve for the Kalinga War of 261 BCE. Across half a million years of human continuity, four historic regions — <strong>Kalinga, Utkala, Odra, and Dakshina Kosala</strong> — forged a maritime empire, perfected seismic-resilient stone architecture, built a formidable decentralized war society, and preserved one of India’s oldest unbroken classical languages and literary traditions.</p>
    </section>

    <section class="chapter">
      <h2>Chapter 1 — Deep Origins &amp; the Four Ancient Lands</h2>
      <figure style="margin:0 0 1.5rem;"><img src="../assets/real/talapatra-real.jpg" alt="Real Odia palm-leaf manuscript from Odisha State Museum, Bhubaneswar" style="width:100%;max-height:320px;object-fit:cover;border-radius:6px;border:1px solid #d9a441;" /><figcaption class="meta" style="margin-top:0.35rem;">Odisha’s ancient palm-leaf (Talapatra) manuscript continuity (Odisha State Museum / Wikimedia Commons).</figcaption></figure>
      ${FOUR_ANCIENT_REGIONS.map((r) => `<div class="entry"><h3>${esc(r.name)}</h3><div class="meta">${esc(r.span)}</div><p>${esc(r.note)}</p></div>`).join('')}
      ${[...DEEP_TIME_ADDITIONS, ...DEEP_ORIGINS].map((d) => `<div class="entry"><h3>${esc(d.title)}</h3><div class="meta">${esc(d.period)} · ${esc(d.site)}</div><p>${esc(d.summary)}</p>${d.details.map((p) => `<p>${esc(p)}</p>`).join('')}</div>`).join('')}
    </section>

    <section class="chapter">
      <h2>Chapter 2 — Chronicle Timeline</h2>
      <figure style="margin:0 0 1.5rem;"><img src="../assets/hero-kalinga.jpg" alt="Ancient Kalinga Boita fleet at dawn" style="width:100%;max-height:320px;object-fit:cover;border-radius:6px;border:1px solid #d9a441;" /><figcaption class="meta" style="margin-top:0.35rem;">Maritime Kalinga: the coastal gateway that connected Odisha to the wider Asian world.</figcaption></figure>
      ${TIMELINE_EVENTS.map((e) => `<div class="entry"><h3>${esc(e.year)} — ${esc(e.title)}</h3><div class="meta">${esc(e.label)} · ${esc(e.location)} · ${esc(e.keyFigure)}</div>${e.details.map((p) => `<p>${esc(p)}</p>`).join('')}<blockquote>${esc(e.legacy)}</blockquote></div>`).join('')}
    </section>

    <section class="chapter">
      <h2>Chapter 3 — The War Society &amp; 10 Campaigns</h2>
      <figure style="margin:0 0 1.5rem;"><img src="../assets/paika-defense.jpg" alt="Ancient Odia warriors defending sandstone fortress ramparts" style="width:100%;max-height:320px;object-fit:cover;border-radius:6px;border:1px solid #d9a441;" /><figcaption class="meta" style="margin-top:0.35rem;">Defenders of Kalinga standing guard over fortified river and hill bastions.</figcaption></figure>
      ${WAR_SOCIETY_PILLARS.map((p) => `<div class="entry"><h3>${esc(p.icon)}. ${esc(p.title)}</h3><p>${esc(p.text)}</p></div>`).join('')}
      ${EXPANDED_WARS.map((w) => `<div class="entry"><h3>${esc(w.title)}</h3><div class="meta">${esc(w.tag)} · Opponent: ${esc(w.opponent)} · ${esc(w.outcome)}</div>${w.details.map((p) => `<p>${esc(p)}</p>`).join('')}<blockquote>${esc(w.legacy)}</blockquote></div>`).join('')}
    </section>

    <section class="chapter">
      <h2>Chapter 4 — Paika Legacy &amp; the 1817 Rebellion</h2>
      <figure style="margin:0 0 1.5rem;"><img src="../assets/paika-akhada.jpg" alt="Odia Paika warriors training with curved Khanda swords and shields" style="width:100%;max-height:320px;object-fit:cover;border-radius:6px;border:1px solid #d9a441;" /><figcaption class="meta" style="margin-top:0.35rem;">Paika Akhada martial heritage: farmers in peace, defenders of sovereignty in war.</figcaption></figure>
      ${PAIKA_BRANCHES.map((b) => `<div class="entry"><h3>${esc(b.name)}</h3><div class="meta">${esc(b.weapon)}</div><p>${esc(b.role)}</p></div>`).join('')}
      ${PAIKA_HEROES.map((h) => `<div class="entry"><h3>${esc(h.name)}</h3><div class="meta">${esc(h.role)}</div><p>${esc(h.summary)}</p></div>`).join('')}
      ${PAIKA_REVOLT_TIMELINE.map((t) => `<div class="entry"><h3>${esc(t.year)} — ${esc(t.title)}</h3><p>${esc(t.text)}</p></div>`).join('')}
    </section>

    <section class="chapter">
      <h2>Chapter 5 — Ancient Technologies (EN · ଓଡ଼ିଆ · हिन्दी)</h2>
      <figure style="margin:0 0 1.5rem;"><img src="../assets/real/konark-sun-zoom.jpg" alt="Real HD zoomed full view photograph of Konark Sun Temple, Odisha" style="width:100%;max-height:320px;object-fit:cover;border-radius:6px;border:1px solid #d9a441;" /><figcaption class="meta" style="margin-top:0.35rem;">Konark Sun Temple — precision sundial chariot wheels and salt-resistant iron engineering (Wikimedia Commons).</figcaption></figure>
      ${ANCIENT_TECH_ITEMS.map((t) => `<div class="entry"><h3>${esc(t.title.en)}</h3><div class="meta">${esc(t.period.en)}</div><p>${esc(t.desc.en)}</p><p><strong>ଓଡ଼ିଆ:</strong> ${esc(t.title.or)} — ${esc(t.desc.or)}</p><p><strong>हिन्दी:</strong> ${esc(t.title.hi)} — ${esc(t.desc.hi)}</p></div>`).join('')}
    </section>

    <section class="chapter">
      <h2>Chapter 6 — Sacred Landmarks of Kalinga</h2>
      <figure style="margin:0 0 1.5rem;"><img src="../assets/real/jagannath-puri.jpg" alt="Real HD photograph of Shree Jagannath Temple, Puri" style="width:100%;max-height:320px;object-fit:cover;border-radius:6px;border:1px solid #d9a441;" /><figcaption class="meta" style="margin-top:0.35rem;">Shree Jagannath Dham in Puri — spiritual axis of eastern India (Wikimedia Commons).</figcaption></figure>
      <figure style="margin:0 0 1.5rem;"><img src="../assets/real/raibania-real.jpg" alt="Real HD photograph of Raibania Fort ruins in Balasore, Odisha" style="width:100%;max-height:280px;object-fit:cover;border-radius:6px;border:1px solid #d9a441;" /><figcaption class="meta" style="margin-top:0.35rem;">Raibania Fort — Odisha’s monumental northern laterite stronghold (Wikimedia Commons).</figcaption></figure>
      ${LANDMARKS.map((l) => `<div class="entry"><h3>${esc(l.title)}</h3><div class="meta">${esc(l.tag)} · ${esc(l.location)}</div>${l.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')}<blockquote>${esc(l.highlight)}</blockquote></div>`).join('')}
    </section>

    <section class="chapter">
      <h2>Chapter 7 — Untold Chronicles</h2>
      <figure style="margin:0 0 1.5rem;"><img src="../assets/sewn-boita.jpg" alt="Ancient Odia shipwrights constructing a sewn-plank Boita hull" style="width:100%;max-height:300px;object-fit:cover;border-radius:6px;border:1px solid #d9a441;" /><figcaption class="meta" style="margin-top:0.35rem;">Sewn-plank Boita shipbuilding along the Bay of Bengal estuary.</figcaption></figure>
      <figure style="margin:0 0 1.5rem;"><img src="../assets/real/hirapur-yogini.jpg" alt="Real HD photograph of Chausath Yogini Temple at Hirapur, Odisha" style="width:100%;max-height:280px;object-fit:cover;border-radius:6px;border:1px solid #d9a441;" /><figcaption class="meta" style="margin-top:0.35rem;">Sacred stone architecture of Odisha’s Bhauma-Kara and Yogini era (Wikimedia Commons).</figcaption></figure>
      <figure style="margin:0 0 1.5rem;"><img src="../assets/maritime-ports.jpg" alt="Ancient Kalinga bustling coastal port at golden dusk" style="width:100%;max-height:280px;object-fit:cover;border-radius:6px;border:1px solid #d9a441;" /><figcaption class="meta" style="margin-top:0.35rem;">Ancient Kalinga harbor linking India to Southeast Asia and the Indian Ocean circuit.</figcaption></figure>
      ${UNTOLD_STORIES.map((s) => `<div class="entry"><h3>${esc(s.title)}</h3><div class="meta">${esc(s.tag)} · ${esc(s.era)}</div>${s.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')}<blockquote>${esc(s.fact)}</blockquote></div>`).join('')}
    </section>

    <section class="chapter">
      <h2>Chapter 8 — Food, Living Arts, Festivals &amp; Legends</h2>
      <figure style="margin:0 0 1.5rem;"><img src="../assets/odisha-cuisine.jpg" alt="Traditional Odisha Kansa thali with Pakhala, Dalma, Chhena Poda, and Pithas" style="width:100%;max-height:300px;object-fit:cover;border-radius:6px;border:1px solid #d9a441;" /><figcaption class="meta" style="margin-top:0.35rem;">Odisha’s sacred and seasonal culinary traditions served in Kansa and earthen vessels.</figcaption></figure>
      <figure style="margin:0 0 1.5rem;"><img src="../assets/real/odissi-dance.jpg" alt="Real HD photograph of Gotipua classical dance performance in Odisha" style="width:100%;max-height:300px;object-fit:cover;border-radius:6px;border:1px solid #d9a441;" /><figcaption class="meta" style="margin-top:0.35rem;">Living Odia classical dance tradition (Gotipua / Odissi lineage, Wikimedia Commons).</figcaption></figure>
      ${ODISHA_FOOD_ITEMS.map((f) => `<div class="entry"><h3>${esc(f.name)}</h3><div class="meta">${esc(f.category)} · ${esc(f.origin)}</div><p>${esc(f.description)}</p><blockquote>${esc(f.culturalNote)}</blockquote></div>`).join('')}
      ${LIVING_ARTS_LIST.map((a) => `<div class="entry"><h3>${esc(a.name)}</h3><div class="meta">${esc(a.category)} · ${esc(a.origin)}</div><p>${esc(a.desc)}</p></div>`).join('')}
      ${ODIA_LEGENDS.map((l) => `<div class="entry"><h3>${esc(l.title)}</h3><div class="meta">${esc(l.role)}</div><p>${esc(l.summary)}</p></div>`).join('')}
    </section>

    <section class="chapter">
      <h2>Chapter 9 — Soul of Odisha: Learning, Seva &amp; Complete Kharavela</h2>
      <figure style="margin:0 0 1.5rem;"><img src="../assets/real/ratnagiri.jpg" alt="Real HD photograph of Ratnagiri Buddhist heritage in Odisha" style="width:100%;max-height:300px;object-fit:cover;border-radius:6px;border:1px solid #d9a441;" /><figcaption class="meta" style="margin-top:0.35rem;">Pushpagiri &amp; Ratnagiri university heritage, ethical governance, and Seva (Wikimedia Commons).</figcaption></figure>
      ${ODISHA_ETHOS_PILLARS.map((p) => `<div class="entry"><h3>${esc(p.title)}</h3><div class="meta">${esc(p.tag)}</div><p>${esc(p.text)}</p></div>`).join('')}
      <h3>Emperor Kharavela’s Complete 13-Year Hathigumpha Chronicle</h3>
      ${KHARAVELA_REGNAL_YEARS.map((y) => `<div class="entry"><h3>${esc(y.year)} — ${esc(y.title)}</h3><p>${esc(y.text)}</p></div>`).join('')}
    </section>

    <section class="chapter">
      <h2>Appendix — Primary Sources, Dynastic Table &amp; Bibliography</h2>
      ${PRIMARY_SOURCES.map((s) => `<div class="entry"><h3>${esc(s.title)}</h3><div class="meta">${esc(s.category)} · ${esc(s.date)} · ${esc(s.location)}</div><p>${esc(s.details)}</p></div>`).join('')}
      <h3>Dynastic Chronology</h3>
      <table>
        <thead><tr><th>Period</th><th>Dynasty</th><th>Capital</th><th>Key Ruler</th><th>Hallmark</th></tr></thead>
        <tbody>
          ${DYNASTIC_CHRONOLOGY.map((r) => `<tr><td>${esc(r.period)}</td><td>${esc(r.dynasty)}</td><td>${esc(r.capital)}</td><td>${esc(r.keyRuler)}</td><td>${esc(r.hallmark)}</td></tr>`).join('')}
        </tbody>
      </table>
      <h3>Core Academic Bibliography</h3>
      ${ACADEMIC_BIBLIOGRAPHY.map((b) => `<p><strong>${esc(b.author)}</strong> (${esc(b.year)}). <em>${esc(b.work)}.</em> ${esc(b.note)}</p>`).join('')}
    </section>
  </main>
</body>
</html>`;

fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
console.log('BOOK_GENERATED', fs.statSync(path.join(outDir, 'Kalinga_Chronicle_Book.md')).size, fs.statSync(path.join(outDir, 'index.html')).size);
