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
    changesMeaning: 'Changes meaning', changesMeaningTitle: 'Can change the meaning of the record it belongs to',
    noKeyElements: 'This profile has no key elements.', noElements: 'This profile has no elements to show.',
    cardExact: 'exactly {0}', cardMin: 'at least {0}', cardMax: 'up to {0}', cardRange: '{0} to {1}',
    'type.text': 'Text', 'type.coded': 'Coded text (chosen from a list)', 'type.option': 'One of a fixed set of options', 'type.quantity': 'Quantity with unit', 'type.count': 'Whole number', 'type.decimal': 'Number', 'type.ratio': 'Ratio', 'type.range': 'Range (low - high)', low: 'low', high: 'high', choiceOne: 'Give one of these', choiceUpToOne: 'Give at most one of these',
    'type.date': 'Date', 'type.datetime': 'Date and time', 'type.time': 'Time', 'type.period': 'Period (from - to)', 'type.id': 'Identifier', 'type.bool': 'Yes / no',
    'type.link': 'Link to another record', 'type.group': 'Group of elements', 'type.sliced': 'Split into named kinds', 'type.choice': 'One of several kinds of value', ifLink: 'If a link',
    'bind.required': 'Must be from', 'bind.extensible': 'From this list where it has a fitting code', 'bind.preferred': 'Preferably from', 'bind.example': 'For example from',
    'bind.maximum': 'Only codes from', 'bind.minimum': 'Must at least support', 'bind.current': 'New records from', 'bind.ui': 'Offered to users from', 'bind.starter': 'Commonly from',
    'bind.component': 'Partly from', 'bind.also': 'Also from', 'bind.when': 'When {0}, {1}',
    grouping: 'Grouping for readability', mandatory: 'Mandatory', optional: 'Optional', repeats: 'Repeats', mustSupport: 'Must support', mustSupportTitle: 'Systems must be able to send and receive this',
    'view.overview': 'Overview', 'view.data': 'Data', 'view.mindmap': 'Mind map', 'view.form': 'Form preview', 'view.exchange': 'Exchange', views: 'View', models: 'Clinical model',
    keyElements: 'Key elements', keyTitle: 'The elements this profile requires, supports or changes', allElements: 'All elements', allTitle: 'Every element this profile allows',
    elementsShown: 'Elements shown', allViews: 'All clinical views', otherProfiles: 'Other profiles', profile: 'Profile', chooseProfile: 'Choose a profile',
    useCase: 'Use case - combines several profiles', experimental: 'experimental',
    concept: 'Concept', description: 'Description', purpose: 'Purpose', use: 'Use', misuse: 'Misuse', rules: 'Rules', keywords: 'Keywords',
    dataElement1: 'data element', dataElements: 'data elements', mandatoryCount: 'mandatory', mustSupportCount: 'must support', resource: 'FHIR resource', basedOn: 'Based on', profileVersion: 'Profile (version {0})',
    specification: 'Specification', openIn: 'Open in {0}', examplesFrom: 'Example values from', publisher: 'Publisher', languages: 'Languages', builtFrom: 'Built from', dataTypes: 'Data types',
    refersTo: 'Refers to', example: 'Example', allowedValues: 'Allowed values', showPaths: 'Show FHIR paths', system: 'System', legend: 'Legend', lgLink: 'Link to another record', lgGroup: 'Group', lgRef: 'Kind of record it links to', lgCard: 'How many times it may occur',
    dataElement: 'Data element',
    zoomIn: 'Zoom in', zoomOut: 'Zoom out', expandAll: 'Expand all', collapseAll: 'Collapse all', element1: '{0} element', elementN: '{0} elements', fhirDefinition: 'FHIR definition',
    open: 'Open', close: 'Close', mindmapOf: 'Mind map of {0}',
    fill: 'Fill with example data', clear: 'Clear example data', noExamples: 'This guide has no example of this profile', choose: 'Choose...',
    codes: '{0} codes', per: 'per', to: 'to', from: 'from', unit: 'unit', select: 'Select {0}', anyResource: 'any resource', amount: 'amount', numerator: 'numerator', denominator: 'denominator',
    numeratorUnit: 'numerator unit', denominatorUnit: 'denominator unit',
    steps: 'Steps', refOnly: 'reference only', sentAsLink: 'Sent as a link to the existing {0} record, not copied.', readsFirst: 'Reads first: {0}.', statusAfter: 'Status after this step',
    whatSent: 'What is sent',
    pageTitle: '{0} clinical views', 'status.draft': 'draft', 'status.active': 'active', 'status.retired': 'retired', 'status.unknown': 'unknown',
    intro: 'The data these profiles exchange: an overview, a data table, a mind map and a form preview of each.', built: 'built',
    tab: 'Clinical View', heading: 'Clinical view', profileIntro: 'The elements of this profile as clinicians see them: a data table, a mind map and a form preview.',
    'value.Range': 'Range', 'value.Minimum': 'Minimum', 'value.Maximum': 'Maximum', 'value.Rule': 'Rule', 'value.Fixed': 'Fixed', 'value.Unit': 'Unit',
    search: 'Type to search - {0}', firstCodes: 'Lists the first {0} of {1} codes',
    yes: 'Yes', no: 'No',
    noExampleValues: 'The example has no values for these elements'
  },
  sv: {
    changesMeaning: 'Ändrar betydelse', changesMeaningTitle: 'Kan ändra betydelsen av posten den hör till',
    noKeyElements: 'Den här profilen har inga nyckelelement.', noElements: 'Den här profilen har inga element att visa.',
    cardExact: 'exakt {0}', cardMin: 'minst {0}', cardMax: 'högst {0}', cardRange: '{0} till {1}',
    'type.text': 'Text', 'type.coded': 'Kodad text (väljs från en lista)', 'type.option': 'Ett av ett fast antal alternativ', 'type.quantity': 'Mängd med enhet', 'type.count': 'Heltal', 'type.decimal': 'Tal', 'type.ratio': 'Kvot', 'type.range': 'Intervall (lägst - högst)', low: 'lägsta', high: 'högsta', choiceOne: 'Ange ett av dessa', choiceUpToOne: 'Ange högst ett av dessa',
    'type.date': 'Datum', 'type.datetime': 'Datum och tid', 'type.time': 'Tid', 'type.period': 'Period (från - till)', 'type.id': 'Identifierare', 'type.bool': 'Ja / nej',
    'type.link': 'Länk till en annan post', 'type.group': 'Grupp av element', 'type.sliced': 'Uppdelad i namngivna sorter', 'type.choice': 'En av flera sorters värden', ifLink: 'Om en länk',
    'bind.required': 'Måste vara från', 'bind.extensible': 'Från denna lista när den har en passande kod', 'bind.preferred': 'Helst från', 'bind.example': 'Till exempel från',
    'bind.maximum': 'Endast koder från', 'bind.minimum': 'Måste minst stödja', 'bind.current': 'Nya poster från', 'bind.ui': 'Erbjuds användare från', 'bind.starter': 'Vanligen från',
    'bind.component': 'Delvis från', 'bind.also': 'Även från', 'bind.when': 'När {0}, {1}',
    grouping: 'Gruppering för läsbarhet', mandatory: 'Obligatorisk', optional: 'Valfri', repeats: 'Upprepas', mustSupport: 'Måste stödjas', mustSupportTitle: 'System måste kunna skicka och ta emot detta',
    'view.overview': 'Översikt', 'view.data': 'Data', 'view.mindmap': 'Tankekarta', 'view.form': 'Formulär', 'view.exchange': 'Utbyte', views: 'Vy', models: 'Klinisk modell',
    keyElements: 'Nyckelelement', keyTitle: 'De element som profilen kräver, stödjer eller ändrar', allElements: 'Alla element', allTitle: 'Alla element som profilen tillåter',
    elementsShown: 'Visade element', allViews: 'Alla kliniska vyer', otherProfiles: 'Andra profiler', profile: 'Profil', chooseProfile: 'Välj en profil',
    useCase: 'Användningsfall - kombinerar flera profiler', experimental: 'experimentell',
    concept: 'Begrepp', description: 'Beskrivning', purpose: 'Syfte', use: 'Användning', misuse: 'Felaktig användning', rules: 'Regler', keywords: 'Nyckelord',
    dataElement1: 'dataelement', dataElements: 'dataelement', mandatoryCount: 'obligatoriska', mustSupportCount: 'måste stödjas', resource: 'FHIR-resurs', basedOn: 'Baserad på', profileVersion: 'Profil (version {0})',
    specification: 'Specifikation', openIn: 'Öppna i {0}', examplesFrom: 'Exempelvärden från', publisher: 'Utgivare', languages: 'Språk', builtFrom: 'Byggd av', dataTypes: 'Datatyper',
    refersTo: 'Refererar till', example: 'Exempel', allowedValues: 'Tillåtna värden', showPaths: 'Visa FHIR-sökvägar', system: 'System', legend: 'Teckenförklaring', lgLink: 'Länk till en annan post', lgGroup: 'Grupp', lgRef: 'Vilken sorts post det länkar till', lgCard: 'Hur många gånger det får förekomma',
    dataElement: 'Dataelement',
    zoomIn: 'Zooma in', zoomOut: 'Zooma ut', expandAll: 'Expandera alla', collapseAll: 'Fäll ihop alla', element1: '{0} element', elementN: '{0} element', fhirDefinition: 'FHIR-definition',
    open: 'Öppna', close: 'Stäng', mindmapOf: 'Tankekarta över {0}',
    fill: 'Fyll i med exempeldata', clear: 'Rensa exempeldata', noExamples: 'Guiden har inget exempel på den här profilen', choose: 'Välj...',
    codes: '{0} koder', per: 'per', to: 'till', from: 'från', unit: 'enhet', select: 'Välj {0}', anyResource: 'valfri resurs', amount: 'mängd', numerator: 'täljare', denominator: 'nämnare',
    numeratorUnit: 'täljarens enhet', denominatorUnit: 'nämnarens enhet',
    steps: 'Steg', refOnly: 'endast referens', sentAsLink: 'Skickas som en länk till den befintliga posten ({0}), kopieras inte.', readsFirst: 'Läser först: {0}.', statusAfter: 'Status efter detta steg',
    whatSent: 'Vad som skickas',
    pageTitle: 'Kliniska vyer för {0}', 'status.draft': 'utkast', 'status.active': 'aktiv', 'status.retired': 'utgången', 'status.unknown': 'okänd',
    intro: 'Data som dessa profiler utbyter: en översikt, en datatabell, en tankekarta och ett formulär för var och en.', built: 'byggd',
    tab: 'Klinisk vy', heading: 'Klinisk vy', profileIntro: 'Profilens element så som kliniker ser dem: en datatabell, en tankekarta och ett formulär.',
    'value.Range': 'Intervall', 'value.Minimum': 'Minst', 'value.Maximum': 'Högst', 'value.Rule': 'Regel', 'value.Fixed': 'Fast', 'value.Unit': 'Enhet',
    search: 'Skriv för att söka - {0}', firstCodes: 'Visar de första {0} av {1} koder',
    yes: 'Ja', no: 'Nej',
    noExampleValues: 'Exemplet har inga värden för de här elementen'
  },
  ru: {
    changesMeaning: 'Меняет смысл', changesMeaningTitle: 'Может изменить смысл записи, к которой относится',
    noKeyElements: 'В этом профиле нет ключевых элементов.', noElements: 'В этом профиле нет элементов для показа.',
    cardExact: 'ровно {0}', cardMin: 'не менее {0}', cardMax: 'не более {0}', cardRange: 'от {0} до {1}',
    'type.text': 'Текст', 'type.coded': 'Кодированный текст (выбор из списка)', 'type.option': 'Один из фиксированного набора вариантов', 'type.quantity': 'Количество с единицей', 'type.count': 'Целое число', 'type.decimal': 'Число', 'type.ratio': 'Отношение', 'type.range': 'Диапазон (нижняя - верхняя граница)', low: 'нижняя граница', high: 'верхняя граница', choiceOne: 'Укажите одно из этих значений', choiceUpToOne: 'Укажите не более одного из этих значений',
    'type.date': 'Дата', 'type.datetime': 'Дата и время', 'type.time': 'Время', 'type.period': 'Период (с - по)', 'type.id': 'Идентификатор', 'type.bool': 'Да / нет',
    'type.link': 'Ссылка на другую запись', 'type.group': 'Группа элементов', 'type.sliced': 'Разделено на именованные виды', 'type.choice': 'Один из нескольких видов значений', ifLink: 'Если ссылка',
    'bind.required': 'Должно быть из', 'bind.extensible': 'Из этого списка, если в нём есть подходящий код', 'bind.preferred': 'Предпочтительно из', 'bind.example': 'Например, из',
    'bind.maximum': 'Только коды из', 'bind.minimum': 'Должно поддерживать как минимум', 'bind.current': 'Новые записи из', 'bind.ui': 'Предлагается пользователям из', 'bind.starter': 'Обычно из',
    'bind.component': 'Частично из', 'bind.also': 'Также из', 'bind.when': 'Когда {0}, {1}',
    grouping: 'Группировка для удобства чтения', mandatory: 'Обязательный', optional: 'Необязательный', repeats: 'Повторяется', mustSupport: 'Требуется поддержка',
    mustSupportTitle: 'Системы должны уметь отправлять и получать этот элемент',
    'view.overview': 'Обзор', 'view.data': 'Данные', 'view.mindmap': 'Ментальная карта', 'view.form': 'Форма', 'view.exchange': 'Обмен', views: 'Представление', models: 'Клиническая модель',
    keyElements: 'Ключевые элементы', keyTitle: 'Элементы, которые профиль требует, поддерживает или изменяет', allElements: 'Все элементы', allTitle: 'Все элементы, которые допускает профиль',
    elementsShown: 'Показанные элементы', allViews: 'Все клинические представления', otherProfiles: 'Другие профили', profile: 'Профиль', chooseProfile: 'Выберите профиль',
    useCase: 'Сценарий использования - объединяет несколько профилей', experimental: 'экспериментальный',
    concept: 'Понятие', description: 'Описание', purpose: 'Назначение', use: 'Применение', misuse: 'Неправильное применение', rules: 'Правила', keywords: 'Ключевые слова',
    dataElement1: 'элемент данных', dataElements: 'элементов данных', mandatoryCount: 'обязательных', mustSupportCount: 'требуется поддержка', resource: 'Ресурс FHIR', basedOn: 'Основан на', profileVersion: 'Профиль (версия {0})',
    specification: 'Спецификация', openIn: 'Открыть в: {0}', examplesFrom: 'Примеры значений из', publisher: 'Издатель', languages: 'Языки', builtFrom: 'Состоит из', dataTypes: 'Типы данных',
    refersTo: 'Ссылается на', example: 'Пример', allowedValues: 'Допустимые значения', showPaths: 'Показать пути FHIR', system: 'Система', legend: 'Легенда', lgLink: 'Ссылка на другую запись', lgGroup: 'Группа', lgRef: 'Вид записи, на которую ссылается', lgCard: 'Сколько раз может встречаться',
    dataElement: 'Элемент данных',
    zoomIn: 'Увеличить', zoomOut: 'Уменьшить', expandAll: 'Развернуть все', collapseAll: 'Свернуть все', element1: 'Вложенные элементы ({0})', elementN: 'Вложенные элементы ({0})',
    fhirDefinition: 'Определение FHIR', open: 'Открыть', close: 'Закрыть', mindmapOf: 'Ментальная карта: {0}',
    fill: 'Заполнить примером', clear: 'Очистить пример', noExamples: 'В руководстве нет примера этого профиля', choose: 'Выберите...',
    codes: 'кодов: {0}', per: 'на', to: 'по', from: 'с', unit: 'единица', select: 'Выберите: {0}', anyResource: 'любой ресурс', amount: 'количество', numerator: 'числитель', denominator: 'знаменатель',
    numeratorUnit: 'единица числителя', denominatorUnit: 'единица знаменателя',
    steps: 'Шаги', refOnly: 'только ссылка', sentAsLink: 'Передаётся как ссылка на существующую запись ({0}), без копирования.', readsFirst: 'Сначала читает: {0}.', statusAfter: 'Статус после этого шага',
    whatSent: 'Что передаётся',
    pageTitle: 'Клинические представления: {0}', 'status.draft': 'черновик', 'status.active': 'активный', 'status.retired': 'выведен из употребления', 'status.unknown': 'неизвестно',
    intro: 'Данные, которыми обмениваются эти профили: обзор, таблица данных, интеллект-карта и форма для каждого.', built: 'сборка',
    tab: 'Клиническое представление', heading: 'Клиническое представление', profileIntro: 'Элементы этого профиля так, как их видят клиницисты: таблица данных, интеллект-карта и форма.',
    'value.Range': 'Диапазон', 'value.Minimum': 'Минимум', 'value.Maximum': 'Максимум', 'value.Rule': 'Правило', 'value.Fixed': 'Фиксировано', 'value.Unit': 'Единица',
    search: 'Начните вводить для поиска - {0}', firstCodes: 'Показаны первые {0} из {1} кодов',
    yes: 'Да', no: 'Нет',
    noExampleValues: 'В примере нет значений для этих элементов'
  },
  uz: {
    changesMeaning: 'Ma’noni o‘zgartiradi', changesMeaningTitle: 'U tegishli yozuvning ma’nosini o‘zgartirishi mumkin',
    noKeyElements: 'Bu profilda asosiy elementlar yo‘q.', noElements: 'Bu profilda ko‘rsatiladigan elementlar yo‘q.',
    cardExact: 'aynan {0} ta', cardMin: 'kamida {0} ta', cardMax: 'ko‘pi bilan {0} ta', cardRange: '{0} tadan {1} tagacha',
    'type.text': 'Matn', 'type.coded': 'Kodlangan matn (ro‘yxatdan tanlanadi)', 'type.option': 'Belgilangan variantlardan biri', 'type.quantity': 'Birlikli miqdor', 'type.count': 'Butun son', 'type.decimal': 'Raqam', 'type.ratio': 'Nisbat', 'type.range': 'Oraliq (quyi - yuqori chegara)', low: 'quyi chegara', high: 'yuqori chegara', choiceOne: 'Ulardan birini kiriting', choiceUpToOne: 'Ulardan ko‘pi bilan birini kiriting',
    'type.date': 'Sana', 'type.datetime': 'Sana va vaqt', 'type.time': 'Vaqt', 'type.period': 'Davr (dan - gacha)', 'type.id': 'Identifikator', 'type.bool': 'Ha / yo‘q',
    'type.link': 'Boshqa yozuvga havola', 'type.group': 'Elementlar guruhi', 'type.sliced': 'Nomlangan turlarga boʻlingan', 'type.choice': 'Bir necha turdagi qiymatlardan biri', ifLink: 'Agar havola boʻlsa',
    'bind.required': 'Quyidagidan bo‘lishi shart', 'bind.extensible': 'Mos kod bo‘lsa, ushbu ro‘yxatdan', 'bind.preferred': 'Afzalroq quyidagidan', 'bind.example': 'Masalan, quyidagidan',
    'bind.maximum': 'Faqat quyidagidan kodlar', 'bind.minimum': 'Kamida qo‘llab-quvvatlashi shart', 'bind.current': 'Yangi yozuvlar quyidagidan', 'bind.ui': 'Foydalanuvchilarga taklif qilinadi',
    'bind.starter': 'Odatda quyidagidan', 'bind.component': 'Qisman quyidagidan', 'bind.also': 'Shuningdek quyidagidan', 'bind.when': '{0} bo‘lsa, {1}',
    grouping: 'O‘qish qulayligi uchun guruhlash', mandatory: 'Majburiy', optional: 'Ixtiyoriy', repeats: 'Takrorlanadi', mustSupport: 'Majburiy qo‘llab-quvvatlash',
    mustSupportTitle: 'Tizimlar buni yubora va qabul qila olishi kerak',
    'view.overview': 'Umumiy ko‘rinish', 'view.data': 'Ma’lumotlar', 'view.mindmap': 'Aqliy xarita', 'view.form': 'Shakl', 'view.exchange': 'Almashinuv', views: 'Ko‘rinish', models: 'Klinik model',
    keyElements: 'Asosiy elementlar', keyTitle: 'Ushbu profil talab qiladigan, qo‘llab-quvvatlaydigan yoki o‘zgartiradigan elementlar', allElements: 'Barcha elementlar',
    allTitle: 'Ushbu profil ruxsat beradigan barcha elementlar', elementsShown: 'Ko‘rsatilgan elementlar', allViews: 'Barcha klinik ko‘rinishlar', otherProfiles: 'Boshqa profillar',
    profile: 'Profil', chooseProfile: 'Profilni tanlang', useCase: 'Foydalanish holati - bir nechta profilni birlashtiradi', experimental: 'tajribaviy',
    concept: 'Tushuncha', description: 'Tavsif', purpose: 'Maqsad', use: 'Qo‘llanilishi', misuse: 'Noto‘g‘ri qo‘llanilishi', rules: 'Qoidalar', keywords: 'Kalit so‘zlar',
    dataElement1: 'ma’lumot elementi', dataElements: 'ma’lumot elementi', mandatoryCount: 'majburiy', mustSupportCount: 'majburiy qo‘llab-quvvatlash', resource: 'FHIR resursi', basedOn: 'Asosi', profileVersion: 'Profil (versiya {0})',
    specification: 'Spetsifikatsiya', openIn: '{0} da ochish', examplesFrom: 'Namuna qiymatlar manbai', publisher: 'Nashr etuvchi', languages: 'Tillar', builtFrom: 'Tarkibi', dataTypes: 'Ma’lumot turlari',
    refersTo: 'Havola', example: 'Misol', allowedValues: 'Ruxsat etilgan qiymatlar', showPaths: 'FHIR yo‘llarini ko‘rsatish', system: 'Tizim',
    legend: 'Shartli belgilar', lgLink: 'Boshqa yozuvga havola', lgGroup: 'Guruh', lgRef: 'Havola qilinadigan yozuv turi', lgCard: 'Necha marta uchrashi mumkin', dataElement: 'Ma’lumot elementi',
    zoomIn: 'Kattalashtirish', zoomOut: 'Kichiklashtirish', expandAll: 'Hammasini yoyish', collapseAll: 'Hammasini yig‘ish', element1: '{0} ta element', elementN: '{0} ta element',
    fhirDefinition: 'FHIR ta’rifi', open: 'Ochish', close: 'Yopish', mindmapOf: '{0} aqliy xaritasi',
    fill: 'Namuna ma’lumotlar bilan to‘ldirish', clear: 'Namuna ma’lumotlarni tozalash', noExamples: 'Qo‘llanmada bu profilga misol yo‘q', choose: 'Tanlang...',
    codes: '{0} ta kod', per: 'ga', to: 'gacha', from: 'dan', unit: 'birlik', select: '{0} ni tanlang', anyResource: 'istalgan resurs', amount: 'miqdor', numerator: 'surat',
    denominator: 'maxraj', numeratorUnit: 'surat birligi', denominatorUnit: 'maxraj birligi',
    steps: 'Bosqichlar', refOnly: 'faqat havola', sentAsLink: 'Mavjud yozuvga ({0}) havola sifatida yuboriladi, nusxalanmaydi.', readsFirst: 'Avval o‘qiydi: {0}.',
    statusAfter: 'Ushbu bosqichdan keyingi holat', whatSent: 'Nima yuboriladi',
    pageTitle: '{0}: klinik ko‘rinishlar', 'status.draft': 'qoralama', 'status.active': 'faol', 'status.retired': 'bekor qilingan', 'status.unknown': 'noma’lum',
    intro: 'Ushbu profillar almashadigan ma’lumotlar: har biri uchun umumiy ko‘rinish, ma’lumotlar jadvali, aqliy xarita va shakl.', built: 'yig‘ilgan',
    tab: 'Klinik ko‘rinish', heading: 'Klinik ko‘rinish', profileIntro: 'Ushbu profil elementlari klinitsistlar ko‘rganidek: ma’lumotlar jadvali, aqliy xarita va shakl.',
    'value.Range': 'Oraliq', 'value.Minimum': 'Kamida', 'value.Maximum': 'Ko‘pi bilan', 'value.Rule': 'Qoida', 'value.Fixed': 'Belgilangan', 'value.Unit': 'Birlik',
    search: 'Qidirish uchun yozing - {0}', firstCodes: 'Jami {1} ta koddan dastlabki {0} tasi',
    yes: 'Ha', no: 'Yo‘q',
    noExampleValues: 'Misolda bu elementlar uchun qiymatlar yo‘q'
  },
  cs: {
    changesMeaning: 'Mění význam', changesMeaningTitle: 'Může změnit význam záznamu, ke kterému patří',
    noKeyElements: 'Tento profil nemá žádné klíčové prvky.', noElements: 'Tento profil nemá žádné prvky k zobrazení.',
    cardExact: 'přesně {0}', cardMin: 'alespoň {0}', cardMax: 'nejvýše {0}', cardRange: '{0} až {1}',
    'type.text': 'Text', 'type.coded': 'Kódovaný text (výběr ze seznamu)', 'type.option': 'Jedna z pevně daných možností', 'type.quantity': 'Množství s jednotkou', 'type.count': 'Celé číslo', 'type.decimal': 'Číslo',
    'type.ratio': 'Poměr', 'type.range': 'Rozsah (dolní - horní mez)', low: 'dolní mez', high: 'horní mez', choiceOne: 'Uveďte jednu z těchto možností', choiceUpToOne: 'Uveďte nejvýše jednu z těchto možností', 'type.date': 'Datum', 'type.datetime': 'Datum a čas', 'type.time': 'Čas', 'type.period': 'Období (od - do)', 'type.id': 'Identifikátor',
    'type.bool': 'Ano / ne', 'type.link': 'Odkaz na jiný záznam', 'type.group': 'Skupina prvků', 'type.sliced': 'Rozděleno na pojmenované druhy', 'type.choice': 'Jeden z několika druhů hodnot', ifLink: 'Pokud jde o odkaz', 'bind.required': 'Musí být z číselníku',
    'bind.extensible': 'Z tohoto číselníku, pokud obsahuje vhodný kód', 'bind.preferred': 'Přednostně z číselníku', 'bind.example': 'Například z číselníku',
    'bind.maximum': 'Pouze kódy z číselníku', 'bind.minimum': 'Musí podporovat alespoň číselník', 'bind.current': 'Nové záznamy z číselníku',
    'bind.ui': 'Uživatelům se nabízí z číselníku', 'bind.starter': 'Obvykle z číselníku', 'bind.component': 'Částečně z číselníku', 'bind.also': 'Také z číselníku',
    'bind.when': 'Pokud {0}, {1}', grouping: 'Seskupení pro přehlednost', mandatory: 'Povinný', optional: 'Volitelný', repeats: 'Opakovatelný', mustSupport: 'Musí být podporováno',
    mustSupportTitle: 'Systémy musí umět tento prvek odesílat a přijímat', 'view.overview': 'Přehled', 'view.data': 'Data', 'view.mindmap': 'Myšlenková mapa',
    'view.form': 'Formulář', 'view.exchange': 'Výměna', views: 'Zobrazení', models: 'Klinický model', keyElements: 'Klíčové prvky',
    keyTitle: 'Prvky, které profil vyžaduje, podporuje nebo mění', allElements: 'Všechny prvky', allTitle: 'Všechny prvky, které profil povoluje', elementsShown: 'Zobrazené prvky',
    allViews: 'Všechny klinické pohledy', otherProfiles: 'Další profily', profile: 'Profil', chooseProfile: 'Vyberte profil', useCase: 'Případ užití - kombinuje několik profilů',
    experimental: 'experimentální', concept: 'Pojem', description: 'Popis', purpose: 'Účel', use: 'Použití', misuse: 'Nesprávné použití', rules: 'Pravidla',
    keywords: 'Klíčová slova', dataElement1: 'datový prvek', dataElements: 'datové prvky', mandatoryCount: 'povinné', mustSupportCount: 'musí být podporováno', resource: 'Zdroj FHIR', basedOn: 'Vychází z',
    profileVersion: 'Profil (verze {0})', specification: 'Specifikace', openIn: 'Otevřít v příručce {0}', examplesFrom: 'Zdroj ukázkových hodnot', publisher: 'Vydavatel',
    languages: 'Jazyky', builtFrom: 'Sestaveno z', dataTypes: 'Datové typy', refersTo: 'Odkazuje na', example: 'Příklad', allowedValues: 'Povolené hodnoty',
    showPaths: 'Zobrazit cesty FHIR', system: 'Systém', legend: 'Legenda', lgLink: 'Odkaz na jiný záznam', lgGroup: 'Skupina', lgRef: 'Druh záznamu, na který odkazuje', lgCard: 'Kolikrát se smí vyskytnout', dataElement: 'Datový prvek',
    zoomIn: 'Přiblížit', zoomOut: 'Oddálit', expandAll: 'Rozbalit vše', collapseAll: 'Sbalit vše', element1: 'Vnořené prvky ({0})', elementN: 'Vnořené prvky ({0})',
    fhirDefinition: 'Definice FHIR', open: 'Otevřít', close: 'Zavřít', mindmapOf: 'Myšlenková mapa: {0}', fill: 'Vyplnit ukázkovými daty', clear: 'Vymazat ukázková data', noExamples: 'Příručka neobsahuje žádný příklad tohoto profilu',
    choose: 'Vyberte...', codes: 'počet kódů: {0}', per: 'na', to: 'do', from: 'od',
    unit: 'jednotka', select: 'Vyberte: {0}', anyResource: 'libovolný zdroj', amount: 'množství', numerator: 'čitatel', denominator: 'jmenovatel',
    numeratorUnit: 'jednotka čitatele', denominatorUnit: 'jednotka jmenovatele', steps: 'Kroky', refOnly: 'pouze odkaz',
    sentAsLink: 'Odesílá se jako odkaz na existující záznam ({0}), nekopíruje se.', readsFirst: 'Nejprve načte: {0}.', statusAfter: 'Stav po tomto kroku',
    whatSent: 'Co se odesílá', pageTitle: 'Klinické pohledy: {0}', 'status.draft': 'návrh', 'status.active': 'aktivní', 'status.retired': 'vyřazený', 'status.unknown': 'neznámý',
    intro: 'Data, která si tyto profily vyměňují: u každého přehled, datová tabulka, myšlenková mapa a náhled formuláře.', built: 'sestaveno', tab: 'Klinický pohled',
    heading: 'Klinický pohled', profileIntro: 'Prvky tohoto profilu tak, jak je vidí zdravotníci: datová tabulka, myšlenková mapa a náhled formuláře.', 'value.Range': 'Rozsah',
    'value.Minimum': 'Nejméně', 'value.Maximum': 'Nejvýše', 'value.Rule': 'Pravidlo', 'value.Fixed': 'Pevná hodnota', 'value.Unit': 'Jednotka',
    search: 'Pište pro vyhledání - {0}', firstCodes: 'Zobrazeno prvních {0} z {1} kódů',
    yes: 'Ano', no: 'Ne',
    noExampleValues: 'Příklad neobsahuje hodnoty pro tyto prvky'
  },
  de: {
    changesMeaning: 'Ändert die Bedeutung', changesMeaningTitle: 'Kann die Bedeutung des Datensatzes ändern, zu dem es gehört',
    noKeyElements: 'Dieses Profil hat keine Kernelemente.', noElements: 'Dieses Profil hat keine Elemente zum Anzeigen.',
    cardExact: 'genau {0}', cardMin: 'mindestens {0}', cardMax: 'höchstens {0}', cardRange: '{0} bis {1}',
    'type.text': 'Text', 'type.coded': 'Codierter Text (aus einer Liste gewählt)', 'type.option': 'Eine aus festen Auswahlmöglichkeiten', 'type.quantity': 'Menge mit Einheit', 'type.count': 'Ganzzahl', 'type.decimal': 'Zahl',
    'type.ratio': 'Verhältnis', 'type.range': 'Bereich (Untergrenze - Obergrenze)', low: 'Untergrenze', high: 'Obergrenze', choiceOne: 'Eines davon angeben', choiceUpToOne: 'Höchstens eines davon angeben', 'type.date': 'Datum', 'type.datetime': 'Datum und Uhrzeit', 'type.time': 'Uhrzeit', 'type.period': 'Zeitraum (von - bis)',
    'type.id': 'Identifikator', 'type.bool': 'Ja / Nein', 'type.link': 'Verweis auf einen anderen Datensatz', 'type.group': 'Gruppe von Elementen', 'type.sliced': 'In benannte Arten unterteilt', 'type.choice': 'Eine von mehreren Wertarten', ifLink: 'Falls Verweis', 'bind.required': 'Zwingend aus',
    'bind.extensible': 'Aus dieser Liste, sofern sie einen passenden Code enthält', 'bind.preferred': 'Vorzugsweise aus', 'bind.example': 'Zum Beispiel aus',
    'bind.maximum': 'Nur Codes aus', 'bind.minimum': 'Muss mindestens unterstützen', 'bind.current': 'Neue Datensätze aus', 'bind.ui': 'Zur Auswahl angeboten aus',
    'bind.starter': 'Üblicherweise aus', 'bind.component': 'Teilweise aus', 'bind.also': 'Auch aus', 'bind.when': 'Wenn {0}, {1}', grouping: 'Gruppierung zur besseren Lesbarkeit',
    mandatory: 'Pflicht', optional: 'Optional', repeats: 'Wiederholbar', mustSupport: 'Must Support', mustSupportTitle: 'Systeme müssen dies senden und empfangen können',
    'view.overview': 'Übersicht', 'view.data': 'Daten', 'view.mindmap': 'Mindmap', 'view.form': 'Formular', 'view.exchange': 'Austausch', views: 'Ansicht',
    models: 'Klinisches Modell', keyElements: 'Kernelemente', keyTitle: 'Die Elemente, die dieses Profil fordert, unterstützt oder ändert', allElements: 'Alle Elemente',
    allTitle: 'Alle Elemente, die dieses Profil erlaubt', elementsShown: 'Angezeigte Elemente', allViews: 'Alle klinischen Ansichten', otherProfiles: 'Weitere Profile',
    profile: 'Profil', chooseProfile: 'Profil auswählen', useCase: 'Anwendungsfall - kombiniert mehrere Profile', experimental: 'experimentell', concept: 'Konzept',
    description: 'Beschreibung', purpose: 'Zweck', use: 'Verwendung', misuse: 'Falsche Verwendung', rules: 'Regeln', keywords: 'Schlüsselwörter', dataElement1: 'Datenelement', dataElements: 'Datenelemente',
    mandatoryCount: 'verpflichtend', mustSupportCount: 'Must Support', resource: 'FHIR-Ressource', basedOn: 'Basiert auf', profileVersion: 'Profil (Version {0})',
    specification: 'Spezifikation', openIn: 'In {0} öffnen', examplesFrom: 'Beispielwerte aus', publisher: 'Herausgeber', languages: 'Sprachen', builtFrom: 'Aufgebaut aus',
    dataTypes: 'Datentypen', refersTo: 'Verweist auf', example: 'Beispiel', allowedValues: 'Erlaubte Werte', showPaths: 'FHIR-Pfade anzeigen', system: 'System',
    legend: 'Legende', lgLink: 'Verweis auf einen anderen Datensatz', lgGroup: 'Gruppe', lgRef: 'Art des Datensatzes, auf den verwiesen wird', lgCard: 'Wie oft es vorkommen darf', dataElement: 'Datenelement', zoomIn: 'Vergrößern',
    zoomOut: 'Verkleinern', expandAll: 'Alle aufklappen', collapseAll: 'Alle zuklappen', element1: '{0} Element', elementN: '{0} Elemente', fhirDefinition: 'FHIR-Definition',
    open: 'Öffnen', close: 'Schließen', mindmapOf: 'Mindmap von {0}', fill: 'Mit Beispieldaten füllen', clear: 'Beispieldaten löschen', noExamples: 'Der Leitfaden enthält kein Beispiel für dieses Profil',
    choose: 'Auswählen...', codes: '{0} Codes', per: 'pro', to: 'bis',
    from: 'von', unit: 'Einheit', select: '{0} auswählen', anyResource: 'beliebige Ressource', amount: 'Menge', numerator: 'Zähler', denominator: 'Nenner',
    numeratorUnit: 'Einheit des Zählers', denominatorUnit: 'Einheit des Nenners', steps: 'Schritte', refOnly: 'nur Referenz',
    sentAsLink: 'Wird als Verweis auf den vorhandenen Datensatz ({0}) gesendet, nicht kopiert.', readsFirst: 'Liest zuerst: {0}.', statusAfter: 'Status nach diesem Schritt',
    whatSent: 'Was gesendet wird', pageTitle: 'Klinische Ansichten für {0}', 'status.draft': 'Entwurf', 'status.active': 'aktiv', 'status.retired': 'zurückgezogen',
    'status.unknown': 'unbekannt', intro: 'Die Daten, die diese Profile austauschen: für jedes eine Übersicht, eine Datentabelle, eine Mindmap und eine Formularvorschau.',
    built: 'erstellt', tab: 'Klinische Ansicht', heading: 'Klinische Ansicht',
    profileIntro: 'Die Elemente dieses Profils aus klinischer Sicht: eine Datentabelle, eine Mindmap und eine Formularvorschau.', 'value.Range': 'Bereich',
    'value.Minimum': 'Mindestens', 'value.Maximum': 'Höchstens', 'value.Rule': 'Regel', 'value.Fixed': 'Festgelegt', 'value.Unit': 'Einheit',
    search: 'Zum Suchen tippen - {0}', firstCodes: 'Zeigt die ersten {0} von {1} Codes',
    yes: 'Ja', no: 'Nein',
    noExampleValues: 'Das Beispiel enthält keine Werte für diese Elemente'
  },
  es: {
    changesMeaning: 'Cambia el significado', changesMeaningTitle: 'Puede cambiar el significado del registro al que pertenece',
    noKeyElements: 'Este perfil no tiene elementos clave.', noElements: 'Este perfil no tiene elementos que mostrar.',
    cardExact: 'exactamente {0}', cardMin: 'al menos {0}', cardMax: 'como máximo {0}', cardRange: 'de {0} a {1}',
    'type.text': 'Texto', 'type.coded': 'Texto codificado (elegido de una lista)', 'type.option': 'Una de un conjunto fijo de opciones', 'type.quantity': 'Cantidad con unidad', 'type.count': 'Número entero', 'type.decimal': 'Número',
    'type.ratio': 'Razón', 'type.range': 'Intervalo (mínimo - máximo)', low: 'mínimo', high: 'máximo', choiceOne: 'Indique uno de estos', choiceUpToOne: 'Indique como máximo uno de estos', 'type.date': 'Fecha', 'type.datetime': 'Fecha y hora', 'type.time': 'Hora', 'type.period': 'Período (desde - hasta)', 'type.id': 'Identificador',
    'type.bool': 'Sí / no', 'type.link': 'Enlace a otro registro', 'type.group': 'Grupo de elementos', 'type.sliced': 'Dividido en tipos con nombre', 'type.choice': 'Uno de varios tipos de valor', ifLink: 'Si es un enlace', 'bind.required': 'Debe proceder de',
    'bind.extensible': 'De esta lista cuando tenga un código adecuado', 'bind.preferred': 'Preferentemente de', 'bind.example': 'Por ejemplo, de', 'bind.maximum': 'Solo códigos de',
    'bind.minimum': 'Debe admitir al menos', 'bind.current': 'Registros nuevos de', 'bind.ui': 'Se ofrece a los usuarios desde', 'bind.starter': 'Habitualmente de',
    'bind.component': 'En parte de', 'bind.also': 'También de', 'bind.when': 'Cuando {0}, {1}', grouping: 'Agrupación para facilitar la lectura', mandatory: 'Obligatorio',
    optional: 'Opcional', repeats: 'Se repite', mustSupport: 'Must Support', mustSupportTitle: 'Los sistemas deben poder enviar y recibir este elemento',
    'view.overview': 'Resumen', 'view.data': 'Datos', 'view.mindmap': 'Mapa mental', 'view.form': 'Formulario', 'view.exchange': 'Intercambio', views: 'Vista',
    models: 'Modelo clínico', keyElements: 'Elementos clave', keyTitle: 'Los elementos que este perfil exige, admite o modifica', allElements: 'Todos los elementos',
    allTitle: 'Todos los elementos que permite este perfil', elementsShown: 'Elementos mostrados', allViews: 'Todas las vistas clínicas', otherProfiles: 'Otros perfiles',
    profile: 'Perfil', chooseProfile: 'Elija un perfil', useCase: 'Caso de uso - combina varios perfiles', experimental: 'experimental', concept: 'Concepto',
    description: 'Descripción', purpose: 'Propósito', use: 'Uso', misuse: 'Uso indebido', rules: 'Reglas', keywords: 'Palabras clave', dataElement1: 'elemento de datos', dataElements: 'elementos de datos',
    mandatoryCount: 'obligatorios', mustSupportCount: 'Must Support', resource: 'Recurso FHIR', basedOn: 'Basado en', profileVersion: 'Perfil (versión {0})',
    specification: 'Especificación', openIn: 'Abrir en {0}', examplesFrom: 'Valores de ejemplo de', publisher: 'Editor', languages: 'Idiomas', builtFrom: 'Compuesto por',
    dataTypes: 'Tipos de datos', refersTo: 'Hace referencia a', example: 'Ejemplo', allowedValues: 'Valores permitidos', showPaths: 'Mostrar rutas FHIR', system: 'Sistema',
    legend: 'Leyenda', lgLink: 'Enlace a otro registro', lgGroup: 'Grupo', lgRef: 'Tipo de registro al que enlaza', lgCard: 'Cuántas veces puede aparecer', dataElement: 'Elemento de datos', zoomIn: 'Acercar',
    zoomOut: 'Alejar', expandAll: 'Expandir todo', collapseAll: 'Contraer todo', element1: '{0} elemento', elementN: '{0} elementos', fhirDefinition: 'Definición FHIR',
    open: 'Abrir', close: 'Cerrar', mindmapOf: 'Mapa mental de {0}', fill: 'Rellenar con datos de ejemplo', clear: 'Borrar datos de ejemplo', noExamples: 'La guía no incluye ningún ejemplo de este perfil',
    choose: 'Elija...', codes: '{0} códigos', per: 'por', to: 'hasta',
    from: 'desde', unit: 'unidad', select: 'Seleccione {0}', anyResource: 'cualquier recurso', amount: 'valor', numerator: 'numerador', denominator: 'denominador',
    numeratorUnit: 'unidad del numerador', denominatorUnit: 'unidad del denominador', steps: 'Pasos', refOnly: 'solo referencia',
    sentAsLink: 'Se envía como enlace al registro existente ({0}), sin copiarlo.', readsFirst: 'Lee primero: {0}.', statusAfter: 'Estado tras este paso', whatSent: 'Qué se envía',
    pageTitle: 'Vistas clínicas de {0}', 'status.draft': 'borrador', 'status.active': 'activo', 'status.retired': 'retirado', 'status.unknown': 'desconocido',
    intro: 'Los datos que intercambian estos perfiles: un resumen, una tabla de datos, un mapa mental y un formulario de cada uno.', built: 'generado el', tab: 'Vista clínica',
    heading: 'Vista clínica', profileIntro: 'Los elementos de este perfil tal como los ven los profesionales clínicos: una tabla de datos, un mapa mental y un formulario.',
    'value.Range': 'Intervalo', 'value.Minimum': 'Mínimo', 'value.Maximum': 'Máximo', 'value.Rule': 'Regla', 'value.Fixed': 'Fijo', 'value.Unit': 'Unidad',
    search: 'Escriba para buscar - {0}', firstCodes: 'Muestra los primeros {0} de {1} códigos',
    yes: 'Sí', no: 'No',
    noExampleValues: 'El ejemplo no tiene valores para estos elementos'
  },
  fi: {
    changesMeaning: 'Muuttaa merkitystä', changesMeaningTitle: 'Voi muuttaa sen tietueen merkitystä, johon se kuuluu',
    noKeyElements: 'Tässä profiilissa ei ole keskeisiä elementtejä.', noElements: 'Tässä profiilissa ei ole näytettäviä elementtejä.',
    cardExact: 'tasan {0}', cardMin: 'vähintään {0}', cardMax: 'enintään {0}', cardRange: '{0} - {1}',
    'type.text': 'Teksti', 'type.coded': 'Koodattu teksti (valitaan luettelosta)', 'type.option': 'Yksi kiinteistä vaihtoehdoista', 'type.quantity': 'Määrä ja yksikkö', 'type.count': 'Kokonaisluku', 'type.decimal': 'Luku',
    'type.ratio': 'Suhde', 'type.range': 'Vaihteluväli (alaraja - yläraja)', low: 'alaraja', high: 'yläraja', choiceOne: 'Anna yksi näistä', choiceUpToOne: 'Anna enintään yksi näistä', 'type.date': 'Päivämäärä', 'type.datetime': 'Päivämäärä ja kellonaika', 'type.time': 'Kellonaika', 'type.period': 'Ajanjakso (alku - loppu)',
    'type.id': 'Tunniste', 'type.bool': 'Kyllä / ei', 'type.link': 'Linkki toiseen tietueeseen', 'type.group': 'Elementtiryhmä', 'type.sliced': 'Jaettu nimettyihin lajeihin', 'type.choice': 'Yksi useista arvotyypeistä', ifLink: 'Jos linkki', 'bind.required': 'Oltava koodistosta',
    'bind.extensible': 'Tästä koodistosta, jos siinä on sopiva koodi', 'bind.preferred': 'Ensisijaisesti koodistosta', 'bind.example': 'Esimerkiksi koodistosta',
    'bind.maximum': 'Vain koodit koodistosta', 'bind.minimum': 'Tuettava vähintään koodistoa', 'bind.current': 'Uudet tietueet koodistosta',
    'bind.ui': 'Käyttäjille tarjotaan koodistosta', 'bind.starter': 'Yleensä koodistosta', 'bind.component': 'Osittain koodistosta', 'bind.also': 'Myös koodistosta',
    'bind.when': 'Kun {0}, {1}', grouping: 'Ryhmittely luettavuuden vuoksi', mandatory: 'Pakollinen', optional: 'Valinnainen', repeats: 'Toistuva', mustSupport: 'Tuettava',
    mustSupportTitle: 'Järjestelmien on pystyttävä lähettämään ja vastaanottamaan tämä tieto', 'view.overview': 'Yleiskatsaus', 'view.data': 'Tiedot',
    'view.mindmap': 'Miellekartta', 'view.form': 'Lomake', 'view.exchange': 'Tiedonvaihto', views: 'Näkymä', models: 'Kliininen malli', keyElements: 'Keskeiset elementit',
    keyTitle: 'Elementit, joita profiili vaatii, tukee tai muuttaa', allElements: 'Kaikki elementit', allTitle: 'Kaikki elementit, jotka profiili sallii',
    elementsShown: 'Näytettävät elementit', allViews: 'Kaikki kliiniset näkymät', otherProfiles: 'Muut profiilit', profile: 'Profiili', chooseProfile: 'Valitse profiili',
    useCase: 'Käyttötapaus - yhdistää useita profiileja', experimental: 'kokeellinen', concept: 'Käsite', description: 'Kuvaus', purpose: 'Tarkoitus', use: 'Käyttö',
    misuse: 'Virheellinen käyttö', rules: 'Säännöt', keywords: 'Avainsanat', dataElement1: 'tietoelementti', dataElements: 'tietoelementit', mandatoryCount: 'pakolliset', mustSupportCount: 'tuettavat',
    resource: 'FHIR-resurssi', basedOn: 'Perustuu', profileVersion: 'Profiili (versio {0})', specification: 'Määrittely', openIn: 'Avaa oppaassa {0}',
    examplesFrom: 'Esimerkkiarvojen lähde', publisher: 'Julkaisija', languages: 'Kielet', builtFrom: 'Osat', dataTypes: 'Tietotyypit', refersTo: 'Viittaa kohteeseen',
    example: 'Esimerkki', allowedValues: 'Sallitut arvot', showPaths: 'Näytä FHIR-polut', system: 'Järjestelmä',
    legend: 'Selite', lgLink: 'Linkki toiseen tietueeseen', lgGroup: 'Ryhmä', lgRef: 'Tietuetyyppi, johon linkitetään', lgCard: 'Kuinka monta kertaa voi esiintyä', dataElement: 'Tietoelementti', zoomIn: 'Lähennä',
    zoomOut: 'Loitonna', expandAll: 'Laajenna kaikki', collapseAll: 'Supista kaikki', element1: '{0} elementti', elementN: '{0} elementtiä', fhirDefinition: 'FHIR-määritelmä',
    open: 'Avaa', close: 'Sulje', mindmapOf: 'Miellekartta: {0}', fill: 'Täytä esimerkkitiedoilla', clear: 'Tyhjennä esimerkkitiedot', noExamples: 'Oppaassa ei ole esimerkkiä tästä profiilista',
    choose: 'Valitse...', codes: 'koodeja: {0}', per: 'per',
    to: 'loppu', from: 'alku', unit: 'yksikkö', select: 'Valitse: {0}', anyResource: 'mikä tahansa resurssi', amount: 'määrä', numerator: 'osoittaja', denominator: 'nimittäjä',
    numeratorUnit: 'osoittajan yksikkö', denominatorUnit: 'nimittäjän yksikkö', steps: 'Vaiheet', refOnly: 'vain viittaus',
    sentAsLink: 'Lähetetään linkkinä olemassa olevaan tietueeseen ({0}), ei kopiona.', readsFirst: 'Lukee ensin: {0}.', statusAfter: 'Tila tämän vaiheen jälkeen',
    whatSent: 'Mitä lähetetään', pageTitle: 'Kliiniset näkymät: {0}', 'status.draft': 'luonnos', 'status.active': 'voimassa', 'status.retired': 'poistettu käytöstä',
    'status.unknown': 'tuntematon', intro: 'Tiedot, joita nämä profiilit välittävät: kustakin yleiskatsaus, tietotaulukko, miellekartta ja lomake.', built: 'koottu',
    tab: 'Kliininen näkymä', heading: 'Kliininen näkymä', profileIntro: 'Profiilin elementit sellaisina kuin kliinikot ne näkevät: tietotaulukko, miellekartta ja lomake.',
    'value.Range': 'Vaihteluväli', 'value.Minimum': 'Vähintään', 'value.Maximum': 'Enintään', 'value.Rule': 'Sääntö', 'value.Fixed': 'Kiinteä', 'value.Unit': 'Yksikkö',
    search: 'Kirjoita hakeaksesi - {0}', firstCodes: 'Näytetään {1} koodista ensimmäiset {0}',
    yes: 'Kyllä', no: 'Ei',
    noExampleValues: 'Esimerkissä ei ole arvoja näille elementeille'
  },
  fr: {
    changesMeaning: 'Change le sens', changesMeaningTitle: 'Peut changer le sens de l’enregistrement auquel il appartient',
    noKeyElements: 'Ce profil n\'a aucun élément clé.', noElements: 'Ce profil n\'a aucun élément à afficher.',
    cardExact: 'exactement {0}', cardMin: 'au moins {0}', cardMax: 'au plus {0}', cardRange: 'de {0} à {1}',
    'type.text': 'Texte', 'type.coded': 'Texte codé (choisi dans une liste)', 'type.option': 'Une option parmi une liste fixe', 'type.quantity': 'Quantité avec unité', 'type.count': 'Nombre entier', 'type.decimal': 'Nombre',
    'type.ratio': 'Rapport', 'type.range': 'Plage (minimum - maximum)', low: 'minimum', high: 'maximum', choiceOne: 'Indiquer l’un de ces éléments', choiceUpToOne: 'Indiquer au plus l’un de ces éléments', 'type.date': 'Date', 'type.datetime': 'Date et heure', 'type.time': 'Heure', 'type.period': 'Période (du - au)', 'type.id': 'Identifiant',
    'type.bool': 'Oui / non', 'type.link': 'Lien vers un autre enregistrement', 'type.group': 'Groupe d\'éléments', 'type.sliced': 'Divisé en types nommés', 'type.choice': 'Un parmi plusieurs types de valeur', ifLink: 'S’il s’agit d’un lien', 'bind.required': 'Doit être issu de',
    'bind.extensible': 'Issu de cette liste si elle contient un code adapté', 'bind.preferred': 'De préférence issu de', 'bind.example': 'Par exemple issu de',
    'bind.maximum': 'Uniquement des codes issus de', 'bind.minimum': 'Doit au moins prendre en charge', 'bind.current': 'Nouveaux enregistrements issus de',
    'bind.ui': 'Proposé aux utilisateurs à partir de', 'bind.starter': 'Généralement issu de', 'bind.component': 'En partie issu de', 'bind.also': 'Également issu de',
    'bind.when': 'Si {0}, {1}', grouping: 'Regroupement pour la lisibilité', mandatory: 'Obligatoire', optional: 'Facultatif', repeats: 'Répétable', mustSupport: 'Must-Support',
    mustSupportTitle: 'Les systèmes doivent pouvoir envoyer et recevoir cet élément', 'view.overview': 'Aperçu', 'view.data': 'Données', 'view.mindmap': 'Carte mentale',
    'view.form': 'Formulaire', 'view.exchange': 'Échange', views: 'Vue', models: 'Modèle clinique', keyElements: 'Éléments clés',
    keyTitle: 'Les éléments que ce profil exige, prend en charge ou modifie', allElements: 'Tous les éléments', allTitle: 'Tous les éléments autorisés par ce profil',
    elementsShown: 'Éléments affichés', allViews: 'Toutes les vues cliniques', otherProfiles: 'Autres profils', profile: 'Profil', chooseProfile: 'Choisir un profil',
    useCase: 'Cas d\'usage - combine plusieurs profils', experimental: 'expérimental', concept: 'Concept', description: 'Description', purpose: 'Objectif', use: 'Utilisation',
    misuse: 'Mauvaise utilisation', rules: 'Règles', keywords: 'Mots-clés', dataElement1: 'élément de données', dataElements: 'éléments de données', mandatoryCount: 'obligatoires', mustSupportCount: 'Must-Support',
    resource: 'Ressource FHIR', basedOn: 'Basé sur', profileVersion: 'Profil (version {0})', specification: 'Spécification', openIn: 'Ouvrir dans {0}',
    examplesFrom: 'Exemples de valeurs issus de', publisher: 'Éditeur', languages: 'Langues', builtFrom: 'Composé de', dataTypes: 'Types de données', refersTo: 'Fait référence à',
    example: 'Exemple', allowedValues: 'Valeurs autorisées', showPaths: 'Afficher les chemins FHIR', system: 'Système',
    legend: 'Légende', lgLink: 'Renvoi vers un autre enregistrement', lgGroup: 'Groupe', lgRef: 'Type d\'enregistrement visé', lgCard: 'Nombre d\'occurrences possibles', dataElement: 'Élément de données',
    zoomIn: 'Zoom avant', zoomOut: 'Zoom arrière', expandAll: 'Tout développer', collapseAll: 'Tout réduire', element1: '{0} élément', elementN: '{0} éléments',
    fhirDefinition: 'Définition FHIR', open: 'Ouvrir', close: 'Fermer', mindmapOf: 'Carte mentale de {0}', fill: 'Remplir avec des données d\'exemple',
    clear: 'Effacer les données d\'exemple', noExamples: 'Le guide ne contient aucun exemple de ce profil', choose: 'Choisir...',
    codes: '{0} codes', per: 'par', to: 'au', from: 'du', unit: 'unité', select: 'Sélectionner {0}', anyResource: 'n\'importe quelle ressource', amount: 'valeur',
    numerator: 'numérateur', denominator: 'dénominateur', numeratorUnit: 'unité du numérateur', denominatorUnit: 'unité du dénominateur', steps: 'Étapes',
    refOnly: 'référence uniquement', sentAsLink: 'Envoyé sous forme de lien vers l\'enregistrement existant ({0}), sans copie.', readsFirst: 'Lit d\'abord : {0}.',
    statusAfter: 'Statut après cette étape', whatSent: 'Ce qui est envoyé', pageTitle: 'Vues cliniques de {0}', 'status.draft': 'brouillon', 'status.active': 'actif',
    'status.retired': 'retiré', 'status.unknown': 'inconnu',
    intro: 'Les données échangées par ces profils : pour chacun, un aperçu, un tableau de données, une carte mentale et un formulaire.', built: 'généré le', tab: 'Vue clinique',
    heading: 'Vue clinique', profileIntro: 'Les éléments de ce profil tels que les cliniciens les voient : un tableau de données, une carte mentale et un formulaire.',
    'value.Range': 'Plage', 'value.Minimum': 'Minimum', 'value.Maximum': 'Maximum', 'value.Rule': 'Règle', 'value.Fixed': 'Fixe', 'value.Unit': 'Unité',
    search: 'Tapez pour rechercher - {0}', firstCodes: 'Affiche les {0} premiers codes sur {1}',
    yes: 'Oui', no: 'Non',
    noExampleValues: 'L\'exemple ne contient aucune valeur pour ces éléments'
  },
  it: {
    changesMeaning: 'Cambia il significato', changesMeaningTitle: 'Può cambiare il significato del record a cui appartiene',
    noKeyElements: 'Questo profilo non ha elementi chiave.', noElements: 'Questo profilo non ha elementi da mostrare.',
    cardExact: 'esattamente {0}', cardMin: 'almeno {0}', cardMax: 'al massimo {0}', cardRange: 'da {0} a {1}',
    'type.text': 'Testo', 'type.coded': 'Testo codificato (scelto da un elenco)', 'type.option': 'Una tra opzioni fisse', 'type.quantity': 'Quantità con unità', 'type.count': 'Numero intero', 'type.decimal': 'Numero',
    'type.ratio': 'Rapporto', 'type.range': 'Intervallo (minimo - massimo)', low: 'minimo', high: 'massimo', choiceOne: 'Indicare uno di questi', choiceUpToOne: 'Indicare al massimo uno di questi', 'type.date': 'Data', 'type.datetime': 'Data e ora', 'type.time': 'Ora', 'type.period': 'Periodo (da - a)', 'type.id': 'Identificativo',
    'type.bool': 'Sì / no', 'type.link': 'Collegamento a un altro record', 'type.group': 'Gruppo di elementi', 'type.sliced': 'Suddiviso in tipi con nome', 'type.choice': 'Uno tra più tipi di valore', ifLink: 'Se è un collegamento', 'bind.required': 'Deve provenire da',
    'bind.extensible': 'Da questo elenco quando contiene un codice adatto', 'bind.preferred': 'Preferibilmente da', 'bind.example': 'Ad esempio da',
    'bind.maximum': 'Solo codici da', 'bind.minimum': 'Deve supportare almeno', 'bind.current': 'Nuovi record da', 'bind.ui': 'Proposto agli utenti da',
    'bind.starter': 'Di solito da', 'bind.component': 'In parte da', 'bind.also': 'Anche da', 'bind.when': 'Se {0}, {1}', grouping: 'Raggruppamento per la leggibilità',
    mandatory: 'Obbligatorio', optional: 'Facoltativo', repeats: 'Ripetibile', mustSupport: 'Must Support',
    mustSupportTitle: 'I sistemi devono essere in grado di inviare e ricevere questo elemento', 'view.overview': 'Panoramica', 'view.data': 'Dati', 'view.mindmap': 'Mappa mentale',
    'view.form': 'Modulo', 'view.exchange': 'Scambio', views: 'Vista', models: 'Modello clinico', keyElements: 'Elementi chiave',
    keyTitle: 'Gli elementi che questo profilo richiede, supporta o modifica', allElements: 'Tutti gli elementi', allTitle: 'Tutti gli elementi ammessi da questo profilo',
    elementsShown: 'Elementi mostrati', allViews: 'Tutte le viste cliniche', otherProfiles: 'Altri profili', profile: 'Profilo', chooseProfile: 'Scegli un profilo',
    useCase: 'Caso d\'uso - combina più profili', experimental: 'sperimentale', concept: 'Concetto', description: 'Descrizione', purpose: 'Scopo', use: 'Uso',
    misuse: 'Uso improprio', rules: 'Regole', keywords: 'Parole chiave', dataElement1: 'elemento dati', dataElements: 'elementi dati', mandatoryCount: 'obbligatori', mustSupportCount: 'Must Support',
    resource: 'Risorsa FHIR', basedOn: 'Basato su', profileVersion: 'Profilo (versione {0})', specification: 'Specifica', openIn: 'Apri in {0}',
    examplesFrom: 'Valori di esempio da', publisher: 'Editore', languages: 'Lingue', builtFrom: 'Composto da', dataTypes: 'Tipi di dati', refersTo: 'Fa riferimento a',
    example: 'Esempio', allowedValues: 'Valori ammessi', showPaths: 'Mostra percorsi FHIR', system: 'Sistema',
    legend: 'Legenda', lgLink: 'Rimando a un altro record', lgGroup: 'Gruppo', lgRef: 'Tipo di record a cui rimanda', lgCard: 'Quante volte può comparire', dataElement: 'Elemento dati', zoomIn: 'Ingrandisci', zoomOut: 'Riduci',
    expandAll: 'Espandi tutto', collapseAll: 'Comprimi tutto', element1: '{0} elemento', elementN: '{0} elementi', fhirDefinition: 'Definizione FHIR', open: 'Apri',
    close: 'Chiudi', mindmapOf: 'Mappa mentale di {0}', fill: 'Compila con dati di esempio', clear: 'Cancella dati di esempio', noExamples: 'La guida non contiene esempi di questo profilo',
    choose: 'Scegli...', codes: '{0} codici', per: 'per', to: 'a',
    from: 'da', unit: 'unità', select: 'Seleziona {0}', anyResource: 'qualsiasi risorsa', amount: 'valore', numerator: 'numeratore', denominator: 'denominatore',
    numeratorUnit: 'unità del numeratore', denominatorUnit: 'unità del denominatore', steps: 'Passaggi', refOnly: 'solo riferimento',
    sentAsLink: 'Inviato come collegamento al record esistente ({0}), senza copiarlo.', readsFirst: 'Legge prima: {0}.', statusAfter: 'Stato dopo questo passaggio',
    whatSent: 'Cosa viene inviato', pageTitle: 'Viste cliniche di {0}', 'status.draft': 'bozza', 'status.active': 'attivo', 'status.retired': 'ritirato',
    'status.unknown': 'sconosciuto', intro: 'I dati scambiati da questi profili: per ciascuno una panoramica, una tabella dei dati, una mappa mentale e un modulo.',
    built: 'generato il', tab: 'Vista clinica', heading: 'Vista clinica',
    profileIntro: 'Gli elementi di questo profilo come li vedono i clinici: una tabella dei dati, una mappa mentale e un modulo.', 'value.Range': 'Intervallo',
    'value.Minimum': 'Minimo', 'value.Maximum': 'Massimo', 'value.Rule': 'Regola', 'value.Fixed': 'Fisso', 'value.Unit': 'Unità',
    search: 'Digita per cercare - {0}', firstCodes: 'Mostra i primi {0} di {1} codici',
    yes: 'Sì', no: 'No',
    noExampleValues: 'L\'esempio non contiene valori per questi elementi'
  },
  ko: {
    changesMeaning: '의미 변경', changesMeaningTitle: '속한 기록의 의미를 바꿀 수 있습니다',
    noKeyElements: '이 프로파일에는 핵심 요소가 없습니다.', noElements: '이 프로파일에는 표시할 요소가 없습니다.',
    cardExact: '정확히 {0}개', cardMin: '최소 {0}개', cardMax: '최대 {0}개', cardRange: '{0}~{1}개',
    'type.text': '텍스트', 'type.coded': '코드화된 텍스트 (목록에서 선택)', 'type.option': '정해진 선택지 중 하나', 'type.quantity': '단위가 있는 수량', 'type.count': '정수', 'type.decimal': '숫자', 'type.ratio': '비율', 'type.range': '범위 (하한 - 상한)', low: '하한', high: '상한', choiceOne: '이 중 하나를 입력', choiceUpToOne: '이 중 최대 하나를 입력', 'type.date': '날짜',
    'type.datetime': '날짜 및 시간', 'type.time': '시간', 'type.period': '기간 (시작 - 종료)', 'type.id': '식별자', 'type.bool': '예 / 아니요', 'type.link': '다른 기록으로의 링크', 'type.group': '요소 그룹', 'type.sliced': '이름 있는 종류로 나뉨', 'type.choice': '여러 값 유형 중 하나', ifLink: '링크인 경우',
    'bind.required': '반드시 다음에서', 'bind.extensible': '알맞은 코드가 있으면 이 목록에서', 'bind.preferred': '가급적 다음에서', 'bind.example': '예를 들어 다음에서', 'bind.maximum': '다음 목록의 코드만',
    'bind.minimum': '최소한 다음을 지원해야 함', 'bind.current': '새 기록은 다음에서', 'bind.ui': '사용자에게 제시하는 목록', 'bind.starter': '주로 다음에서', 'bind.component': '일부는 다음에서', 'bind.also': '다음에서도',
    'bind.when': '{0}인 경우 {1}', grouping: '읽기 쉽게 묶은 그룹', mandatory: '필수', optional: '선택 사항', repeats: '반복 가능', mustSupport: '반드시 지원', mustSupportTitle: '시스템은 이 항목을 송수신할 수 있어야 합니다',
    'view.overview': '개요', 'view.data': '데이터', 'view.mindmap': '마인드맵', 'view.form': '양식', 'view.exchange': '교환', views: '보기', models: '임상 모델', keyElements: '핵심 요소',
    keyTitle: '이 프로파일이 요구, 지원 또는 변경하는 요소', allElements: '모든 요소', allTitle: '이 프로파일이 허용하는 모든 요소', elementsShown: '표시된 요소', allViews: '모든 임상 뷰', otherProfiles: '다른 프로파일',
    profile: '프로파일', chooseProfile: '프로파일 선택', useCase: '사용 사례 - 여러 프로파일을 결합', experimental: '실험적', concept: '개념', description: '설명', purpose: '목적', use: '용도', misuse: '오용',
    rules: '규칙', keywords: '키워드', dataElement1: '데이터 요소', dataElements: '데이터 요소', mandatoryCount: '필수', mustSupportCount: '반드시 지원', resource: 'FHIR 리소스', basedOn: '기반', profileVersion: '프로파일 (버전 {0})',
    specification: '사양', openIn: '{0}에서 열기', examplesFrom: '예시 값 출처', publisher: '게시자', languages: '언어', builtFrom: '구성', dataTypes: '데이터 유형', refersTo: '참조 대상', example: '예시',
    allowedValues: '허용 값', showPaths: 'FHIR 경로 표시', system: '시스템', legend: '범례', lgLink: '다른 기록으로 연결', lgGroup: '그룹', lgRef: '연결되는 기록의 종류', lgCard: '나올 수 있는 횟수', dataElement: '데이터 요소', zoomIn: '확대', zoomOut: '축소',
    expandAll: '모두 펼치기', collapseAll: '모두 접기', element1: '요소 {0}개', elementN: '요소 {0}개', fhirDefinition: 'FHIR 정의', open: '열기', close: '닫기', mindmapOf: '{0} 마인드맵',
    fill: '예시 데이터 채우기', clear: '예시 데이터 지우기', noExamples: '이 가이드에는 이 프로파일의 예시가 없습니다', choose: '선택...', codes: '코드 {0}개', per: '/', to: '~', from: '시작',
    unit: '단위', select: '{0} 선택', anyResource: '모든 리소스', amount: '수량', numerator: '분자', denominator: '분모', numeratorUnit: '분자 단위', denominatorUnit: '분모 단위', steps: '단계',
    refOnly: '참조만', sentAsLink: '기존 {0} 기록에 대한 링크로 전송되며 복사되지 않습니다.', readsFirst: '먼저 읽음: {0}.', statusAfter: '이 단계 이후 상태', whatSent: '전송 내용', pageTitle: '{0} 임상 뷰',
    'status.draft': '초안', 'status.active': '활성', 'status.retired': '사용 중지', 'status.unknown': '알 수 없음', intro: '이 프로파일들이 교환하는 데이터를 각각 개요, 데이터 표, 마인드맵, 양식 미리보기로 보여 줍니다.',
    built: '빌드', tab: '임상 뷰', heading: '임상 뷰', profileIntro: '임상의가 보는 방식으로 정리한 이 프로파일의 요소: 데이터 표, 마인드맵, 양식 미리보기.', 'value.Range': '범위', 'value.Minimum': '최소',
    'value.Maximum': '최대', 'value.Rule': '규칙', 'value.Fixed': '고정값', 'value.Unit': '단위',
    search: '입력하여 검색 - {0}', firstCodes: '전체 {1}개 코드 중 처음 {0}개 표시',
    yes: '예', no: '아니요',
    noExampleValues: '예시에 이 요소들의 값이 없습니다'
  },
  nb: {
    changesMeaning: 'Endrer betydning', changesMeaningTitle: 'Kan endre betydningen av posten den hører til',
    noKeyElements: 'Denne profilen har ingen nøkkelelementer.', noElements: 'Denne profilen har ingen elementer å vise.',
    cardExact: 'nøyaktig {0}', cardMin: 'minst {0}', cardMax: 'høyst {0}', cardRange: '{0} til {1}',
    'type.text': 'Tekst', 'type.coded': 'Kodet tekst (velges fra en liste)', 'type.option': 'Ett av et fast sett med alternativer', 'type.quantity': 'Mengde med enhet', 'type.count': 'Heltall', 'type.decimal': 'Tall',
    'type.ratio': 'Forhold', 'type.range': 'Intervall (nedre - øvre grense)', low: 'nedre grense', high: 'øvre grense', choiceOne: 'Oppgi ett av disse', choiceUpToOne: 'Oppgi høyst ett av disse', 'type.date': 'Dato', 'type.datetime': 'Dato og tid', 'type.time': 'Tid', 'type.period': 'Periode (fra - til)', 'type.id': 'Identifikator',
    'type.bool': 'Ja / nei', 'type.link': 'Lenke til en annen post', 'type.group': 'Gruppe av elementer', 'type.sliced': 'Delt inn i navngitte typer', 'type.choice': 'En av flere typer verdier', ifLink: 'Hvis en lenke', 'bind.required': 'Må være fra',
    'bind.extensible': 'Fra denne listen når den har en passende kode', 'bind.preferred': 'Helst fra', 'bind.example': 'For eksempel fra', 'bind.maximum': 'Bare koder fra',
    'bind.minimum': 'Må minst støtte', 'bind.current': 'Nye poster fra', 'bind.ui': 'Tilbys brukere fra', 'bind.starter': 'Vanligvis fra', 'bind.component': 'Delvis fra',
    'bind.also': 'Også fra', 'bind.when': 'Når {0}, {1}', grouping: 'Gruppering for lesbarhet', mandatory: 'Obligatorisk', optional: 'Valgfri', repeats: 'Kan gjentas',
    mustSupport: 'Må støttes', mustSupportTitle: 'Systemer må kunne sende og motta dette', 'view.overview': 'Oversikt', 'view.data': 'Data', 'view.mindmap': 'Tankekart',
    'view.form': 'Skjema', 'view.exchange': 'Utveksling', views: 'Visning', models: 'Klinisk modell', keyElements: 'Nøkkelelementer',
    keyTitle: 'Elementene som denne profilen krever, støtter eller endrer', allElements: 'Alle elementer', allTitle: 'Alle elementer som denne profilen tillater',
    elementsShown: 'Viste elementer', allViews: 'Alle kliniske visninger', otherProfiles: 'Andre profiler', profile: 'Profil', chooseProfile: 'Velg en profil',
    useCase: 'Brukstilfelle - kombinerer flere profiler', experimental: 'eksperimentell', concept: 'Begrep', description: 'Beskrivelse', purpose: 'Formål', use: 'Bruk',
    misuse: 'Feil bruk', rules: 'Regler', keywords: 'Nøkkelord', dataElement1: 'dataelement', dataElements: 'dataelementer', mandatoryCount: 'obligatoriske', mustSupportCount: 'må støttes',
    resource: 'FHIR-ressurs', basedOn: 'Basert på', profileVersion: 'Profil (versjon {0})', specification: 'Spesifikasjon', openIn: 'Åpne i {0}',
    examplesFrom: 'Eksempelverdier fra', publisher: 'Utgiver', languages: 'Språk', builtFrom: 'Bygget opp av', dataTypes: 'Datatyper', refersTo: 'Viser til', example: 'Eksempel',
    allowedValues: 'Tillatte verdier', showPaths: 'Vis FHIR-stier', system: 'System', legend: 'Tegnforklaring', lgLink: 'Lenke til en annen post', lgGroup: 'Gruppe', lgRef: 'Hvilken type post det lenker til', lgCard: 'Hvor mange ganger det kan forekomme',
    dataElement: 'Dataelement', zoomIn: 'Zoom inn', zoomOut: 'Zoom ut', expandAll: 'Utvid alle', collapseAll: 'Skjul alle', element1: '{0} element', elementN: '{0} elementer',
    fhirDefinition: 'FHIR-definisjon', open: 'Åpne', close: 'Lukk', mindmapOf: 'Tankekart over {0}', fill: 'Fyll ut med eksempeldata', clear: 'Fjern eksempeldata', noExamples: 'Veiledningen har ikke noe eksempel på denne profilen',
    choose: 'Velg...', codes: '{0} koder', per: 'per', to: 'til',
    from: 'fra', unit: 'enhet', select: 'Velg {0}', anyResource: 'hvilken som helst ressurs', amount: 'mengde', numerator: 'teller', denominator: 'nevner',
    numeratorUnit: 'tellerens enhet', denominatorUnit: 'nevnerens enhet', steps: 'Trinn', refOnly: 'kun referanse',
    sentAsLink: 'Sendes som en lenke til den eksisterende posten ({0}), kopieres ikke.', readsFirst: 'Leser først: {0}.', statusAfter: 'Status etter dette trinnet',
    whatSent: 'Hva som sendes', pageTitle: 'Kliniske visninger for {0}', 'status.draft': 'utkast', 'status.active': 'aktiv', 'status.retired': 'utgått', 'status.unknown': 'ukjent',
    intro: 'Dataene disse profilene utveksler: en oversikt, en datatabell, et tankekart og et skjema for hver av dem.', built: 'bygget', tab: 'Klinisk visning',
    heading: 'Klinisk visning', profileIntro: 'Profilens elementer slik klinikere ser dem: en datatabell, et tankekart og et skjema.', 'value.Range': 'Intervall',
    'value.Minimum': 'Minst', 'value.Maximum': 'Høyst', 'value.Rule': 'Regel', 'value.Fixed': 'Fast', 'value.Unit': 'Enhet',
    search: 'Skriv for å søke - {0}', firstCodes: 'Viser de første {0} av {1} koder',
    yes: 'Ja', no: 'Nei',
    noExampleValues: 'Eksempelet har ingen verdier for disse elementene'
  },
  nl: {
    changesMeaning: 'Verandert betekenis', changesMeaningTitle: 'Kan de betekenis veranderen van het record waartoe het behoort',
    noKeyElements: 'Dit profiel heeft geen kernelementen.', noElements: 'Dit profiel heeft geen elementen om te tonen.',
    cardExact: 'precies {0}', cardMin: 'minstens {0}', cardMax: 'hoogstens {0}', cardRange: '{0} tot {1}',
    'type.text': 'Tekst', 'type.coded': 'Gecodeerde tekst (gekozen uit een lijst)', 'type.option': 'Een van een vaste set opties', 'type.quantity': 'Hoeveelheid met eenheid', 'type.count': 'Geheel getal', 'type.decimal': 'Getal',
    'type.ratio': 'Verhouding', 'type.range': 'Bereik (ondergrens - bovengrens)', low: 'ondergrens', high: 'bovengrens', choiceOne: 'Geef een van deze op', choiceUpToOne: 'Geef hoogstens een van deze op', 'type.date': 'Datum', 'type.datetime': 'Datum en tijd', 'type.time': 'Tijd', 'type.period': 'Periode (van - tot)', 'type.id': 'Identificatie',
    'type.bool': 'Ja / nee', 'type.link': 'Verwijzing naar een ander record', 'type.group': 'Groep elementen', 'type.sliced': 'Opgesplitst in benoemde soorten', 'type.choice': 'Een van meerdere soorten waarden', ifLink: 'Als het een verwijzing is', 'bind.required': 'Moet komen uit',
    'bind.extensible': 'Uit deze lijst als die een passende code bevat', 'bind.preferred': 'Bij voorkeur uit', 'bind.example': 'Bijvoorbeeld uit', 'bind.maximum': 'Alleen codes uit',
    'bind.minimum': 'Moet minimaal ondersteunen', 'bind.current': 'Nieuwe records uit', 'bind.ui': 'Aan gebruikers aangeboden uit', 'bind.starter': 'Meestal uit',
    'bind.component': 'Deels uit', 'bind.also': 'Ook uit', 'bind.when': 'Als {0}, {1}', grouping: 'Groepering voor leesbaarheid', mandatory: 'Vereist', optional: 'Optioneel',
    repeats: 'Herhaalbaar', mustSupport: 'Moet ondersteunen', mustSupportTitle: 'Systemen moeten dit kunnen verzenden en ontvangen', 'view.overview': 'Overzicht',
    'view.data': 'Gegevens', 'view.mindmap': 'Mindmap', 'view.form': 'Formulier', 'view.exchange': 'Uitwisseling', views: 'Weergave', models: 'Klinisch model',
    keyElements: 'Kernelementen', keyTitle: 'De elementen die dit profiel vereist, ondersteunt of wijzigt', allElements: 'Alle elementen',
    allTitle: 'Alle elementen die dit profiel toestaat', elementsShown: 'Getoonde elementen', allViews: 'Alle klinische weergaven', otherProfiles: 'Andere profielen',
    profile: 'Profiel', chooseProfile: 'Kies een profiel', useCase: 'Use case - combineert meerdere profielen', experimental: 'experimenteel', concept: 'Concept',
    description: 'Omschrijving', purpose: 'Doel', use: 'Gebruik', misuse: 'Onjuist gebruik', rules: 'Regels', keywords: 'Trefwoorden', dataElement1: 'gegevenselement', dataElements: 'gegevenselementen',
    mandatoryCount: 'vereist', mustSupportCount: 'moet ondersteunen', resource: 'FHIR-resource', basedOn: 'Gebaseerd op', profileVersion: 'Profiel (versie {0})',
    specification: 'Specificatie', openIn: 'Openen in {0}', examplesFrom: 'Voorbeeldwaarden uit', publisher: 'Uitgever', languages: 'Talen', builtFrom: 'Opgebouwd uit',
    dataTypes: 'Datatypes', refersTo: 'Verwijst naar', example: 'Voorbeeld', allowedValues: 'Toegestane waarden', showPaths: 'FHIR-paden tonen', system: 'Systeem',
    legend: 'Legenda', lgLink: 'Verwijzing naar een ander record', lgGroup: 'Groep', lgRef: 'Soort record waarnaar verwezen wordt', lgCard: 'Hoe vaak het mag voorkomen', dataElement: 'Gegevenselement', zoomIn: 'Inzoomen', zoomOut: 'Uitzoomen',
    expandAll: 'Alles uitklappen', collapseAll: 'Alles inklappen', element1: '{0} element', elementN: '{0} elementen', fhirDefinition: 'FHIR-definitie', open: 'Openen',
    close: 'Sluiten', mindmapOf: 'Mindmap van {0}', fill: 'Invullen met voorbeeldgegevens', clear: 'Voorbeeldgegevens wissen', noExamples: 'De gids bevat geen voorbeeld van dit profiel',
    choose: 'Kies...', codes: '{0} codes', per: 'per', to: 'tot', from: 'van',
    unit: 'eenheid', select: 'Selecteer {0}', anyResource: 'willekeurige resource', amount: 'hoeveelheid', numerator: 'teller', denominator: 'noemer',
    numeratorUnit: 'eenheid van de teller', denominatorUnit: 'eenheid van de noemer', steps: 'Stappen', refOnly: 'alleen verwijzing',
    sentAsLink: 'Wordt verzonden als verwijzing naar het bestaande record ({0}), niet gekopieerd.', readsFirst: 'Leest eerst: {0}.', statusAfter: 'Status na deze stap',
    whatSent: 'Wat wordt verzonden', pageTitle: 'Klinische weergaven voor {0}', 'status.draft': 'ontwerp', 'status.active': 'actief', 'status.retired': 'buiten gebruik',
    'status.unknown': 'onbekend', intro: 'De gegevens die deze profielen uitwisselen: per profiel een overzicht, een gegevenstabel, een mindmap en een formuliervoorbeeld.',
    built: 'gegenereerd', tab: 'Klinische weergave', heading: 'Klinische weergave',
    profileIntro: 'De elementen van dit profiel zoals zorgverleners ze zien: een gegevenstabel, een mindmap en een formuliervoorbeeld.', 'value.Range': 'Bereik',
    'value.Minimum': 'Minimaal', 'value.Maximum': 'Maximaal', 'value.Rule': 'Regel', 'value.Fixed': 'Vast', 'value.Unit': 'Eenheid',
    search: 'Typ om te zoeken - {0}', firstCodes: 'Toont de eerste {0} van {1} codes',
    yes: 'Ja', no: 'Nee',
    noExampleValues: 'Het voorbeeld bevat geen waarden voor deze elementen'
  },
  pt: {
    changesMeaning: 'Altera o significado', changesMeaningTitle: 'Pode alterar o significado do registo a que pertence',
    noKeyElements: 'Este perfil não tem elementos principais.', noElements: 'Este perfil não tem elementos para mostrar.',
    cardExact: 'exatamente {0}', cardMin: 'pelo menos {0}', cardMax: 'no máximo {0}', cardRange: 'de {0} a {1}',
    'type.text': 'Texto', 'type.coded': 'Texto codificado (escolhido de uma lista)', 'type.option': 'Uma de um conjunto fixo de opções', 'type.quantity': 'Quantidade com unidade', 'type.count': 'Número inteiro', 'type.decimal': 'Número',
    'type.ratio': 'Razão', 'type.range': 'Intervalo (mínimo - máximo)', low: 'mínimo', high: 'máximo', choiceOne: 'Indique um destes', choiceUpToOne: 'Indique no máximo um destes', 'type.date': 'Data', 'type.datetime': 'Data e hora', 'type.time': 'Hora', 'type.period': 'Período (de - até)', 'type.id': 'Identificador',
    'type.bool': 'Sim / não', 'type.link': 'Link para outro registro', 'type.group': 'Grupo de elementos', 'type.sliced': 'Dividido em tipos nomeados', 'type.choice': 'Um entre vários tipos de valor', ifLink: 'Se for um link', 'bind.required': 'Deve ser da lista',
    'bind.extensible': 'Desta lista, quando houver um código adequado', 'bind.preferred': 'De preferência da lista', 'bind.example': 'Por exemplo, da lista',
    'bind.maximum': 'Somente códigos da lista', 'bind.minimum': 'Deve suportar pelo menos a lista', 'bind.current': 'Novos registros da lista',
    'bind.ui': 'Oferecido aos usuários a partir da lista', 'bind.starter': 'Geralmente da lista', 'bind.component': 'Em parte da lista', 'bind.also': 'Também da lista',
    'bind.when': 'Quando {0}, {1}', grouping: 'Agrupamento para facilitar a leitura', mandatory: 'Obrigatório', optional: 'Opcional', repeats: 'Repetível',
    mustSupport: 'Deve ser suportado', mustSupportTitle: 'Os sistemas devem ser capazes de enviar e receber este elemento', 'view.overview': 'Visão geral', 'view.data': 'Dados',
    'view.mindmap': 'Mapa mental', 'view.form': 'Formulário', 'view.exchange': 'Intercâmbio', views: 'Visualização', models: 'Modelo clínico', keyElements: 'Elementos principais',
    keyTitle: 'Os elementos que este perfil exige, suporta ou altera', allElements: 'Todos os elementos', allTitle: 'Todos os elementos que este perfil permite',
    elementsShown: 'Elementos exibidos', allViews: 'Todas as visões clínicas', otherProfiles: 'Outros perfis', profile: 'Perfil', chooseProfile: 'Escolha um perfil',
    useCase: 'Caso de uso - combina vários perfis', experimental: 'experimental', concept: 'Conceito', description: 'Descrição', purpose: 'Finalidade', use: 'Uso',
    misuse: 'Uso indevido', rules: 'Regras', keywords: 'Palavras-chave', dataElement1: 'elemento de dados', dataElements: 'elementos de dados', mandatoryCount: 'obrigatórios',
    mustSupportCount: 'devem ser suportados', resource: 'Recurso FHIR', basedOn: 'Baseado em', profileVersion: 'Perfil (versão {0})', specification: 'Especificação',
    openIn: 'Abrir em {0}', examplesFrom: 'Fonte dos valores de exemplo', publisher: 'Editor', languages: 'Idiomas', builtFrom: 'Composto por', dataTypes: 'Tipos de dados',
    refersTo: 'Refere-se a', example: 'Exemplo', allowedValues: 'Valores permitidos', showPaths: 'Mostrar caminhos FHIR', system: 'Sistema',
    legend: 'Legenda', lgLink: 'Ligação para outro registro', lgGroup: 'Grupo', lgRef: 'Tipo de registro para o qual aponta', lgCard: 'Quantas vezes pode ocorrer', dataElement: 'Elemento de dados', zoomIn: 'Ampliar', zoomOut: 'Reduzir',
    expandAll: 'Expandir tudo', collapseAll: 'Recolher tudo', element1: '{0} elemento', elementN: '{0} elementos', fhirDefinition: 'Definição FHIR', open: 'Abrir', close: 'Fechar',
    mindmapOf: 'Mapa mental de {0}', fill: 'Preencher com dados de exemplo', clear: 'Limpar dados de exemplo', noExamples: 'O guia não inclui nenhum exemplo deste perfil',
    choose: 'Escolha...', codes: '{0} códigos', per: 'por', to: 'até',
    from: 'de', unit: 'unidade', select: 'Selecionar {0}', anyResource: 'qualquer recurso', amount: 'quantidade', numerator: 'numerador', denominator: 'denominador',
    numeratorUnit: 'unidade do numerador', denominatorUnit: 'unidade do denominador', steps: 'Etapas', refOnly: 'apenas referência',
    sentAsLink: 'Enviado como link para o registro existente ({0}), sem cópia.', readsFirst: 'Consulta antes: {0}.', statusAfter: 'Status após esta etapa',
    whatSent: 'O que é enviado', pageTitle: 'Visões clínicas de {0}', 'status.draft': 'rascunho', 'status.active': 'ativo', 'status.retired': 'descontinuado',
    'status.unknown': 'desconhecido', intro: 'Os dados que estes perfis trocam: uma visão geral, uma tabela de dados, um mapa mental e uma prévia do formulário de cada um.',
    built: 'gerado em', tab: 'Visão clínica', heading: 'Visão clínica',
    profileIntro: 'Os elementos deste perfil como os profissionais de saúde os veem: uma tabela de dados, um mapa mental e uma prévia do formulário.', 'value.Range': 'Intervalo',
    'value.Minimum': 'Mínimo', 'value.Maximum': 'Máximo', 'value.Rule': 'Regra', 'value.Fixed': 'Fixo', 'value.Unit': 'Unidade',
    search: 'Digite para pesquisar - {0}', firstCodes: 'Mostra os primeiros {0} de {1} códigos',
    yes: 'Sim', no: 'Não',
    noExampleValues: 'O exemplo não tem valores para estes elementos'
  },
  zh: {
    changesMeaning: '改变含义', changesMeaningTitle: '可能改变其所属记录的含义',
    noKeyElements: '此Profile没有关键元素。', noElements: '此Profile没有可显示的元素。',
    cardExact: '恰好{0}个', cardMin: '至少{0}个', cardMax: '最多{0}个', cardRange: '{0}至{1}个',
    'type.text': '文本', 'type.coded': '编码文本（从列表中选择）', 'type.option': '固定选项之一', 'type.quantity': '带单位的数量', 'type.count': '整数', 'type.decimal': '数值', 'type.ratio': '比率', 'type.range': '范围（下限 - 上限）', low: '下限', high: '上限', choiceOne: '填写其中一项', choiceUpToOne: '最多填写其中一项', 'type.date': '日期',
    'type.datetime': '日期和时间', 'type.time': '时间', 'type.period': '时间段（起 - 止）', 'type.id': '标识符', 'type.bool': '是 / 否', 'type.link': '链接到另一条记录', 'type.group': '元素组', 'type.sliced': '分为若干命名类别', 'type.choice': '多种值类型之一', ifLink: '如为链接',
    'bind.required': '必须来自', 'bind.extensible': '有合适代码时须来自此列表', 'bind.preferred': '首选来自', 'bind.example': '例如来自', 'bind.maximum': '仅限来自', 'bind.minimum': '至少须支持',
    'bind.current': '新记录来自', 'bind.ui': '向用户提供的选项来自', 'bind.starter': '通常来自', 'bind.component': '部分来自', 'bind.also': '也可来自', 'bind.when': '当{0}时，{1}', grouping: '为便于阅读而分组',
    mandatory: '必需', optional: '可选', repeats: '可重复', mustSupport: '必须支持', mustSupportTitle: '系统必须能够发送和接收此项', 'view.overview': '概览', 'view.data': '数据', 'view.mindmap': '思维导图',
    'view.form': '表单', 'view.exchange': '交换', views: '视图', models: '临床模型', keyElements: '关键元素', keyTitle: '此Profile要求、支持或更改的元素', allElements: '全部元素', allTitle: '此Profile允许的所有元素',
    elementsShown: '显示的元素', allViews: '全部临床视图', otherProfiles: '其他Profile', profile: 'Profile', chooseProfile: '选择Profile', useCase: '使用场景 - 组合多个Profile', experimental: '实验性',
    concept: '概念', description: '描述', purpose: '目的', use: '用途', misuse: '误用', rules: '规则', keywords: '关键词', dataElement1: '数据元素', dataElements: '数据元素', mandatoryCount: '必需', mustSupportCount: '必须支持',
    resource: 'FHIR资源', basedOn: '基于', profileVersion: 'Profile（版本{0}）', specification: '规范', openIn: '在{0}中打开', examplesFrom: '示例值来源', publisher: '发布者', languages: '语言',
    builtFrom: '组成', dataTypes: '数据类型', refersTo: '引用对象', example: '示例', allowedValues: '允许值', showPaths: '显示FHIR路径', system: '系统', legend: '图例', lgLink: '链接到另一条记录', lgGroup: '分组', lgRef: '所链接的记录类型', lgCard: '可出现的次数',
    dataElement: '数据元素', zoomIn: '放大', zoomOut: '缩小', expandAll: '全部展开', collapseAll: '全部折叠', element1: '{0}个元素', elementN: '{0}个元素', fhirDefinition: 'FHIR定义', open: '打开',
    close: '关闭', mindmapOf: '{0}的思维导图', fill: '填入示例数据', clear: '清除示例数据', noExamples: '本指南没有此Profile的示例', choose: '请选择...', codes: '{0}个代码', per: '/',
    to: '至', from: '开始', unit: '单位', select: '选择{0}', anyResource: '任意资源', amount: '数量', numerator: '分子', denominator: '分母', numeratorUnit: '分子单位', denominatorUnit: '分母单位',
    steps: '步骤', refOnly: '仅引用', sentAsLink: '以指向现有{0}记录的链接发送，不复制。', readsFirst: '先读取：{0}。', statusAfter: '此步骤后的状态', whatSent: '发送的内容', pageTitle: '{0}临床视图', 'status.draft': '草稿',
    'status.active': '现行', 'status.retired': '已停用', 'status.unknown': '未知', intro: '这些Profile交换的数据：每个Profile均提供概览、数据表、思维导图和表单预览。', built: '构建于', tab: '临床视图', heading: '临床视图',
    profileIntro: '从临床人员的角度呈现此Profile的元素：数据表、思维导图和表单预览。', 'value.Range': '范围', 'value.Minimum': '最小值', 'value.Maximum': '最大值', 'value.Rule': '规则', 'value.Fixed': '固定值',
    'value.Unit': '单位',
    search: '输入以搜索 - {0}', firstCodes: '显示全部{1}个代码中的前{0}个',
    yes: '是', no: '否',
    noExampleValues: '示例中没有这些元素的值'
  },
  'zh-TW': {
    changesMeaning: '改變含義', changesMeaningTitle: '可能改變其所屬紀錄的含義',
    noKeyElements: '此Profile沒有關鍵元素。', noElements: '此Profile沒有可顯示的元素。',
    cardExact: '恰好{0}個', cardMin: '至少{0}個', cardMax: '最多{0}個', cardRange: '{0}至{1}個',
    'type.text': '文字', 'type.coded': '編碼文字（從清單中選擇）', 'type.option': '固定選項之一', 'type.quantity': '含單位的數量', 'type.count': '整數', 'type.decimal': '數值', 'type.ratio': '比率', 'type.range': '範圍（下限 - 上限）', low: '下限', high: '上限', choiceOne: '填寫其中一項', choiceUpToOne: '最多填寫其中一項', 'type.date': '日期',
    'type.datetime': '日期與時間', 'type.time': '時間', 'type.period': '期間（起 - 迄）', 'type.id': '識別碼', 'type.bool': '是 / 否', 'type.link': '連結至另一筆紀錄', 'type.group': '元素群組', 'type.sliced': '分為若干命名類別', 'type.choice': '多種值類型之一', ifLink: '若為連結',
    'bind.required': '必須來自', 'bind.extensible': '有適用代碼時須來自此清單', 'bind.preferred': '優先來自', 'bind.example': '例如來自', 'bind.maximum': '僅限來自', 'bind.minimum': '至少須支援',
    'bind.current': '新紀錄來自', 'bind.ui': '提供給使用者的選項來自', 'bind.starter': '通常來自', 'bind.component': '部分來自', 'bind.also': '也可來自', 'bind.when': '當{0}時，{1}', grouping: '為便於閱讀而分組',
    mandatory: '必要', optional: '選用', repeats: '可重複', mustSupport: '必須支援', mustSupportTitle: '系統必須能傳送及接收此項目', 'view.overview': '概覽', 'view.data': '資料', 'view.mindmap': '心智圖',
    'view.form': '表單', 'view.exchange': '交換', views: '檢視', models: '臨床模型', keyElements: '關鍵元素', keyTitle: '此Profile要求、支援或變更的元素', allElements: '全部元素', allTitle: '此Profile允許的所有元素',
    elementsShown: '顯示的元素', allViews: '全部臨床檢視', otherProfiles: '其他Profile', profile: 'Profile', chooseProfile: '選擇Profile', useCase: '使用情境 - 結合多個Profile', experimental: '實驗性',
    concept: '概念', description: '說明', purpose: '目的', use: '用途', misuse: '誤用', rules: '規則', keywords: '關鍵字', dataElement1: '資料元素', dataElements: '資料元素', mandatoryCount: '必要', mustSupportCount: '必須支援',
    resource: 'FHIR資源', basedOn: '基於', profileVersion: 'Profile（版本{0}）', specification: '規範', openIn: '在{0}中開啟', examplesFrom: '範例值來源', publisher: '發布者', languages: '語言',
    builtFrom: '組成', dataTypes: '資料類型', refersTo: '參照對象', example: '範例', allowedValues: '允許值', showPaths: '顯示FHIR路徑', system: '系統', legend: '圖例', lgLink: '連結至另一筆紀錄', lgGroup: '群組', lgRef: '所連結的紀錄類型', lgCard: '可出現的次數',
    dataElement: '資料元素', zoomIn: '放大', zoomOut: '縮小', expandAll: '全部展開', collapseAll: '全部收合', element1: '{0}個元素', elementN: '{0}個元素', fhirDefinition: 'FHIR定義', open: '開啟',
    close: '關閉', mindmapOf: '{0}的心智圖', fill: '填入範例資料', clear: '清除範例資料', noExamples: '本指南沒有此Profile的範例', choose: '請選擇...', codes: '{0}個代碼', per: '/',
    to: '至', from: '開始', unit: '單位', select: '選擇{0}', anyResource: '任何資源', amount: '數量', numerator: '分子', denominator: '分母', numeratorUnit: '分子單位', denominatorUnit: '分母單位',
    steps: '步驟', refOnly: '僅參照', sentAsLink: '以連結至既有{0}紀錄的方式傳送，不會複製。', readsFirst: '先讀取：{0}。', statusAfter: '此步驟後的狀態', whatSent: '傳送內容', pageTitle: '{0}臨床檢視', 'status.draft': '草稿',
    'status.active': '現行', 'status.retired': '已停用', 'status.unknown': '未知', intro: '這些Profile交換的資料：每個Profile皆提供概覽、資料表、心智圖與表單預覽。', built: '建置於', tab: '臨床檢視', heading: '臨床檢視',
    profileIntro: '從臨床人員的角度呈現此Profile的元素：資料表、心智圖與表單預覽。', 'value.Range': '範圍', 'value.Minimum': '最小值', 'value.Maximum': '最大值', 'value.Rule': '規則', 'value.Fixed': '固定值',
    'value.Unit': '單位',
    search: '輸入以搜尋 - {0}', firstCodes: '顯示全部{1}個代碼中的前{0}個',
    yes: '是', no: '否',
    noExampleValues: '範例中沒有這些元素的值'
  }
};
// wording the generator writes in English into the data: datatypes ('tt.'), value prefixes and phrases
const PHRASES = {
  en: { anyCodeFrom: 'Any code from {0}', anyCode: 'Any code', valueSet: 'Value set', sameAs: 'Same structure as {0}', or: 'or', 'value.When': 'When {0}: {1}', 'bool.true': 'Yes', 'bool.false': 'No', 'value.Requires': 'Requires', perPart: 'per {0}' },
  sv: {
    'tt.other': 'övrig',
    anyCodeFrom: 'Valfri kod från {0}', anyCode: 'Valfri kod', valueSet: 'Värdemängd', sameAs: 'Samma struktur som {0}', or: 'eller', 'value.When': 'När {0}: {1}', 'value.Requires': 'Kräver', perPart: 'per {0}',
    'value.Type': 'Typ', 'value.System': 'System', 'value.Code': 'Kod', 'value.Value': 'Värde', 'value.Content type': 'Innehållstyp', 'value.Identifier type': 'Identifierartyp', 'value.Currency': 'Valuta', 'value.Use': 'Användning',
    'tt.yes / no': 'ja / nej', 'tt.text': 'text', 'tt.code': 'kod', 'tt.number': 'tal', 'tt.date': 'datum', 'tt.date and time': 'datum och tid', 'tt.time': 'tid', 'tt.period': 'period',
    'tt.amount': 'mängd', 'tt.age': 'ålder', 'tt.duration': 'varaktighet', 'tt.range': 'intervall', 'tt.ratio': 'kvot', 'tt.reference': 'referens', 'tt.web address': 'webbadress',
    'tt.identifier': 'identifierare', 'tt.attachment': 'bilaga', 'tt.note': 'anteckning', 'tt.schedule': 'schema', 'tt.signature': 'signatur', 'tt.name': 'namn', 'tt.address': 'adress',
    'tt.contact details': 'kontaktuppgifter', 'tt.money': 'belopp', 'tt.measurement series': 'mätserie', 'tt.dosage': 'dosering', 'tt.any type': 'valfri typ', 'tt.other types': 'andra typer', 'tt.expression': 'uttryck', 'tt.coded': 'kodad', 'tt.quantity': 'kvantitet', 'bool.true': 'Ja', 'bool.false': 'Nej'
  },
  ru: {
    'tt.other': 'другой',
    anyCodeFrom: 'Любой код из {0}', anyCode: 'Любой код', valueSet: 'Набор значений', sameAs: 'Та же структура, что и {0}', or: 'или', 'value.When': 'Когда {0}: {1}', 'value.Requires': 'Обязательно', perPart: 'на каждый элемент «{0}»',
    'value.Type': 'Тип', 'value.System': 'Система', 'value.Code': 'Код', 'value.Value': 'Значение', 'value.Content type': 'Тип содержимого', 'value.Identifier type': 'Тип идентификатора', 'value.Currency': 'Валюта', 'value.Use': 'Использование',
    'tt.yes / no': 'да / нет', 'tt.text': 'текст', 'tt.code': 'код', 'tt.number': 'число', 'tt.date': 'дата', 'tt.date and time': 'дата и время', 'tt.time': 'время', 'tt.period': 'период',
    'tt.amount': 'количество', 'tt.age': 'возраст', 'tt.duration': 'длительность', 'tt.range': 'диапазон', 'tt.ratio': 'отношение', 'tt.reference': 'ссылка', 'tt.web address': 'веб-адрес',
    'tt.identifier': 'идентификатор', 'tt.attachment': 'вложение', 'tt.note': 'примечание', 'tt.schedule': 'расписание', 'tt.signature': 'подпись', 'tt.name': 'имя', 'tt.address': 'адрес',
    'tt.contact details': 'контактные данные', 'tt.money': 'денежная сумма', 'tt.measurement series': 'серия измерений', 'tt.dosage': 'дозировка', 'tt.any type': 'любой тип', 'tt.other types': 'другие типы', 'tt.expression': 'выражение', 'tt.coded': 'кодированное', 'tt.quantity': 'количество', 'bool.true': 'Да', 'bool.false': 'Нет'
  },
  uz: {
    'tt.other': 'boshqa',
    anyCodeFrom: '{0} dan istalgan kod', anyCode: 'Istalgan kod', valueSet: 'Qiymatlar to‘plami', sameAs: '{0} bilan bir xil tuzilma', or: 'yoki', 'value.When': '{0} bo‘lsa: {1}', 'value.Requires': 'Majburiy', perPart: 'har bir «{0}» uchun',
    'value.Type': 'Turi', 'value.System': 'Tizim', 'value.Code': 'Kod', 'value.Value': 'Qiymat', 'value.Content type': 'Kontent turi', 'value.Identifier type': 'Identifikator turi', 'value.Currency': 'Valyuta', 'value.Use': 'Foydalanish',
    'tt.yes / no': 'ha / yo‘q', 'tt.text': 'matn', 'tt.code': 'kod', 'tt.number': 'raqam', 'tt.date': 'sana', 'tt.date and time': 'sana va vaqt', 'tt.time': 'vaqt', 'tt.period': 'davr',
    'tt.amount': 'miqdor', 'tt.age': 'yosh', 'tt.duration': 'davomiylik', 'tt.range': 'oraliq', 'tt.ratio': 'nisbat', 'tt.reference': 'havola', 'tt.web address': 'veb-manzil',
    'tt.identifier': 'identifikator', 'tt.attachment': 'ilova', 'tt.note': 'izoh', 'tt.schedule': 'jadval', 'tt.signature': 'imzo', 'tt.name': 'ism', 'tt.address': 'manzil',
    'tt.contact details': 'aloqa ma’lumotlari', 'tt.money': 'pul miqdori', 'tt.measurement series': 'o‘lchovlar seriyasi', 'tt.dosage': 'dozalash', 'tt.any type': 'istalgan tur', 'tt.other types': 'boshqa turlar', 'tt.expression': 'ifoda', 'tt.coded': 'kodlangan', 'tt.quantity': 'miqdor', 'bool.true': 'Ha', 'bool.false': 'Yo‘q'
  },
  cs: {
    'tt.other': 'jiný',
    anyCodeFrom: 'Libovolný kód ze systému {0}', anyCode: 'Libovolný kód', valueSet: 'Sada hodnot', sameAs: 'Stejná struktura jako {0}', or: 'nebo', 'value.When': 'Pokud {0}: {1}', 'value.Type': 'Typ', 'value.System': 'Systém', 'value.Requires': 'Vyžaduje', perPart: 'pro každé: {0}',
    'value.Code': 'Kód', 'value.Value': 'Hodnota', 'value.Content type': 'Typ obsahu', 'value.Identifier type': 'Typ identifikátoru', 'value.Currency': 'Měna', 'value.Use': 'Použití', 'tt.yes / no': 'ano / ne',
    'tt.text': 'text', 'tt.code': 'kód', 'tt.number': 'číslo', 'tt.date': 'datum', 'tt.date and time': 'datum a čas', 'tt.time': 'čas', 'tt.period': 'období',
    'tt.amount': 'množství', 'tt.age': 'věk', 'tt.duration': 'trvání', 'tt.range': 'rozsah', 'tt.ratio': 'poměr', 'tt.reference': 'odkaz', 'tt.web address': 'webová adresa',
    'tt.identifier': 'identifikátor', 'tt.attachment': 'příloha', 'tt.note': 'poznámka', 'tt.schedule': 'časový plán', 'tt.signature': 'podpis', 'tt.name': 'jméno',
    'tt.address': 'adresa', 'tt.contact details': 'kontaktní údaje', 'tt.money': 'peněžní částka', 'tt.measurement series': 'série měření', 'tt.dosage': 'dávkování',
    'tt.any type': 'libovolný typ', 'tt.other types': 'jiné typy', 'tt.expression': 'výraz', 'tt.coded': 'kódované', 'tt.quantity': 'množství', 'bool.true': 'Ano', 'bool.false': 'Ne'
  },
  de: {
    'tt.other': 'weitere',
    anyCodeFrom: 'Beliebiger Code aus {0}', anyCode: 'Beliebiger Code', valueSet: 'Werteliste', sameAs: 'Gleiche Struktur wie {0}', or: 'oder', 'value.When': 'Wenn {0}: {1}', 'value.Type': 'Typ', 'value.System': 'System', 'value.Requires': 'Erfordert', perPart: 'je {0}',
    'value.Code': 'Code', 'value.Value': 'Wert', 'value.Content type': 'Inhaltstyp', 'value.Identifier type': 'Identifikatortyp', 'value.Currency': 'Währung', 'value.Use': 'Verwendung', 'tt.yes / no': 'ja / nein',
    'tt.text': 'Text', 'tt.code': 'Code', 'tt.number': 'Zahl', 'tt.date': 'Datum', 'tt.date and time': 'Datum und Uhrzeit', 'tt.time': 'Uhrzeit', 'tt.period': 'Zeitraum',
    'tt.amount': 'Menge', 'tt.age': 'Alter', 'tt.duration': 'Dauer', 'tt.range': 'Bereich', 'tt.ratio': 'Verhältnis', 'tt.reference': 'Referenz', 'tt.web address': 'Webadresse',
    'tt.identifier': 'Identifikator', 'tt.attachment': 'Anhang', 'tt.note': 'Notiz', 'tt.schedule': 'Zeitplan', 'tt.signature': 'Signatur', 'tt.name': 'Name',
    'tt.address': 'Adresse', 'tt.contact details': 'Kontaktdaten', 'tt.money': 'Geldbetrag', 'tt.measurement series': 'Messreihe', 'tt.dosage': 'Dosierung',
    'tt.any type': 'beliebiger Typ', 'tt.other types': 'andere Typen', 'tt.expression': 'Ausdruck', 'tt.coded': 'codiert', 'tt.quantity': 'Menge', 'bool.true': 'Ja', 'bool.false': 'Nein'
  },
  es: {
    'tt.other': 'otro',
    anyCodeFrom: 'Cualquier código de {0}', anyCode: 'Cualquier código', valueSet: 'Conjunto de valores', sameAs: 'Misma estructura que {0}', or: 'o', 'value.When': 'Cuando {0}: {1}', 'value.Type': 'Tipo', 'value.System': 'Sistema', 'value.Requires': 'Requiere', perPart: 'por cada {0}',
    'value.Code': 'Código', 'value.Value': 'Valor', 'value.Content type': 'Tipo de contenido', 'value.Identifier type': 'Tipo de identificador', 'value.Currency': 'Moneda', 'value.Use': 'Uso', 'tt.yes / no': 'sí / no',
    'tt.text': 'texto', 'tt.code': 'código', 'tt.number': 'número', 'tt.date': 'fecha', 'tt.date and time': 'fecha y hora', 'tt.time': 'hora', 'tt.period': 'período',
    'tt.amount': 'cantidad', 'tt.age': 'edad', 'tt.duration': 'duración', 'tt.range': 'intervalo', 'tt.ratio': 'razón', 'tt.reference': 'referencia',
    'tt.web address': 'dirección web', 'tt.identifier': 'identificador', 'tt.attachment': 'adjunto', 'tt.note': 'nota', 'tt.schedule': 'programación', 'tt.signature': 'firma',
    'tt.name': 'nombre', 'tt.address': 'dirección', 'tt.contact details': 'datos de contacto', 'tt.money': 'importe', 'tt.measurement series': 'serie de mediciones',
    'tt.dosage': 'posología', 'tt.any type': 'cualquier tipo', 'tt.other types': 'otros tipos', 'tt.expression': 'expresión', 'tt.coded': 'codificado', 'tt.quantity': 'cantidad', 'bool.true': 'Sí', 'bool.false': 'No'
  },
  fi: {
    'tt.other': 'muu',
    anyCodeFrom: 'Mikä tahansa koodi koodistosta {0}', anyCode: 'Mikä tahansa koodi', valueSet: 'Arvojoukko', sameAs: 'Sama rakenne kuin {0}', or: 'tai', 'value.When': 'Kun {0}: {1}', 'value.Type': 'Tyyppi', 'value.Requires': 'Vaatii', perPart: 'kutakin kohdetta kohden: {0}',
    'value.System': 'Järjestelmä', 'value.Code': 'Koodi', 'value.Value': 'Arvo', 'value.Content type': 'Sisältötyyppi', 'value.Identifier type': 'Tunnisteen tyyppi', 'value.Currency': 'Valuutta', 'value.Use': 'Käyttö',
    'tt.yes / no': 'kyllä / ei', 'tt.text': 'teksti', 'tt.code': 'koodi', 'tt.number': 'luku', 'tt.date': 'päivämäärä', 'tt.date and time': 'päivämäärä ja kellonaika',
    'tt.time': 'kellonaika', 'tt.period': 'ajanjakso', 'tt.amount': 'määrä', 'tt.age': 'ikä', 'tt.duration': 'kesto', 'tt.range': 'vaihteluväli', 'tt.ratio': 'suhde',
    'tt.reference': 'viittaus', 'tt.web address': 'verkko-osoite', 'tt.identifier': 'tunniste', 'tt.attachment': 'liite', 'tt.note': 'huomautus', 'tt.schedule': 'aikataulu',
    'tt.signature': 'allekirjoitus', 'tt.name': 'nimi', 'tt.address': 'osoite', 'tt.contact details': 'yhteystiedot', 'tt.money': 'rahamäärä',
    'tt.measurement series': 'mittaussarja', 'tt.dosage': 'annostus', 'tt.any type': 'mikä tahansa tyyppi', 'tt.other types': 'muut tyypit', 'tt.expression': 'lauseke', 'tt.coded': 'koodattu', 'tt.quantity': 'määrä', 'bool.true': 'Kyllä', 'bool.false': 'Ei'
  },
  fr: {
    'tt.other': 'autre',
    anyCodeFrom: 'N\'importe quel code de {0}', anyCode: 'N\'importe quel code', valueSet: 'Jeu de valeurs', sameAs: 'Même structure que {0}', or: 'ou', 'value.When': 'Si {0} : {1}', 'value.Type': 'Type', 'value.System': 'Système', 'value.Requires': 'Requiert', perPart: 'par {0}',
    'value.Code': 'Code', 'value.Value': 'Valeur', 'value.Content type': 'Type de contenu', 'value.Identifier type': "Type d'identifiant", 'value.Currency': 'Devise', 'value.Use': 'Usage', 'tt.yes / no': 'oui / non',
    'tt.text': 'texte', 'tt.code': 'code', 'tt.number': 'nombre', 'tt.date': 'date', 'tt.date and time': 'date et heure', 'tt.time': 'heure', 'tt.period': 'période',
    'tt.amount': 'quantité', 'tt.age': 'âge', 'tt.duration': 'durée', 'tt.range': 'plage', 'tt.ratio': 'rapport', 'tt.reference': 'référence', 'tt.web address': 'adresse web',
    'tt.identifier': 'identifiant', 'tt.attachment': 'pièce jointe', 'tt.note': 'note', 'tt.schedule': 'planification', 'tt.signature': 'signature', 'tt.name': 'nom',
    'tt.address': 'adresse', 'tt.contact details': 'coordonnées', 'tt.money': 'montant', 'tt.measurement series': 'série de mesures', 'tt.dosage': 'posologie',
    'tt.any type': 'tout type', 'tt.other types': 'autres types', 'tt.expression': 'expression', 'tt.coded': 'codé', 'tt.quantity': 'quantité', 'bool.true': 'Oui', 'bool.false': 'Non'
  },
  it: {
    'tt.other': 'altro',
    anyCodeFrom: 'Qualsiasi codice da {0}', anyCode: 'Qualsiasi codice', valueSet: 'Insieme di valori', sameAs: 'Stessa struttura di {0}', or: 'o', 'value.When': 'Se {0}: {1}', 'value.Type': 'Tipo', 'value.System': 'Sistema', 'value.Requires': 'Richiede', perPart: 'per ogni {0}',
    'value.Code': 'Codice', 'value.Value': 'Valore', 'value.Content type': 'Tipo di contenuto', 'value.Identifier type': 'Tipo di identificativo', 'value.Currency': 'Valuta', 'value.Use': 'Uso', 'tt.yes / no': 'sì / no',
    'tt.text': 'testo', 'tt.code': 'codice', 'tt.number': 'numero', 'tt.date': 'data', 'tt.date and time': 'data e ora', 'tt.time': 'ora', 'tt.period': 'periodo',
    'tt.amount': 'quantità', 'tt.age': 'età', 'tt.duration': 'durata', 'tt.range': 'intervallo', 'tt.ratio': 'rapporto', 'tt.reference': 'riferimento',
    'tt.web address': 'indirizzo web', 'tt.identifier': 'identificativo', 'tt.attachment': 'allegato', 'tt.note': 'nota', 'tt.schedule': 'pianificazione', 'tt.signature': 'firma',
    'tt.name': 'nome', 'tt.address': 'indirizzo', 'tt.contact details': 'recapiti', 'tt.money': 'importo', 'tt.measurement series': 'serie di misurazioni',
    'tt.dosage': 'posologia', 'tt.any type': 'qualsiasi tipo', 'tt.other types': 'altri tipi', 'tt.expression': 'espressione', 'tt.coded': 'codificato', 'tt.quantity': 'quantità', 'bool.true': 'Sì', 'bool.false': 'No'
  },
  ko: {
    'tt.other': '기타',
    anyCodeFrom: '{0}의 모든 코드', anyCode: '모든 코드', valueSet: '값 집합', sameAs: '{0}와(과) 같은 구조', or: '또는', 'value.When': '{0}인 경우: {1}', 'value.Type': '유형', 'value.System': '시스템', 'value.Code': '코드', 'value.Value': '값', 'value.Requires': '필수', perPart: '{0}마다',
    'value.Content type': '콘텐츠 유형', 'value.Identifier type': '식별자 유형', 'value.Currency': '통화', 'value.Use': '용도', 'tt.yes / no': '예 / 아니요', 'tt.text': '텍스트', 'tt.code': '코드', 'tt.number': '숫자', 'tt.date': '날짜',
    'tt.date and time': '날짜 및 시간', 'tt.time': '시간', 'tt.period': '기간', 'tt.amount': '수량', 'tt.age': '나이', 'tt.duration': '지속 시간', 'tt.range': '범위', 'tt.ratio': '비율',
    'tt.reference': '참조', 'tt.web address': '웹 주소', 'tt.identifier': '식별자', 'tt.attachment': '첨부 파일', 'tt.note': '메모', 'tt.schedule': '일정', 'tt.signature': '서명', 'tt.name': '이름',
    'tt.address': '주소', 'tt.contact details': '연락처', 'tt.money': '금액', 'tt.measurement series': '연속 측정값', 'tt.dosage': '용법·용량', 'tt.any type': '모든 유형', 'tt.other types': '기타 유형', 'tt.expression': '표현식', 'tt.coded': '코드화', 'tt.quantity': '수량', 'bool.true': '예', 'bool.false': '아니요'
  },
  nb: {
    'tt.other': 'annen',
    anyCodeFrom: 'Hvilken som helst kode fra {0}', anyCode: 'Hvilken som helst kode', valueSet: 'Verdisett', sameAs: 'Samme struktur som {0}', or: 'eller', 'value.When': 'Når {0}: {1}', 'value.Type': 'Type', 'value.System': 'System', 'value.Requires': 'Krever', perPart: 'per {0}',
    'value.Code': 'Kode', 'value.Value': 'Verdi', 'value.Content type': 'Innholdstype', 'value.Identifier type': 'Identifikatortype', 'value.Currency': 'Valuta', 'value.Use': 'Bruk', 'tt.yes / no': 'ja / nei',
    'tt.text': 'tekst', 'tt.code': 'kode', 'tt.number': 'tall', 'tt.date': 'dato', 'tt.date and time': 'dato og tid', 'tt.time': 'tid', 'tt.period': 'periode',
    'tt.amount': 'mengde', 'tt.age': 'alder', 'tt.duration': 'varighet', 'tt.range': 'intervall', 'tt.ratio': 'forhold', 'tt.reference': 'referanse',
    'tt.web address': 'nettadresse', 'tt.identifier': 'identifikator', 'tt.attachment': 'vedlegg', 'tt.note': 'merknad', 'tt.schedule': 'tidsplan', 'tt.signature': 'signatur',
    'tt.name': 'navn', 'tt.address': 'adresse', 'tt.contact details': 'kontaktopplysninger', 'tt.money': 'beløp', 'tt.measurement series': 'måleserie', 'tt.dosage': 'dosering',
    'tt.any type': 'hvilken som helst type', 'tt.other types': 'andre typer', 'tt.expression': 'uttrykk', 'tt.coded': 'kodet', 'tt.quantity': 'mengde', 'bool.true': 'Ja', 'bool.false': 'Nei'
  },
  nl: {
    'tt.other': 'overig',
    anyCodeFrom: 'Elke code uit {0}', anyCode: 'Elke code', valueSet: 'Waardelijst', sameAs: 'Dezelfde structuur als {0}', or: 'of', 'value.When': 'Als {0}: {1}', 'value.Type': 'Type', 'value.System': 'Systeem', 'value.Requires': 'Vereist', perPart: 'per {0}',
    'value.Code': 'Code', 'value.Value': 'Waarde', 'value.Content type': 'Inhoudstype', 'value.Identifier type': 'Identificatietype', 'value.Currency': 'Valuta', 'value.Use': 'Gebruik', 'tt.yes / no': 'ja / nee',
    'tt.text': 'tekst', 'tt.code': 'code', 'tt.number': 'getal', 'tt.date': 'datum', 'tt.date and time': 'datum en tijd', 'tt.time': 'tijd', 'tt.period': 'periode',
    'tt.amount': 'hoeveelheid', 'tt.age': 'leeftijd', 'tt.duration': 'duur', 'tt.range': 'bereik', 'tt.ratio': 'verhouding', 'tt.reference': 'verwijzing',
    'tt.web address': 'webadres', 'tt.identifier': 'identificatie', 'tt.attachment': 'bijlage', 'tt.note': 'notitie', 'tt.schedule': 'schema', 'tt.signature': 'handtekening',
    'tt.name': 'naam', 'tt.address': 'adres', 'tt.contact details': 'contactgegevens', 'tt.money': 'geldbedrag', 'tt.measurement series': 'meetreeks', 'tt.dosage': 'dosering',
    'tt.any type': 'willekeurig type', 'tt.other types': 'andere typen', 'tt.expression': 'expressie', 'tt.coded': 'gecodeerd', 'tt.quantity': 'hoeveelheid', 'bool.true': 'Ja', 'bool.false': 'Nee'
  },
  pt: {
    'tt.other': 'outro',
    anyCodeFrom: 'Qualquer código de {0}', anyCode: 'Qualquer código', valueSet: 'Conjunto de valores', sameAs: 'Mesma estrutura que {0}', or: 'ou', 'value.When': 'Quando {0}: {1}', 'value.Type': 'Tipo', 'value.System': 'Sistema', 'value.Requires': 'Requer', perPart: 'por cada {0}',
    'value.Code': 'Código', 'value.Value': 'Valor', 'value.Content type': 'Tipo de conteúdo', 'value.Identifier type': 'Tipo de identificador', 'value.Currency': 'Moeda', 'value.Use': 'Uso', 'tt.yes / no': 'sim / não',
    'tt.text': 'texto', 'tt.code': 'código', 'tt.number': 'número', 'tt.date': 'data', 'tt.date and time': 'data e hora', 'tt.time': 'hora', 'tt.period': 'período',
    'tt.amount': 'quantidade', 'tt.age': 'idade', 'tt.duration': 'duração', 'tt.range': 'intervalo', 'tt.ratio': 'razão', 'tt.reference': 'referência',
    'tt.web address': 'endereço web', 'tt.identifier': 'identificador', 'tt.attachment': 'anexo', 'tt.note': 'observação', 'tt.schedule': 'cronograma',
    'tt.signature': 'assinatura', 'tt.name': 'nome', 'tt.address': 'endereço', 'tt.contact details': 'dados de contato', 'tt.money': 'valor monetário',
    'tt.measurement series': 'série de medições', 'tt.dosage': 'posologia', 'tt.any type': 'qualquer tipo', 'tt.other types': 'outros tipos', 'tt.expression': 'expressão', 'tt.coded': 'codificado', 'tt.quantity': 'quantidade', 'bool.true': 'Sim', 'bool.false': 'Não'
  },
  zh: {
    'tt.other': '其他',
    anyCodeFrom: '{0}中的任意代码', anyCode: '任意代码', valueSet: '值集', sameAs: '与{0}结构相同', or: '或', 'value.When': '当{0}时：{1}', 'value.Type': '类型', 'value.System': '系统', 'value.Code': '代码', 'value.Value': '值', 'value.Requires': '必填', perPart: '每个{0}',
    'value.Content type': '内容类型', 'value.Identifier type': '标识符类型', 'value.Currency': '货币', 'value.Use': '用途', 'tt.yes / no': '是 / 否', 'tt.text': '文本', 'tt.code': '代码', 'tt.number': '数值', 'tt.date': '日期',
    'tt.date and time': '日期和时间', 'tt.time': '时间', 'tt.period': '时间段', 'tt.amount': '数量', 'tt.age': '年龄', 'tt.duration': '持续时间', 'tt.range': '范围', 'tt.ratio': '比率',
    'tt.reference': '引用', 'tt.web address': '网址', 'tt.identifier': '标识符', 'tt.attachment': '附件', 'tt.note': '备注', 'tt.schedule': '时间安排', 'tt.signature': '签名', 'tt.name': '姓名',
    'tt.address': '地址', 'tt.contact details': '联系方式', 'tt.money': '金额', 'tt.measurement series': '测量序列', 'tt.dosage': '用法用量', 'tt.any type': '任意类型', 'tt.other types': '其他类型', 'tt.expression': '表达式', 'tt.coded': '编码', 'tt.quantity': '数量', 'bool.true': '是', 'bool.false': '否'
  },
  'zh-TW': {
    'tt.other': '其他',
    anyCodeFrom: '{0}中的任一代碼', anyCode: '任一代碼', valueSet: '值集', sameAs: '與{0}結構相同', or: '或', 'value.When': '當{0}時：{1}', 'value.Type': '類型', 'value.System': '系統', 'value.Code': '代碼', 'value.Value': '值', 'value.Requires': '必填', perPart: '每個{0}',
    'value.Content type': '內容類型', 'value.Identifier type': '識別碼類型', 'value.Currency': '幣別', 'value.Use': '用途', 'tt.yes / no': '是 / 否', 'tt.text': '文字', 'tt.code': '代碼', 'tt.number': '數值', 'tt.date': '日期',
    'tt.date and time': '日期與時間', 'tt.time': '時間', 'tt.period': '期間', 'tt.amount': '數量', 'tt.age': '年齡', 'tt.duration': '持續時間', 'tt.range': '範圍', 'tt.ratio': '比率',
    'tt.reference': '參照', 'tt.web address': '網址', 'tt.identifier': '識別碼', 'tt.attachment': '附件', 'tt.note': '備註', 'tt.schedule': '時程', 'tt.signature': '簽章', 'tt.name': '姓名',
    'tt.address': '地址', 'tt.contact details': '聯絡資訊', 'tt.money': '金額', 'tt.measurement series': '量測序列', 'tt.dosage': '用法用量', 'tt.any type': '任何類型', 'tt.other types': '其他類型', 'tt.expression': '運算式', 'tt.coded': '編碼', 'tt.quantity': '數量', 'bool.true': '是', 'bool.false': '否'
  }
};
Object.entries(PHRASES).forEach(([l, x]) => { I18N[l] = Object.assign({}, x, I18N[l]); });
// the generator's English for periods and warning rules, and the legend's sample record kind
const WORDS = {
  en: { periodRange: '{0} to {1}', periodUntil: 'until {0}', periodSince: 'since {0}', recommended: 'recommended', lgRefSample: 'Patient' },
  sv: { periodRange: '{0} till {1}', periodUntil: 'till {0}', periodSince: 'från {0}', recommended: 'rekommenderas', lgRefSample: 'Patient' },
  ru: { periodRange: 'с {0} по {1}', periodUntil: 'до {0}', periodSince: 'с {0}', recommended: 'рекомендуется', lgRefSample: 'Пациент' },
  uz: { periodRange: '{0} dan {1} gacha', periodUntil: '{0} gacha', periodSince: '{0} dan', recommended: 'tavsiya etiladi', lgRefSample: 'Bemor' },
  cs: { periodRange: 'od {0} do {1}', periodUntil: 'do {0}', periodSince: 'od {0}', recommended: 'doporučeno', lgRefSample: 'Pacient' },
  de: { periodRange: '{0} bis {1}', periodUntil: 'bis {0}', periodSince: 'seit {0}', recommended: 'empfohlen', lgRefSample: 'Patient' },
  es: { periodRange: 'del {0} al {1}', periodUntil: 'hasta {0}', periodSince: 'desde {0}', recommended: 'recomendado', lgRefSample: 'Paciente' },
  fi: { periodRange: '{0}–{1}', periodUntil: '{0} asti', periodSince: '{0} alkaen', recommended: 'suositus', lgRefSample: 'Potilas' },
  fr: { periodRange: 'du {0} au {1}', periodUntil: 'jusqu’au {0}', periodSince: 'depuis le {0}', recommended: 'recommandé', lgRefSample: 'Patient' },
  it: { periodRange: 'dal {0} al {1}', periodUntil: 'fino al {0}', periodSince: 'dal {0}', recommended: 'raccomandato', lgRefSample: 'Paziente' },
  ko: { periodRange: '{0} ~ {1}', periodUntil: '{0}까지', periodSince: '{0}부터', recommended: '권장', lgRefSample: '환자' },
  nb: { periodRange: '{0} til {1}', periodUntil: 'til {0}', periodSince: 'fra {0}', recommended: 'anbefalt', lgRefSample: 'Pasient' },
  nl: { periodRange: '{0} tot {1}', periodUntil: 'tot {0}', periodSince: 'sinds {0}', recommended: 'aanbevolen', lgRefSample: 'Patiënt' },
  pt: { periodRange: 'de {0} até {1}', periodUntil: 'até {0}', periodSince: 'desde {0}', recommended: 'recomendado', lgRefSample: 'Paciente' },
  zh: { periodRange: '{0}至{1}', periodUntil: '至{0}', periodSince: '自{0}起', recommended: '推荐', lgRefSample: '患者' },
  'zh-TW': { periodRange: '{0}至{1}', periodUntil: '至{0}', periodSince: '自{0}起', recommended: '建議', lgRefSample: '病人' }
};
Object.entries(WORDS).forEach(([l, x]) => { I18N[l] = Object.assign({}, x, I18N[l]); });
const LANG = String(DATA.meta.lang || document.documentElement.lang || 'en');
const STR = Object.assign({}, I18N.en, ...[LANG.split('-')[0], LANG].map(l => Object.assign({}, I18N[l], (DATA.meta.strings || {})[l])));
const t = (k, ...a) => (STR[k] ?? k).replace(/\{(\d)\}/g, (_, i) => a[i] ?? '');
// UCUM time units the generator writes as English words, e.g. 'week' or '42 weeks', in the page's language; the amount as written
const timeUnit = (u, x) => { const m = /^(second|minute|hour|day|week|month|year)s?$/.exec(u); if (!m || /^en\b/.test(LANG)) return null; try { return new Intl.NumberFormat(LANG, { style: 'unit', unit: m[1], unitDisplay: 'long' }).formatToParts(x); } catch (e) { return null; } };
const unitName = u => { const p = timeUnit(u, 1); return p ? p.filter(q => q.type === 'unit').map(q => q.value).join('').trim() || u : u; };
const amountText = s => String(s).replace(/^([<>]=?)?(-?\d+(?:\.\d+)?) ([a-z]+)$/, (all, c, x, u) => { const p = timeUnit(u, Number(x)); let put = false; return p ? (c || '') + p.map(q => /^(integer|group|decimal|fraction|minusSign)$/.test(q.type) ? (put ? '' : (put = true, x)) : q.value).join('') : all; });
const periodText = s => String(s).split(' · ').map(p => /^until /.test(p) ? t('periodUntil', p.slice(6)) : /^since /.test(p) ? t('periodSince', p.slice(6))
  : / to /.test(p) ? t('periodRange', p.slice(0, p.indexOf(' to ')), p.slice(p.indexOf(' to ') + 4)) : p).join(' · ');
// generated values start with an English word the app also reads, so they are translated only for display
const yn = x => x === 'true' ? t('yes') : x === 'false' ? t('no') : x;
// a note on the parts of a field the profile requires or supports, kept apart from the values to choose from
const partNote = x => /^(Requires|Must support): /.test(x);
const val = x => String(x).replace(/^(Rule: .*) \(recommended\)$/, (_, a) => `${a} (${t('recommended')})`).replace(/^(Unit|Fixed|Minimum|Maximum): (.+)$/, (_, w, v) => `${w}: ${w === 'Unit' ? unitName(v) : amountText(v)}`)
  .replace(/^(Requires|Must support): (.+)$/, (_, w, ps) => `${w}: ${ps.split(', ').map(p => STR['value.' + p] ?? p).join(', ')}`).replace(/^((?:[^:]+: )?)(true|false)$/, (_, a, b) => a + yn(b)).replace(/^(Range|Minimum|Maximum|Rule|Fixed|Unit|Type|System|Code|Value|Content type|Identifier type|Currency|Use|Requires|Must support): /, (_, w) => (w === 'Must support' ? t('mustSupport') : STR['value.' + w] ?? w) + ': ')
  .replace(/^Any code from (.*)$/, (_, a) => t('anyCodeFrom', a)).replace(/^Any code$/, () => t('anyCode')).replace(/^When (.+?): (.*)$/, (_, a, b) => t('value.When', a, b))
  .replace(/^(.+?: )(true|false)$/, (_, a, b) => a + t('bool.' + b));
const typeText = x => /^Same structure as /.test(x) ? t('sameAs', x.slice(18)) : x.split(' or ').map(w => STR['tt.' + w] ?? w).join(` ${t('or')} `);
// the datatype words of a type note, with the kinds of field each is entered in
const TT_KIND = { 'text': 'text', 'code': 'coded option', 'amount': 'quantity', 'age': 'quantity', 'duration': 'quantity', 'money': 'quantity', 'number': 'count decimal',
  'date': 'date datetime', 'date and time': 'datetime', 'time': 'time', 'period': 'period', 'range': 'range', 'ratio': 'ratio', 'reference': 'link', 'identifier': 'id',
  'yes / no': 'bool', 'web address': '', 'attachment': '', 'note': '', 'schedule': '', 'signature': '', 'expression': '', 'name': '', 'address': '',
  'contact details': '', 'measurement series': '', 'dosage': '', 'any type': '' };
// 'Date and time, or period': the field's own kind, then what else it takes; a text field for a choice is named by its types alone
// a choice split into its types holds one value at most; an extension of one of them is not one of them
const choiceNote = n => {
  const alt = n.path && /\[x\]$/.test(n.path) ? (n.children || []).filter(c => c.path === n.path || /^:[^.]*$/.test((c.path || '').slice(n.path.length)) && (c.path || '').startsWith(n.path)) : [];
  return alt.length > 1 && n.children.every(c => alt.includes(c) || alt.some(a => (c.path || '').startsWith(a.path + '.'))) ? t(occ(n.card).mand ? 'choiceOne' : 'choiceUpToOne') : '';
};
function typeLine(n) {
  const head = TYPES[kind(n)][1], x = n.typeText, words = x && !/^Same structure as /.test(x) ? x.split(' or ') : null;
  if (!x) return esc(head);
  if (n.type === 'quantity' && x === 'money') return esc(cap(typeText(x)));
  if (!words || words.some(w => !(w in TT_KIND))) return `${esc(head)} (${esc(typeText(x))})`;
  const rest = words.filter(w => !TT_KIND[w].split(' ').includes(kind(n)));
  if (!rest.length) return esc(head);
  const shown = (n.type === 'text' ? words : rest).map(w => STR['tt.' + w] ?? w);
  const list = (shown.length > 4 ? [...shown.slice(0, 3), STR['tt.other types'] ?? 'other types'] : shown).join(` ${t('or')} `);
  const line = n.type === 'text' ? esc(cap(list)) : `${esc(head)}, ${esc(t('or'))} ${esc(list)}`;
  return shown.length > 4 ? `<span title="${esc(typeText(x))}">${line}</span>` : line;
}
// 'Any resource' may close a list of targets: Reference(Patient | Resource)
const refTarget = (n, lower) => String(n.target ?? '').split(' / ').map((x, i) => x !== 'Any resource' ? x : i || lower ? t('anyResource') : cap(t('anyResource'))).join(' / ');
// the type words a choice's label ends in, as in Effective (date and time), and yes / no values
MODELS.forEach(m => [m.root, m.all].forEach(r => r && walk(r, n => {
  if (n.labelType && n.label.endsWith(` (${n.labelType})`)) n.label = `${n.label.slice(0, -n.labelType.length - 3)} (${typeText(n.labelType)})`;
})));
const exText = n => n.type === 'bool' ? String(n.ex).replace(/\b(true|false)\b/g, b => t('bool.' + b))
  : n.type === 'group' ? String(n.ex).replace(/(: )(true|false)(?=, | · |$)/g, (_, a, b) => a + t('bool.' + b))
  : n.type === 'period' ? periodText(n.ex) : n.type === 'quantity' ? String(n.ex).split(' · ').map(amountText).join(' · ') : n.ex;
const vsCount = v => v.total && !(typeof v.total === 'number' && v.total <= 12) ? ` (${esc(t('codes', v.total))})` : '';
const TYPES = Object.fromEntries(Object.entries({'text': 'T', 'option': '◉', 'coded': '↕', 'quantity': 'Q', 'count': '#', 'decimal': '#', 'ratio': '½', 'range': '|-|', 'date': 'D', 'datetime': 'DT', 'time': '⏲', 'period': '↔', 'id': 'ID', 'bool': '✓', 'link': '→', 'group': '▤', 'sliced': '⋔', 'choice': ''}).map(([k, v]) => [k, [v, t('type.' + k)]]));

// ---------- helpers ----------
// a date and time field keeps its time box when a value has the date only
const dateInput = (id, v, label, time, name = label) => {
  const lab = label ? ` aria-label="${esc(label)}"` : '';
  const [, day, hm] = String(v || '').match(/^(\d{4}-\d\d-\d\d)(?:[T ](\d\d:\d\d))?/) || [];
  if (time && (day || !v)) return `<input id="${id}" type="date" value="${esc(day || '')}"${lab}><input id="${id}-t" type="time" value="${esc(hm || '')}" aria-label="${esc(`${name} ${t('type.time')}`.trim())}">`;
  if (!v || /^\d{4}-\d\d-\d\d$/.test(v)) return `<input id="${id}" type="date" value="${esc(v || '')}"${lab}>`;
  return `<input id="${id}" type="text" class="unit" placeholder="yyyy-mm-dd" value="${esc(v)}"${lab}>`;
};
const bindingLead = v => {
  const lead = t(STRENGTH.includes(v.strength) || ADDITIONAL.includes(v.strength) ? 'bind.' + v.strength : 'bind.also');
  const low = lead.charAt(0).toLowerCase() + lead.slice(1);
  return v.when ? t('bind.when', v.when, low) : v.on ? `${STR['value.' + v.on] ?? v.on} ${low}` : lead;
};
const ADDITIONAL = ['maximum', 'minimum', 'current', 'ui', 'starter', 'component'];
const vsTitle = v => v.title === 'Value set' ? t('valueSet') : v.title.replace(/^Any code from (.*)$/, (_, a) => t('anyCodeFrom', a));
const vsLink = v => v.page ? `<a href="${href(IG + v.page)}"${TGT}>${esc(vsTitle(v))}</a>` : v.href ? `<a href="${href(v.href)}" target="_blank" rel="noopener">${esc(vsTitle(v))}</a>` : esc(vsTitle(v));
const STRENGTH = ['required', 'extensible', 'preferred', 'example'];
const cap = s => s ? s[0].toUpperCase() + s.slice(1) : '';
// unbroken runs such as base64 data or tokens mean nothing to a reader past their start
const clip = s => String(s).replace(/\S{120,}/g, w => w.slice(0, 80) + '…');
const fold = s => String(s).toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// right-to-left text (Hebrew, Arabic) is isolated so it keeps its own direction on a left-to-right page,
// and each item of a value list on its own, so the list keeps its order
const RTL = /[\u0590-\u08FF\uFB1D-\uFDFF\uFE70-\uFEFF]/;
const bx = s => RTL.test(s = String(s ?? '')) ? `<bdi>${esc(s)}</bdi>` : esc(s);
const bxs = s => RTL.test(s = String(s ?? '')) ? s.split(/(: |, |; | · )/).map((x, i) => i % 2 ? esc(x) : x && bx(x)).join('') : esc(s);
// links come from the guide and its dependency packages: only web, mail and relative ones are followed
const href = u => { u = String(u ?? ''); return esc(/^[a-z][a-z0-9+.-]*:/i.test(u.replace(/[\x00-\x20]/g, '')) && !/^(https?|mailto):/i.test(u.trim()) ? '#' : u); };
// the IG Publisher's own reference icon, so links look the same as in the guide's structure tables
const REF_ICON = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAAAadEVYdFNvZnR3YXJlAFBhaW50Lk5FVCB2My41LjEwMPRyoQAAAFxJREFUOE/NjEEOACEIA/0o/38GGw+agoXYeNnDJDCUDnd/gkoFKhWozJiZI3gLwY6rAgxhsPKTPUzycTl8lAryMyMsVQG6TFi6cHULyz8KOjC7OIQKlQpU3uPjAwhX2CCcGsgOAAAAAElFTkSuQmCC';
// a text field that takes one of several kinds of value, such as a date or a schedule
const kind = n => (n.type === 'group' || n.type === 'link') && n.path && (n.children || []).some(c => (c.path || '').startsWith(n.path + ':')) ? 'sliced' : n.type === 'coded' && n.option ? 'option'
  : n.type === 'text' && /^(?!Same structure as ).* or |^any type$/.test(n.typeText || '') ? 'choice' : n.type;
// line icons on a 24 unit grid, after Tabler Icons (MIT)
const GLYPHS = {
  option: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5" fill="currentColor"/>',
  coded: '<path d="M8 9l4-4l4 4M16 15l-4 4l-4-4"/>',
  date: '<path d="M4 7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-12a2 2 0 0 1-2-2zM16 3v4M8 3v4M4 11h16"/>',
  datetime: '<path d="M11.8 21h-6.8a2 2 0 0 1-2-2v-12a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4M15 3v4M7 3v4M3 11h16"/><circle cx="18" cy="18" r="4"/><path d="M18 16.5v1.5l1 1"/>',
  time: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/>',
  range: '<path d="M5 7v10M19 7v10M5 12h14"/>',
  choice: '<path d="M21 17h-5.4a5 5 0 0 1-4.1-2.1l-.5-.8a5 5 0 0 0-4.1-2.1h-3.9M21 7h-5.4a5 5 0 0 0-4.1 2.1l-.5.8a5 5 0 0 1-4.1 2.1h-3.9M18 10l3-3l-3-3M18 20l3-3l-3-3"/>',
};
const glyph = (t, size, at = '') => GLYPHS[t] ? `<svg${at} width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${GLYPHS[t]}</svg>` : TYPES[t][0];
const icon = t => t === 'link' ? `<img class="ti-ref" src="${REF_ICON}" alt="${esc(TYPES[t][1])}" title="${esc(TYPES[t][1])}">` : `<span class="ti ${t}" title="${esc(TYPES[t][1])}" aria-label="${esc(TYPES[t][1])}">${glyph(t, 13)}</span>`;
function occ(card) {
  if (!card) return { mand: false, rep: false };
  const [min, max] = card.split('..');
  return { mand: min !== '0', rep: max === '*' || +max > 1 };
}
// a part given per repetition of a repeating one, e.g. '1..1 per line'
const cardText = n => n.each ? `${n.each} ${t('perPart', n.per)}` : n.card;
function tags(n, withRef = true) {
  if (!n.card) return `<span class="chip opt">${t('grouping')}</span>`;
  const o = occ(n.each || n.card);
  let h = o.mand ? `<span class="chip mand">${t('mandatory')}</span>` : `<span class="chip opt">${t('optional')}</span>`;
  if (n.each) h += `<span class="chip rep">${t('perPart', n.per)}</span>`;
  // a count other than one or many, as in 3..3 or 1..6, is said in words
  const [lo, hi] = (n.each || n.card).split('..'), count = +lo > 1 ? (lo === hi ? t('cardExact', lo) : hi === '*' ? t('cardMin', lo) : t('cardRange', lo, hi)) : +hi > 1 ? t('cardMax', hi) : '';
  if (o.rep) h += count ? `<span class="chip rep" title="${esc(t('repeats'))}">${esc(count)}</span>` : `<span class="chip rep">${t('repeats')}</span>`;
  if (n.ms) h += `<span class="chip ms" title="${esc(n.obl ? n.obl.join('\n') : t('mustSupportTitle'))}">${t('mustSupport')}</span>`;
  if (n.modifier) h += `<span class="chip mod" title="${esc(t('changesMeaningTitle'))}">${t('changesMeaning')}</span>`;
  if (withRef && n.type === 'link' && n.target) h += `<span class="chip ref">${esc(refTarget(n))}</span>`;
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

// a profile page's own tabs own its hash, so a view there is linked as #clinical-view-<view>
const viewHash = (m, v) => '#' + (MODE === 'profile' ? 'clinical-view-' + v : encodeURIComponent(m.id) + '-' + v);
function readHash() {
  if (MODE === 'profile') { const v = (location.hash.match(/^#clinical-view-(\w+)$/) || [])[1]; if (v && VIEWS[state.model].includes(v)) state.view = v; return; }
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
// profiles that share a title are told apart by their id
const DUP_TITLES = new Set(MODELS.map(x => x.title).filter((x, i, a) => a.indexOf(x) !== i));
const modelTitle = x => DUP_TITLES.has(x.title) ? `${x.title} (${x.id})` : x.title;
function render() {
  const m = MODELS.find(x => x.id === state.model);
  const tabs = MODELS.filter(x => x.featured), rest = MODELS.filter(x => !x.featured);
  const byType = {}; rest.forEach(x => (byType[x.sub] = byType[x.sub] || []).push(x));
  document.getElementById('models').innerHTML = tabs.map(x =>
    `<button role="tab" id="tab-${esc(x.id)}" aria-selected="${x.id === m.id}" data-model="${esc(x.id)}">${esc(modelTitle(x))} <small>${esc(x.sub)}</small></button>`).join('') +
    (rest.length ? `<label class="pick${m.featured ? '' : ' on'}"><span>${t(tabs.length ? 'otherProfiles' : 'profile')}</span><select id="pick" aria-label="${esc(t('profile'))}">
      ${m.featured ? `<option value="">${esc(t('chooseProfile'))}</option>` : ''}
      ${Object.keys(byType).sort().map(t => `<optgroup label="${esc(t)}">${byType[t].map(x =>
        `<option value="${esc(x.id)}"${x.id === m.id ? ' selected' : ''}>${esc(modelTitle(x))}</option>`).join('')}</optgroup>`).join('')}
    </select></label>` : '');
  const kind = esc(t(m.kind === 'use-case' ? 'useCase' : 'profile'));
  document.getElementById('titlebar').innerHTML =
    `<h2><span class="ti group" style="width:26px;height:22px;font-size:12px">${esc(m.icon)}</span>${bx(modelTitle(m))}</h2>
     <span class="meta">${kind} · ${esc(m.resource)}</span>
     <span class="status ${esc(m.status)}">${esc(cap(STR['status.' + m.status] ?? m.status))}${m.experimental ? ' · ' + esc(t('experimental')) : ''}</span>`;
  document.getElementById('views').innerHTML = VIEWS[m.id].map(v =>
    `<a role="tab" href="${viewHash(m, v)}"${MODE === 'profile' ? ` id="${viewHash(m, v).slice(1)}"` : ''} aria-selected="${v === state.view}" data-view="${v}">${esc(t('view.' + v))}</a>`).join('') +
    (m.all && SCOPED.includes(state.view) ? `<span class="scope" role="group" aria-label="${esc(t('elementsShown'))}">
      <button data-scope="key" aria-pressed="${!state.all}" title="${esc(t('keyTitle'))}">${esc(t('keyElements'))}</button>
      <button data-scope="all" aria-pressed="${state.all}" title="${esc(t('allTitle'))}">${esc(t('allElements'))}</button></span>` : '') +
    (MODE === 'profile' && ROOT.dataset.cvAll ? `<a class="all" href="${href(ROOT.dataset.cvAll)}#${encodeURIComponent(m.id)}">${esc(t('allViews'))}</a>` : '');
  const pane = document.getElementById('pane');
  // a profile may constrain nothing, so it has no key elements
  if (SCOPED.includes(state.view) && !tree(m).children?.length) pane.innerHTML = `<p class="empty">${esc(t(state.all || !m.all ? 'noElements' : 'noKeyElements'))}</p>`;
  else ({ overview: renderOverview, data: renderData, mindmap: renderMindmap, form: renderForm, exchange: renderExchange })[state.view](pane, m);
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
  const b = e.target.closest('a[data-view]'); if (!b || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
  e.preventDefault(); state.view = b.dataset.view; render();
});
document.getElementById('views').addEventListener('keydown', e => { if (e.key === ' ' && e.target.matches('a[data-view]')) { e.preventDefault(); e.target.click(); } });
window.addEventListener('hashchange', () => { const v = state.view, m = state.model; readHash(); if (MODE !== 'profile' || v !== state.view || m !== state.model) render(); });

// ---------- overview ----------
function renderOverview(pane, m) {
  // the same rows, badges and icons the key elements' data table shows
  let total = 0, mand = 0, ms = 0;
  const kinds = new Set();
  walk(m.root, n => { if (n === m.root || !n.card) return; total++; if (occ(n.card).mand) mand++; if (n.ms) ms++; });
  [m.root, m.all].forEach(r => r && walk(r, n => { if (n !== r) kinds.add(kind(n)); }));
  const same = (a, b) => String(a || '').trim().toLowerCase() === String(b || '').trim().toLowerCase();
  const concept = !same(m.concept, m.title) && m.concept, description = !same(m.description, m.title) && !same(m.description, m.concept) && m.description;
  const usesBlock = m.uses ? `<div><h3>${t('builtFrom')}</h3><div class="uses v">${m.uses.map(([t, p]) => `<a href="${href(IG + p)}"${TGT}>${icon('link')} ${esc(t)}</a>`).join('')}</div></div>` : '';
  const facts = `${concept ? `<dt>${t('concept')}</dt><dd><p dir="auto"><b>${esc(concept)}</b></p></dd>` : ''}
      ${description ? `<dt>${t('description')}</dt><dd><p dir="auto">${esc(description)}</p></dd>` : ''}
      ${m.purpose ? `<dt>${t('purpose')}</dt><dd><p dir="auto">${esc(m.purpose)}</p></dd>` : ''}
      ${m.use && m.use.length ? `<dt>${t('use')}</dt><dd>${m.use.map(p => `<p dir="auto">${esc(p)}</p>`).join('')}</dd>` : ''}
      ${m.misuse && m.misuse.length ? `<dt>${t('misuse')}</dt><dd>${m.misuse.map(p => `<p dir="auto">${esc(p)}</p>`).join('')}</dd>` : ''}
      ${m.rules && m.rules.length ? `<dt>${t('rules')}</dt><dd>${m.rules.map(r => `<p dir="auto">${esc(r.replace(/ \(recommended\)$/, () => ` (${t('recommended')})`))}</p>`).join('')}</dd>` : ''}
      ${m.keywords && m.keywords.length ? `<dt>${t('keywords')}</dt><dd><div class="kw">${m.keywords.map(k => `<span>${bx(k)}</span>`).join('')}</div></dd>` : ''}`.trim();
  pane.innerHTML = `<div class="ov${facts ? '' : ' bare'}">
    ${facts ? `<dl>${facts}</dl>` : ''}
    <aside class="side" lang="${esc(LANG)}">
      <div class="counts"><div><b>${total}</b><span>${t(total === 1 ? 'dataElement1' : 'dataElements')}</span></div><div><b>${mand}</b><span>${t('mandatoryCount')}</span></div><div><b>${ms}</b><span>${t('mustSupportCount')}</span></div></div>
      <div><h3>${t('resource')}</h3><div class="v">${esc(m.resource)}</div></div>
      ${m.base ? `<div><h3>${t('basedOn')}</h3><div class="v">${m.base.page ? `<a href="${href(IG + m.base.page)}"${TGT}>${esc(m.base.title)}</a>` : m.base.href ? `<a href="${href(m.base.href)}" target="_blank" rel="noopener">${esc(m.base.title)}</a>` : esc(m.base.title)}</div></div>` : ''}
      <div><h3>${esc(t('profileVersion', m.version))}</h3><div class="v"><code>${esc(m.profile)}</code></div></div>
      <div><h3>${t('specification')}</h3><div class="v"><a href="${href(IG + m.igPage)}"${TGT}>${esc(t('openIn', DATA.meta.guideName))}</a></div></div>
      ${m.example ? `<div><h3>${t('examplesFrom')}</h3><div class="v">${(m.examples || [[m.example, m.examplePage, m.exampleName]]).map(([r, pg, nm]) => pg ? `<a href="${href(IG + pg + '.html')}"${TGT}>${esc(nm || r)}</a>` : esc(nm || r)).join('<br>')}</div></div>` : ''}
      ${m.publisher ? `<div><h3>${t('publisher')}</h3><div class="v">${esc(m.publisher)}</div></div>` : ''}
      ${DATA.meta.languages.length ? `<div><h3>${t('languages')}</h3><div class="v">${esc(DATA.meta.languages.join(', '))}</div></div>` : ''}
      ${usesBlock}
      <div><h3>${t('dataTypes')}</h3><div class="legend">${Object.keys(TYPES).filter(k => kinds.has(k)).map(t => `<div>${icon(t)} ${esc(TYPES[t][1])}</div>`).join('')}</div></div>
    </aside>
  </div>`;
}

// ---------- data table ----------
function consHtml(n) {
  let h = '';
  const vals = (n.values || []).filter(v => !partNote(v));
  if (vals.length) h += `<ul>${vals.map(v => `<li>${bxs(val(v))}</li>`).join('')}</ul>`;
  (n.values || []).filter(partNote).forEach(v => { h += `<div>${bxs(val(v))}</div>`; });
  // in a choice of types, the targets of its references only
  if (n.target && n.type !== 'link') h += `<div>${t(kind(n) === 'choice' ? 'ifLink' : 'refersTo')}: ${esc(refTarget(n))}</div>`;
  // codes too many to list in the table, but that the form offers to choose from, are listed folded
  const folded = v => v === n.vs && typeof v.total === 'number' && v.total > 12 && v.total <= SELECT_MAX && n.options?.length === v.total && !n.more
    ? `<details class="codes"><summary>${esc(t('codes', v.total))}</summary><ul>${n.options.map(o => `<li>${bx(n.scores?.[o] != null ? `${o} (${n.scores[o]})` : o)}</li>`).join('')}</ul></details>` : '';
  if (n.vs) [n.vs, ...(n.vs.also || [])].forEach(v => { h += `<div>${esc(bindingLead(v))}: ${vsLink(v)}${folded(v) ? '' : vsCount(v)}${v.note ? ` (${esc(v.note)})` : ''}${folded(v)}</div>`; });
  if (n.ex) h += `<div class="ex">${t('example')}: <b>${bx(clip(yn(exText(n))))}</b></div>`;
  return h;
}
const LEGEND = {
  mindmap: [['<svg width="10" height="10" aria-hidden="true"><circle cx="5" cy="5" r="4" fill="var(--mand)"/></svg>', 'mandatory'], ['<span class="lgs link"></span>', 'lgLink'], ['<span class="lgs grp"></span>', 'lgGroup'], [icon('choice'), 'type.choice']],
  data: [['<span class="lgs bar"></span>', 'lgGroup'], [`<span class="chip ref">${esc(t('lgRefSample'))}</span>`, 'lgRef'], [icon('choice'), 'type.choice']],
  form: [['<span style="color:var(--mand);font-weight:700">*</span>', 'mandatory'], ['<span>[0..1]</span>', 'lgCard'], [`<span class="chip ref">${esc(t('lgRefSample'))}</span>`, 'lgRef'], [icon('choice'), 'type.choice']],
};
const legend = v => `<details class="lgd"><summary>${t('legend')}</summary><span class="lg">${LEGEND[v].map(([s, k]) => `<span>${s}${t(k)}</span>`).join('')}</span></details>`;
document.addEventListener('click', e => document.querySelectorAll('details.lgd[open]').forEach(d => { if (!d.contains(e.target)) d.open = false; }));
document.addEventListener('keydown', e => { if (e.key === 'Escape') document.querySelectorAll('details.lgd[open]').forEach(d => { d.open = false; d.querySelector('summary').focus(); }); });
function renderData(pane, m) {
  let rows = '';
  const r = tree(m);
  walk(r, (n, d) => {
    if (n === r) return;
    const path = state.paths ? `${n.path ? `<div class="path">${esc(n.path)}</div>` : ''}${n.system ? `<div class="path">${t('system')}: ${esc(n.system)}</div>` : ''}` : '';
    if (n.type === 'group' || (n.type === 'link' && n.children)) {
      rows += `<tr class="grp d${d > 1 ? 1 : 0}"><td colspan="3" style="padding-left:${12 + (d - 1) * 22}px">
        <div class="el"><div class="nm">${icon(kind(n))}<span class="gname">${bx(n.label)}</span> <span style="font-weight:400">${tags(n)}</span></div>
        ${n.desc ? `<div class="typ" style="font-size:13px" dir="auto">${esc(n.desc)}</div>` : ''}${choiceNote(n) ? `<div class="typ" style="font-size:13px">${esc(choiceNote(n))}</div>` : ''}${n.values?.length ? `<div class="typ" style="font-size:13px">${n.values.map(x => bxs(val(x))).join(' · ')}</div>` : ''}${n.vs ? [n.vs, ...(n.vs.also || [])].map(v => `<div class="typ" style="font-size:13px">${esc(bindingLead(v))}: ${vsLink(v)}${vsCount(v)}</div>`).join('') : ''}${n.target && n.type === 'group' ? `<div class="typ" style="font-size:13px">${t('refersTo')}: ${esc(refTarget(n))}</div>` : ''}${path}</div></td></tr>`;
      return;
    }
    rows += `<tr style="--ind:${12 + (d - 1) * 22}px"><td style="padding-left:${12 + (d - 1) * 22}px"><div class="el">
        <div class="nm">${icon(kind(n))}${bx(n.label)}</div>
        <div class="typ">${typeLine(n)}</div>
        <div class="tags">${tags(n)}</div>${path}</div></td>
      <td><div class="desc" dir="auto">${esc(n.desc || '')}</div></td>
      <td data-h="${esc(t('allowedValues'))}"><div class="cons">${consHtml(n)}</div></td></tr>`;
  });
  pane.innerHTML = `<div class="toolbar">
      <label><input type="checkbox" id="opt-paths" ${state.paths ? 'checked' : ''}> ${t('showPaths')}</label>
      ${legend('data')}</div>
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
      <button class="tbtn" id="mm-col">${t('collapseAll')}</button>${legend('mindmap')}</div>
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
  let size = draw();
  if (mmZoomBy[zk] === undefined && box.clientWidth) {
    const fit = s => Math.min(1, (box.clientWidth - 4) / s.W, s.outline ? 1 : (box.clientHeight - 4) / s.Ht), READABLE = .7;
    // a map too big to read when fitted opens folded from its deepest level up, and scrolls if that is not enough
    let deep = 0;
    walk(tree(m), (n, d) => { if (n.children) deep = Math.max(deep, d); });
    for (let d = deep; d > 0 && fit(size) < READABLE; d--) {
      walk(tree(m), (n, k) => { if (k >= d && n.children) mmCollapsed[n.uid] = true; });
      size = draw();
    }
    zoomTo(Math.max(fit(size), READABLE));
  }
  requestAnimationFrame(() => { box.scrollLeft = size.outline ? 0 : (box.scrollWidth - box.clientWidth) / 2; box.scrollTop = size.outline ? 0 : (box.scrollHeight - box.clientHeight) / 2; });
  let outlined = size.outline;
  const ro = new ResizeObserver(() => {
    if (!box.isConnected) return ro.disconnect();
    if (mmOutline(box) !== outlined) { outlined = !outlined; size = draw(); }
  });
  ro.observe(box);
  if (mmSel) showDetail(pane.querySelector('#mm-detail'), findNode(m, mmSel));
}
function findNode(m, uid) { let r = null; walk(tree(m), n => { if (n.uid === uid) r = n; }); return r; }

const mmOutline = box => box.clientWidth > 0 && box.clientWidth < 600;
function drawMindmap(box, m, detail) {
  const top = tree(m);
  const ROW = 34, H = 26, GAPX = 46, PAD = 30;
  const FONT = '500 13px "IBM Plex Sans", system-ui, sans-serif', FONTB = '600 13px "IBM Plex Sans", system-ui, sans-serif';
  const vis = n => n.children && n.children.length && !mmCollapsed[n.uid] ? n.children : [];
  const leaves = n => { const c = vis(n); return c.length ? c.reduce((a, x) => a + leaves(x), 0) : 1; };
  // a part given per repetition of another says so after its label, e.g. 'per address'
  const perText = n => n.each ? ` · ${t('perPart', n.per)}` : '';
  const nodeW = n => Math.ceil(textW(n.label, n.type === 'group' ? FONTB : FONT) + (n.each ? textW(perText(n), FONT) : 0)) + 24 + (kind(n) === 'group' ? 0 : 26) + (n.children ? 0 : 0);

  const tops = top.children;
  const rootW = Math.ceil(textW(top.label, '600 17px "IBM Plex Sans", system-ui, sans-serif')) + 48, rootH = 44;
  const outline = mmOutline(box), pos = new Map(), all = [];
  let W, Ht;
  if (outline) {
    // a narrow box gets an indented list that grows downwards, as a two-sided map would only fit as a sliver
    const IND = 28;
    let y = PAD + rootH + 12, right = PAD + rootW;
    pos.set(top, { x: PAD, y: PAD, w: rootW, h: rootH, cx: PAD + rootW / 2, cy: PAD + rootH / 2 });
    const put = (n, d, parent) => {
      const w = nodeW(n), x = PAD + (d + 1) * IND;
      pos.set(n, { x, y, w, h: H, cy: y + H / 2, dir: 1 });
      all.push({ n, parent });
      right = Math.max(right, x + w + (n.children && n.children.length ? 18 : 0));
      y += ROW;
      vis(n).forEach(c => put(c, d + 1, n));
    };
    tops.forEach(c => put(c, 0, top));
    W = right + PAD; Ht = y - ROW + H + PAD;
  } else {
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
  const R = layoutSide(right, 1), Lf = layoutSide(left, -1);
  const gap0 = 70;
  const halfH = Math.max(R.rows, Lf.rows, 2) * ROW / 2 + PAD;
  const leftExt = Lf.items.length ? Lf.width + gap0 : 0;
  const rightExt = R.items.length ? R.width + gap0 : 0;
  const cx = PAD + leftExt + rootW / 2, cy = halfH;
  W = cx + rootW / 2 + rightExt + PAD; Ht = halfH * 2;

  pos.set(top, { x: cx - rootW / 2, y: cy - rootH / 2, w: rootW, h: rootH, cx, cy });
  for (const it of R.items) { const x = cx + rootW / 2 + gap0 + it.x; pos.set(it.n, { x, y: cy + it.y - H / 2, w: it.w, h: H, cy: cy + it.y, dir: 1 }); }
  for (const it of Lf.items) { const x = cx - rootW / 2 - gap0 - it.x - it.w; pos.set(it.n, { x, y: cy + it.y - H / 2, w: it.w, h: H, cy: cy + it.y, dir: -1 }); }
  all.push(...R.items, ...Lf.items);
  }

  let edges = '', nodes = '';
  for (const it of all) {
    const p = pos.get(it.parent), c = pos.get(it.n), dir = c.dir;
    if (outline) { edges += `<path class="mm-edge" d="M${p.x + (it.parent === top ? 20 : 14)},${p.y + p.h} V${c.cy} H${c.x}"/>`; continue; }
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
    let g = `<g class="mm-node ${cls}${sel}" data-uid="${esc(n.uid)}" tabindex="0" role="button" aria-label="${esc(n.label)}"><title>${esc(n.label)} - ${esc(TYPES[kind(n)][1])}${n.card ? ', ' + esc(cardText(n)) : ''}</title>`;
    g += `<rect class="box" x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h}" rx="4"/>`;
    let tx = p.x + 12;
    const k = kind(n);
    if (k !== 'group') {
      const col = getComputedStyle(ROOT || document.documentElement).getPropertyValue(`--${k === 'sliced' ? 'bar-ink' : n.type === 'link' ? 'link' : 't-' + ({ count: 'qty', decimal: 'qty', ratio: 'qty', range: 'qty', quantity: 'qty', datetime: 'date', time: 'date', period: 'date' }[n.type] || n.type)}`);
      g += k === 'link' ? `<image href="${REF_ICON}" x="${p.x + 10}" y="${p.y + 5}" width="16" height="16"/>`
        : `<g class="ico" style="color:${col.trim()}"><rect x="${p.x + 8}" y="${p.y + 5}" width="20" height="16" rx="3"/>${GLYPHS[k] ? glyph(k, 12, ` x="${p.x + 12}" y="${p.y + 7}"`) : `<text x="${p.x + 18}" y="${p.y + 17}" text-anchor="middle">${esc(TYPES[k][0])}</text>`}</g>`;
      tx = p.x + 34;
    }
    g += `<text class="lbl" x="${tx}" y="${p.y + 18}">${esc(n.label)}${n.each ? `<tspan class="per">${esc(perText(n))}</tspan>` : ''}</text>`;
    if (occ(n.each || n.card).mand) g += `<circle class="mand-dot" cx="${p.x + p.w - 6}" cy="${p.y + 6}" r="3"><title>${esc(t('mandatory'))}</title></circle>`;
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
  // a small map gets a box its own size
  box.style.height = '';
  if (Ht * mmZoom + 2 < box.clientHeight) box.style.height = `${Math.ceil(Ht * mmZoom) + 2}px`;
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
  return { W, Ht, outline };
}
// what a definition says beyond the description: nothing when it has the same words or the description starts with all of it, the
// sentences after an ellipsis when it starts with the description's sentence, the rest of the sentence after an ellipsis when it
// starts with the description's words, else all of it
const plainWords = s => (s || '').toLowerCase().replace(/[\p{P}\p{S}\s]+/gu, ' ').trim();
function defBeyond(def, desc) {
  const a = plainWords(def), b = plainWords(desc);
  if (!a || !b) return def;
  if (a === b || b.startsWith(a + ' ')) return '';
  if (!a.startsWith(b + ' ')) return def;
  const last = [...def.matchAll(/[^\p{P}\p{S}\s]+/gu)][b.split(' ').length - 1], rest = def.slice(last.index + last[0].length);
  const end = rest.match(/^[\s'"’”)\]]*[.!?]\s+/u);
  return '… ' + (end ? rest.slice(end[0].length) : rest.replace(/^[\s,;:'"’”)\]]+/u, ''));
}
function showDetail(el, n) {
  if (!n) return;
  el.hidden = false;
  const kids = n.children ? `<p class="muted">${esc(t(n.children.length > 1 ? 'elementN' : 'element1', n.children.length))}: ${n.children.map(c => esc(c.label)).join(', ')}</p>` : '';
  el.innerHTML = `<div class="hd">${icon(kind(n))} ${bx(n.label)} ${tags(n)}</div>
    ${n.desc ? `<p dir="auto">${esc(n.desc)}</p>` : ''}
    ${n.values?.some(x => !partNote(x)) ? `<p class="muted">${t('allowedValues')}: ${n.values.filter(x => !partNote(x)).map(x => bxs(val(x))).join(' · ')}</p>` : ''}
    ${(n.values || []).filter(partNote).map(x => `<p class="muted">${bxs(val(x))}</p>`).join('')}
    ${n.vs ? [n.vs, ...(n.vs.also || [])].map(v => `<p class="muted">${esc(bindingLead(v))}: ${vsLink(v)}${vsCount(v)}${v.note ? ` (${esc(v.note)})` : ''}</p>`).join('') : ''}
    ${n.target && n.type !== 'link' ? `<p class="muted">${t(kind(n) === 'choice' ? 'ifLink' : 'refersTo')}: ${esc(refTarget(n))}</p>` : ''}
    ${defBeyond(n.def, n.desc) ? `<p class="muted">${t('fhirDefinition')}: ${esc(defBeyond(n.def, n.desc))}</p>` : ''}
    ${n.ex ? `<p class="muted">${t('example')}: <b style="color:var(--ink);font-weight:500">${bx(clip(yn(exText(n))))}</b></p>` : ''}
    ${kids}
    ${n.system ? `<p class="muted" style="font-family:var(--mono);font-size:12px">${t('system')}: ${esc(n.system)}</p>` : ''}
    ${n.path ? `<p class="muted" style="font-family:var(--mono);font-size:12px">${esc(n.path)}</p>` : ''}`;
}

// ---------- form preview ----------
const formClosed = {};
const SELECT_MAX = 60;
// a text box as wide as its longest text, so that a long value or hint is not cut off; wide characters count twice
const fitW = (...xs) => { const w = Math.max(...xs.map(x => [...String(x || '')].reduce((a, c) => a + (c.codePointAt(0) >= 0x1100 ? 2 : 1), 0))); return w > 32 ? ` style="--w:${Math.min(w, 100)}ch"` : ''; };
function control(n, v, id) {
  switch (n.type) {
    case 'coded': {
      const opts = n.options || [];
      // an example selects the option listed for its code, or one spelled alike, e.g. "WHITE" for "White"
      v = v && (opts.includes(n.exOpts?.[v]) ? n.exOpts[v] : opts.includes(v) ? v : opts.find(o => fold(o) === fold(v)) || v);
      // a long list is searched as one types, and a field with no listed codes takes any
      // with the code systems the profile pins beside the value set, those first when the value set only suggests codes
      const any = (n.values || []).filter(x => /^Any code from /.test(x)).map(val), weak = ['example', 'preferred'].includes(n.vs?.strength);
      const vsNote = n.vs ? [`${vsTitle(n.vs)}${n.vs.total ? ` (${t('codes', n.vs.total)})` : ''}`] : [];
      const note = (weak ? [...any, ...vsNote] : [...vsNote, ...any]).join('; ');
      if (!opts.length) return `<input id="${id}" type="text" dir="auto" placeholder="${esc(note)}" title="${esc(note)}" value="${esc(v)}"${fitW(v, note)}>`;
      const label = o => n.scores?.[o] != null ? `${o} (${n.scores[o]})` : o;
      // a long list is searched as one types; so is one that may lack codes or a value set that only suggests codes, whose field takes any
      // a value set too long for the page lists its every code from a file of its own, loaded when the field is first used
      const more = n.more && n.vs?.codes && DATA.meta.codes ? ` data-codes="${esc(n.vs.codes)}" data-total="${opts.length + n.more}"` : '';
      if (opts.length > SELECT_MAX || n.more || weak || /\+$/.test(n.vs?.total ?? '')) return `<input id="${id}" type="text" dir="auto" list="${id}-l" placeholder="${esc(t('search', note))}" title="${esc(note)}" value="${esc(v)}"${fitW(v, t('search', note))}${more}><datalist id="${id}-l">${opts.map(o => `<option dir="auto" value="${esc(o)}"${label(o) !== o ? ` label="${esc(label(o))}"` : ''}></option>`).join('')}</datalist>${n.more ? `<div class="note"${more ? ' hidden' : ''}>${esc(t('firstCodes', opts.length, opts.length + n.more))}</div>` : ''}`;
      const hasV = v && !opts.includes(v);
      return `<select id="${id}" dir="auto"><option value="">${esc(t('choose'))}</option>${hasV ? `<option dir="auto" selected>${esc(v)}</option>` : ''}${opts.map(o => `<option dir="auto" ${o === v ? 'selected' : ''}${label(o) !== o ? ` value="${esc(o)}"` : ''}>${esc(label(o))}</option>`).join('')}</select>`;
    }
    // an example that gives a period, of a choice whose shown type is a date, keeps its end
    case 'date': case 'datetime': if (/^(?:since|until) \d{4}|^\d{4}[^,]* to \d{4}/.test(v)) return control({ ...n, type: 'period' }, v, id);
      return n.type === 'date' ? dateInput(id, /^\d{4}-\d\d-\d\d/.test(v) ? v.slice(0, 10) : v) : dateInput(id, v, '', true, n.label);
    case 'time': return `<input id="${id}" type="text" class="unit" placeholder="hh:mm" value="${esc(v.slice(0, 5))}">`;
    case 'bool': return `<input id="${id}" type="checkbox" ${v === 'true' ? 'checked' : ''}>`;
    case 'count': return `<input id="${id}" type="number" class="num" min="${n.range?.[0] ?? 0}"${n.range?.[1] != null ? ` max="${n.range[1]}"` : ''} value="${esc(v)}">`;
    case 'decimal': return `<input id="${id}" type="number" class="num" step="any"${n.range?.[0] != null ? ` min="${n.range[0]}"` : ''}${n.range?.[1] != null ? ` max="${n.range[1]}"` : ''} value="${esc(v)}">`;
    case 'quantity': { const [, cmp, rest] = v.match(/^(?:\s*(<=|>=|<|>)\s*)?(.*)$/s), [a, ...b] = rest.split(' '), u = n.typeText === 'money' ? STR['value.Currency'] ?? 'Currency' : t('unit'); return `${cmp ? `<span class="sep">${esc({ '<=': '≤', '>=': '≥' }[cmp] || cmp)}</span>` : ''}<input id="${id}" type="text" class="num" inputmode="decimal" value="${esc(a || '')}" aria-label="${esc(n.label)} ${esc(t('amount'))}"><input id="${id}-u" type="text" class="unit" placeholder="${esc(u)}" value="${esc(unitName(b.join(' ')))}" aria-label="${esc(n.label)} ${esc(u)}">`; }
    case 'ratio': {
      const halves = x => { const cut = x.lastIndexOf(' / '); return (cut >= 0 ? [x.slice(0, cut), x.slice(cut + 3)] : [x.split('/')[0], x.split('/').slice(1).join('/')]).map(h => (h || '').trim().match(/^(\S+)(?:\s+(.+))?$/) || []); };
      // a part the profile fixes is shown as it is; a ratio whose example and fixed parts have no units, such as a titer 1:160, takes none
      const fixed = ['Numerator', 'Denominator'].map(w => (n.values || []).find(x => x.startsWith(w + ': ') && /^[-+.\d]/.test(x.slice(w.length + 2))));
      const [a, b] = halves(v).map((h, i) => fixed[i] ? halves(fixed[i].slice(fixed[i].indexOf(': ') + 2))[0] : h);
      const units = !n.ex || [...halves(n.ex), a, b].some(h => h[2]);
      const num = (i, x, f, w) => `<input id="${i}" class="num" value="${esc(x || '')}"${f ? ' readonly' : ''} aria-label="${esc(n.label)} ${esc(t(w))}">`;
      const unit = (i, x, w) => units ? `<input id="${i}" class="unit" placeholder="${esc(t('unit'))}" value="${esc(x || '')}" aria-label="${esc(n.label)} ${esc(t(w))}">` : '';
      return `${num(id, a[1], fixed[0], 'numerator')}${unit(id + '-a', a[2], 'numeratorUnit')}<span class="sep">${esc(t('per'))}</span>${num(id + '-b', b[1], fixed[1], 'denominator')}${unit(id + '-c', b[2], 'denominatorUnit')}`;
    }
    case 'range': {
      const [lo, hi] = /^from /.test(v) ? [v.slice(5), ''] : /^up to /.test(v) ? ['', v.slice(6)] : v.includes(' - ') ? [v.slice(0, v.indexOf(' - ')), v.slice(v.indexOf(' - ') + 3)] : [v, ''];
      const side = h => (h === '...' ? '' : h || '').trim().match(/^(\S+)(?:\s+(.+))?$/) || [], [a, b] = [side(lo), side(hi)];
      // '5 - 10 mg' gives its unit once, for both values
      const ua = a[2] || (a[1] && b[2] ? b[2] : '');
      const end = (i, x, u, w) => `<input id="${i}" class="num" inputmode="decimal" value="${esc(x || '')}" aria-label="${esc(n.label)} ${esc(t(w))}"><input id="${i}-u" class="unit" placeholder="${esc(t('unit'))}" value="${esc(u || '')}" aria-label="${esc(n.label)} ${esc(t(w))} ${esc(t('unit'))}">`;
      return `${end(id, a[1], ua, 'low')}<span class="sep">${esc(t('to'))}</span>${end(id + '-b', b[1], b[2], 'high')}`;
    }
    case 'period': { const p = v.split(', ')[0], [from, to] = /^until /.test(p) ? ['', p.slice(6)] : /^since /.test(p) ? [p.slice(6), ''] : [p.split(' to ')[0], p.split(' to ')[1] || '']; return `${dateInput(id, from, n.label + ' ' + t('from'), true)}<span class="sep">${esc(t('to'))}</span>${dateInput(id + '-b', to, n.label + ' ' + t('to'), true)}`; }
    case 'link': return `<span class="refbox" id="${id}">${icon('link')} ${esc(v || t('select', refTarget(n, true)))}</span>`;
    // a long example reads whole
    default: return n.type === 'text' && v.length > 40 ? `<textarea id="${id}" dir="auto" rows="${Math.min(6, Math.ceil(v.length / 70))}">${esc(v)}</textarea>` : `<input id="${id}" type="text" dir="auto" value="${esc(v)}"${fitW(v)}>`;
  }
}
// the codes of long value sets, each loaded once from its file in DATA.meta.codes, which adds them to window.CV_CODES
const codeLists = {}, CODE_MATCHES = 200;
function codeList(ref) {
  return codeLists[ref] ??= new Promise((ok, fail) => {
    if (window.CV_CODES?.[ref]) return ok(window.CV_CODES[ref]);
    const s = document.createElement('script');
    s.src = DATA.meta.codes + encodeURIComponent(ref) + '.js';
    s.onload = () => window.CV_CODES?.[ref] ? ok(window.CV_CODES[ref]) : fail(new Error(`${s.src} has no codes`));
    s.onerror = () => fail(new Error(`${s.src} could not be loaded`));
    document.head.appendChild(s);
  }).then(xs => ({ xs, keys: xs.map(fold), have: new Set(xs) }));
}
// a field of such a value set offers the codes that hold what is typed, those that start with it first, and the page's own options when empty
function useCodes(inp) {
  const own = inp.cvOwn ??= [...inp.list?.options || []].map(o => o.value);
  if (inp.cvCodes) {
    const q = fold(inp.value), { xs, keys } = inp.cvCodes, first = [], rest = [];
    for (let i = 0; q && i < xs.length && first.length < CODE_MATCHES; i++) {
      const k = keys[i].indexOf(q);
      if (k === 0) first.push(xs[i]); else if (k > 0 && rest.length < CODE_MATCHES) rest.push(xs[i]);
    }
    inp.list?.replaceChildren(...(q ? first.concat(rest).slice(0, CODE_MATCHES) : own).map(x => Object.assign(document.createElement('option'), { dir: 'auto', value: x })));
    return;
  }
  if (inp.cvLoading) return;
  inp.cvLoading = true;
  const note = inp.parentElement.querySelector('.note[hidden]');
  codeList(inp.dataset.codes).then(list => {
    // options the page adds to the value set's, such as codes the profile suggests, come first
    const extra = own.filter(x => !list.have.has(x));
    inp.cvCodes = extra.length ? { xs: extra.concat(list.xs), keys: extra.map(fold).concat(list.keys) } : list;
    // an expansion the guide cut short still lacks codes
    if (note && inp.cvCodes.xs.length < +inp.dataset.total) { note.textContent = t('firstCodes', inp.cvCodes.xs.length, inp.dataset.total); note.hidden = false; }
    useCodes(inp);
  }, err => {
    console.warn(err.message);
    if (note) note.hidden = false;
  });
}
// fill: the values of the group repetition this node sits in, keyed by path; key: what tells the repetitions' controls apart
// ctx.req: every group above is mandatory; ctx.ex: the example has data in the group around
function formNode(n, d, fill, key = '', ctx = { req: true, ex: true }) {
  if (n.tech) return '';
  if (n.children) {
    const own = fill ? fill[n.path] : n.fill;
    // a choice's group and the field for its other types share a path: the field's values are not the group's repetitions
    const reps = state.example && Array.isArray(own) && own.length && typeof own[0] === 'object' ? own : [fill];
    return reps.map((f, r) => {
      // the group's star and cardinality are said once, on its first repetition
      const k = reps.length > 1 ? key + '~' + r : key, uid = n.uid + k;
      const sub = { req: ctx.req && (!n.card || occ(n.card).mand), ex: state.example && (f ? repHas(f, n.path) : hasData(n)) };
      const closed = formClosed[uid] ?? (d > 1 && !!n.collapsed);
      const lk = n.type === 'link';
      return `<div class="fs ${lk ? 'link' : ''} d${d > 1 ? 1 : 0} ${closed ? 'closed' : ''}" data-fs="${esc(uid)}">
      <button class="fh" aria-expanded="${!closed}"><span class="tw">▾</span>${icon(kind(n))} ${bx(n.label)}${reps.length > 1 ? ' ' + (r + 1) : ''}${!r && occ(n.each || n.card).mand ? `<span class="req" title="${esc(t('mandatory'))}">*</span>` : ''} ${!r && n.card ? `<span class="car">[${esc(n.card)}]</span>` : ''}${lk && n.target ? `<span class="chip ref">${esc(refTarget(n))}</span>` : ''}</button>
      <div class="fb">${n.desc ? `<div class="note" dir="auto">${esc(n.desc)}</div>` : ''}${choiceNote(n) ? `<div class="note">${esc(choiceNote(n))}</div>` : ''}${n.values?.length ? `<div class="note">${n.values.map(x => bxs(val(x))).join(' · ')}</div>` : ''}${n.children.map(c => formNode(c, d + 1, f, k, sub)).join('')}</div></div>`;
    }).join('');
  }
  const o = occ(n.each || n.card);
  const ex = !state.example ? [] : fill ? fill[n.path] || [] : n.fx || n.exs || (n.ex ? [n.ex] : []);
  const notes = (n.values || []).filter(x => /^(Range|Minimum|Maximum|Rule|Requires|Must support): /.test(x));
  // a quantity's one unit or currency is fixed, a list of them is what it may take
  const fixed = (n.values || []).find(x => x.startsWith('Fixed: ') || n.type === 'quantity' && /^(Unit|Currency): /.test(x) && !x.includes(', '));
  const vals = /\.\.1$/.test(n.card || '') ? [ex[0] || ''] : ex.length ? ex : [''];
  // a quantity fixed to a unit or currency alone fills the unit box, also beside an example amount
  const unitOnly = fixed && n.type === 'quantity' && (/^(Unit|Currency): /.test(fixed) || !/^(?:[<>]=?)?[-+.\d]/.test(fixed.split(': ')[1]));
  // any other fixed value fills only a row that is there: a mandatory one in a group that always is, or that the example has;
  // a fixed code is also chosen on the empty form, and on fill when the example carries it
  const there = o.mand && (ctx.req || state.example && ctx.ex) || (state.example ? !fill && n.exfix : n.type === 'coded');
  if (unitOnly) vals.forEach((v, i) => { if (!/\s/.test(v.trim())) vals[i] = `${v.trim()} ${fixed.split(': ')[1]}`; });
  else if (fixed && !vals[0] && n.type !== 'link' && there) vals[0] = fixed.slice(fixed.indexOf(': ') + 2);
  const base = 'f-' + n.uid + key;
  const ctl = (v, i) => {
    const cid = esc(base + (i ? '-' + i : ''));
    const h = control(n, v, cid);
    return i ? h.replace(new RegExp(`id="${cid}"(?![^>]*aria-label)`), `id="${cid}" aria-label="${esc(n.label)} ${i + 1}"`) : h;
  };
  return `<div class="fr"><label class="fl" for="${esc(base)}">${icon(kind(n))}<span>${bx(n.label)}${o.mand ? `&nbsp;<span class="req" title="${esc(t('mandatory'))}">*</span>` : ''} <span class="car">[${esc(cardText(n))}]</span></span></label><div class="fc">${vals.map((v, i) => `<div class="fv">${ctl(v, i)}</div>`).join('')}${notes.map(x => `<div class="note" dir="auto">${bxs(val(x))}</div>`).join('')}</div></div>`;
}
const hasData = n => { let r = false; walk(n, x => { if (!x.tech && (x.ex || x.exfix || x.exs?.length || x.fx?.length || x.fill?.length)) r = true; }); return r; };
const repHas = (f, path) => Object.entries(f).some(([p, v]) => (p === path || p.startsWith(path + '.') || p.startsWith(path + ':')) && v?.length);
function renderForm(pane, m) {
  const hasEx = hasData(tree(m));
  pane.innerHTML = `<div class="toolbar">
      ${hasEx ? `<button class="tbtn" id="opt-ex">${t(state.example ? 'clear' : 'fill')}</button>` : `<button class="tbtn" aria-disabled="true" title="${esc(t(m.example ? 'noExampleValues' : 'noExamples'))}">${t('fill')}</button>`}
      ${legend('form')}</div>
    <div class="form">${tree(m).children.map(c => formNode(c, 1)).join('')}</div>`;
  if (hasEx) pane.querySelector('#opt-ex').onclick = () => { state.example = !state.example; renderForm(pane, m); };
  for (const type of ['focusin', 'input']) pane.querySelector('.form').addEventListener(type, e => { if (e.target.matches?.('input[data-codes]')) useCodes(e.target); });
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
    return `<div class="item ${asRef || n.type === 'link' ? 'link' : ''}"><div class="hd">${icon(asRef ? 'link' : kind(n))} ${bx(n.label)} ${asRef ? `<span class="chip ref">${t('refOnly')}</span>` : ''}</div>
      ${asRef ? `<div class="note" style="font-size:12px;color:var(--muted)">${esc(t('sentAsLink', n.label.toLowerCase()))}</div>` :
        `<div class="fields">${leaves.map(x => `<span title="${esc(TYPES[kind(x)][1])}">${icon(kind(x))}${esc(x.label)}</span>`).join('')}</div>`}</div>`;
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
    const idx = list.children.length - 1, linked = /^#(tabs-clinical|clinical-view(-\w+)?)$/.test(location.hash);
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
