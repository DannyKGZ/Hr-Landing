const branches = [
  {
    id: 'sochi',
    city: 'Сочи',
    cityIn: 'Сочи',
    regionLabel: 'Правительство',
    regionName: 'Краснодарского края',
    street: 'ул. Ленина, д. 1-a',
    regionIcon: 'icon-region-krasnodar',
  },
  {
    id: 'novosibirsk',
    city: 'Новосибирск',
    cityIn: 'Новосибирске',
    regionLabel: 'Правительство',
    regionName: 'Новосибирской области',
    street: 'ул. Советская, д. 12',
    regionIcon: 'icon-region-novosibirsk',
  },
  {
    id: 'moscow',
    city: 'Москва',
    cityIn: 'Москве',
    regionLabel: 'Правительство',
    regionName: 'Москвы',
    street: 'ул. Тверская, д. 7',
    regionIcon: 'icon-region-moscow',
  },
];

const partners = [
  {
    id: 'mintrud',
    title: 'Министерство труда и социальной защиты РФ',
    icon: 'icon-partner-mintrud',
    href: '#',
  },
  {
    id: 'rostrud',
    title: 'РОСТРУД',
    subtitle: 'Федеральная служба по труду и занятости',
    icon: 'icon-partner-rostrud',
    href: 'https://rostrud.gov.ru/',
  },
  {
    id: 'asi',
    title: 'Агентство стратегических инициатив',
    icon: 'icon-partner-asi',
    iconClass: 'icon--120x72',
    logoOnly: true,
    href: 'https://asi.ru/',
  },
  {
    id: 'gosuslugi',
    title: 'Портал госуслуг',
    icon: 'icon-partner-gosuslugi',
    iconClass: 'icon--48',
    logoOnly: true,
    href: 'https://www.gosuslugi.ru/',
  },
  {
    id: 'bannikon',
    title: 'Банникон',
    subtitle: 'Идея. Реализация. Продвижение',
    icon: 'icon-partner-bannikon',
    iconClass: 'icon--70x52',
    href: 'https://bannikon.ru/',
  },
  {
    id: 'kadrovy-center',
    title: 'Кадровый центр',
    icon: 'icon-logo',
    href: '#',
  },
  {
    id: 'rosbiznes',
    title: 'Агентство стратегических интересов',
    icon: 'icon-partner-rosbiznes',
    iconClass: 'icon--200x65',
    logoOnly: true,
    href: '#',
  },
];

const heroSpecializations = [
  'Автомеханик',
  'Сварщик',
  'Электрик',
  'Водитель погрузчика',
  'Кладовщик',
  'Менеджер по продажам',
];

const heroFeatures = [
  'Найдем Ваши лучшие стороны',
  'Подготовим к собеседованию',
  'Проконсультируем и составим резюме',
  'Поможем построить карьеру',
];

const heroStats = [
  {
    theme: 'dark',
    decor: true,
    valueNum: '5',
    valueSuffix: ' дней',
    text: 'Средний срок<br>оформления на работу',
  },
  {
    theme: 'light',
    valueNum: '25 000',
    valueSuffix: ' человек',
    text: 'Прошли переквалификацию<br>и обучение',
  },
  {
    theme: 'dark',
    valueNum: '92%',
    valueSuffix: ' соискателей',
    text: 'Рекомендуют нас своим знакомым',
  },
  {
    theme: 'light',
    valueNum: '100+',
    valueSuffix: ' профессий',
    text: 'Доступно к выбору каждому соискателю',
  },
];

const serviceCards = [
  { icon: 'icon-job-search', title: 'Поиск работы', megaIconClass: 'icon--32', inSupport: true },
  { icon: 'icon-proforientation', title: 'Профориентация', megaIconClass: 'icon--32', inSupport: true },
  { icon: 'icon-career-development', title: 'Развитие карьеры', megaIconClass: 'icon--28x32', inSupport: true },
  { icon: 'icon-own-business', title: 'Открытие своего дела', megaIconClass: 'icon--32', inSupport: true },
  { icon: 'icon-temporary-employment', title: 'Временное трудоустройство', megaIconClass: 'icon--30x32', inSupport: true },
  { icon: 'icon-new-profession', title: 'Получение новой профессии', megaIconClass: 'icon--40x32', inSupport: true },
  { icon: 'icon-relocation', title: 'Переезд в другой район', megaIconClass: 'icon--32' },
  { icon: 'icon-unemployment-benefit', title: 'Получение пособия по безработице', megaIconClass: 'icon--37x32' },
  { icon: 'icon-psychological-support', title: 'Психологическая поддержка', megaIconClass: 'icon--24x32' },
  { icon: 'icon-profiling', title: 'Профилирование', megaIconClass: 'icon--30x32' },
];

const supportMeasuresPromo = {
  label: 'Вакансии',
  titleSuffix: 'на сайте Кадрового центра',
  lead: 'Мы уверены: работа найдется для каждого!',
  ctaText: 'К банку вакансий',
  ctaHref: '#',
  image: 'assets/support/bg.png',
};

const megaMenuFeaturedCards = [
  {
    variant: 'featured-blue',
    icon: 'icon-journal-text',
    iconClass: 'icon--20',
    titleHtml: 'Инструкция по работе <br/> Кадрового центра',
  },
  {
    variant: 'featured-orange',
    icon: 'icon-globe2',
    iconClass: 'icon--20',
    branchVacancies: true,
  },
];

const megaMenuTags = [
  'Участники СВО',
  'Соотечественники',
  'Подростки 14–18',
  'Студенты',
  'Курсы для граждан',
  'Граждане с инвалидностью',
];

const socialLinks = [
  { href: '#', label: 'ВКонтакте', icon: 'icon-vk', className: 'topbar__social--vk' },
  { href: '#', label: 'Telegram', icon: 'icon-telegram', className: 'topbar__social--telegram' },
  { href: '#', label: 'Одноклассники', icon: 'icon-ok', className: 'topbar__social--ok' },
];

const appStores = [
  { icon: 'icon-app-store', label: 'Загрузите в', name: 'App Store', ariaLabel: 'Загрузите в App Store' },
  { icon: 'icon-google-play', label: 'Доступно в', name: 'Google Play', ariaLabel: 'Доступно в Google Play' },
  { icon: 'icon-app-gallery', label: 'Загрузите в', name: 'AppGallery', ariaLabel: 'Загрузите в AppGallery' },
  { icon: 'icon-rustore', label: 'Загрузите в', name: 'RuStore', ariaLabel: 'Загрузите в RuStore' },
];

const footerNavColumns = [
  {
    groups: [
      {
        heading: 'О кадровом центре',
        spaced: true,
        links: [
          'Об учреждении',
          'Руководство',
          'Структура и функции',
          'Правовая база',
          'Новости',
          'Партнеры',
          'Вакансии кадрового центра',
        ],
      },
      {
        heading: 'Контакты',
        links: ['Адреса филиалов', 'Запись на консультацию'],
      },
    ],
  },
  {
    heading: 'Соискателям',
    links: [
      { text: 'Вакансии ', regionName: true },
      'Поиск работы',
      'Временное трудоустройство',
      'Получение пособий',
      'Развитие карьеры',
      'Профориентация',
      'Открытие своего дела',
      'Психологическая поддержка',
      'Профилирование',
      'Льготные категории граждан',
      'Все услуги для соискателей',
    ],
  },
  {
    groups: [
      {
        heading: 'Работодателям',
        spaced: true,
        links: [
          { text: 'Резюме ', regionName: true },
          'Подбор персонала',
          'HR-мероприятия',
          'Субсидии',
          'Образовательные программы',
          'Отчеты работодателя',
          'Все услуги для работодателей',
        ],
      },
      {
        heading: 'Мероприятия',
        links: ['Календарь мероприятий', 'Клубы кадрового центра'],
      },
    ],
  },
];
