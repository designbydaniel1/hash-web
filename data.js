// ==========================================================================
// Hashevaynu Web App — Domain Data & Helpers (mirrored from Android/iOS)
// ==========================================================================

export const DATA_URLS = {
  playlistsLive: 'https://raw.githubusercontent.com/designbydaniel1/hashevaynu-data/main/playlists.json',
  playlistsLocal: 'data/playlists.json',
  announcementsLive: 'https://raw.githubusercontent.com/designbydaniel1/hashevaynu-data/main/announcement.json',
  videosLocal: 'data/videos.json',
  descriptionsLocal: 'data/descriptions.json',
  feedRss: 'https://feeds.soundcloud.com/users/soundcloud:users:749441560/sounds.rss',
};

export const LINKS = {
  website: 'https://www.hashevaynu.org',
  donate: 'https://www.hashevaynu.org/donate',
  dedications: 'https://www.hashevaynu.org/dedications',
  ask: 'https://www.hashevaynu.org/ask',
  about: 'https://www.hashevaynu.org/about',
  paypal: 'https://www.paypal.com/cgi-bin/webscr?cmd=_s-xclick&hosted_button_id=DTRNRQ9PSQR7N',
  zelleEmail: 'hashevaynu4u@gmail.com',
  announcementsWhatsapp: 'https://chat.whatsapp.com/L8jzrAuS89X3wQ9pT5zcR9',
  mishnahBerurahWhatsapp: 'https://chat.whatsapp.com/KDwNUA3REVJI8Jo5Nk3KkG',
  dafWhatsapp: 'https://chat.whatsapp.com/GQ7aFSgUHTTI7say5d1Tyc',
  phoneDisplay: '646-591-7025',
  phoneUri: 'tel:6465917025',
  hallPhoneDisplay: '917-415-3536',
  hallPhoneUri: 'tel:9174153536',
  emailUri: 'mailto:hashevaynu4u@gmail.com',
  rabbiAviEmail: 'avizakutinsky@gmail.com',
  assortedHalachosEmail: 'mailto:avizakutinsky@gmail.com?subject=Assorted%20Halachos%20Question',
  address: '144-49 72nd Drive, Flushing, NY 11367',
  youtube: 'https://www.youtube.com/@Hashevaynu',
  instagram: 'https://www.instagram.com/hashevaynu4u',
  spotify: 'https://open.spotify.com/show/27smcGB1c2EglhPtJs7N6X',
  applePodcasts: 'https://podcasts.apple.com/us/podcast/hashevaynu-daf-yomi-shiurims/id1515644306',
  soundcloud: 'https://soundcloud.com/user-964674366-190790323',
  feedbackEmail: 'hashevaynutech@gmail.com',
  feedbackMailto: 'mailto:hashevaynutech@gmail.com?subject=Hashevaynu%20web%20app%20feedback',
  designerUrl: 'https://designbydaniel.com',
  androidApp: 'https://play.google.com/store/apps/details?id=org.hashevaynu.app',
  iosApp: 'https://apps.apple.com/us/app/hashevaynu/id6842759388',
};

const CDN = 'https://images.squarespace-cdn.com/content/v1/5d6b53a89e0b8f0001645836/';

export const SPEAKERS = [
  {
    id: 'avi',
    name: 'Rabbi Avi Zakutinsky',
    role: 'Maggid Shiur & Rosh Kollel',
    photoUrl: CDN + '1603762635352-UFOM3MG8PY7K2ZLZURSJ/image-asset.png?format=500w',
    bio: 'Rabbi Avi Zakutinsky is the author of the Hebrew Seforim Umekareiv Biyamin (3 volumes) on halachic questions posed to those in kiruv and The Gates of Joy, an English Sefer on the laws and customs of the Jewish wedding. He currently teaches at Yeshivas Hashevaynu in Queens.',
    links: [
      { title: 'Email Rabbi Avi', url: 'mailto:avizakutinsky@gmail.com' },
      { title: 'Halacha blog', url: 'https://halachablog.com' },
      { title: 'TorahAnytime', url: 'https://torahanytime.com/speakers/820' },
      { title: 'YUTorah', url: 'https://www.yutorah.org/search/?teacher=83196' },
    ],
    books: [
      {
        title: 'Umekareiv Biyamin',
        hebrew: 'ומקרב בימין',
        subtitle: 'Sefer on Kiruv · 3 volumes · Hebrew',
        about: 'An in-depth analysis of the questions most often asked of kiruv rabbanim, such as pidyon haben when one does not know if the child is a kohen, levi or yisrael, and naming children after non-observant Jews.',
        coverUrl: CDN + '1625371110395-A59GWHERKS6YNP6XSK5C/WhatsApp+Image+2021-07-03+at+11.45.10+PM.jpeg?format=500w',
        actions: [
          { title: 'Volume 1 · Read free', url: 'https://hebrewbooks.org/pdfpager.aspx?pgnum=1&req=51347' },
          { title: 'Volume 2 · Read free', url: 'https://hebrewbooks.org/pdfpager.aspx?pgnum=1&req=58755' },
          { title: 'Volume 3 · Buy', url: 'mailto:avizakutinsky@gmail.com?subject=Umekareiv%20Biyamin%20Volume%203' },
        ],
      },
      {
        title: 'The Gates of Joy',
        hebrew: null,
        subtitle: 'The laws and customs of the Jewish wedding · 400 pages',
        about: 'Walks any couple through engagement and marriage, explaining the halachos and customs of Ashkenazim, Sephardim and Chassidim.',
        coverUrl: CDN + '1625371812104-GE924PFIWOAC0Q3XOEXU/Sefarim1.jpeg?format=500w',
        actions: [
          { title: 'Buy · contact Rabbi Avi', url: 'mailto:avizakutinsky@gmail.com?subject=The%20Gates%20of%20Joy' },
        ],
      },
      {
        title: 'Toras Hashevaynu',
        hebrew: null,
        subtitle: 'Torah journal for the Seder',
        about: 'Halacha and hashkafa for Pesach and the Seder, written by Rabbi Avi.',
        coverUrl: CDN + '473ff1d5-1a00-4302-b6f7-330062662f6c/Hagadah.png?format=500w',
        actions: [
          { title: 'Download free', url: 'https://www.hashevaynu.org/s/FINAL-BOOKLET-Peasch-Pamphlet-FULL.pdf' },
        ],
      },
    ],
    pattern: '',
  },
  {
    id: 'yehuda',
    name: 'Rabbi Yehuda Zakutinsky',
    role: 'Founding Director',
    photoUrl: CDN + '1603768842375-01HDXFIZO93S2S4IKKOC/Rabbi+Yehuda+Zakutinsky.png?format=500w',
    bio: "Rabbi Yehuda Zakutinsky is the founding Director of Hashevaynu. He is one of the pioneers of the kiruv movement and a leading authority on Jewish outreach. Hashevaynu's ultimate goal is to make all Jews who pass through its doors feel like cherished members of the family who know that their problems are our problems and their joys are our joys.",
    links: [{ title: 'Email Rabbi Yehuda', url: 'mailto:hashevaynu4u@gmail.com' }],
    books: [],
    pattern: 'rabbi zakutinsky',
  },
  {
    id: 'dov',
    name: "R' Dov Elias",
    role: 'Lecturer & Maggid Shiur',
    photoUrl: CDN + '1603752858225-0HQKCIQ0S2T5YX6BYS31/image-asset.png?format=500w',
    bio: 'R\' Dov Elias is an attorney by training, a real estate investor by trade, but his passion is in chesed and teaching. He is a lecturer at Hashevaynu in Queens, NY, a Daf Yomi maggid shiur, and the translator and adaptor of the Light of Emuna. The "moonLight of Emuna" recordings developed out of a weekly shiur he gives.',
    links: [],
    books: [],
    pattern: 'dov elias|moonlight|nesivos|chovas',
  },
];

export function speakerOwnsSeries(speaker, series) {
  if (speaker.id === 'avi') {
    return SPEAKERS.filter((s) => s.id !== 'avi').every((other) => !speakerOwnsSeries(other, series));
  }
  return new RegExp(speaker.pattern, 'i').test(series.title || series.name || '');
}

const PARSHIYOS =
  'bereishis noach lech lecha vayera chayei toldos vayeitzei vayishlach vayeishev mikeitz ' +
  'vayigash vayechi shemos vaera beshalach yisro mishpatim terumah tetzaveh sisa ' +
  'vayakhel pekudei vayikra tzav shemini tazria metzora acharei kedoshim emor behar ' +
  "bechukosai bamidbar naso behaloscha bahaloscha shelach korach chukas balak pinchas " +
  "matos masei devarim vaeschanan eikev re'eh shoftim seitzei savo nitzavim vayelech haazinu";

export const TOPICS = [
  { id: 'parsha', name: 'Parsha', pattern: `parsha|parshas|\\b(${PARSHIYOS.split(' ').join('|')})\\b` },
  { id: 'shabbos', name: 'Shabbos', pattern: 'shabbos|shabbat|candle|\\bkiddush\\b|havdal|muktzah|borer|melacha' },
  { id: 'mussar', name: 'Mussar & Middos', pattern: 'mussar|middos|anger|humil|anava|jealous|chovos halevovos' },
  { id: 'tefillah', name: 'Tefillah', pattern: 'tefill|pray|siddur|tehillim|davening|shemone|amidah' },
  { id: 'emunah', name: 'Emunah & Bitachon', pattern: 'emuna|bitachon|trust' },
  { id: 'pesach', name: 'Pesach', pattern: 'pesach|seder|haggad|chametz|matzah|sefir|omer' },
  { id: 'kashrus', name: 'Kashrus', pattern: 'basar b|taaruv|kosher|kashr|bishul|meat|milk' },
  { id: 'yamim-noraim', name: 'Rosh Hashanah & Yom Kippur', pattern: 'rosh hashan|yom kippur|elul|teshuv|shuva|shofar' },
  { id: 'purim', name: 'Purim', pattern: 'purim|megillah|zachor' },
  { id: 'chanukah', name: 'Chanukah', pattern: 'chanuk' },
  { id: 'brachos', name: 'Brachos', pattern: '\\bbrach|beracha|blessing' },
  { id: 'geulah', name: 'Moshiach & Geulah', pattern: 'moshiach|mashiach|geula|redemption' },
  { id: 'shavuos', name: 'Shavuos', pattern: 'shavuos|matan torah' },
  { id: 'sukkos', name: 'Sukkos', pattern: 'sukk|succ|shemini atzeres|simchas torah|lulav|esrog' },
  { id: 'three-weeks', name: 'The Three Weeks', pattern: 'tisha b|three weeks|nine days|churban' },
];

export function buildTopicIndex(playlists) {
  const regexes = TOPICS.map((t) => ({ topic: t, re: new RegExp(t.pattern, 'i') }));
  const moonlightRe = /moonlight of emunah?/gi;
  const map = new Map();
  const seen = new Set();

  for (const t of TOPICS) map.set(t.id, []);

  for (const list of playlists) {
    if (list.category === 'daf') continue;
    for (const ep of list.tracks || []) {
      if (seen.has(ep.id)) continue;
      seen.add(ep.id);
      const text = `${ep.title || ''} || ${list.title || ''}`.replace(moonlightRe, '');
      for (const { topic, re } of regexes) {
        if (re.test(text)) {
          map.get(topic.id).push({ episode: ep, series: list });
        }
      }
    }
  }

  for (const [, arr] of map) {
    arr.sort((a, b) => (b.episode.uploaded || b.episode.date || '').localeCompare(a.episode.uploaded || a.episode.date || ''));
  }

  return map;
}

// Daf Yomi masechta lengths & Sefaria / shas.org mappings
export const DAF_LAST = {
  brachos: 64, berachos: 64, berakhot: 64, shabbos: 157, shabbat: 157,
  eiruvin: 105, eruvin: 105, pesachim: 121, shekalim: 22, yoma: 88,
  succah: 56, sukkah: 56, beitzah: 40, roshhashana: 35, roshhashanah: 35,
  taanis: 31, taanit: 31, megillah: 32, moedkatan: 29, chagigah: 27,
  yevamos: 122, yevamot: 122, kesubos: 112, ketubot: 112, nedarim: 91,
  nazir: 66, sota: 49, sotah: 49, gittin: 90, kiddushin: 82,
  babakamma: 119, bavakamma: 119, babametziah: 119, bavametzia: 119, babametzia: 119,
  bavabasra: 176, babasra: 176, bavabatra: 176, sanhedrin: 113, makkos: 24, makkot: 24,
  shavuos: 49, shevuos: 49, shevuot: 49, avodahzara: 76, avodahzarah: 76,
  horayos: 14, horayot: 14, zevachim: 120, menachos: 110, menachot: 110,
  chullin: 142, bechoros: 61, bekhorot: 61, eirachin: 34, arachin: 34, arakhin: 34,
  temurah: 34, kerisus: 28, kereisos: 28, keritot: 28, meilah: 22, niddah: 73,
};

const SEFARIA_BY_KEY = {
  brachos: 'Berakhot', berachos: 'Berakhot', berakhot: 'Berakhot',
  shabbos: 'Shabbat', shabbat: 'Shabbat',
  eiruvin: 'Eruvin', eruvin: 'Eruvin',
  pesachim: 'Pesachim', yoma: 'Yoma',
  succah: 'Sukkah', sukkah: 'Sukkah',
  beitzah: 'Beitzah',
  roshhashana: 'Rosh_Hashanah', roshhashanah: 'Rosh_Hashanah',
  taanis: 'Taanit', taanit: 'Taanit',
  megillah: 'Megillah', moedkatan: 'Moed_Katan', chagigah: 'Chagigah',
  yevamos: 'Yevamot', yevamot: 'Yevamot',
  kesubos: 'Ketubot', ketubot: 'Ketubot',
  nedarim: 'Nedarim', nazir: 'Nazir', sota: 'Sotah', sotah: 'Sotah',
  gittin: 'Gittin', kiddushin: 'Kiddushin',
  babakamma: 'Bava_Kamma', bavakamma: 'Bava_Kamma',
  babametziah: 'Bava_Metzia', bavametzia: 'Bava_Metzia', babametzia: 'Bava_Metzia',
  bavabasra: 'Bava_Batra', babasra: 'Bava_Batra', bavabatra: 'Bava_Batra',
  sanhedrin: 'Sanhedrin', makkos: 'Makkot', makkot: 'Makkot',
  shavuos: 'Shevuot', shevuos: 'Shevuot', shevuot: 'Shevuot',
  avodahzara: 'Avodah_Zarah', avodahzarah: 'Avodah_Zarah',
  horayos: 'Horayot', horayot: 'Horayot',
  zevachim: 'Zevachim', menachos: 'Menachot', menachot: 'Menachot',
  chullin: 'Chullin', bechoros: 'Bekhorot', bekhorot: 'Bekhorot',
  eirachin: 'Arakhin', arachin: 'Arakhin', arakhin: 'Arakhin',
  temurah: 'Temurah', kerisus: 'Keritot', kereisos: 'Keritot', keritot: 'Keritot',
  meilah: 'Meilah', niddah: 'Niddah',
};

export const SHAS_ORG_BY_SEFARIA = {
  Berakhot: 'berachos', Shabbat: 'shabbos', Eruvin: 'eruvin', Pesachim: 'pesachim',
  Yoma: 'yoma', Sukkah: 'succah', Beitzah: 'beitzah', Rosh_Hashanah: 'rosh-hashanah',
  Taanit: 'taanis', Megillah: 'megillah', Moed_Katan: 'moed-katan', Chagigah: 'chagigah',
  Yevamot: 'yevamos', Ketubot: 'kesubos', Nedarim: 'nedarim', Nazir: 'nazir',
  Sotah: 'sotah', Gittin: 'gittin', Kiddushin: 'kiddushin',
  Bava_Kamma: 'bava-kamma', Bava_Metzia: 'bava-metzia', Bava_Batra: 'bava-basra',
  Sanhedrin: 'sanhedrin', Makkot: 'makkos', Shevuot: 'shevuos',
  Avodah_Zarah: 'avodah-zarah', Horayot: 'horayos', Zevachim: 'zevachim',
  Menachot: 'menachos', Chullin: 'chullin', Bekhorot: 'bechoros',
  Arakhin: 'arachin', Temurah: 'temurah', Keritot: 'kereisos',
  Meilah: 'meilah', Niddah: 'niddah',
};

export function cleanMasechtaKey(raw) {
  return String(raw || '').toLowerCase().replace(/[^a-z]/g, '');
}

export function getLastDaf(masechtaName) {
  const key = cleanMasechtaKey(masechtaName);
  if (DAF_LAST[key]) return DAF_LAST[key];
  for (const [k, v] of Object.entries(DAF_LAST)) {
    if (key.includes(k)) return v;
  }
  return null;
}

export function extractDafNumber(title) {
  const m = String(title || '').match(/\b(\d{1,3})[ab]?\b/);
  return m ? parseInt(m[1], 10) : null;
}

export function parseDafRef(title) {
  const t = String(title || '');
  const lower = t.toLowerCase();
  const keys = Object.keys(SEFARIA_BY_KEY).sort((a, b) => b.length - a.length);
  const compact = lower.replace(/[^a-z0-9\s-]/g, ' ');
  let sefariaName = null;
  for (const k of keys) {
    const kPattern = k.split('').join('\\s*');
    if (new RegExp(`\\b${kPattern}`, 'i').test(compact.replace(/\s+/g, ' '))) {
      // Simpler exact check
      if (compact.replace(/\s+/g, '').includes(k)) {
        sefariaName = SEFARIA_BY_KEY[k];
        break;
      }
    }
  }
  if (!sefariaName) return null;

  const dafMatches = [...t.matchAll(/\b(\d{1,3})[ab]?\b/g)].map((m) => parseInt(m[1], 10));
  const uniqueDapim = [...new Set(dafMatches)].filter((n) => n >= 2 && n <= 176);
  if (uniqueDapim.length === 0) return null;

  // Fill small range e.g. 12a-13b
  let dapim = uniqueDapim;
  if (uniqueDapim.length === 2 && uniqueDapim[1] > uniqueDapim[0] && uniqueDapim[1] - uniqueDapim[0] <= 2) {
    dapim = [];
    for (let d = uniqueDapim[0]; d <= uniqueDapim[1]; d++) dapim.push(d);
  }
  return { sefariaName, dapim: dapim.slice(0, 2) };
}

export function formatDuration(seconds) {
  const s = Math.max(0, Math.floor(Number(seconds) || 0));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const rem = s % 60;
  if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  return `${m}:${String(rem).padStart(2, '0')}`;
}

export function formatDurationShort(seconds) {
  const s = Math.max(0, Math.floor(Number(seconds) || 0));
  if (s === 0) return '';
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  if (h > 0) return `${h}h ${m}m`;
  return `${m} min`;
}

export function formatDate(iso) {
  if (!iso) return '';
  const d = new Date(iso.length === 10 ? iso + 'T12:00:00Z' : iso);
  if (isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function isSecureHttps(url) {
  try {
    const u = new URL(url);
    return u.protocol === 'https:';
  } catch {
    return false;
  }
}

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function badgeForSeries(series) {
  if (series?.badge) return series.badge;
  const words = String(series?.short || series?.title || 'HS')
    .replace(/[^A-Za-z0-9\s]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (words.length >= 2) return (words[0][0] + words[1][0]).toUpperCase();
  return (words[0] || 'HS').slice(0, 2).toUpperCase();
}

export function splitDescriptionRows(raw) {
  if (!raw) return [];
  const out = [];
  for (const line of String(raw).split(/\r\n|\n|\r/)) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    const parts = trimmed.split(/(?<=\S)\s+(?=\d{1,2}\)\s)/);
    for (const part of parts) {
      const p = part.trim();
      if (p) out.push(p);
    }
  }
  return out;
}
