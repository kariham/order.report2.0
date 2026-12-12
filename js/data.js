/**
 * SOS Meldingen & Bestellingen — formulierdefinities
 * -------------------------------------------------
 * Dit bestand bevat de opbouw van alle 4 formulieren. Wil je later vragen
 * toevoegen, aanpassen of verwijderen? Doe dat hier — de rest van de app
 * leest dit automatisch uit.
 *
 * Er zijn 2 soorten formulieren (herkenbaar aan `kind`):
 *
 * 1) kind: 'melding'  → Melding incident / schade / gedrag
 *    Vaste basisopbouw: gegevens melder, datum & plaats, betrokkenen,
 *    omschrijving, foto's, handtekening. De specifieke extra vragen per
 *    meldingstype worden hieronder aangevuld zodra je ze doorgeeft — dat
 *    kan gewoon door items toe te voegen aan `extraQuestions` (zelfde
 *    formaat als de vragen in de QHSE-app: id, text, hint, checkboxOptions).
 *
 * 2) kind: 'bestelling' → Bestelling materieel
 *    Een oplijstbare bestelbon: kies een artikel uit de catalogus
 *    (ORDER_CATALOG hieronder) of voer handmatig iets in, met aantal en
 *    eventueel maat/type/merk.
 */

const MELD_FORMS = [
  // =====================================================================
  // 1. MELDING INCIDENT
  // =====================================================================
  {
    id: 'incident',
    kind: 'melding',
    title: 'Melding incident',
    subtitle: 'Meld een incident, bijna-ongeval of onveilige situatie',
    color: '#c62828',
    docControl: {
      code: 'MLD_INC001',
      naam: 'Hamdaoui Abdelkerim',
      rev: '1-08-2026',
      versie: '1.5',
      beheerder: 'QHSE advisor',
      docTitle: 'Melding incident'
    },
    meta: [
      { id: 'naam_melder', label: 'Naam melder', type: 'text', required: true },
      { id: 'functie_melder', label: 'Functie / afdeling melder', type: 'text', required: false },
      { id: 'datum', label: 'Datum voorval', type: 'date', required: true },
      { id: 'tijdstip', label: 'Tijdstip (bv. 14:30)', type: 'text', required: false },
      { id: 'plaats', label: 'Plaats / locatie', type: 'text', required: true }
    ],
    // Extra specifieke vragen (checkbox/OK-NOK-stijl) komen hier terecht zodra je ze doorgeeft.
    extraQuestions: []
  },

  // =====================================================================
  // 2. MELDING SCHADE MATERIEEL/INSTALLATIE
  // =====================================================================
  {
    id: 'schade',
    kind: 'melding',
    title: 'Melding schade',
    subtitle: 'Schade aan materieel of installatie',
    color: '#a1642a',
    docControl: {
      code: 'MLD_SCH001',
      naam: 'Hamdaoui Abdelkerim',
      rev: '1-08-2026',
      versie: '1.5',
      beheerder: 'QHSE advisor',
      docTitle: 'Melding schade materieel/installatie'
    },
    meta: [
      { id: 'naam_melder', label: 'Naam melder', type: 'text', required: true },
      { id: 'functie_melder', label: 'Functie / afdeling melder', type: 'text', required: false },
      { id: 'datum', label: 'Datum vaststelling', type: 'date', required: true },
      { id: 'tijdstip', label: 'Tijdstip (bv. 14:30)', type: 'text', required: false },
      { id: 'plaats', label: 'Plaats / locatie', type: 'text', required: true },
      { id: 'materieel', label: 'Betrokken materieel / installatie (type, ID)', type: 'text', required: false }
    ],
    extraQuestions: []
  }
];

/**
 * BESTELLING MATERIEEL — catalogus
 * (De inhoud van dit bestelformulier — artikelen, categorieën, veldnamen —
 * staat in het Engels, op vraag van de klant. De andere 3 meldingsformulieren
 * hierboven blijven in het Nederlands.)
 *
 * hasSize   → toont een "size"-veld voor deze regel (kledij)
 * extraFields → extra tekstvelden per regel (bv. toner: type + merk)
 */
/**
 * Velden per artikel:
 *   id, label (EN), labelNl (NL), category
 *   articleNr  → artikelnummer (leeg = nog niet bekend; later aan te vullen in Instellingen)
 *   normCodes  → standaard EN-normen voor dit artikel (codes uit ORDER_NORMS; per bestelregel aanpasbaar)
 *   hasSize / extraFields (met optioneel `options` = keuzelijst) / legacy (verborgen in keuzelijst, blijft bestaan voor oude bestellingen)
 */
const TSN = 'Textiel Services Nederland';
const MULTINORM = ['EN ISO 11611', 'EN ISO 11612', 'EN 1149-5', 'EN 13034', 'EN 17353:2020', 'IEC 61482-1-1'];
const FR_KNIT = ['EN ISO 11612', 'EN 1149-5', 'IEC 61482-1-1'];
const RAIN_NORMS = ['EN 343', 'EN 13034', 'EN 1149-5', 'EN ISO 14116'];
const CLOTHING_NORMS = ['EN ISO 13688', 'EN 1149-5', 'EN ISO 14116'];

const ORDER_CATALOG = [
  // ---- PPE
  { id: 'abek', label: 'ABEK filters', labelNl: 'ABEK-filters', category: 'PPE', articleNr: '', normCodes: ['EN 14387'] },
  { id: 'handschoenen_chemie', label: 'Chemical gloves', labelNl: 'Chemicaliënbestendige handschoenen', category: 'PPE', articleNr: '', normCodes: ['EN ISO 374-1', 'EN 388'] },
  { id: 'overall_chemie', label: 'Chemical overall', labelNl: 'Chemisch bestendige overall', category: 'PPE', articleNr: '', normCodes: ['EN ISO 13688', 'EN 13034'] },
  { id: 'volgelaatsmasker', label: 'Full face mask', labelNl: 'Volgelaatsmasker', category: 'PPE', articleNr: '', normCodes: ['EN 136', 'EN 529'] },
  { id: 'oorbescherming', label: 'Ear protection', labelNl: 'Oorbescherming', category: 'PPE', articleNr: '', normCodes: ['EN 352'] },
  { id: 'bril_transparant', label: 'Safety glasses, clear', labelNl: 'Veiligheidsbril transparant', category: 'PPE', articleNr: '', normCodes: ['EN 166'] },
  { id: 'bril_donker', label: 'Safety glasses, dark', labelNl: 'Veiligheidsbril donker', category: 'PPE', articleNr: '', normCodes: ['EN 166', 'EN 172'] },
  { id: 'rsg_helm', label: 'RSG helmet', labelNl: 'RSG helm', category: 'PPE', articleNr: '', normCodes: ['EN 12941', 'EN 397'] },
  { id: 'rsg_motorunit', label: 'RSG blower motor unit and hose', labelNl: 'Aanblaasmotorunit en slang RSG', category: 'PPE', articleNr: '', normCodes: ['EN 12941'] },
  { id: 'helm_kask', label: 'Safety helmet with visor (KASK)', labelNl: 'Veiligheidshelm met vizier (KASK)', category: 'PPE', articleNr: '', normCodes: ['EN 136', 'EN 397', 'EN 166'] },
  { id: 'reddingsvest_275', label: 'Lifejacket 275 N', labelNl: 'Reddingsvest 275 N', category: 'PPE', articleNr: '', normCodes: ['EN ISO 12402-2'] },
  // ---- Equipment
  { id: 'zaklamp_vonkvrij', label: 'Spark-free torch', labelNl: 'Vonkvrije zaklamp', category: 'Equipment', articleNr: '', normCodes: ['EN IEC 60079-0', 'EN 60079-11'] },
  { id: 'brandblusser_benor', label: 'Fire extinguisher', labelNl: 'Brandblusser', category: 'Equipment', articleNr: '', normCodes: ['EN 3-7', 'NEN 2559'], extraFields: [{ id: 'inhoud', label: 'Capacity', labelNl: 'Inhoud', options: ['2 kg', '3 kg', '6 kg'], default: '2 kg', required: true }] },
  { id: 'multigasmeter', label: 'Multi-gas meter (CO, H2S, O2, LEL sensors)', labelNl: 'Multigasmeter met sensoren CO, H2S, O2 en LEL', category: 'Equipment', articleNr: '', normCodes: ['EN 60079-29', 'EN 45544', 'EN 50104'] },
  // ---- Clothing
  { id: 'overall_kledij', label: 'Multinorm coverall', labelNl: 'Multinorm overall', category: 'Clothing', hasSize: true, supplier: TSN, standard: true, articleNr: '20290', price: 124.38, info: 'Antraciet / rood · 80% cotton / 19% polyester / 1% carbon · 280 g', normCodes: [...MULTINORM] },
  { id: 'werkjas', label: 'Multinorm work jacket', labelNl: 'Multinorm werkjas', category: 'Clothing', hasSize: true, supplier: TSN, standard: true, articleNr: '50285', price: 82.91, info: 'Antraciet / rood · 80% cotton / 19% polyester / 1% carbon · 280 g', normCodes: [...MULTINORM], defaultRemark: 'bedrukt SOS' },
  { id: 'broek', label: 'Multinorm work trousers', labelNl: 'Multinorm werkbroek', category: 'Clothing', hasSize: true, supplier: TSN, standard: true, articleNr: '80340', price: 71.39, info: 'Antraciet / rood · 80% cotton / 19% polyester / 1% carbon · 280 g', normCodes: [...MULTINORM] },
  { id: 'parka_multinorm', label: 'Multinorm parka', labelNl: 'Multinorm parka', category: 'Clothing', hasSize: true, supplier: TSN, standard: true, articleNr: '50286', price: 184.25, info: 'Antraciet / rood · 99% polyester / 1% antistatisch · 350 g/m²', normCodes: ['EN ISO 14116', 'EN 1149-5', 'EN 13034', 'IEC 61482-1-1', 'EN 20471', 'EN 343'], defaultRemark: 'bedrukt SOS' },
  { id: 'parka_voering', label: 'FR liner for parka', labelNl: 'FR voering voor parka', category: 'Clothing', hasSize: true, supplier: TSN, standard: true, articleNr: '', price: 103.86, info: 'Prijs per FR voering', normCodes: [] },
  { id: 'trui', label: 'Multinorm sweater, black (FR710)', labelNl: 'Multinorm sweater zwart (FR710)', category: 'Clothing', hasSize: true, supplier: TSN, standard: true, articleNr: 'FR710', price: 73.78, info: 'Zwart · 60% modacryl / 39% katoen / 1% koolstofvezel · 300 g', normCodes: [...FR_KNIT], defaultRemark: 'bedrukt SOS' },
  { id: 'trui_fr12', label: 'Multinorm sweater, navy (FR12)', labelNl: 'Multinorm sweater marineblauw (FR12)', category: 'Clothing', hasSize: true, supplier: TSN, standard: true, articleNr: 'FR12', price: 52.00, info: 'Marineblauw · 60% modacryl / 39% katoen / 1% koolstofvezel · 300 g', normCodes: [...FR_KNIT], defaultRemark: 'bedrukt SOS' },
  { id: 'tshirt_fr11', label: 'Multinorm T-shirt, navy (FR11)', labelNl: 'Multinorm T-shirt marineblauw (FR11)', category: 'Clothing', hasSize: true, supplier: TSN, standard: true, articleNr: 'FR11', price: 36.73, info: 'Marineblauw · lange mouw · 60% modacryl / 39% katoen / 1% koolstofvezel · 200 g', normCodes: [...FR_KNIT], defaultRemark: 'bedrukt SOS' },
  { id: 'tshirt_jolly', label: 'T-shirt, black (Jolly)', labelNl: 'T-shirt zwart (Jolly)', category: 'Clothing', hasSize: true, supplier: TSN, standard: true, articleNr: 'Jolly', price: 7.88, info: 'Zwart · 100% katoen · 200 g', normCodes: [], defaultRemark: 'bedrukt SOS' },
  { id: 'regenjas', label: 'Multinorm rain jacket, navy (Nisse)', labelNl: 'Multinorm regenjas marineblauw (Nisse)', category: 'Clothing', hasSize: true, supplier: TSN, standard: true, articleNr: 'Nisse', price: 36.92, priceNote: 'Maattoeslag vanaf XXL +10%, 3XL +15%, 4XL +20%', info: 'Marineblauw', normCodes: [...RAIN_NORMS] },
  { id: 'regenbroek', label: 'Multinorm rain trousers, navy (Newcastle)', labelNl: 'Multinorm regenbroek marineblauw (Newcastle)', category: 'Clothing', hasSize: true, supplier: TSN, standard: true, articleNr: 'Newcastle', price: 26.57, priceNote: 'Maattoeslag vanaf XXL +10%, 3XL +15%, 4XL +20%', info: 'Marineblauw', normCodes: [...RAIN_NORMS] },
  { id: 'bivakmuts_as', label: 'Balaclava (black)', labelNl: 'Bivakmuts (zwart)', category: 'Clothing', supplier: TSN, standard: true, articleNr: 'RO35500', price: 12.96, info: 'Zwart', normCodes: ['EN 1149-5', 'EN ISO 14116'] },
  { id: 'veiligheidsschoenen', label: 'Safety shoes, high (black)', labelNl: 'Veiligheidsschoenen hoog (zwart)', category: 'Clothing', hasSize: true, supplier: TSN, standard: true, articleNr: 'RO60301', price: 89.17, info: 'Zwart', normCodes: ['EN ISO 20345:2022'] },
  { id: 'schoen_laag_redbrick', label: 'Safety shoes, low Redbrick (black)', labelNl: 'Veiligheidsschoenen laag Redbrick (zwart)', category: 'Clothing', hasSize: true, supplier: TSN, standard: true, articleNr: 'Pulse', price: 81.80, info: 'Zwart', normCodes: ['EN ISO 20345:2022'] },
  { id: 'parka', label: 'Bomber jacket (winter)', labelNl: 'Bomberjack (winter)', category: 'Clothing', hasSize: true, articleNr: '', normCodes: [...CLOTHING_NORMS, 'EN 342'], defaultRemark: 'bedrukt SOS' },
  { id: 'softshell_winter', label: 'Softshell, winter', labelNl: 'Softshell winter', category: 'Clothing', hasSize: true, articleNr: '', normCodes: [...CLOTHING_NORMS], defaultRemark: 'bedrukt SOS' },
  { id: 'softshell_zomer', label: 'Softshell, summer', labelNl: 'Softshell zomer', category: 'Clothing', hasSize: true, articleNr: '', normCodes: [...CLOTHING_NORMS], defaultRemark: 'bedrukt SOS' },
  { id: 'tshirt_polo', label: 'T-shirt / polo (choose)', labelNl: 'T-shirt / polo (keuze maken)', category: 'Clothing', hasSize: true, extraFields: [{ id: 'type', label: 'Choose', labelNl: 'Keuze', options: ['T-shirt short sleeve', 'Polo long sleeve', 'T-shirt long sleeve'], default: 'T-shirt short sleeve', noNormOptions: ['T-shirt short sleeve'], asName: true, required: true }], articleNr: '', normCodes: [...CLOTHING_NORMS], defaultRemark: 'bedrukt SOS' },
  { id: 'polo', label: 'Polo', labelNl: 'Polo', category: 'Clothing', hasSize: true, articleNr: '', normCodes: [...CLOTHING_NORMS], defaultRemark: 'bedrukt SOS' },
  { id: 'regenpak', label: 'Rain suit', labelNl: 'Regenpak', category: 'Clothing', hasSize: true, articleNr: '', normCodes: ['EN ISO 13688', 'EN 343', 'EN 1149-5'], legacy: true },
  { id: 'thermo_onderkleding', label: 'Thermal underwear', labelNl: 'Thermo-onderkleding', category: 'Clothing', hasSize: true, articleNr: '', normCodes: [] },
  { id: 'muts_as', label: 'Antistatic beanie', labelNl: 'Antistatische muts', category: 'Clothing', articleNr: '', normCodes: ['EN 1149-5', 'EN ISO 14116'] },
  { id: 'roots_boots', label: 'Roots boots', labelNl: 'Roots boots', category: 'Clothing', hasSize: true, articleNr: '', normCodes: ['EN ISO 20345:2022'] },
  { id: 'laag_s3', label: 'Low safety shoe S3 (No Risk light)', labelNl: 'Lage veiligheidsschoen S3 (No Risk licht)', category: 'Clothing', hasSize: true, articleNr: '', normCodes: ['EN ISO 20345:2022'] },
  { id: 'veiligheidslaarzen_chemie', label: 'Chemical safety boots', labelNl: 'Veiligheidslaarzen chemie', category: 'Clothing', hasSize: true, articleNr: '', normCodes: ['EN 13832-3'] },
  { id: 'tshirt_lm', label: 'Long-sleeve T-shirt', labelNl: 'T-shirt lange mouw', category: 'Clothing', hasSize: true, articleNr: '', normCodes: [], legacy: true },
  // ---- Services (diensten): herstelling, onderhoud, keuring met certificaat
  { id: 'dienst_herstelling', label: 'Repair', labelNl: 'Herstelling', category: 'Services', articleNr: '', normCodes: [], extraFields: [{ id: 'voor', label: 'Applies to', labelNl: 'voor', options: ['PBM', 'Uitrusting', 'Kledij'], required: true }] },
  { id: 'dienst_onderhoud', label: 'Maintenance', labelNl: 'Onderhoud', category: 'Services', articleNr: '', normCodes: [], extraFields: [{ id: 'voor', label: 'Applies to', labelNl: 'voor', options: ['PBM', 'Uitrusting', 'Kledij'], required: true }] },
  { id: 'dienst_keuring', label: 'Inspection with certificate', labelNl: 'Keuring met certificaat', category: 'Services', articleNr: '', normCodes: [], extraFields: [{ id: 'voor', label: 'Applies to', labelNl: 'voor', options: ['PBM', 'Uitrusting', 'Kledij'], required: true }] },
  // ---- Office
  { id: 'toner', label: 'Printer toner', labelNl: 'Printertoner', category: 'Office', articleNr: '', normCodes: [], extraFields: [{ id: 'type', label: 'Type', labelNl: 'Type' }, { id: 'merk', label: 'Brand', labelNl: 'Merk' }] },
  { id: 'papier_a4', label: 'A4 paper', labelNl: 'A4-papier', category: 'Office', articleNr: '', normCodes: [] },
  // ---- Packaging
  { id: 'stickers', label: 'Stickers', labelNl: 'Stickers', category: 'Packaging', articleNr: '', normCodes: [] },
  { id: 'straps_drum', label: 'Drum straps', labelNl: 'Vatbanden', category: 'Packaging', articleNr: '', normCodes: [] },
  { id: 'verbinders_straps', label: 'Metal strap buckles', labelNl: 'Metalen bandsluitingen', category: 'Packaging', articleNr: '', normCodes: [] },
  { id: 'luchtkussens', label: 'Air cushions', labelNl: 'Luchtkussens', category: 'Packaging', articleNr: '', normCodes: [] }
];

/**
 * EN-normen met korte uitleg (code, Nederlands, Engels).
 * Dit is de startlijst: in Instellingen → "EN-normen" kan je normen aanpassen of toevoegen.
 * Normen uit het document "Verplichte uitrusting engineers" (punt 1 en 2) zijn opgenomen.
 */
const ORDER_NORMS = [
  { code: 'EN 166', nl: 'Persoonlijke oogbescherming: algemene specificaties (bril, vizier).', en: 'Personal eye protection: specifications.' },
  { code: 'EN 172', nl: 'Zonnefilters voor industrieel gebruik (donkere veiligheidsbril).', en: 'Sunglare filters for industrial use.' },
  { code: 'EN 397', nl: 'Industriële veiligheidshelmen.', en: 'Industrial safety helmets.' },
  { code: 'EN 352', nl: 'Gehoorbeschermers: eisen en beproeving (oorkappen en oordopjes).', en: 'Hearing protectors: requirements and testing.' },
  { code: 'EN 136', nl: 'Ademhalingsbescherming: volgelaatsmaskers.', en: 'Respiratory protective devices: full face masks.' },
  { code: 'EN 529', nl: 'Ademhalingsbescherming: aanbevelingen voor keuze, gebruik, onderhoud en fit-check.', en: 'Respiratory protective devices: recommendations for selection, use, care and maintenance.' },
  { code: 'EN 14387', nl: 'Gas- en combinatiefilters (o.a. type ABEK).', en: 'Gas filters and combined filters (e.g. ABEK).' },
  { code: 'EN 12941', nl: 'Filterende ademhalingsapparatuur met aanblaasunit en helm of kap.', en: 'Powered filtering devices incorporating a helmet or hood.' },
  { code: 'EN ISO 374-1', nl: 'Handschoenen tegen gevaarlijke chemicaliën en micro-organismen (type A, B of C).', en: 'Protective gloves against dangerous chemicals and micro-organisms (type A, B or C).' },
  { code: 'EN 388', nl: 'Handschoenen tegen mechanische risico\u2019s (slijtage, snijden, scheuren, doorprikken).', en: 'Protective gloves against mechanical risks.' },
  { code: 'EN ISO 20345:2022', nl: 'Veiligheidsschoeisel met teenbescherming (200 J). Gebruikt: S3 WR/FO/SR/SC/LG/CI, type B.', en: 'Safety footwear with toe protection (200 J). In use: S3 WR/FO/SR/SC/LG/CI, type B.' },
  { code: 'EN ISO 13688', nl: 'Beschermende kledij: algemene eisen (pasvorm, comfort, markering).', en: 'Protective clothing: general requirements.' },
  { code: 'EN 1149-5', nl: 'Antistatische beschermende kledij: eisen aan materiaal en ontwerp.', en: 'Protective clothing, electrostatic properties: material and design requirements.' },
  { code: 'EN ISO 14116', nl: 'Vlamvertragende kledij: beperkte vlamverspreiding.', en: 'Protective clothing: limited flame spread.' },
  { code: 'EN 13034', nl: 'Kledij tegen vloeibare chemicaliën, type 6 (chemische spatten).', en: 'Protective clothing against liquid chemicals, type 6 (chemical splashes).' },
  { code: 'EN ISO 11611', nl: 'Beschermende kledij voor lassen en verwante technieken.', en: 'Protective clothing for use in welding and allied processes.' },
  { code: 'EN ISO 11612', nl: 'Kledij tegen hitte en vlammen.', en: 'Clothing to protect against heat and flame.' },
  { code: 'EN 17353:2020', nl: 'Beschermende kledij: uitrusting met verhoogde zichtbaarheid voor situaties met middelmatig risico.', en: 'Protective clothing: enhanced visibility equipment for medium-risk situations.' },
  { code: 'IEC 61482-1-1', nl: 'Kledij tegen de thermische gevaren van een elektrische boog (open-boogmethode).', en: 'Protective clothing against the thermal hazards of an electric arc (open arc test method).' },
  { code: 'EN 20471', nl: 'Kleding met hoge zichtbaarheid.', en: 'High-visibility clothing.' },
  { code: 'EN 342', nl: 'Kledij tegen koude.', en: 'Clothing for protection against cold.' },
  { code: 'EN 343', nl: 'Kledij tegen regen, wind en vocht.', en: 'Protective clothing against rain.' },
  { code: 'EN 14058', nl: 'Kledij tegen koele omgevingen.', en: 'Garments for protection against cool environments.' },
  { code: 'EN 60079-29', nl: 'Gasdetectoren in explosiegevaarlijke omgeving: prestatie-eisen, keuze en gebruik.', en: 'Gas detectors in explosive atmospheres: performance, selection and use.' },
  { code: 'EN 45544', nl: 'Detectoren voor toxische gassen en dampen (o.a. CO, H2S).', en: 'Detectors for toxic gases and vapours (e.g. CO, H2S).' },
  { code: 'EN 50104', nl: 'Detectoren voor zuurstof (O2): prestatie-eisen.', en: 'Oxygen detectors: performance requirements.' },
  { code: 'EN IEC 60079-0', nl: 'Explosieve atmosferen: algemene eisen voor toestellen.', en: 'Explosive atmospheres: general requirements for equipment.' },
  { code: 'EN 60079-11', nl: 'Explosieve atmosferen: eigenveiligheid \u201Ci\u201D (vonkvrij).', en: 'Explosive atmospheres: intrinsic safety "i".' },
  { code: 'EN 13832-3', nl: 'Schoeisel beschermend tegen chemicaliën: eisen voor schoeisel met hoge chemicaliënbestendigheid.', en: 'Footwear protecting against chemicals: requirements for footwear highly resistant to chemicals.' },
  { code: 'EN ISO 12402-2', nl: 'Reddingsvesten, prestatieniveau 275 N: veiligheidseisen.', en: 'Lifejackets, performance level 275: safety requirements.' },
  { code: 'EN ISO 12402', nl: 'Reddingsvesten.', en: 'Personal flotation devices.' },
  { code: 'EN 3-7', nl: 'Draagbare blustoestellen: eigenschappen, prestatie-eisen en beproevingsmethoden.', en: 'Portable fire extinguishers: characteristics, performance requirements and test methods.' },
  { code: 'NEN 2559', nl: 'Onderhoud en jaarlijkse controle van draagbare blustoestellen.', en: 'Maintenance and annual inspection of portable fire extinguishers.' },
  { code: 'DIN 13157', nl: 'EHBO-kist / verbanddoos: inhoud.', en: 'First aid kit: contents.' }
];

// Eenheid-opties per besteld artikel (stuk / doos)
const ORDER_UNITS = ['Piece', 'Box'];

const ORDER_FORM = {
  id: 'bestelling',
  kind: 'bestelling',
  lang: 'en',
  title: 'Material order',
  subtitle: 'Order PPE, clothing, office and packaging materials',
  color: '#2a6f8c',
  docControl: {
    code: 'MLD_BES001',
    naam: 'Hamdaoui Abdelkerim',
    rev: '1-08-2026',
    versie: '1.5',
    beheerder: 'QHSE advisor',
    docTitle: 'Material order'
  },
  meta: [
    { id: 'naam_werknemer', label: 'Employee name (for whom)', type: 'text', required: true },
    { id: 'rol_werknemer', label: 'Employee role', type: 'select', options: ['Engineer', 'Operator', 'Other'], required: true },
    { id: 'rol_andere', label: 'Other role (specify)', type: 'text', required: false, showIf: { id: 'rol_werknemer', value: 'Other' } },
    { id: 'naam_besteller', label: 'Orderer name', type: 'text', required: true },
    { id: 'datum', label: 'Order date', type: 'date', required: true }
  ]
};

if (typeof module !== 'undefined') module.exports = { MELD_FORMS, ORDER_CATALOG, ORDER_NORMS, ORDER_FORM, ORDER_UNITS };
