export const SITE_NAME = 'Polapeno';
export const SITE_TAGLINE = 'telefonní asistent pro autoservisy';
export const SITE_URL = 'https://polapeno.cz';
export const PORTAL_START_URL = 'https://app.polapeno.cz/start';
export const PORTAL_LOGIN_URL = 'https://app.polapeno.cz/login';
// celý ceník v portálu (přímo, ne přes přesměrování /cenik)
export const PORTAL_PRICING_URL = 'https://app.polapeno.cz/cenik';
export const CONTACT_EMAIL = 'info@polapeno.cz';
// záznam souhlasu s cookies (portál ho povoluje jen z https://polapeno.cz)
export const CONSENT_API_URL = 'https://app.polapeno.cz/api/consent';
// počítání návštěv bez cookies (portál, migrace 141): ostrý web posílá na
// produkci, náhledy na Netlify a lokální vývoj na staging
export const VISIT_API_URL = 'https://app.polapeno.cz/api/landing/v';
export const VISIT_API_URL_TEST = 'https://staging.polapeno.cz/api/landing/v';
// Meta Pixel, načte se jen s marketingovým souhlasem; prázdné = vypnuto
export const META_PIXEL_ID = '2840626756307794';
export const DEMO_READY = true;
export const DEMO_NUMBER = '+420 910 920 254';
// věta s demo číslem pod hlavním CTA v heru (schválené znění); {cislo} se nahradí odkazem tel:
export const DEMO_TEXT = 'Zavolejte na {cislo} a poslechněte si asistenta naživo.';
export const PRICE_START = 590;
export const PRICE_PROFI = 1490;
// Meta description (120–155 znaků; jen tvrzení, která jsou na stránce).
export const META_DESCRIPTION = `Telefonní asistent pro autoservisy. Když nemůžete zvednout, vezme hovor za vás a zapíše poptávku. Číslo si necháte, tarif od ${PRICE_START} Kč měsíčně bez závazku.`;
export const CTA_PRIMARY = 'Zavolejte si asistenta';
export const CTA_SECONDARY = 'Vyzkoušet zdarma';
// textové odkazy na celý ceník: pod tarify a v patičce
export const PRICING_LINK = 'Celý ceník a srovnání tarifů';
export const PRICING_LINK_FOOTER = 'Ceník';
export const CALLS_START = 60;
export const CALLS_PROFI = 200;
export const PRICE_EXTRA_START = 9;
export const PRICE_EXTRA_PROFI = 7;
export const PRICE_QUARTERLY_START = 1590;
export const PRICE_QUARTERLY_PROFI = 3990;
export const PRICE_YEARLY_START = 5900;
export const PRICE_YEARLY_PROFI = 14900;
export const TRIAL_MINUTES = 5;
// zkoušku je potřeba provolat do 24 hodin od spuštění (podmínka z portálového ceníku)
export const TRIAL_HOURS = 24;
// \u00a0 = nezlomitelná mezera mezi číslem a jednotkou
export const TRIAL_TEXT = `${TRIAL_MINUTES}\u00a0minut volání zdarma během ${TRIAL_HOURS}\u00a0hodin.`;
// pod hlavním CTA v heru (a v og:image)
// „Bez“ nezlomitelně se „zadání“, ať na mobilu nezůstane samo na konci řádku
export const TRIAL_NOTE = `${TRIAL_TEXT} Bez\u00a0zadání karty.`;

// Video reference v heru (na mobilu blok pod herem). false = video se nezobrazí.
export const VIDEO_REFERENCE = true;
export const VIDEO_REFERENCE_CAPTION = 'Autoslužby Ander, Rychvald';
export const VIDEO_REFERENCE_SOUND = 'Pustit se zvukem';
// Ručně psaná poznámka u videa (desktop od 1200 px; pod tím je text na začátku
// popisku). Písmo public/fonts/caveat-poznamka.woff2 je ořezané jen na znaky
// tohoto textu: při změně textu je potřeba písmo znovu ořezat (pyftsubset).
export const VIDEO_REFERENCE_NOTE = 'Reference od zákazníka';

// Právní dokumenty: na landing page jen cesta, Netlify přesměruje
// na stejnou cestu v portálu (_redirects se generuje při buildu).
export const LEGAL_PAGES = [
	{ path: '/soukromi', label: 'Zásady ochrany osobních údajů' },
	{ path: '/podminky', label: 'Obchodní podmínky' },
	{ path: '/zpracovatelska-smlouva', label: 'Zpracovatelská smlouva' },
	{ path: '/cookies', label: 'Cookies' },
	{ path: '/zpracovatele', label: 'Zpracovatelé' },
];

// Trvalá přesměrování do portálu (301), přidají se do _redirects při buildu.
export const PORTAL_REDIRECTS = [
	{ path: '/cenik', to: 'https://app.polapeno.cz/cenik' },
];

// Krátké odkazy pro kampaně (302, cíl se může měnit), přidají se do _redirects.
export const CAMPAIGN_REDIRECTS = [
	// SMS z Meta lead formulářů
	{ path: '/fb', to: '/?utm_source=facebook&utm_medium=leadform&utm_campaign=lead-listopad&utm_content=sms' },
	// odkazy z profilů na sociálních sítích (organické, ne reklama)
	{ path: '/ig', to: '/?utm_source=instagram&utm_medium=organic&utm_campaign=profil' },
	{ path: '/facebook', to: '/?utm_source=facebook&utm_medium=organic&utm_campaign=profil' },
];

// Odkaz z programu doporučení (polapeno.cz/k/KÓD): kód jde do průvodce v portálu,
// který ho předvyplní a hned odstraní z adresy (kód může být jméno majitele).
// 302: cíl se může měnit. :kod je jeden úsek cesty (Netlify placeholder).
// Cokoli jiného pod /k/ (víc úseků, prázdný kód) jde do průvodce bez kódu:
// jinak by se ukázala stránka 404 s Meta Pixelem a adresa s kódem by odešla Metě.
export const REFERRAL_REDIRECTS = [
	// Kód jde jen v parametru kod, utm_campaign se nenastavuje.
	// Pevné utm_source a utm_medium jsou v adrese první: portál bere první výskyt
	// parametru, takže kdyby někdo podstrčil vlastní hodnoty přes „&“ v kódu,
	// zůstanou platné naše.
	{ path: '/k/:kod', to: `${PORTAL_START_URL}?utm_source=doporuceni&utm_medium=kod&kod=:kod` },
	{ path: '/k/*', to: PORTAL_START_URL },
];
