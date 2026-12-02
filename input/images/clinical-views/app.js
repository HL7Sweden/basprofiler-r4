(() => {
const s = document.currentScript;
if (s && !document.getElementById('cv-css')) {
  const l = document.createElement('link'); l.id = 'cv-css'; l.rel = 'stylesheet'; l.href = s.src.replace(/[^/]*$/, 'app.css');
  document.head.appendChild(l); }
const run = () => {
const DATA = window.CV_DATA;
const MODELS = DATA.models;
const ROOT = document.querySelector('.cv');
const MODE = (ROOT && ROOT.dataset.cv) || 'standalone';
const IG = MODE === 'standalone' ? DATA.meta.igUrl : '';
const TGT = MODE === 'standalone' ? ' target="_blank" rel="noopener"' : '';
// ---------- interface text ----------
// {0}, {1} are filled in by t(); a guide can override or add languages with "strings" in its configuration
const I18N = {
  en: {
    'type.text': 'Text', 'type.coded': 'Coded text (chosen from a list)', 'type.quantity': 'Quantity with unit', 'type.count': 'Count', 'type.decimal': 'Number', 'type.ratio': 'Ratio',
    'type.date': 'Date', 'type.datetime': 'Date and time', 'type.time': 'Time', 'type.period': 'Period (from - to)', 'type.id': 'Identifier', 'type.bool': 'Yes / no',
    'type.link': 'Link to another record', 'type.group': 'Group of elements',
    'bind.required': 'Must be from', 'bind.extensible': 'From this list where it has a fitting code', 'bind.preferred': 'Preferably from', 'bind.example': 'For example from',
    'bind.maximum': 'Never outside', 'bind.minimum': 'Must at least support', 'bind.current': 'New records from', 'bind.ui': 'Offered to users from', 'bind.starter': 'Commonly from',
    'bind.component': 'Partly from', 'bind.also': 'Also from', 'bind.when': 'When {0}, {1}',
    grouping: 'Grouping for readability', mandatory: 'Mandatory', optional: 'Optional', repeats: 'Repeats', mustSupport: 'Must support', mustSupportTitle: 'Systems must be able to send and receive this',
    'view.overview': 'Overview', 'view.data': 'Data', 'view.mindmap': 'Mind map', 'view.form': 'Form preview', 'view.exchange': 'Exchange', views: 'View', models: 'Clinical model',
    keyElements: 'Key elements', keyTitle: 'The elements this profile requires, supports or changes', allElements: 'All elements', allTitle: 'Every element this profile allows',
    elementsShown: 'Elements shown', allViews: 'All clinical views', otherProfiles: 'Other profiles', profile: 'Profile', chooseProfile: 'Choose a profile',
    useCase: 'Use case - combines several profiles', experimental: 'experimental',
    concept: 'Concept', description: 'Description', purpose: 'Purpose', use: 'Use', misuse: 'Misuse', rules: 'Rules', keywords: 'Keywords',
    dataElements: 'data elements', mandatoryCount: 'mandatory', mustSupportCount: 'must support', resource: 'FHIR resource', basedOn: 'Based on', profileVersion: 'Profile (version {0})',
    specification: 'Specification', openIn: 'Open in the {0}', examplesFrom: 'Example values from', publisher: 'Publisher', languages: 'Languages', builtFrom: 'Built from', dataTypes: 'Data types',
    refersTo: 'Refers to', example: 'Example', allowedValues: 'Allowed values', showPaths: 'Show FHIR paths', system: 'System', dataHint: 'Grey bars are groups, purple dashed items link to another record.',
    dataElement: 'Data element',
    zoomIn: 'Zoom in', zoomOut: 'Zoom out', expandAll: 'Expand all', collapseAll: 'Collapse all', element1: '{0} element', elementN: '{0} elements', fhirDefinition: 'FHIR definition',
    open: 'Open', close: 'Close', mindmapOf: 'Mind map of {0}',
    fill: 'Fill with example data', clear: 'Clear example data', formHint: 'mandatory · [min..max] how many times an element may occur', choose: 'Choose...', chooseFrom: 'Choose - {0}',
    codes: '{0} codes', per: 'per', to: 'to', from: 'from', unit: 'unit', number: 'Number', select: 'Select {0}', amount: 'amount', numerator: 'numerator', denominator: 'denominator',
    numeratorUnit: 'numerator unit', denominatorUnit: 'denominator unit',
    steps: 'Steps', refOnly: 'reference only', sentAsLink: 'Sent as a link to the existing {0} record, not copied.', readsFirst: 'Reads first: {0}.', statusAfter: 'Status after this step',
    whatSent: 'What is sent',
    pageTitle: '{0} clinical views', 'status.draft': 'draft', 'status.active': 'active', 'status.retired': 'retired', 'status.unknown': 'unknown',
    intro: 'The data these profiles exchange: an overview, a data table, a mind map and a form preview of each.', built: 'built',
    tab: 'Clinical View', heading: 'Clinical view', profileIntro: 'The elements of this profile as clinicians see them: a data table, a mind map and a form preview.',
    'value.Range': 'Range', 'value.Minimum': 'Minimum', 'value.Maximum': 'Maximum', 'value.Rule': 'Rule', 'value.Fixed': 'Fixed', 'value.Unit': 'Unit'
  },
  sv: {
    'type.text': 'Text', 'type.coded': 'Kodad text (väljs från en lista)', 'type.quantity': 'Mängd med enhet', 'type.count': 'Antal', 'type.decimal': 'Tal', 'type.ratio': 'Kvot',
    'type.date': 'Datum', 'type.datetime': 'Datum och tid', 'type.time': 'Tid', 'type.period': 'Period (från - till)', 'type.id': 'Identifierare', 'type.bool': 'Ja / nej',
    'type.link': 'Länk till en annan post', 'type.group': 'Grupp av element',
    'bind.required': 'Måste vara från', 'bind.extensible': 'Från denna lista när den har en passande kod', 'bind.preferred': 'Helst från', 'bind.example': 'Till exempel från',
    'bind.maximum': 'Aldrig utanför', 'bind.minimum': 'Måste minst stödja', 'bind.current': 'Nya poster från', 'bind.ui': 'Erbjuds användare från', 'bind.starter': 'Vanligen från',
    'bind.component': 'Delvis från', 'bind.also': 'Även från', 'bind.when': 'När {0}, {1}',
    grouping: 'Gruppering för läsbarhet', mandatory: 'Obligatorisk', optional: 'Valfri', repeats: 'Upprepas', mustSupport: 'Måste stödjas', mustSupportTitle: 'System måste kunna skicka och ta emot detta',
    'view.overview': 'Översikt', 'view.data': 'Data', 'view.mindmap': 'Tankekarta', 'view.form': 'Formulär', 'view.exchange': 'Utbyte', views: 'Vy', models: 'Klinisk modell',
    keyElements: 'Nyckelelement', keyTitle: 'De element som profilen kräver, stödjer eller ändrar', allElements: 'Alla element', allTitle: 'Alla element som profilen tillåter',
    elementsShown: 'Visade element', allViews: 'Alla kliniska vyer', otherProfiles: 'Andra profiler', profile: 'Profil', chooseProfile: 'Välj en profil',
    useCase: 'Användningsfall - kombinerar flera profiler', experimental: 'experimentell',
    concept: 'Begrepp', description: 'Beskrivning', purpose: 'Syfte', use: 'Användning', misuse: 'Felaktig användning', rules: 'Regler', keywords: 'Nyckelord',
    dataElements: 'dataelement', mandatoryCount: 'obligatoriska', mustSupportCount: 'måste stödjas', resource: 'FHIR-resurs', basedOn: 'Baserad på', profileVersion: 'Profil (version {0})',
    specification: 'Specifikation', openIn: 'Öppna i {0}', examplesFrom: 'Exempelvärden från', publisher: 'Utgivare', languages: 'Språk', builtFrom: 'Byggd av', dataTypes: 'Datatyper',
    refersTo: 'Refererar till', example: 'Exempel', allowedValues: 'Tillåtna värden', showPaths: 'Visa FHIR-sökvägar', system: 'System', dataHint: 'Grå rader är grupper, lila streckade element länkar till en annan post.',
    dataElement: 'Dataelement',
    zoomIn: 'Zooma in', zoomOut: 'Zooma ut', expandAll: 'Expandera alla', collapseAll: 'Fäll ihop alla', element1: '{0} element', elementN: '{0} element', fhirDefinition: 'FHIR-definition',
    open: 'Öppna', close: 'Stäng', mindmapOf: 'Tankekarta över {0}',
    fill: 'Fyll i med exempeldata', clear: 'Rensa exempeldata', formHint: 'obligatorisk · [min..max] hur många gånger ett element får förekomma', choose: 'Välj...', chooseFrom: 'Välj - {0}',
    codes: '{0} koder', per: 'per', to: 'till', from: 'från', unit: 'enhet', number: 'Nummer', select: 'Välj {0}', amount: 'mängd', numerator: 'täljare', denominator: 'nämnare',
    numeratorUnit: 'täljarens enhet', denominatorUnit: 'nämnarens enhet',
    steps: 'Steg', refOnly: 'endast referens', sentAsLink: 'Skickas som en länk till den befintliga posten ({0}), kopieras inte.', readsFirst: 'Läser först: {0}.', statusAfter: 'Status efter detta steg',
    whatSent: 'Vad som skickas',
    pageTitle: 'Kliniska vyer för {0}', 'status.draft': 'utkast', 'status.active': 'aktiv', 'status.retired': 'utgången', 'status.unknown': 'okänd',
    intro: 'Data som dessa profiler utbyter: en översikt, en datatabell, en tankekarta och ett formulär för var och en.', built: 'byggd',
    tab: 'Klinisk vy', heading: 'Klinisk vy', profileIntro: 'Profilens element så som kliniker ser dem: en datatabell, en tankekarta och ett formulär.',
    'value.Range': 'Intervall', 'value.Minimum': 'Minst', 'value.Maximum': 'Högst', 'value.Rule': 'Regel', 'value.Fixed': 'Fast', 'value.Unit': 'Enhet'
  },
  ru: {
    'type.text': 'Текст', 'type.coded': 'Кодированный текст (выбор из списка)', 'type.quantity': 'Количество с единицей', 'type.count': 'Счётчик', 'type.decimal': 'Число', 'type.ratio': 'Отношение',
    'type.date': 'Дата', 'type.datetime': 'Дата и время', 'type.time': 'Время', 'type.period': 'Период (с - по)', 'type.id': 'Идентификатор', 'type.bool': 'Да / нет',
    'type.link': 'Ссылка на другую запись', 'type.group': 'Группа элементов',
    'bind.required': 'Должно быть из', 'bind.extensible': 'Из этого списка, если в нём есть подходящий код', 'bind.preferred': 'Предпочтительно из', 'bind.example': 'Например, из',
    'bind.maximum': 'Никогда вне', 'bind.minimum': 'Должно поддерживать как минимум', 'bind.current': 'Новые записи из', 'bind.ui': 'Предлагается пользователям из', 'bind.starter': 'Обычно из',
    'bind.component': 'Частично из', 'bind.also': 'Также из', 'bind.when': 'Когда {0}, {1}',
    grouping: 'Группировка для удобства чтения', mandatory: 'Обязательный', optional: 'Необязательный', repeats: 'Повторяется', mustSupport: 'Обязательная поддержка',
    mustSupportTitle: 'Системы должны уметь отправлять и получать этот элемент',
    'view.overview': 'Обзор', 'view.data': 'Данные', 'view.mindmap': 'Ментальная карта', 'view.form': 'Форма', 'view.exchange': 'Обмен', views: 'Представление', models: 'Клиническая модель',
    keyElements: 'Ключевые элементы', keyTitle: 'Элементы, которые профиль требует, поддерживает или изменяет', allElements: 'Все элементы', allTitle: 'Все элементы, которые допускает профиль',
    elementsShown: 'Показанные элементы', allViews: 'Все клинические представления', otherProfiles: 'Другие профили', profile: 'Профиль', chooseProfile: 'Выберите профиль',
    useCase: 'Сценарий использования - объединяет несколько профилей', experimental: 'экспериментальный',
    concept: 'Понятие', description: 'Описание', purpose: 'Назначение', use: 'Применение', misuse: 'Неправильное применение', rules: 'Правила', keywords: 'Ключевые слова',
    dataElements: 'элементов данных', mandatoryCount: 'обязательных', mustSupportCount: 'обязательная поддержка', resource: 'Ресурс FHIR', basedOn: 'Основан на', profileVersion: 'Профиль (версия {0})',
    specification: 'Спецификация', openIn: 'Открыть в: {0}', examplesFrom: 'Примеры значений из', publisher: 'Издатель', languages: 'Языки', builtFrom: 'Состоит из', dataTypes: 'Типы данных',
    refersTo: 'Ссылается на', example: 'Пример', allowedValues: 'Допустимые значения', showPaths: 'Показать пути FHIR', system: 'Система', dataHint: 'Серые полосы - группы, фиолетовые пунктирные элементы ссылаются на другую запись.',
    dataElement: 'Элемент данных',
    zoomIn: 'Увеличить', zoomOut: 'Уменьшить', expandAll: 'Развернуть все', collapseAll: 'Свернуть все', element1: 'Вложенные элементы ({0})', elementN: 'Вложенные элементы ({0})',
    fhirDefinition: 'Определение FHIR', open: 'Открыть', close: 'Закрыть', mindmapOf: 'Ментальная карта: {0}',
    fill: 'Заполнить примером', clear: 'Очистить пример', formHint: 'обязательный · [min..max] сколько раз может встречаться элемент', choose: 'Выберите...', chooseFrom: 'Выберите - {0}',
    codes: 'кодов: {0}', per: 'на', to: 'по', from: 'с', unit: 'единица', number: 'Номер', select: 'Выберите: {0}', amount: 'количество', numerator: 'числитель', denominator: 'знаменатель',
    numeratorUnit: 'единица числителя', denominatorUnit: 'единица знаменателя',
    steps: 'Шаги', refOnly: 'только ссылка', sentAsLink: 'Передаётся как ссылка на существующую запись ({0}), без копирования.', readsFirst: 'Сначала читает: {0}.', statusAfter: 'Статус после этого шага',
    whatSent: 'Что передаётся',
    pageTitle: 'Клинические представления: {0}', 'status.draft': 'черновик', 'status.active': 'активный', 'status.retired': 'выведен из употребления', 'status.unknown': 'неизвестно',
    intro: 'Данные, которыми обмениваются эти профили: обзор, таблица данных, интеллект-карта и форма для каждого.', built: 'сборка',
    tab: 'Клиническое представление', heading: 'Клиническое представление', profileIntro: 'Элементы этого профиля так, как их видят клиницисты: таблица данных, интеллект-карта и форма.',
    'value.Range': 'Диапазон', 'value.Minimum': 'Минимум', 'value.Maximum': 'Максимум', 'value.Rule': 'Правило', 'value.Fixed': 'Фиксировано', 'value.Unit': 'Единица'
  },
  uz: {
    'type.text': 'Matn', 'type.coded': 'Kodlangan matn (ro‘yxatdan tanlanadi)', 'type.quantity': 'Birlikli miqdor', 'type.count': 'Soni', 'type.decimal': 'Raqam', 'type.ratio': 'Nisbat',
    'type.date': 'Sana', 'type.datetime': 'Sana va vaqt', 'type.time': 'Vaqt', 'type.period': 'Davr (dan - gacha)', 'type.id': 'Identifikator', 'type.bool': 'Ha / yo‘q',
    'type.link': 'Boshqa yozuvga havola', 'type.group': 'Elementlar guruhi',
    'bind.required': 'Quyidagidan bo‘lishi shart', 'bind.extensible': 'Mos kod bo‘lsa, ushbu ro‘yxatdan', 'bind.preferred': 'Afzalroq quyidagidan', 'bind.example': 'Masalan, quyidagidan',
    'bind.maximum': 'Hech qachon tashqarisida emas', 'bind.minimum': 'Kamida qo‘llab-quvvatlashi shart', 'bind.current': 'Yangi yozuvlar quyidagidan', 'bind.ui': 'Foydalanuvchilarga taklif qilinadi',
    'bind.starter': 'Odatda quyidagidan', 'bind.component': 'Qisman quyidagidan', 'bind.also': 'Shuningdek quyidagidan', 'bind.when': '{0} bo‘lsa, {1}',
    grouping: 'O‘qish qulayligi uchun guruhlash', mandatory: 'Majburiy', optional: 'Ixtiyoriy', repeats: 'Takrorlanadi', mustSupport: 'Qo‘llab-quvvatlash shart',
    mustSupportTitle: 'Tizimlar buni yubora va qabul qila olishi kerak',
    'view.overview': 'Umumiy ko‘rinish', 'view.data': 'Ma’lumotlar', 'view.mindmap': 'Aqliy xarita', 'view.form': 'Shakl', 'view.exchange': 'Almashinuv', views: 'Ko‘rinish', models: 'Klinik model',
    keyElements: 'Asosiy elementlar', keyTitle: 'Ushbu profil talab qiladigan, qo‘llab-quvvatlaydigan yoki o‘zgartiradigan elementlar', allElements: 'Barcha elementlar',
    allTitle: 'Ushbu profil ruxsat beradigan barcha elementlar', elementsShown: 'Ko‘rsatilgan elementlar', allViews: 'Barcha klinik ko‘rinishlar', otherProfiles: 'Boshqa profillar',
    profile: 'Profil', chooseProfile: 'Profilni tanlang', useCase: 'Foydalanish holati - bir nechta profilni birlashtiradi', experimental: 'tajribaviy',
    concept: 'Tushuncha', description: 'Tavsif', purpose: 'Maqsad', use: 'Qo‘llanilishi', misuse: 'Noto‘g‘ri qo‘llanilishi', rules: 'Qoidalar', keywords: 'Kalit so‘zlar',
    dataElements: 'ma’lumot elementi', mandatoryCount: 'majburiy', mustSupportCount: 'qo‘llab-quvvatlash shart', resource: 'FHIR resursi', basedOn: 'Asosi', profileVersion: 'Profil (versiya {0})',
    specification: 'Spetsifikatsiya', openIn: '{0} da ochish', examplesFrom: 'Namuna qiymatlar manbai', publisher: 'Nashr etuvchi', languages: 'Tillar', builtFrom: 'Tarkibi', dataTypes: 'Ma’lumot turlari',
    refersTo: 'Havola', example: 'Namuna', allowedValues: 'Ruxsat etilgan qiymatlar', showPaths: 'FHIR yo‘llarini ko‘rsatish', system: 'Tizim',
    dataHint: 'Kulrang qatorlar - guruhlar, binafsha uzuq chiziqli elementlar boshqa yozuvga havola qiladi.', dataElement: 'Ma’lumot elementi',
    zoomIn: 'Kattalashtirish', zoomOut: 'Kichiklashtirish', expandAll: 'Hammasini yoyish', collapseAll: 'Hammasini yig‘ish', element1: '{0} ta element', elementN: '{0} ta element',
    fhirDefinition: 'FHIR ta’rifi', open: 'Ochish', close: 'Yopish', mindmapOf: '{0} aqliy xaritasi',
    fill: 'Namuna ma’lumotlar bilan to‘ldirish', clear: 'Namuna ma’lumotlarni tozalash', formHint: 'majburiy · [min..max] element necha marta uchrashi mumkin', choose: 'Tanlang...',
    chooseFrom: 'Tanlang - {0}', codes: '{0} ta kod', per: 'ga', to: 'gacha', from: 'dan', unit: 'birlik', number: 'Raqam', select: '{0} ni tanlang', amount: 'miqdor', numerator: 'surat',
    denominator: 'maxraj', numeratorUnit: 'surat birligi', denominatorUnit: 'maxraj birligi',
    steps: 'Bosqichlar', refOnly: 'faqat havola', sentAsLink: 'Mavjud yozuvga ({0}) havola sifatida yuboriladi, nusxalanmaydi.', readsFirst: 'Avval o‘qiydi: {0}.',
    statusAfter: 'Ushbu bosqichdan keyingi holat', whatSent: 'Nima yuboriladi',
    pageTitle: '{0}: klinik ko‘rinishlar', 'status.draft': 'qoralama', 'status.active': 'faol', 'status.retired': 'bekor qilingan', 'status.unknown': 'noma’lum',
    intro: 'Ushbu profillar almashadigan ma’lumotlar: har biri uchun umumiy ko‘rinish, ma’lumotlar jadvali, aqliy xarita va shakl.', built: 'yig‘ilgan',
    tab: 'Klinik ko‘rinish', heading: 'Klinik ko‘rinish', profileIntro: 'Ushbu profil elementlari klinitsistlar ko‘rganidek: ma’lumotlar jadvali, aqliy xarita va shakl.',
    'value.Range': 'Oraliq', 'value.Minimum': 'Kamida', 'value.Maximum': 'Ko‘pi bilan', 'value.Rule': 'Qoida', 'value.Fixed': 'Belgilangan', 'value.Unit': 'Birlik'
  }
};
const LANG = String(DATA.meta.lang || document.documentElement.lang || 'en');
const STR = Object.assign({}, I18N.en, ...[LANG.split('-')[0], LANG].map(l => Object.assign({}, I18N[l], (DATA.meta.strings || {})[l])));
const t = (k, ...a) => (STR[k] ?? k).replace(/\{(\d)\}/g, (_, i) => a[i] ?? '');
// generated values start with an English word the app also reads, so they are translated only for display
const val = x => String(x).replace(/^(Range|Minimum|Maximum|Rule|Fixed|Unit): /, (_, w) => t('value.' + w) + ': ');
const TYPES = Object.fromEntries(Object.entries({'text': 'T', 'coded': '≡', 'quantity': 'Q', 'count': '#', 'decimal': '#', 'ratio': '½', 'date': 'D', 'datetime': 'DT', 'time': '⏲', 'period': '↔', 'id': 'ID', 'bool': '✓', 'link': '→', 'group': '▤'}).map(([k, v]) => [k, [v, t('type.' + k)]]));

// ---------- helpers ----------
const dateInput = (id, v, label, time) => {
  const lab = label ? ` aria-label="${esc(label)}"` : '';
  if (time === false && /^\d{4}-\d\d-\d\d[T ]/.test(v)) v = v.slice(0, 10);
  if (!v && time) return `<input id="${id}" type="datetime-local"${lab}>`;
  if (!v || /^\d{4}-\d\d-\d\d$/.test(v)) return `<input id="${id}" type="date" value="${esc(v || '')}"${lab}>`;
  if (/^\d{4}-\d\d-\d\d[T ]\d\d:\d\d/.test(v)) return `<input id="${id}" type="datetime-local" value="${esc(v.slice(0, 16).replace(' ', 'T'))}"${lab}>`;
  return `<input id="${id}" type="text" class="unit" placeholder="yyyy-mm-dd" value="${esc(v)}"${lab}>`;
};
const bindingLead = v => {
  const lead = t(STRENGTH.includes(v.strength) || ADDITIONAL.includes(v.strength) ? 'bind.' + v.strength : 'bind.also');
  const low = lead.charAt(0).toLowerCase() + lead.slice(1);
  return v.when ? t('bind.when', v.when, low) : v.on ? `${v.on} ${low}` : lead;
};
const ADDITIONAL = ['maximum', 'minimum', 'current', 'ui', 'starter', 'component'];
const vsLink = v => v.page ? `<a href="${href(IG + v.page)}"${TGT}>${esc(v.title)}</a>` : v.href ? `<a href="${href(v.href)}" target="_blank" rel="noopener">${esc(v.title)}</a>` : esc(v.title);
const STRENGTH = ['required', 'extensible', 'preferred', 'example'];
const cap = s => s ? s[0].toUpperCase() + s.slice(1) : '';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// links come from the guide and its dependency packages: only web, mail and relative ones are followed
const href = u => { u = String(u ?? ''); return esc(/^[a-z][a-z0-9+.-]*:/i.test(u.replace(/[\x00-\x20]/g, '')) && !/^(https?|mailto):/i.test(u.trim()) ? '#' : u); };
const icon = t => `<span class="ti ${t}" title="${esc(TYPES[t][1])}" aria-label="${esc(TYPES[t][1])}">${TYPES[t][0]}</span>`;
function occ(card) {
  if (!card) return { mand: false, rep: false };
  const [min, max] = card.split('..');
  return { mand: min !== '0', rep: max === '*' || +max > 1 };
}
function tags(n, withRef = true) {
  if (!n.card) return `<span class="chip opt">${t('grouping')}</span>`;
  const o = occ(n.card);
  let h = o.mand ? `<span class="chip mand">${t('mandatory')}</span>` : `<span class="chip opt">${t('optional')}</span>`;
  if (o.rep) h += `<span class="chip rep">${t('repeats')}</span>`;
  if (n.ms) h += `<span class="chip ms" title="${esc(t('mustSupportTitle'))}">${t('mustSupport')}</span>`;
  if (withRef && n.type === 'link') h += `<span class="chip ref">${esc(n.target)}</span>`;
  return h;
}
function walk(n, fn, depth = 0, parent = null) { fn(n, depth, parent); (n.children || []).forEach(c => walk(c, fn, depth + 1, n)); }

let state = { model: (ROOT && ROOT.dataset.cvModel) || MODELS[0].id, view: MODE === 'profile' ? 'data' : 'overview', paths: false, all: false, example: false, step: 0 };
try { const s = JSON.parse(localStorage.getItem('clinical-views') || '{}'); if (typeof s.paths === 'boolean') state.paths = s.paths; if (typeof s.all === 'boolean') state.all = s.all; } catch (e) {}
function save() { try { localStorage.setItem('clinical-views', JSON.stringify({ paths: state.paths, all: state.all })); } catch (e) {} }
// the key elements, or every element of the profile
const tree = m => state.all && m.all ? m.all : m.root;
const SCOPED = ['data', 'mindmap', 'form'];

const VIEWS = Object.fromEntries(MODELS.map(m => [m.id, [...(MODE === 'profile' ? [] : ['overview']), 'data', 'mindmap', 'form', ...(m.steps ? ['exchange'] : [])]]));

function readHash() {
  if (MODE === 'profile') return;
  let h = location.hash.slice(1);
  try { if (MODELS.some(x => x.id === decodeURIComponent(h))) h += '-overview'; } catch (e) { return; }
  const i = h.lastIndexOf('-');
  let m = i < 0 ? h : h.slice(0, i), v = i < 0 ? '' : h.slice(i + 1);
  try { m = decodeURIComponent(m); } catch (e) { return; }
  if (MODELS.some(x => x.id === m)) state.model = m;
  if (v && VIEWS[state.model].includes(v)) state.view = v; else if (m) state.view = VIEWS[state.model][0];
}
function writeHash() { if (MODE === 'profile') return; const h = '#' + encodeURIComponent(state.model) + '-' + state.view; if (location.hash !== h) history.replaceState(null, '', h); }

// ---------- render shell ----------
function render() {
  const m = MODELS.find(x => x.id === state.model);
  const tabs = MODELS.filter(x => x.featured), rest = MODELS.filter(x => !x.featured);
  const byType = {}; rest.forEach(x => (byType[x.sub] = byType[x.sub] || []).push(x));
  document.getElementById('models').innerHTML = tabs.map(x =>
    `<button role="tab" id="tab-${esc(x.id)}" aria-selected="${x.id === m.id}" data-model="${esc(x.id)}">${esc(x.title)} <small>${esc(x.sub)}</small></button>`).join('') +
    (rest.length ? `<label class="pick${m.featured ? '' : ' on'}"><span>${t(tabs.length ? 'otherProfiles' : 'profile')}</span><select id="pick" aria-label="${esc(t('profile'))}">
      ${m.featured ? `<option value="">${esc(t('chooseProfile'))}</option>` : ''}
      ${Object.keys(byType).sort().map(t => `<optgroup label="${esc(t)}">${byType[t].map(x =>
        `<option value="${esc(x.id)}"${x.id === m.id ? ' selected' : ''}>${esc(x.title)}</option>`).join('')}</optgroup>`).join('')}
    </select></label>` : '');
  const kind = esc(t(m.kind === 'use-case' ? 'useCase' : 'profile'));
  document.getElementById('titlebar').innerHTML =
    `<h2><span class="ti group" style="width:26px;height:22px;font-size:12px">${esc(m.icon)}</span>${esc(m.title)}</h2>
     <span class="meta">${kind} · ${esc(m.resource)}</span>
     <span class="status">${esc(cap(STR['status.' + m.status] ?? m.status))}${m.experimental ? ' · ' + esc(t('experimental')) : ''}</span>`;
  document.getElementById('views').innerHTML = VIEWS[m.id].map(v =>
    `<button role="tab" aria-selected="${v === state.view}" data-view="${v}">${esc(t('view.' + v))}</button>`).join('') +
    (m.all && SCOPED.includes(state.view) ? `<span class="scope" role="group" aria-label="${esc(t('elementsShown'))}">
      <button data-scope="key" aria-pressed="${!state.all}" title="${esc(t('keyTitle'))}">${esc(t('keyElements'))}</button>
      <button data-scope="all" aria-pressed="${state.all}" title="${esc(t('allTitle'))}">${esc(t('allElements'))}</button></span>` : '') +
    (MODE === 'profile' && ROOT.dataset.cvAll ? `<a class="all" href="${href(ROOT.dataset.cvAll)}#${encodeURIComponent(m.id)}">${esc(t('allViews'))}</a>` : '');
  const pane = document.getElementById('pane');
  ({ overview: renderOverview, data: renderData, mindmap: renderMindmap, form: renderForm, exchange: renderExchange })[state.view](pane, m);
  writeHash();
}

document.getElementById('models').addEventListener('click', e => {
  const b = e.target.closest('button[data-model]'); if (!b) return;
  state.model = b.dataset.model; if (!VIEWS[state.model].includes(state.view)) state.view = VIEWS[state.model][0]; render();
});
document.getElementById('models').addEventListener('change', e => {
  if (e.target.id !== 'pick' || !e.target.value) return;
  state.model = e.target.value; if (!VIEWS[state.model].includes(state.view)) state.view = VIEWS[state.model][0]; render();
});
document.getElementById('views').addEventListener('click', e => {
  const s = e.target.closest('button[data-scope]');
  if (s) { state.all = s.dataset.scope === 'all'; save(); render(); return; }
  const b = e.target.closest('button[data-view]'); if (!b) return;
  state.view = b.dataset.view; render();
});
if (MODE !== 'profile') window.addEventListener('hashchange', () => { readHash(); render(); });

// ---------- overview ----------
function renderOverview(pane, m) {
  let total = 0, mand = 0, ms = 0;
  // an element is mandatory only when every element above it is too; a required group with no such part counts once
  const count = (n, req) => (n.children || []).reduce((any, c) => {
    const r = req && (!c.card || occ(c.card).mand), before = mand;
    if (!c.children || c.type === 'link') { total++; if (r && c.card) mand++; if (c.ms) ms++; }
    if (c.children && !count(c, r) && r && c.card && c.type !== 'link') mand++;
    return any || mand > before;
  }, false);
  count(m.root, true);
  const usesBlock = m.uses ? `<div><h3>${t('builtFrom')}</h3><div class="uses v">${m.uses.map(([t, p]) => `<a href="${href(IG + p)}"${TGT}>${icon('link')} ${esc(t)}</a>`).join('')}</div></div>` : '';
  pane.innerHTML = `<div class="ov">
    <dl>
      ${m.concept ? `<dt>${t('concept')}</dt><dd><p><b>${esc(m.concept)}</b></p></dd>` : ''}
      ${m.description ? `<dt>${t('description')}</dt><dd><p>${esc(m.description)}</p></dd>` : ''}
      ${m.purpose ? `<dt>${t('purpose')}</dt><dd><p>${esc(m.purpose)}</p></dd>` : ''}
      ${m.use && m.use.length ? `<dt>${t('use')}</dt><dd>${m.use.map(p => `<p>${esc(p)}</p>`).join('')}</dd>` : ''}
      ${m.misuse && m.misuse.length ? `<dt>${t('misuse')}</dt><dd>${m.misuse.map(p => `<p>${esc(p)}</p>`).join('')}</dd>` : ''}
      ${m.rules && m.rules.length ? `<dt>${t('rules')}</dt><dd>${m.rules.map(r => `<p>${esc(r)}</p>`).join('')}</dd>` : ''}
      ${m.keywords && m.keywords.length ? `<dt>${t('keywords')}</dt><dd><div class="kw">${m.keywords.map(k => `<span>${esc(k)}</span>`).join('')}</div></dd>` : ''}
    </dl>
    <aside class="side">
      <div class="counts"><div><b>${total}</b><span>${t('dataElements')}</span></div><div><b>${mand}</b><span>${t('mandatoryCount')}</span></div><div><b>${ms}</b><span>${t('mustSupportCount')}</span></div></div>
      <div><h3>${t('resource')}</h3><div class="v">${esc(m.resource)}</div></div>
      ${m.base ? `<div><h3>${t('basedOn')}</h3><div class="v">${m.base.href ? `<a href="${href(m.base.href)}" target="_blank" rel="noopener">${esc(m.base.title)}</a>` : esc(m.base.title)}</div></div>` : ''}
      <div><h3>${esc(t('profileVersion', m.version))}</h3><div class="v"><code>${esc(m.profile)}</code></div></div>
      <div><h3>${t('specification')}</h3><div class="v"><a href="${href(IG + m.igPage)}"${TGT}>${esc(t('openIn', DATA.meta.guideName))}</a></div></div>
      ${m.example ? `<div><h3>${t('examplesFrom')}</h3><div class="v">${(m.examples || [[m.example, m.examplePage]]).map(([r, pg]) => pg ? `<a href="${href(IG + pg + '.html')}"${TGT}>${esc(r)}</a>` : esc(r)).join('<br>')}</div></div>` : ''}
      <div><h3>${t('publisher')}</h3><div class="v">${esc(m.publisher)}</div></div>
      ${DATA.meta.languages.length ? `<div><h3>${t('languages')}</h3><div class="v">${esc(DATA.meta.languages.join(', '))}</div></div>` : ''}
      ${usesBlock}
      <div><h3>${t('dataTypes')}</h3><div class="legend">${Object.keys(TYPES).map(t => `<div>${icon(t)} ${esc(TYPES[t][1])}</div>`).join('')}</div></div>
    </aside>
  </div>`;
}

// ---------- data table ----------
function consHtml(n) {
  let h = '';
  if (n.values && n.values.length) h += `<ul>${n.values.map(v => `<li>${esc(val(v))}</li>`).join('')}</ul>`;
  if (n.target) h += `<div>${t('refersTo')}: ${esc(n.target)}</div>`;
  if (n.vs) [n.vs, ...(n.vs.also || [])].forEach(v => { h += `<div>${esc(bindingLead(v))}: ${vsLink(v)}${v.note ? ` (${esc(v.note)})` : ''}</div>`; });
  if (n.ex) h += `<div class="ex">${t('example')}: <b>${esc(n.ex)}</b></div>`;
  return h;
}
function renderData(pane, m) {
  let rows = '';
  const r = tree(m);
  walk(r, (n, d) => {
    if (n === r) return;
    const path = state.paths ? `${n.path ? `<div class="path">${esc(n.path)}</div>` : ''}${n.system ? `<div class="path">${t('system')}: ${esc(n.system)}</div>` : ''}` : '';
    if (n.type === 'group' || (n.type === 'link' && n.children)) {
      rows += `<tr class="grp d${d > 1 ? 1 : 0}"><td colspan="3" style="padding-left:${12 + (d - 1) * 22}px">
        <div class="el"><div class="nm">${icon(n.type)}<span class="gname">${esc(n.label)}</span> <span style="font-weight:400">${tags(n)}</span></div>
        ${n.desc ? `<div class="typ" style="font-size:13px">${esc(n.desc)}</div>` : ''}${n.values ? `<div class="typ" style="font-size:13px">${n.values.map(x => esc(val(x))).join(' · ')}</div>` : ''}${n.vs ? [n.vs, ...(n.vs.also || [])].map(v => `<div class="typ" style="font-size:13px">${esc(bindingLead(v))}: ${vsLink(v)}</div>`).join('') : ''}${path}</div></td></tr>`;
      return;
    }
    rows += `<tr><td style="padding-left:${12 + (d - 1) * 22}px"><div class="el">
        <div class="nm">${icon(n.type)}${esc(n.label)}</div>
        <div class="typ">${esc(TYPES[n.type][1])}${n.typeText ? ` (${esc(n.typeText)})` : ''}</div>
        <div class="tags">${tags(n)}</div>${path}</div></td>
      <td><div class="desc">${esc(n.desc || '')}</div></td>
      <td><div class="cons">${consHtml(n)}</div></td></tr>`;
  });
  pane.innerHTML = `<div class="toolbar">
      <label><input type="checkbox" id="opt-paths" ${state.paths ? 'checked' : ''}> ${t('showPaths')}</label>
      <span class="sp"></span><span>${t('dataHint')}</span></div>
    <div class="tbl-wrap"><table class="data"><thead><tr><th style="width:32%">${t('dataElement')}</th><th>${t('description')}</th><th style="width:28%">${t('allowedValues')}</th></tr></thead><tbody>${rows}</tbody></table></div>`;
  pane.querySelector('#opt-paths').onchange = e => { state.paths = e.target.checked; save(); renderData(pane, m); };
}

// ---------- mind map ----------
const mmCollapsed = {};
MODELS.forEach(m => [m.root, m.all].forEach(r => r && walk(r, n => { if (n.collapsed) mmCollapsed[n.uid] = true; })));
const mmZoomBy = {}; let mmZoom = 1, mmSel = null;
const measureCtx = document.createElement('canvas').getContext('2d');
function textW(s, font) { measureCtx.font = font; return measureCtx.measureText(s).width; }

function renderMindmap(pane, m) {
  pane.innerHTML = `<div class="mm-tools">
      <button class="tbtn" id="mm-out" aria-label="${esc(t('zoomOut'))}">−</button>
      <button class="tbtn" id="mm-in" aria-label="${esc(t('zoomIn'))}">+</button>
      <button class="tbtn" id="mm-exp">${t('expandAll')}</button>
      <button class="tbtn" id="mm-col">${t('collapseAll')}</button></div>
    <div class="mm-box" id="mm-box"></div>
    <div class="mm-detail" id="mm-detail" hidden></div>`;
  const draw = () => drawMindmap(pane.querySelector('#mm-box'), m, pane.querySelector('#mm-detail'));
  const zk = tree(m).uid;
  const zoomTo = z => { mmZoomBy[zk] = mmZoom = Math.max(.4, Math.min(1.8, z)); draw(); };
  pane.querySelector('#mm-in').onclick = () => zoomTo(mmZoom + .15);
  pane.querySelector('#mm-out').onclick = () => zoomTo(mmZoom - .15);
  pane.querySelector('#mm-exp').onclick = () => { walk(tree(m), n => { delete mmCollapsed[n.uid]; }); draw(); };
  pane.querySelector('#mm-col').onclick = () => { tree(m).children.forEach(c => { if (c.children) mmCollapsed[c.uid] = true; }); draw(); };
  const box = pane.querySelector('#mm-box');
  let drag = null, dragged = false;
  box.addEventListener('pointerdown', e => {
    if (e.pointerType === 'touch' || e.button !== 0 || !box.classList.contains('pan') || e.target.closest('[data-tog]')) return;
    drag = { x: e.clientX, y: e.clientY, l: box.scrollLeft, t: box.scrollTop }; dragged = false;
  });
  box.addEventListener('pointermove', e => {
    if (!drag) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!dragged && Math.hypot(dx, dy) < 4) return;
    if (!dragged) { dragged = true; box.setPointerCapture(e.pointerId); box.classList.add('panning'); }
    box.scrollLeft = drag.l - dx; box.scrollTop = drag.t - dy;
  });
  const stop = () => { drag = null; box.classList.remove('panning'); };
  box.addEventListener('pointerup', stop);
  box.addEventListener('pointercancel', stop);
  ['dragstart', 'selectstart'].forEach(t => box.addEventListener(t, e => { if (drag) e.preventDefault(); }));
  box.addEventListener('click', e => { if (dragged) { dragged = false; e.stopPropagation(); } }, true);
  mmZoom = mmZoomBy[zk] ?? 1;
  const size = draw();
  if (mmZoomBy[zk] === undefined) zoomTo(Math.min(1, (box.clientWidth - 4) / size.W, (box.clientHeight - 4) / size.Ht));
  requestAnimationFrame(() => { box.scrollLeft = (box.scrollWidth - box.clientWidth) / 2; box.scrollTop = (box.scrollHeight - box.clientHeight) / 2; });
  if (mmSel) showDetail(pane.querySelector('#mm-detail'), findNode(m, mmSel));
}
function findNode(m, uid) { let r = null; walk(tree(m), n => { if (n.uid === uid) r = n; }); return r; }

function drawMindmap(box, m, detail) {
  const top = tree(m);
  const ROW = 34, H = 26, GAPX = 46, PAD = 30;
  const FONT = '500 13px "IBM Plex Sans", system-ui, sans-serif', FONTB = '600 13px "IBM Plex Sans", system-ui, sans-serif';
  const vis = n => n.children && n.children.length && !mmCollapsed[n.uid] ? n.children : [];
  const leaves = n => { const c = vis(n); return c.length ? c.reduce((a, x) => a + leaves(x), 0) : 1; };
  const nodeW = n => Math.ceil(textW(n.label, n.type === 'group' ? FONTB : FONT)) + 24 + (n.type === 'group' ? 0 : 26) + (n.children ? 0 : 0);

  const tops = top.children;
  const total = tops.reduce((a, c) => a + leaves(c), 0);
  const right = [], left = [];
  let acc = 0;
  tops.forEach(c => { const k = leaves(c); (acc + k / 2 <= total / 2 ? right : left).push(c); if (right.includes(c)) acc += k; });

  const placed = [];
  function layoutSide(list, dir) {
    const colW = [];
    const depthW = (n, d) => { colW[d] = Math.max(colW[d] || 0, nodeW(n)); vis(n).forEach(c => depthW(c, d + 1)); };
    list.forEach(n => depthW(n, 0));
    let row = 0;
    const items = [];
    const place = (n, d, parent) => {
      const c = vis(n);
      let y;
      if (c.length) { const ys = c.map(x => place(x, d + 1, n)); y = (ys[0] + ys[ys.length - 1]) / 2; }
      else { y = row * ROW; row++; }
      items.push({ n, d, y, parent });
      return y;
    };
    list.forEach(n => place(n, 0, top));
    const off = (row - 1) * ROW / 2;
    const colX = [];
    let x = 0;
    colW.forEach((w, d) => { colX[d] = x; x += w + GAPX; });
    items.forEach(it => {
      it.y -= off; it.w = nodeW(it.n);
      it.x = colX[it.d]; it.dir = dir; it.colW = colW[it.d];
    });
    return { items, width: x - GAPX, rows: row };
  }
  const rootW = Math.ceil(textW(top.label, '600 17px "IBM Plex Sans", system-ui, sans-serif')) + 48, rootH = 44;
  const R = layoutSide(right, 1), Lf = layoutSide(left, -1);
  const gap0 = 70;
  const halfH = Math.max(R.rows, Lf.rows, 2) * ROW / 2 + PAD;
  const leftExt = Lf.items.length ? Lf.width + gap0 : 0;
  const rightExt = R.items.length ? R.width + gap0 : 0;
  const cx = PAD + leftExt + rootW / 2, cy = halfH;
  const W = cx + rootW / 2 + rightExt + PAD, Ht = halfH * 2;

  const pos = new Map();
  pos.set(top, { x: cx - rootW / 2, y: cy - rootH / 2, w: rootW, h: rootH, cx, cy });
  for (const it of R.items) { const x = cx + rootW / 2 + gap0 + it.x; pos.set(it.n, { x, y: cy + it.y - H / 2, w: it.w, h: H, cy: cy + it.y, dir: 1 }); }
  for (const it of Lf.items) { const x = cx - rootW / 2 - gap0 - it.x - it.w; pos.set(it.n, { x, y: cy + it.y - H / 2, w: it.w, h: H, cy: cy + it.y, dir: -1 }); }

  let edges = '', nodes = '';
  const all = [...R.items, ...Lf.items];
  for (const it of all) {
    const p = pos.get(it.parent), c = pos.get(it.n), dir = c.dir;
    const isRoot = it.parent === top;
    let sx = dir > 0 ? p.x + p.w : p.x;
    if (!isRoot && it.parent.children) sx += dir * 14;
    const sy = isRoot ? p.cy : p.cy;
    const ex = dir > 0 ? c.x : c.x + c.w, ey = c.cy;
    const mx = (sx + ex) / 2;
    edges += `<path class="mm-edge" d="M${sx},${sy} C${mx},${sy} ${mx},${ey} ${ex},${ey}"/>`;
  }
  const nodeSvg = (n, p) => {
    const cls = n === top ? 'root' : n.type === 'group' ? 'group' : n.type === 'link' ? 'link' : 'leaf';
    const sel = mmSel === n.uid ? ' sel' : '';
    if (n === top) return `<g class="mm-node root${sel}" data-uid="${esc(n.uid)}"><rect class="box" x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h}" rx="${p.h / 2}"/><text x="${p.cx}" y="${p.cy + 6}" text-anchor="middle">${esc(n.label)}</text></g>`;
    let g = `<g class="mm-node ${cls}${sel}" data-uid="${esc(n.uid)}" tabindex="0" role="button" aria-label="${esc(n.label)}"><title>${esc(n.label)} - ${esc(TYPES[n.type][1])}${n.card ? ', ' + esc(n.card) : ''}</title>`;
    g += `<rect class="box" x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h}" rx="4"/>`;
    let tx = p.x + 12;
    if (n.type !== 'group') {
      const col = getComputedStyle(ROOT || document.documentElement).getPropertyValue(`--${n.type === 'link' ? 'link' : 't-' + ({ count: 'qty', decimal: 'qty', ratio: 'qty', quantity: 'qty', datetime: 'date', time: 'date', period: 'date' }[n.type] || n.type)}`);
      g += `<g class="ico" style="color:${col.trim()}"><rect x="${p.x + 8}" y="${p.y + 5}" width="20" height="16" rx="3" ${n.type === 'link' ? 'stroke-dasharray="3 2"' : ''}/><text x="${p.x + 18}" y="${p.y + 17}" text-anchor="middle">${esc(TYPES[n.type][0])}</text></g>`;
      tx = p.x + 34;
    }
    g += `<text class="lbl" x="${tx}" y="${p.y + 18}">${esc(n.label)}</text>`;
    if (occ(n.card).mand) g += `<circle class="mand-dot" cx="${p.x + p.w - 6}" cy="${p.y + 6}" r="3"><title>${esc(t('mandatory'))}</title></circle>`;
    g += `</g>`;
    if (n.children && n.children.length) {
      const tx2 = p.dir > 0 ? p.x + p.w + 8 : p.x - 8;
      g += `<g class="mm-tog" data-tog="${esc(n.uid)}" style="cursor:pointer" role="button" tabindex="0" aria-label="${esc(t(mmCollapsed[n.uid] ? 'open' : 'close'))} ${esc(n.label)}"><circle cx="${tx2}" cy="${p.cy}" r="7"/><text x="${tx2}" y="${p.cy + 4}" text-anchor="middle">${mmCollapsed[n.uid] ? '+' : '−'}</text></g>`;
    }
    return g;
  };
  nodes += nodeSvg(top, pos.get(top));
  for (const it of all) nodes += nodeSvg(it.n, pos.get(it.n));

  box.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="${W * mmZoom}" height="${Ht * mmZoom}" viewBox="0 0 ${W} ${Ht}" role="img" aria-label="${esc(t('mindmapOf', m.title))}">${edges}${nodes}</svg>`;
  const svg = box.querySelector('svg');
  const act = e => {
    const t = e.target.closest('[data-tog]');
    if (t) { const id = t.dataset.tog; mmCollapsed[id] ? delete mmCollapsed[id] : (mmCollapsed[id] = true); drawMindmap(box, m, detail); box.querySelector(`[data-tog="${id}"]`)?.focus({ preventScroll: true }); return; }
    const g = e.target.closest('.mm-node');
    if (g) { mmSel = g.dataset.uid; svg.querySelector('.mm-node.sel')?.classList.remove('sel'); g.classList.add('sel'); showDetail(detail, findNode(m, mmSel)); }
  };
  svg.addEventListener('click', act);
  box.classList.toggle('pan', box.scrollWidth > box.clientWidth + 1 || box.scrollHeight > box.clientHeight + 1);
  svg.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); act(e); } });
  return { W, Ht };
}
function showDetail(el, n) {
  if (!n) return;
  el.hidden = false;
  const kids = n.children ? `<p class="muted">${esc(t(n.children.length > 1 ? 'elementN' : 'element1', n.children.length))}: ${n.children.map(c => esc(c.label)).join(', ')}</p>` : '';
  el.innerHTML = `<div class="hd">${icon(n.type)} ${esc(n.label)} ${tags(n)}</div>
    ${n.desc ? `<p>${esc(n.desc)}</p>` : ''}
    ${n.values ? `<p class="muted">${t('allowedValues')}: ${n.values.map(x => esc(val(x))).join(' · ')}</p>` : ''}
    ${n.vs ? [n.vs, ...(n.vs.also || [])].map(v => `<p class="muted">${esc(bindingLead(v))}: ${vsLink(v)}${v.note ? ` (${esc(v.note)})` : ''}</p>`).join('') : ''}
    ${n.target ? `<p class="muted">${t('refersTo')}: ${esc(n.target)}</p>` : ''}
    ${n.def ? `<p class="muted">${t('fhirDefinition')}: ${esc(n.def)}</p>` : ''}
    ${n.ex ? `<p class="muted">${t('example')}: <b style="color:var(--ink);font-weight:500">${esc(n.ex)}</b></p>` : ''}
    ${kids}
    ${n.system ? `<p class="muted" style="font-family:var(--mono);font-size:12px">${t('system')}: ${esc(n.system)}</p>` : ''}
    ${n.path ? `<p class="muted" style="font-family:var(--mono);font-size:12px">${esc(n.path)}</p>` : ''}`;
}

// ---------- form preview ----------
const formClosed = {};
function control(n, v, id) {
  switch (n.type) {
    case 'coded': {
      const opts = n.options || [];
      const hasV = v && !opts.includes(v);
      const listNote = n.vs && (!opts.length || n.more) ? `${n.vs.title}${n.vs.total ? ` (${t('codes', n.vs.total)})` : ''}` : '';
      return `<select id="${id}"><option value="">${esc(listNote ? t('chooseFrom', listNote) : t('choose'))}</option>${hasV ? `<option selected>${esc(v)}</option>` : ''}${opts.map(o => `<option ${o === v ? 'selected' : ''}${n.scores?.[o] != null ? ` value="${esc(o)}"` : ''}>${esc(n.scores?.[o] != null ? `${o} (${n.scores[o]})` : o)}</option>`).join('')}</select>`;
    }
    case 'date': return dateInput(id, /^\d{4}-\d\d-\d\d/.test(v) ? v.slice(0, 10) : v);
    case 'datetime': return dateInput(id, v, '', true);
    case 'time': return `<input id="${id}" type="text" class="unit" placeholder="hh:mm" value="${esc(v.slice(0, 5))}">`;
    case 'bool': return `<input id="${id}" type="checkbox" ${v === 'true' ? 'checked' : ''}>`;
    case 'count': return `<input id="${id}" type="number" class="num" min="${n.range?.[0] ?? 0}"${n.range?.[1] != null ? ` max="${n.range[1]}"` : ''} value="${esc(v)}">`;
    case 'decimal': return `<input id="${id}" type="number" class="num" step="any"${n.range?.[0] != null ? ` min="${n.range[0]}"` : ''}${n.range?.[1] != null ? ` max="${n.range[1]}"` : ''} value="${esc(v)}">`;
    case 'quantity': { const [a, ...b] = v.split(' '); return `<input id="${id}" type="text" class="num" inputmode="decimal" value="${esc(a || '')}" aria-label="${esc(n.label)} ${esc(t('amount'))}"><input id="${id}-u" type="text" class="unit" placeholder="${esc(t('unit'))}" value="${esc(b.join(' '))}" aria-label="${esc(n.label)} ${esc(t('unit'))}">`; }
    case 'ratio': { const cut = v.lastIndexOf(' / '), halves = cut >= 0 ? [v.slice(0, cut), v.slice(cut + 3)] : [v.split('/')[0], v.split('/').slice(1).join('/')], side = h => (h || '').trim().match(/^(\S+)(?:\s+(.+))?$/) || []; const [a, b] = halves.map(side); return `<input id="${id}" class="num" value="${esc(a[1] || '')}" aria-label="${esc(n.label)} ${esc(t('numerator'))}"><input id="${id}-a" class="unit" placeholder="${esc(t('unit'))}" value="${esc(a[2] || '')}" aria-label="${esc(n.label)} ${esc(t('numeratorUnit'))}"><span class="sep">${esc(t('per'))}</span><input id="${id}-b" class="num" value="${esc(b[1] || '')}" aria-label="${esc(n.label)} ${esc(t('denominator'))}"><input id="${id}-c" class="unit" placeholder="${esc(t('unit'))}" value="${esc(b[2] || '')}" aria-label="${esc(n.label)} ${esc(t('denominatorUnit'))}">`; }
    case 'period': { const p = v.split(', ')[0], [from, to] = /^until /.test(p) ? ['', p.slice(6)] : /^since /.test(p) ? [p.slice(6), ''] : [p.split(' to ')[0], p.split(' to ')[1] || '']; const time = ![from, to].some(x => /^\d{4}-\d\d-\d\d$/.test(x)); return `${dateInput(id, from, n.label + ' ' + t('from'), time)}<span class="sep">${esc(t('to'))}</span>${dateInput(id + '-b', to, n.label + ' ' + t('to'), time)}`; }
    case 'link': return `<span class="refbox" id="${id}">${icon('link')} ${esc(v || t('select', n.target))}</span>`;
    default: return `<input id="${id}" type="text" value="${esc(v)}" placeholder="${n.type === 'id' ? esc(t('number')) : ''}">`;
  }
}
function formNode(n, d) {
  if (n.children) {
    const closed = formClosed[n.uid] ?? (d > 1 && !!n.collapsed);
    const lk = n.type === 'link';
    return `<div class="fs ${lk ? 'link' : ''} d${d > 1 ? 1 : 0} ${closed ? 'closed' : ''}" data-fs="${esc(n.uid)}">
      <button class="fh" aria-expanded="${!closed}"><span class="tw">▾</span>${icon(n.type)} ${esc(n.label)} ${n.card ? `<span class="car">[${esc(n.card)}]</span>` : ''}${lk ? `<span class="chip ref">${esc(n.target)}</span>` : ''}</button>
      <div class="fb">${n.desc ? `<div class="note">${esc(n.desc)}</div>` : ''}${n.values ? `<div class="note">${n.values.map(x => esc(val(x))).join(' · ')}</div>` : ''}${n.children.map(c => formNode(c, d + 1)).join('')}</div></div>`;
  }
  const o = occ(n.card);
  const ex = state.example ? n.fx || n.exs || (n.ex ? [n.ex] : []) : [];
  const notes = (n.values || []).filter(x => /^(Range|Minimum|Maximum|Rule): /.test(x));
  const fixed = (n.values || []).find(x => x.startsWith('Fixed: ') || n.type === 'quantity' && x.startsWith('Unit: '));
  const vals = /\.\.1$/.test(n.card || '') ? [ex[0] || ''] : ex.length ? ex : [''];
  // a quantity fixed to a unit alone fills the unit box, not the amount
  if (fixed && !vals[0] && n.type !== 'link') vals[0] = n.type === 'quantity' && (fixed.startsWith('Unit: ') || !/^(?:[<>]=?)?[-+.\d]/.test(fixed.split(': ')[1])) ? ' ' + fixed.split(': ')[1] : fixed.slice(fixed.indexOf(': ') + 2);
  const ctl = (v, i) => {
    const cid = esc('f-' + n.uid + (i ? '-' + i : ''));
    const h = control(n, v, cid);
    return i ? h.replace(new RegExp(`id="${cid}"(?![^>]*aria-label)`), `id="${cid}" aria-label="${esc(n.label)} ${i + 1}"`) : h;
  };
  return `<div class="fr"><label class="fl" for="f-${esc(n.uid)}">${icon(n.type)} ${esc(n.label)}${o.mand ? ` <span class="req" title="${esc(t('mandatory'))}">*</span>` : ''} <span class="car">[${esc(n.card)}]</span></label><div class="fc">${vals.map((v, i) => `<div class="fv">${ctl(v, i)}</div>`).join('')}${notes.map(x => `<div class="note">${esc(val(x))}</div>`).join('')}</div></div>`;
}
function renderForm(pane, m) {
  pane.innerHTML = `<div class="toolbar">
      <button class="tbtn" id="opt-ex">${t(state.example ? 'clear' : 'fill')}</button>
      <span class="sp"></span><span><span class="req" style="color:var(--mand);font-weight:700">*</span> ${t('formHint')}</span></div>
    <div class="form">${tree(m).children.map(c => formNode(c, 1)).join('')}</div>`;
  pane.querySelector('#opt-ex').onclick = () => { state.example = !state.example; renderForm(pane, m); };
  pane.querySelector('.form').addEventListener('click', e => {
    const h = e.target.closest('.fh'); if (!h) return;
    const fs = h.parentElement; const closed = fs.classList.toggle('closed');
    formClosed[fs.dataset.fs] = closed; h.setAttribute('aria-expanded', String(!closed));
  });
}

// ---------- exchange ----------
function renderExchange(pane, m) {
  state.step = Math.min(state.step, m.steps.length - 1);
  const s = m.steps[state.step];
  const byLabel = l => m.root.children.find(c => c.label === l) || (l === 'Prescription' ? m.root.children[0] : null);
  const pkg = (labels, asRef) => labels.map(l => {
    const n = byLabel(l); if (!n) return '';
    const leaves = []; walk(n, x => { if (!x.children) leaves.push(x); });
    return `<div class="item ${asRef || n.type === 'link' ? 'link' : ''}"><div class="hd">${icon(asRef ? 'link' : n.type)} ${esc(n.label)} ${asRef ? `<span class="chip ref">${t('refOnly')}</span>` : ''}</div>
      ${asRef ? `<div class="note" style="font-size:12px;color:var(--muted)">${esc(t('sentAsLink', n.label.toLowerCase()))}</div>` :
        `<div class="fields">${leaves.map(x => `<span title="${esc(TYPES[x.type][1])}">${icon(x.type)}${esc(x.label)}</span>`).join('')}</div>`}</div>`;
  }).join('');
  const arrow = `<svg viewBox="0 0 40 10" aria-hidden="true"><path d="M0 5 H34" stroke="currentColor" stroke-width="1.5"/><path d="M33 1 L39 5 L33 9" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>`;
  pane.innerHTML = `<div class="flow" role="tablist" aria-label="${esc(t('steps'))}">${m.steps.map((x, i) =>
      `<button class="step" role="tab" aria-selected="${i === state.step}" data-step="${i}"><span class="n">${esc(x.n)}</span><h3>${esc(x.title)}</h3><span class="who">${esc(x.who)}</span></button>`).join('')}</div>
    <div class="ex-body">
      <div>
        <h3>${esc(s.title)}</h3>
        <div class="lane"><span class="actor">${esc(s.from)}</span><span class="arrow">${arrow}</span><span class="actor">${esc(s.to)}</span></div>
        <p>${esc(s.text)}</p>
        ${s.reads ? `<p style="color:var(--muted)">${esc(t('readsFirst', s.reads.join(', ')))}</p>` : ''}
        ${(s.status || []).length ? `<h3 style="margin-top:14px">${t('statusAfter')}</h3><div class="stflow">${s.status.map(([a, b]) => `<div><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join('')}</div>` : ''}
        ${s.callout ? `<div class="callout">${esc(s.callout)}</div>` : ''}
      </div>
      <div>
        <h3>${t('whatSent')}</h3>
        <div class="pk">${pkg(s.sends || [], false)}${pkg(s.refs || [], true)}</div>
      </div>
    </div>`;
  pane.querySelector('.flow').addEventListener('click', e => {
    const b = e.target.closest('[data-step]'); if (!b) return; state.step = +b.dataset.step; renderExchange(pane, m);
  });
}

if (MODE === 'standalone') {
  document.title = document.getElementById('title').textContent = DATA.meta.title || t('pageTitle', DATA.meta.guideName);
  document.getElementById('intro').textContent = DATA.meta.intro || t('intro');
  document.getElementById('proto').textContent = DATA.meta.guideName + ' ' + DATA.meta.igVersion + (DATA.meta.built ? ' · ' + t('built') + ' ' + DATA.meta.built : '');
}
if (ROOT) ROOT.closest('.cv-host')?.querySelectorAll('[data-cv-t]').forEach(x => { x.textContent = t(x.dataset.cvT); });
document.getElementById('views').setAttribute('aria-label', t('views'));
document.getElementById('models').setAttribute('aria-label', t('models'));
readHash();
render();
if (MODE === 'profile' && !ROOT.closest('#tabs-clinical')) {
  // the template's profile tabs are fixed in its layout, so add the view as one more tab once they exist
  const toTab = () => {
    const tabs = document.getElementById('tabs'), list = tabs && tabs.querySelector(':scope > ul'), $ = window.jQuery;
    if (!list || !$ || !$(tabs).tabs('instance')) return;
    const host = ROOT.closest('.cv-host');
    const li = document.createElement('li');
    li.innerHTML = `<a href="#tabs-clinical">${esc(t('tab'))}</a>`;
    list.appendChild(li);
    const panel = document.createElement('div');
    panel.id = 'tabs-clinical';
    tabs.appendChild(panel);
    panel.appendChild(ROOT);
    host.remove();
    $(tabs).tabs('refresh');
    let saved = null;
    try { saved = sessionStorage.getItem('fhir-resource-tab-index'); } catch (e) {}
    const idx = list.children.length - 1, linked = location.hash === '#tabs-clinical' || location.hash === '#clinical-view';
    if (saved === String(idx) || linked) $(tabs).tabs('option', 'active', idx);
    if (linked) tabs.scrollIntoView();
  };
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', toTab) : toTab();
}
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (state.view === 'mindmap') render(); });
};
const file = s && s.dataset.cvData;
if (!file) return run();
const page = (document.documentElement.lang || '').toLowerCase(), langs = (s.dataset.cvLangs || '').split(',').filter(Boolean);
const sub = langs.find(x => x.toLowerCase() === page) || langs.find(x => x.toLowerCase() === page.split('-')[0]);
const add = (dir, fallback) => { const d = document.createElement('script'); d.src = s.src.replace(/[^/]*$/, dir + file);
  d.onload = run; if (fallback) d.onerror = () => add('', false); document.head.appendChild(d); };
add(sub ? sub + '/' : '', !!sub);
})();
