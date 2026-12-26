/* Lightweight Offline-First Multilingual Engine: English / Odia / Hindi / Sanskrit */

const LANG_KEY = 'kalinga_lang';

const NAV_LABELS = {
  'index.html': { en: 'Home', or: 'ମୁଖ୍ୟ ପୃଷ୍ଠା', hi: 'होम', sa: 'गृहम्' },
  'history.html': { en: 'History', or: 'ଇତିହାସ', hi: 'इतिहास', sa: 'इतिहासः' },
  'jagannath.html': { en: 'Jagannath', or: 'ଜଗନ୍ନାଥ', hi: 'जगन्नाथ', sa: 'श्रीजगन्नाथः' },
  'gallery.html': { en: 'Gallery', or: 'ଗ୍ୟାଲେରୀ', hi: 'गैलरी', sa: 'चित्रवीथिका' },
  'geography.html': { en: 'Rivers & Minds', or: 'ନଦୀ ଓ ବିଦ୍ୱାନ', hi: 'नदियाँ व विद्वान', sa: 'नद्यः विद्वांसश्च' },
  'origins.html': { en: 'Origins', or: 'ମୂଳ ଇତିହାସ', hi: 'प्राचीन जड़ें', sa: 'मूलवृत्तम्' },
  'technologies.html': { en: 'Science', or: 'ବିଜ୍ଞାନ', hi: 'विज्ञान', sa: 'विज्ञानम्' },
  'landmarks.html': { en: 'Landmarks', or: 'କୀର୍ତ୍ତିରାଜି', hi: 'धरोहर', sa: 'कीर्तिस्थलानि' },
  'atlas.html': { en: 'Atlas', or: 'ମାନଚିତ୍ର', hi: 'मानचित्र', sa: 'मानचित्रम्' },
  'wars.html': { en: 'Wars', or: 'ଯୁଦ୍ଧ', hi: 'युद्ध', sa: 'युद्धानि' },
  'paika.html': { en: 'Paika', or: 'ପାଇକ', hi: 'पाइक', sa: 'पाइकवीराः' },
  'maritime.html': { en: 'Maritime', or: 'ନୌବାଣିଜ୍ୟ', hi: 'समुद्री व्यापार', sa: 'नौवाणिज्यम्' },
  'temples.html': { en: 'Temples', or: 'ମନ୍ଦିର', hi: 'मंदिर', sa: 'मन्दिराणि' },
  'culture.html': { en: 'Culture', or: 'ସଂସ୍କୃତି', hi: 'संस्कृति', sa: 'संस्कृतिः' },
  'literature.html': { en: 'Literature', or: 'ସାହିତ୍ୟ', hi: 'साहित्य', sa: 'साहित्यम्' },
  'malika.html': { en: 'Malika', or: 'ମାଳିକା', hi: 'मालिका', sa: 'मालिका' },
  'learn-odia.html': { en: 'Learn Odia', or: 'ଓଡ଼ିଆ ଶିଖନ୍ତୁ', hi: 'ओडिया सीखें', sa: 'ओडियाशिक्षणम्' },
  'heroes.html': { en: 'Heroes', or: 'ବୀରମାନେ', hi: 'वीर नायक', sa: 'वीरनायकाः' },
  'arts-heritage.html': { en: 'Arts', or: 'କଳା', hi: 'कला', sa: 'कलाः' },
  'food-culture.html': { en: 'Food', or: 'ଖାଦ୍ୟ', hi: 'भोजन', sa: 'अन्नसंस्कृतिः' },
  'legends.html': { en: 'Legends', or: 'ମହାପୁରୁଷ', hi: 'महान विभूतियाँ', sa: 'महापुरुषाः' },
  'research.html': { en: 'Research', or: 'ଗବେଷଣା', hi: 'शोध', sa: 'अनुसन्धानम्' },
  'stories.html': { en: 'Stories', or: 'କାହାଣୀ', hi: 'कहानियाँ', sa: 'कथाः' },
  'vedas.html': { en: 'Four Vedas', or: 'ଚାରି ବେଦ', hi: 'चार वेद', sa: 'चत्वारो वेदाः' },
  'quiz.html': { en: 'Quiz', or: 'କ୍ୱିଜ୍', hi: 'प्रश्नोत्तरी', sa: 'प्रश्नोत्तरी' },
  'showcase.html': { en: 'Showcase', or: 'ପ୍ରଦର୍ଶନୀ', hi: 'प्रदर्शनी', sa: 'प्रदर्शिनी' }
};

const PAGE_HERO_TRANSLATIONS = {
  'index.html': {
    or: {
      title: 'ଓଡ଼ିଶାର <span>ଅଜେୟ ଆତ୍ମା</span>',
      subtitle:
        'ଆଧୁନିକ ସୀମା ପୂର୍ବରୁ ଓଡ଼ିଆ ସାଧବମାନେ ସମୁଦ୍ର ପାର କଲେ, କଳିଙ୍ଗର ବୀରମାନେ ସାମ୍ରାଜ୍ୟ ଗଢ଼ିଲେ ଏବଂ ଶିଳ୍ପୀମାନେ ପଥରରେ ସୂର୍ଯ୍ୟଙ୍କୁ ଖୋଦିଲେ।'
    },
    hi: {
      title: 'ओडिशा की <span>अजेय आत्मा</span>',
      subtitle:
        'आधुनिक सीमाओं से पहले ओडिया साधबों ने समुद्र पार किए, कलिंग के वीरों ने साम्राज्य गढ़े और शिल्पियों ने पत्थर पर सूर्य को अमर कर दिया।'
    },
    sa: {
      title: 'ओडिशायाः <span>अजेयः आत्मा</span>',
      subtitle:
        'आधुनिकसीमाभ्यः पूर्वं कलिङ्गनाविकाः सागरान् अतरन्, कलिङ्गवीराः साम्राज्यानि अरचयन्, शिल्पिनश्च शिलायां सूर्यम् अमरम् अकुर्वन्।'
    }
  },
  'literature.html': {
    sa: {
      title: 'स्वर्णस्वराः : <span>ओडियाकाव्यं</span> साहित्यपरम्परा च',
      subtitle:
        '२०१४ तमे वर्षे शास्त्रीयभाषापदवीं प्राप्तया ओडियाभाषया रचितानि महाकाव्यानि, भक्तिकाव्यानि, आधुनिकसाहित्यं च।'
    }
  },
  'jagannath.html': {
    sa: {
      title: 'श्रीजगन्नाथः : <span>पवित्रकथा</span> सत्येतिहासश्च',
      subtitle:
        'शबरमूलपरम्परा, इन्द्रद्युम्नकथा, शिलालेखीयप्रमाणानि, कालगणना तथा श्रीजगन्नाथ-लिंगराजयोः हरिहरैक्यम्।'
    }
  },
  'history.html': {
    sa: {
      title: 'कलिंगतः ओडिशापर्यन्तं <span>सम्पूर्णः इतिहासः</span> (२०२६ पर्यन्तम्)',
      subtitle:
        'प्रागैतिहासिककालात् आधुनिकयुगपर्यन्तं कलिंगस्य विजयगाथा, संघर्षः, पुनरुत्थानं च।'
    }
  },
  'vedas.html': {
    sa: {
      title: 'चत्वारो <span>वेदाः</span> — ऋग्यजुःसामाथर्वाः',
      subtitle:
        'सनातनज्ञानपरम्परायाः मूलग्रन्थाः — संस्कृत, हिन्दी तथा आंग्लव्याख्यासहितम्।'
    }
  },
  'origins.html': {
    or: {
      title: 'ସାମ୍ରାଜ୍ୟ ପୂର୍ବରୁ: ଓଡ଼ିଶାର <span>ସବୁଠାରୁ ପୁରୁଣା ମୂଳ</span>',
      subtitle:
        'କୁଲିଆନାର ପ୍ରାଚୀନ ପଥର ଅସ୍ତ୍ରଠାରୁ ଗୁଡ଼ାହାଣ୍ଡି ଗୁମ୍ଫାଚିତ୍ର, କୁଚାଇର ଧାନଚାଷ ଏବଂ ଉତ୍କଳର ତପୁସ୍ସ-ଭଲ୍ଲିକ ପର୍ଯ୍ୟନ୍ତ।'
    },
    hi: {
      title: 'साम्राज्यों से पहले: ओडिशा की <span>सबसे पुरानी जड़ें</span>',
      subtitle:
        'कुलियाना के प्राचीन पाषाण औजारों से लेकर गुडाहांडी शैलचित्रों, कुचाई धान की खेती और उत्कल के तपुस्स-भल्लिक तक।'
    }
  },
  'technologies.html': {
    or: {
      title: 'କଳିଙ୍ଗର ପ୍ରାଚୀନ <span>ବିଜ୍ଞାନ ଓ ପ୍ରଯୁକ୍ତି</span>',
      subtitle:
        'ଲୁଣିଆ ପବନ ସହୁଥିବା ଲୁହା ବିମ୍, କୋଣାର୍କ ସୂର୍ଯ୍ୟଘଡ଼ି, ସିଲେଇ ବୋଇତ, ଜଳସେଚନ କେନାଲ ଏବଂ ତାଳପତ୍ର ସଂରକ୍ଷଣ ବିଜ୍ଞାନ।'
    },
    hi: {
      title: 'कलिंग का प्राचीन <span>विज्ञान और तकनीक</span>',
      subtitle:
        'समुद्री हवा सहने वाले लोहे के बीम, कोणार्क सूर्यघड़ी, सिले हुए बोइत जहाज, प्राचीन नहरें और ताड़पत्र संरक्षण विज्ञान।'
    }
  },
  'landmarks.html': {
    or: {
      title: 'କଳିଙ୍ଗର <span>ପବିତ୍ର କୀର୍ତ୍ତିରାଜି</span>',
      subtitle:
        'ଉଦୟଗିରି-ଖଣ୍ଡଗିରି ଗୁମ୍ଫା, ହାତୀଗୁମ୍ଫା ଶିଳାଲିପି, ଲିଙ୍ଗରାଜ, ମନ୍ଦିର ମାଳିନୀ ଭୁବନେଶ୍ୱର, କଟକ ଚଣ୍ଡୀ ଏବଂ ଶିଶୁପାଳଗଡ଼।'
    },
    hi: {
      title: 'कलिंग के <span>पवित्र धरोहर स्थल</span>',
      subtitle:
        'उदयगिरि-खंडगिरि गुफाएं, हाथीगुम्फा शिलालेख, लिंगराज, मंदिर नगरी भुवनेश्वर, कटक चंडी और शिशुपालगढ़।'
    }
  },
  'atlas.html': {
    or: {
      title: 'ଐତିହାସିକ <span>ମାନଚିତ୍ର ଓ ଗବେଷଣା</span>',
      subtitle:
        'ଖ୍ରୀଷ୍ଟପୂର୍ବ ୨୬୧ କଳିଙ୍ଗଠାରୁ ଗଜପତି ସାମ୍ରାଜ୍ୟ ଓ ୧୯୩୬ ଓଡ଼ିଶା ପର୍ଯ୍ୟନ୍ତ ବିଭିନ୍ନ ଯୁଗର ସୀମା ଦେଖନ୍ତୁ।'
    },
    hi: {
      title: 'ऐतिहासिक <span>मानचित्र एवं शोध</span>',
      subtitle:
        '261 ईसा पूर्व कलिंग से लेकर गजपति साम्राज्य और 1936 के आधुनिक ओडिशा तक की बदलती सीमाएं देखें।'
    }
  },
  'wars.html': {
    or: {
      title: 'ଯୁଦ୍ଧ ଓ <span>ଅଜେୟ ପ୍ରତିରକ୍ଷା ବ୍ୟବସ୍ଥା</span>',
      subtitle:
        'ନଦୀ-ଘେରା ବାରବାଟୀ ଦୁର୍ଗ, ଗଜପତି ହସ୍ତୀ ବାହିନୀ, ପାଇକ ମିଲିସିଆ ଏବଂ ୧୦ଟି ମହାନ ଯୁଦ୍ଧର ବିସ୍ତୃତ ଇତିହାସ।'
    },
    hi: {
      title: 'युद्ध और <span>अजेय रक्षा व्यवस्था</span>',
      subtitle:
        'नदी-घिरा बारबाटी दुर्ग, गजपति हाथी सेना, पाइक मिलिशिया और 10 महान युद्धों का विस्तृत इतिहास।'
    }
  },
  'paika.html': {
    or: {
      title: 'ନିର୍ଭୀକ <span>ପାଇକ ଯୋଦ୍ଧା</span>',
      subtitle:
        'ଶାନ୍ତିରେ ଚାଷୀ, ଯୁଦ୍ଧରେ ସୈନିକ — ପାଇକ ଆଖଡ଼ା, ପାଇକ ନାଚ ଏବଂ ୧୮୧୭ ପାଇକ ବିଦ୍ରୋହର ଗୌରବଗାଥା।'
    },
    hi: {
      title: 'निर्भीक <span>पाइक योद्धा</span>',
      subtitle:
        'शांति में किसान, युद्ध में सैनिक — पाइक अखाड़ा, पाइक नाच और 1817 पाइक विद्रोह की गौरवगाथा।'
    }
  },
  'food-culture.html': {
    or: {
      title: 'ପବିତ୍ର ରୋଷଶାଳା ଓ <span>ଓଡ଼ିଆ ଖାଦ୍ୟ ସଂସ୍କୃତି</span>',
      subtitle:
        'ମହାପ୍ରସାଦ, ପଖାଳ ଭାତ, ଡାଲମା, ଛେନାପୋଡ଼, ଓଡ଼ିଆ ରସଗୋଲା, କଟକ ଦହିବରା ଆଳୁଦମ୍ ଏବଂ ପାରମ୍ପରିକ ପିଠା।'
    },
    hi: {
      title: 'पवित्र रसोई और <span>ओडिया भोजन संस्कृति</span>',
      subtitle:
        'महाप्रसाद, पखाल भात, डालमा, छेनापोड़ा, ओडिया रसगुल्ला, कटक दहीबड़ा आलूदम और पारंपरिक पिठा।'
    }
  },
  'stories.html': {
    or: {
      title: 'ଇତିହାସର <span>ଅକୁହା କାହାଣୀ</span>',
      subtitle:
        'ବୋଇତ ନିର୍ମାଣ, ଆଫ୍ରିକା-ଭାରତ ମହାସାଗର ବାଣିଜ୍ୟ, ରାଇବଣିଆ ଦୁର୍ଗ, ଭୌମକର ରାଣୀ ଏବଂ ଲୁପ୍ତ ବିଜ୍ଞାନ।'
    },
    hi: {
      title: 'इतिहास की <span>अनकही कहानियां</span>',
      subtitle:
        'बोइत निर्माण, अफ्रीका-हिंद महासागर व्यापार, राइबनिया दुर्ग, भौमकर रानियां और प्राचीन विज्ञान।'
    }
  }
};

export function getCurrentLang() {
  return localStorage.getItem(LANG_KEY) || 'en';
}

export function setCurrentLang(lang) {
  localStorage.setItem(LANG_KEY, lang);
  document.documentElement.lang = lang === 'or' ? 'or' : lang === 'hi' ? 'hi' : lang === 'sa' ? 'sa' : 'en';
  applyStaticTranslations(lang);
  window.dispatchEvent(new CustomEvent('kalinga-lang-change', { detail: { lang } }));
}

function cacheOriginalHero() {
  const titleEl = document.querySelector('.hero-title, .page-hero-title');
  const subEl = document.querySelector('.hero-subtitle');
  if (titleEl && !titleEl.dataset.enHtml) titleEl.dataset.enHtml = titleEl.innerHTML;
  if (subEl && !subEl.dataset.enText) subEl.dataset.enText = subEl.textContent;
}

function applyStaticTranslations(lang) {
  // Translate nav links
  document.querySelectorAll('.site-nav a').forEach((link) => {
    const href = (link.getAttribute('href') || '').replace(/^\.\//, '');
    const map = NAV_LABELS[href];
    if (map && map[lang]) {
      link.textContent = map[lang];
    } else if (href.includes('/docs')) {
      link.textContent = lang === 'or' ? 'ଗବେଷଣା ↗' : lang === 'hi' ? 'शोध दस्तावेज़ ↗' : lang === 'sa' ? 'शोधपत्राणि ↗' : 'PhD Docs ↗';
    }
  });

  // Translate hero title + subtitle
  cacheOriginalHero();
  const page = location.pathname.split('/').pop() || 'index.html';
  const titleEl = document.querySelector('.hero-title, .page-hero-title');
  const subEl = document.querySelector('.hero-subtitle');
  const tr = PAGE_HERO_TRANSLATIONS[page]?.[lang];

  if (lang === 'en') {
    if (titleEl?.dataset.enHtml) titleEl.innerHTML = titleEl.dataset.enHtml;
    if (subEl?.dataset.enText) subEl.textContent = subEl.dataset.enText;
  } else if (tr) {
    if (titleEl && tr.title) titleEl.innerHTML = tr.title;
    if (subEl && tr.subtitle) subEl.textContent = tr.subtitle;
  }

  // Update switcher active pill state
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    const isActive = btn.dataset.lang === lang;
    btn.setAttribute('aria-pressed', String(isActive));
  });
}

function mountLanguageSwitcher() {
  const navInner = document.querySelector('.nav-inner');
  if (!navInner || document.querySelector('.lang-switcher')) return;

  const wrap = document.createElement('div');
  wrap.className = 'lang-switcher';
  wrap.setAttribute('role', 'group');
  wrap.setAttribute('aria-label', 'Select language');

  const langs = [
    { code: 'en', label: 'EN' },
    { code: 'or', label: 'ଓଡ଼ିଆ' },
    { code: 'hi', label: 'हिन्दी' },
    { code: 'sa', label: 'संस्कृतम्' }
  ];

  for (const item of langs) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'lang-btn';
    btn.dataset.lang = item.code;
    btn.textContent = item.label;
    btn.setAttribute('aria-pressed', String(getCurrentLang() === item.code));
    btn.addEventListener('click', () => setCurrentLang(item.code));
    wrap.append(btn);
  }

  navInner.append(wrap);
}

mountLanguageSwitcher();
applyStaticTranslations(getCurrentLang());

import './search.js';
import './audio.js';
import './experience.js';

/* Full-Page Dynamic Content Translation via Google Translate Widget (with offline fallback) */
function initGoogleTranslate() {
  if (document.getElementById('google_translate_element')) return;
  const holder = document.createElement('div');
  holder.id = 'google_translate_element';
  holder.style.cssText = 'position:fixed;left:-9999px;top:-9999px;opacity:0;pointer-events:none;';
  document.body.append(holder);

  window.googleTranslateElementInit = () => {
    try {
      new window.google.translate.TranslateElement(
        {
          pageLanguage: 'en',
          includedLanguages: 'en,or,hi',
          autoDisplay: false
        },
        'google_translate_element'
      );
      const saved = getCurrentLang();
      if (saved !== 'en') {
        setTimeout(() => triggerGoogleLang(saved), 700);
      }
    } catch (_) {}
  };

  if (navigator.onLine) {
    const s = document.createElement('script');
    s.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    s.async = true;
    document.head.append(s);
  }
}

function triggerGoogleLang(lang) {
  const combo = document.querySelector('.goog-te-combo');
  if (combo) {
    combo.value = lang === 'en' ? '' : lang;
    combo.dispatchEvent(new Event('change'));
  }
}

window.addEventListener('kalinga-lang-change', (e) => {
  const lang = e.detail?.lang || 'en';
  // Never run automated machine translation for Sanskrit ('sa') — keep curated classical Sanskrit only!
  if (lang === 'en' || lang === 'sa') {
    document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    triggerGoogleLang('en');
    return;
  }
  document.cookie = `googtrans=/en/${lang}; path=/;`;
  triggerGoogleLang(lang);
});

initGoogleTranslate();
