/* =========================================================
   MON AMI SWEETS — Interactive Catalog, Lightbox & Order Form
   ========================================================= */

const WINTER_ITEMS = [
  {
    id: "winter-kartoshka",
    title: "Пирожное «Картошка» с начинкой в новогодних обёртках",
    category: "winter",
    categoryLabel: "Новый год • Картошка",
    images: [
      "images/79-winter-kartoshka-3pc-red-box.jpg",
      "images/80-winter-kartoshka-5pc-white-box.jpg",
      "images/81-winter-kartoshka-cut-filling.jpg"
    ],
    image: "images/79-winter-kartoshka-3pc-red-box.jpg",
    desc: "Насыщенное шоколадное пирожное «Картошка» с нежным шоколадным и карамельным центром — наборы по 3 и 5 шт.",
    weight: "3 шт — 1 300 ₽ • 5 шт — 2 000 ₽",
    orderCategory: "Новогодняя коллекция / Подарочный набор",
    defaultWeight: "Набор / рулет"
  },
  {
    id: "winter-hatboxes-retro",
    title: "Круглый новогодний бокс",
    category: "winter",
    categoryLabel: "Новый год • Хит подарка",
    images: [
      "images/76-winter-hatboxes-lights-ribbon.jpg",
      "images/78-winter-round-boxes-tv-closeup.jpg",
      "images/74-winter-round-hatboxes-retro-tv.jpg"
    ],
    image: "images/76-winter-hatboxes-lights-ribbon.jpg",
    desc: "Наборы с ассорти сладостей: печенье апельсиновое, миндально-ванильное с карамелью, Мадлен шоколадные и лимонные, песочное печенье в глазури, баночка карамели, шоколадный декор, шоколадка-телевизор с картинками из любимых фильмов.",
    weight: "2 300 ₽",
    orderCategory: "Новогодняя коллекция / Подарочный набор",
    defaultWeight: "Набор / рулет"
  },
  {
    id: "winter-honey-cakes",
    title: "Новогодние медовые торты: Ёлочка, Венок и Звезда",
    category: "winter",
    categoryLabel: "Новый год • Медовый",
    images: [
      "images/84-winter-honey-tree-wreath-star.jpg",
      "images/83-winter-honey-tree-cakes.jpg"
    ],
    image: "images/84-winter-honey-tree-wreath-star.jpg",
    desc: "Ароматные открытые медовые торты со сметанно-сырным кремом, ягодной начинкой, свежей голубикой и шоколадным декором.",
    weight: "1 кг — 3 300 ₽ • 1,5 кг — 4 600 ₽",
    orderCategory: "Новогодняя коллекция / Подарочный набор",
    defaultWeight: "1 кг (5–6 гостей)"
  },
  {
    id: "winter-stollen",
    title: "Рождественский штоллен с цукатами",
    category: "winter",
    categoryLabel: "Новый год • Штоллен",
    images: [
      "images/82-winter-stollen-red-gift-boxes.jpg",
      "images/77-winter-christmas-stollen-slice.jpg"
    ],
    image: "images/82-winter-stollen-red-gift-boxes.jpg",
    desc: "Пряный выдержанный рождественский кекс с обилием сухофруктов, цукатов апельсина, специй и обильно пропитанный ромом в праздничной упаковке.",
    weight: "2 400 ₽",
    orderCategory: "Новогодняя коллекция / Подарочный набор",
    defaultWeight: "Набор / рулет"
  },
  {
    id: "winter-gift-boxes",
    title: "Новогодние боксы: кекс, карамель и мадлен",
    category: "winter",
    categoryLabel: "Новый год • Боксы",
    images: [
      "images/73-winter-box-stollen-caramel-madeleine.jpg",
      "images/75-winter-gift-boxes-assortment.jpg"
    ],
    image: "images/73-winter-box-stollen-caramel-madeleine.jpg",
    desc: "Кекс, карамель, мадлен, лимонный кукис, песочное печенье.",
    weight: "1 200 ₽",
    orderCategory: "Новогодняя коллекция / Подарочный набор",
    defaultWeight: "Набор / рулет"
  },
  {
    id: "winter-macarons-snowman",
    title: "Новогодние фигурные макаронс",
    category: "winter",
    categoryLabel: "Новый год • Макаронс",
    images: [
      "images/85-winter-macarons-snowman-tree.jpg"
    ],
    image: "images/85-winter-macarons-snowman-tree.jpg",
    desc: "Праздничные миндальные макаронс в праздничных формах и пеналах.",
    weight: "3 шт — 900 ₽",
    orderCategory: "Новогодняя коллекция / Подарочный набор",
    defaultWeight: "Набор / рулет"
  }
];

const CATALOG_ITEMS = [
  // Featured top 12 showcasing all categories with sharpest studio photography
  {
    id: "pink-roses",
    title: "Нежные розы",
    category: "signature",
    categoryLabel: "Авторский",
    image: "images/05-cake-pink-roses-floral.png",
    desc: "Элегантный пастельно-розовый торт, опоясанный объёмными розами и ранункулюсами ручной работы.",
    weight: "от 2 кг",
    orderCategory: "Бисквитный торт (сложный декор / ганаш)",
    defaultWeight: "2.5–3 кг (14–18 гостей)"
  },
  {
    id: "white-gold-silhouette",
    title: "Силуэт с белыми цветами",
    category: "signature",
    categoryLabel: "Авторский",
    image: "images/42-cake-white-gold-silhouette-flowers.jpg",
    desc: "Изысканный белый торт с золотым контурным силуэтом, цветами из вафельной бумаги с золотыми тычинками и изогнутыми свечами.",
    weight: "от 1.5 кг",
    orderCategory: "Бисквитный торт (сложный декор / ганаш)",
    defaultWeight: "2 кг (10–12 гостей)"
  },
  {
    id: "tier2-lavender-butterflies",
    title: "Сиреневые бабочки (2 яруса)",
    category: "milestone",
    categoryLabel: "2 яруса",
    image: "images/67-cake-2tier-lavender-butterflies.jpg",
    desc: "Белоснежный двухъярусный торт с воздушным каскадом сиреневых вафельных бабочек и акцентами сусального золота.",
    weight: "от 4 кг",
    orderCategory: "Свадебный / ярусный торт (от 3 ярусов)",
    defaultWeight: "4–5 кг (20–30 гостей)"
  },
  {
    id: "russian-style-roosters",
    title: "Русский стиль с петушками",
    category: "signature",
    categoryLabel: "Трендовый",
    image: "images/69-cake-russian-style-roosters-baranki.jpg",
    desc: "Яркий авторский торт в русском стиле с алыми кремовыми рюшами, лентами, баранками и красными леденцами-петушками.",
    weight: "от 1.5 кг",
    orderCategory: "Бисквитный торт (сложный декор / ганаш)",
    defaultWeight: "2 кг (10–12 гостей)"
  },
  {
    id: "mousse-2tier-heart",
    title: "Двухъярусный муссовый «Люблю»",
    category: "mousse",
    categoryLabel: "Муссовый • 2 яруса",
    image: "images/26-mousse-2tier-3kg.png",
    desc: "Мраморная глазурь, глянцевое муссовое сердце и свежая малина с золотом. Внутри: тёмный шоколад–малина и клубника–розе–фисташка.",
    weight: "3 кг",
    orderCategory: "Муссовый торт",
    defaultWeight: "2.5–3 кг (14–18 гостей)"
  },
  {
    id: "gift-sets-mama-bento-mousse",
    title: "Подарочные наборы «Маме»",
    category: "portion",
    categoryLabel: "Набор • Бенто & мусс",
    image: "images/72-gift-sets-mama-bento-mousse.jpg",
    desc: "Нежные подарочные боксы: розовый бенто-торт с капкейками и велюровый муссовый набор с пирожными-сердцами и бабочками.",
    weight: "Набор на заказ",
    orderCategory: "Штучные сладости (от 6 шт)",
    defaultWeight: "Набор / рулет"
  },
  {
    id: "mousse-white-18-bow",
    title: "Муссовый «18» со сферами и бантиком",
    category: "mousse",
    categoryLabel: "Муссовый",
    image: "images/43-mousse-white-18-bow-spheres.jpg",
    desc: "Белоснежный глянцевый муссовый торт с изящной иллюстрацией, розовыми и белыми шоколадными сферами и гипсофилой.",
    weight: "от 1 кг",
    orderCategory: "Муссовый торт",
    defaultWeight: "1 кг (5–6 гостей)"
  },
  {
    id: "meringue-roll",
    title: "Меренговый рулет с ягодами",
    category: "portion",
    categoryLabel: "Меренговый рулет",
    image: "images/22-meringue-roll-berries.png",
    desc: "Воздушная хрустящая меренга с миндальными лепестками, свежими ягодами и цветами. 4 вкуса: ягодный, кокосовый, с фисташковой пастой, с маракуйей.",
    weight: "Рулет на заказ",
    orderCategory: "Меренговый рулет",
    defaultWeight: "Набор / рулет"
  },
  {
    id: "pink-lambeth-crown",
    title: "Нежный Ламбет с короной",
    category: "signature",
    categoryLabel: "Стиль Ламбет",
    image: "images/41-cake-pink-lambeth-crown.jpg",
    desc: "Пастельно-розовый торт с винтажными кремовыми рюшами в стиле Ламбет, золотой короной со стразами и витой свечой.",
    weight: "от 1.5 кг",
    orderCategory: "Бисквитный торт (сложный декор / ганаш)",
    defaultWeight: "2 кг (10–12 гостей)"
  },
  {
    id: "mousse-plum-velvet-mama",
    title: "Сливовый велюр «Маме»",
    category: "mousse",
    categoryLabel: "Муссовый • Велюр",
    image: "images/55-mousse-plum-velvet-flower-mama.jpg",
    desc: "Компактный муссовый торт в сливовом шоколадном велюре с кремовыми цветами, шоколадными сердечками и золотой надписью.",
    weight: "от 1 кг",
    orderCategory: "Муссовый торт",
    defaultWeight: "1 кг (5–6 гостей)"
  },
  {
    id: "honey-wreath-berries",
    title: "Медовый торт-венок с ягодами",
    category: "signature",
    categoryLabel: "Медовый • Венок",
    image: "images/63-honey-cake-wreath-berries.jpg",
    desc: "Открытый медовый торт в форме венка со сливочным кремом, свежей малиной, голубикой, цветами и шоколадными сердечками.",
    weight: "от 1.5 кг",
    orderCategory: "Торт-цифра / буква / форма",
    defaultWeight: "2 кг (10–12 гостей)"
  },
  {
    id: "vintage-50",
    title: "Юбилейный «Vintage 50»",
    category: "milestone",
    categoryLabel: "3 яруса • Мусс",
    image: "images/04-tier3-vintage-50-black-gold.png",
    desc: "Эффектный трёхъярусный чёрный торт с мазками золота и тремя разными муссовыми начинками внутри.",
    weight: "от 6 кг",
    orderCategory: "Свадебный / ярусный торт (от 3 ярусов)",
    defaultWeight: "6–14 кг (свадебный / ярусный)"
  },

  // Signature & Floral
  {
    id: "white-eustoma",
    title: "Белая эустома и вафельные складки",
    category: "signature",
    categoryLabel: "Цветочный",
    image: "images/06-cake-white-eustoma-wafer-hd.jpg",
    desc: "Воздушная текстура из полупрозрачной вафельной бумаги в сочетании с живыми белыми цветами эустомы.",
    weight: "от 1 кг",
    orderCategory: "Бисквитный торт (сложный декор / ганаш)",
    defaultWeight: "1 кг (5–6 гостей)"
  },
  {
    id: "birthday-queen-crown",
    title: "«Birthday Queen» с короной и бабочками",
    category: "signature",
    categoryLabel: "Авторский",
    image: "images/49-cake-pink-birthday-queen-crown.jpg",
    desc: "Нежно-розовый торт с золотой короной, воздушными белыми бабочками из вафельной бумаги и сахарными жемчужинами.",
    weight: "от 1.5 кг",
    orderCategory: "Бисквитный торт (сложный декор / ганаш)",
    defaultWeight: "2 кг (10–12 гостей)"
  },
  {
    id: "white-pink-butterflies-18",
    title: "Белый торт с розовыми бабочками",
    category: "signature",
    categoryLabel: "Авторский",
    image: "images/54-cake-white-pink-butterflies-18.jpg",
    desc: "Белоснежный минималистичный торт с каскадом нежно-розовых вафельных бабочек и золотым топпером.",
    weight: "от 1.5 кг",
    orderCategory: "Бисквитный торт (сложный декор / ганаш)",
    defaultWeight: "2 кг (10–12 гостей)"
  },
  {
    id: "pink-white-wafer-flowers",
    title: "Розовый с белыми вафельными цветами",
    category: "signature",
    categoryLabel: "Цветочный",
    image: "images/46-cake-pink-white-wafer-flowers.jpg",
    desc: "Пастельно-розовый торт с объёмными белыми цветами из вафельной бумаги на тонких стебельках и золотыми серединками.",
    weight: "от 1.5 кг",
    orderCategory: "Бисквитный торт (сложный декор / ганаш)",
    defaultWeight: "2 кг (10–12 гостей)"
  },
  {
    id: "hot-pink-ruffles",
    title: "Розовые рюши из вафельной бумаги",
    category: "signature",
    categoryLabel: "Авторский",
    image: "images/07-cake-hot-pink-wafer-ruffles-hd.jpg",
    desc: "Яркий выразительный торт, полностью окутанный объёмными лепестками и рюшами из вафельной бумаги.",
    weight: "от 1 кг",
    orderCategory: "Бисквитный торт (сложный декор / ганаш)",
    defaultWeight: "1 кг (5–6 гостей)"
  },
  {
    id: "blush-lambeth-pink-bows",
    title: "Пудровый Ламбет с розовыми бантами",
    category: "signature",
    categoryLabel: "Стиль Ламбет",
    image: "images/58-cake-blush-lambeth-pink-bows.jpg",
    desc: "Нежно-пудровый торт с кремовыми бордюрами, длинными розовыми атласными бантами и миниатюрными сердечками.",
    weight: "от 1.5 кг",
    orderCategory: "Бисквитный торт (сложный декор / ганаш)",
    defaultWeight: "2 кг (10–12 гостей)"
  },
  {
    id: "pink-lambeth-ribbons-top",
    title: "Розовый Ламбет с надписью и лентами",
    category: "signature",
    categoryLabel: "Стиль Ламбет",
    image: "images/56-cake-pink-lambeth-ribbons-top.jpg",
    desc: "Праздничный розовый торт в технике Ламбет с атласными бантами, сердечками и кремовым поздравлением.",
    weight: "от 1 кг",
    orderCategory: "Бисквитный торт (сложный декор / ганаш)",
    defaultWeight: "1 кг (5–6 гостей)"
  },
  {
    id: "white-ruby-hearts-mama",
    title: "Белый с рубиновыми сердечками",
    category: "signature",
    categoryLabel: "Авторский",
    image: "images/57-cake-white-ruby-hearts-mama.jpg",
    desc: "Белоснежный торт с золотыми брызгами, глянцевыми рубиновыми сердечками, жемчужинами и зеркальной надписью.",
    weight: "от 1.5 кг",
    orderCategory: "Бисквитный торт (сложный декор / ганаш)",
    defaultWeight: "2 кг (10–12 гостей)"
  },
  {
    id: "chocolate-humor-oreo",
    title: "Шоколадный с юмором и Орео",
    category: "signature",
    categoryLabel: "Шоколадный",
    image: "images/52-cake-chocolate-humor-oreo.jpg",
    desc: "Тёмный шоколадный ганаш, золотая шуточная надпись, печенье Орео, свежая голубика, орехи и шоколадные конфеты.",
    weight: "от 1.5 кг",
    orderCategory: "Бисквитный торт (сложный декор / ганаш)",
    defaultWeight: "2 кг (10–12 гостей)"
  },
  {
    id: "beatles-vinyl-guitars",
    title: "Музыкальный «The Beatles»",
    category: "signature",
    categoryLabel: "Тематический",
    image: "images/70-cake-beatles-vinyl-guitars.jpg",
    desc: "Стильный музыкальный торт со съедобной виниловой пластинкой The Beatles и шоколадными гитарами.",
    weight: "от 1.5 кг",
    orderCategory: "Бисквитный торт (сложный декор / ганаш)",
    defaultWeight: "2 кг (10–12 гостей)"
  },
  {
    id: "lambeth-bows",
    title: "Винтажный Ламбет с чёрными бантами",
    category: "signature",
    categoryLabel: "Стиль Ламбет",
    image: "images/08-cake-lambeth-vintage-bows.png",
    desc: "Классический кремовый декор в технике Ламбет с атласными чёрными бантиками и золотым топпером.",
    weight: "от 1 кг",
    orderCategory: "Бисквитный торт (сложный декор / ганаш)",
    defaultWeight: "1 кг (5–6 гостей)"
  },
  {
    id: "almond-raspberry-cake",
    title: "Миндаль–малина на день рождения",
    category: "signature",
    categoryLabel: "Авторский",
    image: "images/33-cake-almond-raspberry.png",
    desc: "Изысканный торт с начинкой миндаль–малина и лаконичным праздничным оформлением.",
    weight: "от 2 кг",
    orderCategory: "Бисквитный торт (сложный декор / ганаш)",
    defaultWeight: "2 кг (10–12 гостей)"
  },
  {
    id: "honey-number-14",
    title: "Медовый торт-цифра «14»",
    category: "signature",
    categoryLabel: "Медовый • Цифра",
    image: "images/29-honey-cake-number-14.png",
    desc: "Открытый медовый торт в форме цифр с нежным кремом, макаронс, свежими ягодами и безе.",
    weight: "от 1.5 кг",
    orderCategory: "Торт-цифра / буква / форма",
    defaultWeight: "2 кг (10–12 гостей)"
  },
  {
    id: "choco-popsicles",
    title: "Шоколадные подтёки и эскимо",
    category: "signature",
    categoryLabel: "Шоколадный",
    image: "images/09-cake-chocolate-drip-popsicles.png",
    desc: "Торт с тёмным шоколадным ганашем, хрустящими шоколадными парусами и пирожными-эскимо. Возможен безглютеновый вариант.",
    weight: "от 1 кг",
    orderCategory: "Бисквитный торт (сложный декор / ганаш)",
    defaultWeight: "2 кг (10–12 гостей)"
  },

  // Mousse & Bento
  {
    id: "bento-heart",
    title: "Бенто «Love» и муссовое сердце",
    category: "mousse",
    categoryLabel: "Бенто & мусс",
    image: "images/02-bento-love-heart-mousse.png",
    desc: "Романтичный бенто-торт с кремовым декором в эко-боксе и ягодный муссовый торт-сердце с сахарными жемчужинами.",
    weight: "Бенто / набор",
    orderCategory: "Бенто-торт",
    defaultWeight: "Бенто (~0.5 кг, 1–3 гостя)"
  },
  {
    id: "mousse-pink-velvet-cloud",
    title: "Велюровый мусс-облако с бабочками",
    category: "mousse",
    categoryLabel: "Муссовый • Велюр",
    image: "images/59-mousse-pink-velvet-cloud-11.jpg",
    desc: "Нежно-розовый фигурный муссовый торт в бархатном велюре с белыми вафельными бабочками и объёмными цифрами.",
    weight: "от 1 кг",
    orderCategory: "Муссовый торт",
    defaultWeight: "1 кг (5–6 гостей)"
  },
  {
    id: "mousse-pink-velvet-polaroid",
    title: "Муссовый торт со съедобным фото",
    category: "mousse",
    categoryLabel: "Муссовый • Фото",
    image: "images/62-mousse-pink-velvet-polaroid.jpg",
    desc: "Ягодный велюровый муссовый торт с персональной съедобной фотографией в стиле полароид, орхидеей и золотыми бусинами.",
    weight: "от 1 кг",
    orderCategory: "Муссовый торт",
    defaultWeight: "1 кг (5–6 гостей)"
  },
  {
    id: "red-mirror-mousse",
    title: "Зеркальная глазурь и ягоды",
    category: "mousse",
    categoryLabel: "Муссовый",
    image: "images/03-mousse-red-mirror-glaze.png",
    desc: "Нежный муссовый торт под глянцевой красной зеркальной глазурью со свежей клубникой, голубикой и фисташками.",
    weight: "от 1 кг",
    orderCategory: "Муссовый торт",
    defaultWeight: "1 кг (5–6 гостей)"
  },
  {
    id: "bento-pink-white",
    title: "Нежный бенто-торт",
    category: "mousse",
    categoryLabel: "Бенто-торт",
    image: "images/25-bento-pink-white.png",
    desc: "Компактный бело-розовый бенто-торт для двоих или в качестве сладкого комплимента.",
    weight: "Бенто (~0.5 кг)",
    orderCategory: "Бенто-торт",
    defaultWeight: "Бенто (~0.5 кг, 1–3 гостя)"
  },
  {
    id: "mousse-ballerina-pink",
    title: "Розовый муссовый «Балерина»",
    category: "mousse",
    categoryLabel: "Муссовый",
    image: "images/23-mousse-pink-ballerina.png",
    desc: "Воздушный муссовый торт в нежной розовой зеркальной глазури с безе и изящным декором.",
    weight: "от 1 кг",
    orderCategory: "Муссовый торт",
    defaultWeight: "1 кг (5–6 гостей)"
  },
  {
    id: "mousse-compositions",
    title: "Муссовая композиция",
    category: "mousse",
    categoryLabel: "Муссовый",
    image: "images/27-mousse-compositions.png",
    desc: "Стильная муссовая композиция с зеркальной глазурью и бархатным велюром весом от 1.5 кг.",
    weight: "от 1.5 кг",
    orderCategory: "Муссовый торт",
    defaultWeight: "2 кг (10–12 гостей)"
  },
  {
    id: "mousse-yellow-velvet",
    title: "Велюровый муссовый «Манго–маракуйя»",
    category: "mousse",
    categoryLabel: "Муссовый • Велюр",
    image: "images/28-mousse-yellow-velvet.png",
    desc: "Яркий жёлтый шоколадный велюр: внутри малина-конфи, мусс манго-маракуйя, миндальный бисквит и хрустящий слой.",
    weight: "от 1.5 кг",
    orderCategory: "Муссовый торт",
    defaultWeight: "2 кг (10–12 гостей)"
  },

  // Portion, Rolls & Macarons
  {
    id: "bento-cupcakes-set-oreo",
    title: "Набор: бенто-торт и капкейки",
    category: "portion",
    categoryLabel: "Бенто + капкейки",
    image: "images/64-bento-cupcakes-set-oreo.jpg",
    desc: "Праздничные подарочные коробки: бенто-торт с рисунком и надписью и нежные капкейки с печеньем Орео, голубикой и мини-шоколадками.",
    weight: "Набор на заказ",
    orderCategory: "Штучные сладости (от 6 шт)",
    defaultWeight: "Набор / рулет"
  },
  {
    id: "march8-mousse-box",
    title: "Набор порционных муссов «Розы и сердца»",
    category: "portion",
    categoryLabel: "Порционные муссы",
    image: "images/32-portion-march8-mousse-box.png",
    desc: "Праздничные наборы муссовых пирожных в зеркальной глазури и бархатном велюре — в форме роз, сердец и цветов.",
    weight: "Наборы от 4 шт",
    orderCategory: "Штучные сладости (от 6 шт)",
    defaultWeight: "Набор / рулет"
  },
  {
    id: "macarons-kraft-5pc",
    title: "Макаронс с пищевой печатью (5 шт)",
    category: "portion",
    categoryLabel: "Макаронс с 🖨",
    image: "images/36-macarons-kraft-5pc-printed.png",
    desc: "Крафтовые подарочные коробочки с атласными лентами и индивидуальной пищевой печатью. Вкусы: мята, маракуйя, солёная карамель, фисташка.",
    weight: "Наборы 3 / 5 / 9 / 12 шт",
    orderCategory: "Макаронс / Подарочный набор",
    defaultWeight: "Набор / рулет"
  },
  {
    id: "portion-panna-cotta",
    title: "Корзинки фило и панна-котта",
    category: "portion",
    categoryLabel: "Порционные",
    image: "images/24-portion-panna-cotta-tartlets.png",
    desc: "Хрустящие корзинки из теста фило со свежими ягодами и фисташками, нежная панна-котта с ягодным и манговым кули.",
    weight: "Набор на заказ",
    orderCategory: "Штучные сладости (от 6 шт)",
    defaultWeight: "Набор / рулет"
  },
  {
    id: "macarons-9pc-printed",
    title: "Подарочный набор макаронс (9 шт)",
    category: "portion",
    categoryLabel: "Макаронс с 🖨",
    image: "images/37-macarons-9pc-printed-box.png",
    desc: "Белая подарочная коробка на 9 макаронс с индивидуальными акварельными иллюстрациями, буквами и надписями.",
    weight: "9 шт",
    orderCategory: "Макаронс / Подарочный набор",
    defaultWeight: "Набор / рулет"
  },
  {
    id: "cupcakes-roses",
    title: "Капкейки с малиной и розами",
    category: "portion",
    categoryLabel: "Капкейки",
    image: "images/39-cupcakes-berries-roses.png",
    desc: "Нежные капкейки с кремовыми шапочками, свежей малиной, мини-шоколадками и живыми бутонами роз.",
    weight: "Набор 6 / 9 / 12 шт",
    orderCategory: "Штучные сладости (от 6 шт)",
    defaultWeight: "Набор / рулет"
  },
  {
    id: "pavlova-tartlets-macarons",
    title: "Ассорти: Павлова, фило и макаронс",
    category: "portion",
    categoryLabel: "Ассорти-бокс",
    image: "images/40-portion-pavlova-tartlets-macarons.png",
    desc: "Праздничная коробка с мини-Павлова, корзинками фило со свежей клубникой, смородиной и фисташками, дополненная макаронс.",
    weight: "Набор на заказ",
    orderCategory: "Штучные сладости (от 6 шт)",
    defaultWeight: "Набор / рулет"
  },

  // Milestone & Tiered
  {
    id: "tall-hidden-tier-60",
    title: "Высокий торт инь и янь",
    category: "milestone",
    categoryLabel: "Юбилейный • 24 см",
    image: "images/31-cake-tall-hidden-tier.png",
    desc: "Эффектный высокий торт со скрытым ярусом (высота 24 см), контрастным чёрно-белым покрытием, золотыми сферами и вафельными парусами.",
    weight: "от 3 кг",
    orderCategory: "Бисквитный торт (сложный декор / ганаш)",
    defaultWeight: "2.5–3 кг (14–18 гостей)"
  },
  {
    id: "milestone-70-forever-young",
    title: "Юбилейный «Всегда молода»",
    category: "milestone",
    categoryLabel: "Юбилейный",
    image: "images/47-cake-milestone-70-forever-young.jpg",
    desc: "Яркий и душевный торт к юбилею с весёлой фигуркой, оранжевыми и зелёными шоколадными сферами и звёздочками.",
    weight: "от 2 кг",
    orderCategory: "Бисквитный торт (сложный декор / ганаш)",
    defaultWeight: "2 кг (10–12 гостей)"
  },
  {
    id: "corporate-tennis-court",
    title: "Корпоративный «Теннисный корт»",
    category: "milestone",
    categoryLabel: "Корпоративный",
    image: "images/68-cake-corporate-tennis-court.jpg",
    desc: "Прямоугольный брендированный торт в виде теннисного корта с логотипом и объёмными теннисными мячами.",
    weight: "от 4 кг",
    orderCategory: "Бисквитный торт (сложный декор / ганаш)",
    defaultWeight: "4–5 кг (20–30 гостей)"
  },
  {
    id: "black-bitcoin",
    title: "Чёрный фактурный торт-сейф «42»",
    category: "milestone",
    categoryLabel: "2 яруса • Сейф",
    image: "images/17-cake-black-money-bitcoin.png",
    desc: "Эффектный двухъярусный чёрный торт-сейф в шоколадном ганаше с рельефной дверцей, съедобными купюрами и золотыми монетами биткоин (в оригинале — 10 кг).",
    weight: "от 5 кг",
    orderCategory: "Свадебный / ярусный торт (от 3 ярусов)",
    defaultWeight: "6–14 кг (свадебный / ярусный)"
  },

  // Kids Cakes
  {
    id: "kids-deer-butterflies",
    title: "Нежные оленята и бабочки",
    category: "kids",
    categoryLabel: "Детский",
    image: "images/51-cake-kids-deer-butterflies.jpg",
    desc: "Пастельно-розовый детский торт со спящими фигурками оленят, нежными бабочками и прозрачными карамельными леденцами.",
    weight: "от 2 кг",
    orderCategory: "Бисквитный торт (сложный декор / ганаш)",
    defaultWeight: "2 кг (10–12 гостей)"
  },
  {
    id: "kids-baby-metrics-bunny",
    title: "С метрикой, зайчиком и облачками",
    category: "kids",
    categoryLabel: "Детский • Выписка / 1 год",
    image: "images/60-cake-kids-baby-metrics-bunny.jpg",
    desc: "Трогательный нежно-пудровый торт с датой, ростом и весом малыша на облачках, объёмным зайчиком, кубиками и флажками.",
    weight: "от 2 кг",
    orderCategory: "Бисквитный торт (сложный декор / ганаш)",
    defaultWeight: "2 кг (10–12 гостей)"
  },
  {
    id: "kids-masha-bear",
    title: "«Маша и Медведь»",
    category: "kids",
    categoryLabel: "Детский",
    image: "images/44-cake-kids-masha-bear.jpg",
    desc: "Яркий сказочный торт с любимыми героями мультфильма, зелёным бисквитным мхом и лесным домиком.",
    weight: "от 2 кг",
    orderCategory: "Бисквитный торт (сложный декор / ганаш)",
    defaultWeight: "2.5–3 кг (14–18 гостей)"
  },
  {
    id: "kids-hockey",
    title: "«Трус не играет в хоккей»",
    category: "kids",
    categoryLabel: "Детский • Спорт",
    image: "images/45-cake-kids-hockey.jpg",
    desc: "Спортивный торт по мотивам классического мультфильма с голубыми карамельными леденцами и декором под лёд.",
    weight: "от 2 кг",
    orderCategory: "Бисквитный торт (сложный декор / ганаш)",
    defaultWeight: "2 кг (10–12 гостей)"
  },
  {
    id: "kids-boxing-gloves",
    title: "Спортивный «Бокс»",
    category: "kids",
    categoryLabel: "Детский • Спорт",
    image: "images/65-cake-kids-boxing-gloves.jpg",
    desc: "Эффектный торт для юного чемпиона с боксёрскими перчатками, белыми леденцами с золотыми бусинами и звёздами.",
    weight: "от 2 кг",
    orderCategory: "Бисквитный торт (сложный декор / ганаш)",
    defaultWeight: "2 кг (10–12 гостей)"
  },
  {
    id: "kids-transformers",
    title: "«Трансформеры»",
    category: "kids",
    categoryLabel: "Детский",
    image: "images/66-cake-kids-transformers.jpg",
    desc: "Яркий двухцветный торт с любимыми роботами-автоботами, звёздочками и карамельными леденцами.",
    weight: "от 2 кг",
    orderCategory: "Бисквитный торт (сложный декор / ганаш)",
    defaultWeight: "2.5–3 кг (14–18 гостей)"
  },
  {
    id: "kids-breakdance-graffiti",
    title: "Брейк-данс и граффити",
    category: "kids",
    categoryLabel: "Подростковый",
    image: "images/50-cake-kids-breakdance-graffiti.jpg",
    desc: "Динамичный торт с танцором, неоновыми наушниками в стиле граффити, яркими брызгами и прозрачными леденцами.",
    weight: "от 2 кг",
    orderCategory: "Бисквитный торт (сложный декор / ганаш)",
    defaultWeight: "2 кг (10–12 гостей)"
  },
  {
    id: "kids-anime-korosensei",
    title: "Аниме-торт «Коро-сэнсэй»",
    category: "kids",
    categoryLabel: "Подростковый • Аниме",
    image: "images/48-cake-kids-anime-korosensei.jpg",
    desc: "Стильный торт для поклонников аниме с карамельными звёздами-леденцами и бордовыми акцентами.",
    weight: "от 2 кг",
    orderCategory: "Бисквитный торт (сложный декор / ганаш)",
    defaultWeight: "2 кг (10–12 гостей)"
  },
  {
    id: "kids-brainrot-memes",
    title: "Трендовый мем-торт",
    category: "kids",
    categoryLabel: "Детский • Тренд",
    image: "images/53-cake-kids-brainrot-memes.jpg",
    desc: "Яркий жёлтый торт с популярными мем-персонажами, шоколадными сердечками, вафельками и прозрачными леденцами.",
    weight: "от 2 кг",
    orderCategory: "Бисквитный торт (сложный декор / ганаш)",
    defaultWeight: "2 кг (10–12 гостей)"
  },
  {
    id: "kids-colorful-happy-bday",
    title: "Яркий «Happy B-Day» со сферами",
    category: "kids",
    categoryLabel: "Детский • Минимализм",
    image: "images/61-cake-kids-colorful-happy-bday.jpg",
    desc: "Весёлый белый торт с объёмными разноцветными буквами и яркими велюровыми шоколадными сферами.",
    weight: "от 1.5 кг",
    orderCategory: "Бисквитный торт (сложный декор / ганаш)",
    defaultWeight: "2 кг (10–12 гостей)"
  },
  {
    id: "kids-fairytale-red-bows",
    title: "Сказочный с красными бантами",
    category: "kids",
    categoryLabel: "Детский • Сказка",
    image: "images/71-cake-kids-fairytale-red-bows.jpg",
    desc: "Уютный торт с книгой сказок, персонажами и яркими красными атласными бантами.",
    weight: "от 1.5 кг",
    orderCategory: "Бисквитный торт (сложный декор / ганаш)",
    defaultWeight: "2 кг (10–12 гостей)"
  },
  {
    id: "barbie-5kg",
    title: "Праздничный «Barbie» (5 кг)",
    category: "kids",
    categoryLabel: "Детский • 5 кг",
    image: "images/30-cake-barbie-5kg.png",
    desc: "Большой двухъярусный торт в розовой гамме сразу с двумя начинками: «Сникерс» и «Манго / маракуйя – апельсин».",
    weight: "от 4 кг",
    orderCategory: "Бисквитный торт (сложный декор / ганаш)",
    defaultWeight: "4–5 кг (20–30 гостей)"
  },
  {
    id: "chess-soccer",
    title: "Медовик «Шахматы и футбол»",
    category: "kids",
    categoryLabel: "Детский",
    image: "images/10-cake-kids-chess-soccer.png",
    desc: "Классический медовик со сливочно-сметанным кремом, шоколадными шахматными фигурами, мячами и бисквитным мхом.",
    weight: "от 2 кг",
    orderCategory: "Бисквитный торт (сложный декор / ганаш)",
    defaultWeight: "2.5–3 кг (14–18 гостей)"
  },
  {
    id: "bunny-buttons",
    title: "На годик с зайкой и пуговками",
    category: "kids",
    categoryLabel: "Детский • 1 год",
    image: "images/11-cake-kids-1st-bunny-buttons.png",
    desc: "Нежный торт на первый день рождения с пастельными пуговками, гирляндой и милым зайчиком с шарами.",
    weight: "от 2 кг",
    orderCategory: "Бисквитный торт (сложный декор / ганаш)",
    defaultWeight: "2 кг (10–12 гостей)"
  },
  {
    id: "balloon-teddy",
    title: "Воздушные шары и мишка",
    category: "kids",
    categoryLabel: "Детский • 1 год",
    image: "images/12-cake-kids-1st-balloon-teddy.png",
    desc: "Пыльно-голубой торт с облаками, объёмными воздушными шарами, золотыми звёздами и фигуркой мишки.",
    weight: "от 2 кг",
    orderCategory: "Бисквитный торт (сложный декор / ганаш)",
    defaultWeight: "2.5–3 кг (14–18 гостей)"
  },
  {
    id: "unicorn-rainbow",
    title: "Единороги и радуга",
    category: "kids",
    categoryLabel: "Детский",
    image: "images/13-cake-kids-unicorn-rainbow.png",
    desc: "Сказочный кремовый торт с пастельными единорогами, радугой, бабочками и прозрачными леденцами.",
    weight: "от 2 кг",
    orderCategory: "Бисквитный торт (сложный декор / ганаш)",
    defaultWeight: "2.5–3 кг (14–18 гостей)"
  },
  {
    id: "little-mermaid",
    title: "Подводный мир «Русалочка»",
    category: "kids",
    categoryLabel: "Детский",
    image: "images/14-cake-kids-little-mermaid.png",
    desc: "Текстурный морской торт с любимыми героями, шоколадными ракушками и карамельными пузырьками воздуха.",
    weight: "от 2 кг",
    orderCategory: "Бисквитный торт (сложный декор / ганаш)",
    defaultWeight: "2.5–3 кг (14–18 гостей)"
  },
  {
    id: "meringue-lollipops",
    title: "Полоски, безе и леденцы",
    category: "kids",
    categoryLabel: "Детский",
    image: "images/15-cake-kids-meringue-lollipops.png",
    desc: "Лёгкий праздничный торт в кремово-мятно-розовых тонах с воздушными безе и карамельными леденцами.",
    weight: "от 1.5 кг",
    orderCategory: "Бисквитный торт (сложный декор / ганаш)",
    defaultWeight: "2 кг (10–12 гостей)"
  },
  {
    id: "bunny-hearts",
    title: "Зайки и сердечки",
    category: "kids",
    categoryLabel: "Детский",
    image: "images/16-cake-kids-bunny-hearts.png",
    desc: "Нежный торт с иллюстрациями, весенними цветами и карамельными сердцами.",
    weight: "от 1.5 кг",
    orderCategory: "Бисквитный торт (сложный декор / ганаш)",
    defaultWeight: "2 кг (10–12 гостей)"
  }
];

const FILLINGS = [
  {
    name: "Ваниль–клубника или клубника/банан",
    group: "berry",
    tag: "Ягодный",
    tagClass: "",
    desc: "Нежный ванильный вкус со спелой клубникой или мягким сочетанием клубники и банана — фаворит детских и семейных праздников.",
    notes: ["Ваниль", "Клубника", "Клубника / банан"]
  },
  {
    name: "Шоколад–вишня или чёрная смородина",
    group: "chocolate",
    tag: "Шоколадный",
    tagClass: "is-choco",
    desc: "Насыщенный шоколадный вкус в гармоничном сочетании с яркой ягодной кислинкой вишни или чёрной смородины.",
    notes: ["Шоколад", "Вишня / чёрная смородина"]
  },
  {
    name: "Шоколад–банан–хрустящий слой",
    group: "chocolate",
    tag: "Шоколадный",
    tagClass: "is-choco",
    desc: "Шоколадные коржи, нежный спелый банан и деликатный хрустящий слой для контраста текстур.",
    notes: ["Шоколад", "Банан", "Хрустящий слой"]
  },
  {
    name: "Фундук–молочный шоколад",
    group: "chocolate",
    tag: "Шоколад • Орехи",
    tagClass: "is-choco",
    desc: "Благородный ореховый аромат фундука в дуэте с мягким натуральным молочным шоколадом.",
    notes: ["Фундук", "Молочный шоколад"]
  },
  {
    name: "Рафаэлло (классический / клубничный / маракуйя)",
    group: "berry",
    tag: "Кокосовый хит",
    tagClass: "",
    desc: "Нежная кокосово-сливочная начинка в трёх вариантах на выбор: классический, с клубникой или с яркой маракуйей.",
    notes: ["Классический", "Клубничный", "С маракуйей"]
  },
  {
    name: "Манго–карамель–кокос",
    group: "berry",
    tag: "Тропический",
    tagClass: "",
    desc: "Кокосовый бисквит, ароматное конфи из пюре манго и нежная взбитая карамель.",
    notes: ["Кокосовый бисквит", "Конфи манго", "Взбитая карамель"]
  },
  {
    name: "Мак–клубника–лимон",
    group: "berry",
    tag: "Ягодный",
    tagClass: "",
    desc: "Ароматный маковый бисквит, яркая клубничная прослойка и освежающая лимонная нотка.",
    notes: ["Мак", "Клубника", "Лимон"]
  },
  {
    name: "Апельсин–манго–малина",
    group: "berry",
    tag: "Фруктово-ягодный",
    tagClass: "",
    desc: "Солнечное сочетание цитрусового апельсина, тропического манго и спелой малины.",
    notes: ["Апельсин", "Манго", "Малина"]
  },
  {
    name: "Медовик со сметанно-сырным кремом",
    group: "special",
    tag: "Классика",
    tagClass: "is-choco",
    desc: "Тонкие ароматные медовые коржи, пропитанные нежным сметанно-сырным кремом.",
    notes: ["Медовые коржи", "Сметанно-сырный крем"]
  },
  {
    name: "Красный бархат с ягодными слоями",
    group: "berry",
    tag: "Хит",
    tagClass: "",
    desc: "Влажные бархатные коржи с нежным кремом и сочными ягодными слоями.",
    notes: ["Красный бархат", "Ягодные слои"]
  },
  {
    name: "Фундучно-грушевый с карамелью",
    group: "special",
    tag: "Орехи • Карамель",
    tagClass: "is-choco",
    desc: "Изысканное сочетание ароматного фундука, нежной груши и мягкой сливочной карамели.",
    notes: ["Фундук", "Груша", "Карамель"]
  },
  {
    name: "Морковно-ореховый с апельсином или карамелью",
    group: "special",
    tag: "Пряный • Ореховый",
    tagClass: "is-choco",
    desc: "Сочный морковно-ореховый бисквит с яркой апельсиновой ноткой или мягкой карамелью на выбор.",
    notes: ["Морковно-ореховый", "Апельсин / карамель"]
  },
  {
    name: "Морковно-вишнёвый с грецким орехом",
    group: "special",
    tag: "Пряный • Ягоды",
    tagClass: "is-choco",
    desc: "Ароматные морковные коржи с грецким орехом и сочной вишнёвой прослойкой.",
    notes: ["Грецкий орех", "Вишня", "Морковный бисквит"]
  },
  {
    name: "Миндаль–вишня",
    group: "berry",
    tag: "Орехи • Ягоды",
    tagClass: "",
    desc: "Деликатный миндальный вкус в дуэте с сочной вишней и лёгкой благородной кислинкой.",
    notes: ["Миндаль", "Вишня"]
  },
  {
    name: "Фисташка–малина",
    group: "berry",
    tag: "Хит • Орехи",
    tagClass: "",
    desc: "Нежный фисташковый вкус и яркая ароматная малина — утончённое праздничное сочетание.",
    notes: ["Фисташка", "Малина"]
  },
  {
    name: "Кокос–молочный шоколад–кофейный мусс",
    group: "chocolate",
    tag: "Шоколад • Мусс",
    tagClass: "is-mousse",
    desc: "Бархатный молочный шоколад, нежные кокосовые ноты и воздушный кофейный мусс.",
    notes: ["Кокос", "Молочный шоколад", "Кофейный мусс"]
  },
  {
    name: "Черника–кокос",
    group: "berry",
    tag: "Ягодный",
    tagClass: "",
    desc: "Кокосовый бисквит, черничное конфи, нежное кокосовое кремю и ароматный черничный крем.",
    notes: ["Кокосовый бисквит", "Черничное конфи", "Кокосовое кремю"]
  },
  {
    name: "Экзотик (манго–маракуйя)",
    group: "berry",
    tag: "Тропический",
    tagClass: "",
    desc: "Ароматные цитрусовые коржи и яркое кисло-сладкое конфи манго–маракуйя.",
    notes: ["Цитрусовые коржи", "Конфи манго–маракуйя"]
  },
  {
    name: "Сникерс",
    group: "chocolate",
    tag: "Шоколад • Орехи",
    tagClass: "is-choco",
    desc: "Насыщенный десертный вкус: тягучая карамель, воздушный шоколадный мусс и жареный арахис.",
    notes: ["Карамель", "Шоколадный мусс", "Арахис"]
  },
  {
    name: "Молочный ломтик (2 шоколада)",
    group: "chocolate",
    tag: "Шоколадный хит",
    tagClass: "is-choco",
    desc: "Нежное сочетание двух видов шоколада с мягким сливочным вкусом — особенно любят дети и сладкоежки.",
    notes: ["2 шоколада", "Нежный крем"]
  },
  {
    name: "Лаванда–черника–лимон",
    group: "berry",
    tag: "Авторский",
    tagClass: "is-mousse",
    desc: "Тонкий цветочный аромат лаванды, спелая черника и лёгкая освежающая лимонная нотка.",
    notes: ["Лаванда", "Черника", "Лимон"]
  },
  {
    name: "С чизкейком внутри: печенье Орео или ваниль–клубника",
    group: "special",
    tag: "С чизкейком",
    tagClass: "is-mousse",
    desc: "Нежный чизкейк прямо внутри торта — два варианта на выбор: с печеньем Орео или ваниль–клубника.",
    notes: ["Чизкейк внутри", "Печенье Орео", "Ваниль–клубника"]
  }
];

const WEIGHT_HINTS = {
  "Бенто (~0.5 кг, 1–3 гостя)": "Компактный торт в эко-боксе — отличный сладкий комплимент для 1–3 человек.",
  "1 кг (5–6 гостей)": "Компактный торт для камерного чаепития или небольшого семейного праздника на 5–6 гостей.",
  "2 кг (10–12 гостей)": "Оптимальный формат для компании из 10–12 гостей — подходит для большинства дизайнов.",
  "2.5–3 кг (14–18 гостей)": "Самый популярный формат для семейного дня рождения на 14–18 гостей.",
  "4–5 кг (20–30 гостей)": "Двухъярусный или высокий торт для большого праздника на 20–30 гостей.",
  "6–14 кг (свадебный / ярусный)": "Торжественный свадебный или юбилейный торт в 2–4 яруса весом до 14 кг.",
  "Набор / рулет": "Подберём количество макаронс, порционных десертов или вкус меренгового рулета под ваш повод."
};

const PHONE_NUMBER = "79064329870";
const INITIAL_WINTER_LIMIT = 8;
const INITIAL_ALL_LIMIT = 12;
const INITIAL_MOBILE_CATALOG_LIMIT = 6;
const INITIAL_FILLINGS_LIMIT = 6;
const mobileMedia = window.matchMedia("(max-width: 768px)");

let showAllWinter = false;
let activeFilter = "all";
let showAllCatalog = false;
let activeFillingFilter = "all";
let showAllFillings = false;
let selectedWeight = "2 кг (10–12 гостей)";
let lightboxItems = [...CATALOG_ITEMS];
let lightboxIndex = 0;

function isMobileViewport() {
  return mobileMedia.matches;
}

document.addEventListener("DOMContentLoaded", () => {
  initHeaderAndDrawer();
  renderWinterCollection();
  initWinterToggle();
  updateFilterCounts();
  renderCatalog("all");
  renderFillings("all");
  initCatalogFilters();
  initFillingFilters();
  initPriceTabs();
  initPriceRows();
  initFormatPrefills();
  initLightbox();
  initOrderConstructor();
  initHorizontalWheelScroll();
  initScrollReveal();
  initMotionAndCounters();
  initCookieBanner();

  mobileMedia.addEventListener("change", () => {
    renderWinterCollection();
    renderCatalog(activeFilter);
    renderFillings(activeFillingFilter);
  });
});

/* ---------- Header, Progress Bar, Mobile Dock & Drawer ---------- */
function initHeaderAndDrawer() {
  const header = document.querySelector(".site-header");
  const progressBar = document.getElementById("scrollProgress");
  const mobileDock = document.getElementById("mobileDock");
  const toggle = document.getElementById("menuToggle");
  const drawer = document.getElementById("mobileDrawer");

  const onScroll = () => {
    const scrollY = window.scrollY;
    header.classList.toggle("is-scrolled", scrollY > 12);

    if (progressBar) {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const pct = maxScroll > 0 ? Math.min(100, Math.max(0, (scrollY / maxScroll) * 100)) : 0;
      progressBar.style.width = `${pct.toFixed(1)}%`;
    }

    if (mobileDock) {
      mobileDock.classList.toggle("is-visible", scrollY > 260);
    }
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const setDrawerOpen = (open) => {
    toggle.classList.toggle("is-open", open);
    drawer.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    drawer.setAttribute("aria-hidden", String(!open));
    document.body.style.overflow = open ? "hidden" : "";
  };

  toggle.addEventListener("click", () => {
    setDrawerOpen(!drawer.classList.contains("is-open"));
  });

  drawer.querySelectorAll(".mobile-link").forEach((link) => {
    link.addEventListener("click", () => setDrawerOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && drawer.classList.contains("is-open")) {
      setDrawerOpen(false);
      toggle.focus();
    }
  });
}

/* ---------- Image Loading Skeletons ---------- */
function initImageSkeletons(root = document) {
  root.querySelectorAll(".cake-media").forEach((media) => {
    const img = media.querySelector("img");
    if (!img) return;
    if (img.complete && img.naturalWidth > 0) {
      media.classList.remove("is-loading");
      img.classList.remove("is-lazy-pending");
      img.classList.add("is-loaded");
      return;
    }
    media.classList.add("is-loading");
    img.classList.add("is-lazy-pending");
    const finish = () => {
      media.classList.remove("is-loading");
      img.classList.remove("is-lazy-pending");
      img.classList.add("is-loaded");
    };
    img.addEventListener("load", finish, { once: true });
    img.addEventListener("error", finish, { once: true });
  });
}

/* ---------- Winter Collection Rendering (with in-card photo galleries) ---------- */
function renderWinterCollection() {
  const grid = document.getElementById("winterGrid");
  const moreWrap = document.getElementById("winterMoreWrap");
  if (!grid) return;

  if (moreWrap) moreWrap.hidden = true;

  // Build flat lightbox slides across all grouped winter photos so user can browse every angle in Lightbox too
  const flatWinterSlides = [];
  const itemStartOffset = new Map();
  WINTER_ITEMS.forEach((item) => {
    itemStartOffset.set(item.id, flatWinterSlides.length);
    const photos = item.images && item.images.length ? item.images : [item.image];
    photos.forEach((src, photoIdx) => {
      flatWinterSlides.push({
        ...item,
        image: src,
        categoryLabel:
          photos.length > 1
            ? `${item.categoryLabel} • Фото ${photoIdx + 1}/${photos.length}`
            : item.categoryLabel
      });
    });
  });

  grid.innerHTML = WINTER_ITEMS.map((item, idx) => {
    const photos = item.images && item.images.length ? item.images : [item.image];
    const hasGallery = photos.length > 1;
    return `
      <article class="cake-card" data-winter-card="${item.id}" style="--stagger: ${Math.min(idx, 5) * 45}ms">
        <div class="cake-media" data-open-winter-lightbox="${item.id}" tabindex="0" role="button" aria-label="Открыть фото: ${escapeHtml(item.title)}">
          <img src="${photos[0]}" alt="${escapeHtml(item.title)}" loading="lazy" />
          <span class="cake-badge">${escapeHtml(item.categoryLabel)}</span>
          ${
            hasGallery
              ? `
            <span class="card-gallery-count" data-gallery-count>1 / ${photos.length}</span>
            <button type="button" class="card-gallery-nav card-gallery-prev" data-gallery-step="-1" aria-label="Предыдущее фото">‹</button>
            <button type="button" class="card-gallery-nav card-gallery-next" data-gallery-step="1" aria-label="Следующее фото">›</button>
            <div class="card-gallery-dots" role="tablist" aria-label="Фотографии десерта">
              ${photos
                .map(
                  (_, dotIdx) =>
                    `<button type="button" class="card-gallery-dot${dotIdx === 0 ? " is-active" : ""}" data-gallery-dot="${dotIdx}" aria-label="Фото ${dotIdx + 1}"></button>`
                )
                .join("")}
            </div>
          `
              : `<button type="button" class="cake-zoom-hint" aria-label="Увеличить фото ${escapeHtml(item.title)}">⤢</button>`
          }
        </div>
        <div class="cake-body">
          <h3 class="cake-title">${escapeHtml(item.title)}</h3>
          <p class="cake-desc">${escapeHtml(item.desc)}</p>
          <div class="cake-footer">
            <span class="cake-weight">${escapeHtml(item.weight)}</span>
            <button type="button" class="text-link" data-order-winter="${item.id}">
              Заказать →
            </button>
          </div>
        </div>
      </article>
    `;
  }).join("");

  // Wire each card's internal photo slider
  grid.querySelectorAll("[data-winter-card]").forEach((card) => {
    const itemId = card.dataset.winterCard;
    const item = WINTER_ITEMS.find((entry) => entry.id === itemId);
    if (!item) return;

    const photos = item.images && item.images.length ? item.images : [item.image];
    let currentSlide = 0;
    const mediaEl = card.querySelector(".cake-media");
    const imgEl = mediaEl.querySelector("img");
    const countEl = card.querySelector("[data-gallery-count]");
    const dots = card.querySelectorAll("[data-gallery-dot]");

    const goToSlide = (nextIdx) => {
      if (photos.length <= 1) return;
      currentSlide = (nextIdx + photos.length) % photos.length;
      imgEl.classList.add("is-switching");
      setTimeout(() => {
        imgEl.src = photos[currentSlide];
        imgEl.classList.remove("is-switching");
      }, 90);
      if (countEl) countEl.textContent = `${currentSlide + 1} / ${photos.length}`;
      dots.forEach((d, i) => d.classList.toggle("is-active", i === currentSlide));
    };

    card.querySelectorAll("[data-gallery-step]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        goToSlide(currentSlide + Number(btn.dataset.galleryStep));
      });
    });

    dots.forEach((dot) => {
      dot.addEventListener("click", (e) => {
        e.stopPropagation();
        goToSlide(Number(dot.dataset.galleryDot));
      });
    });

    mediaEl.addEventListener("click", () => {
      const startIndex = (itemStartOffset.get(itemId) || 0) + currentSlide;
      openLightbox(flatWinterSlides, startIndex);
    });

    mediaEl.addEventListener("keydown", (e) => {
      if (e.target !== mediaEl) return;
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        const startIndex = (itemStartOffset.get(itemId) || 0) + currentSlide;
        openLightbox(flatWinterSlides, startIndex);
      }
    });
  });

  grid.querySelectorAll("[data-order-winter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = WINTER_ITEMS.find((entry) => entry.id === btn.dataset.orderWinter);
      if (item) prefillOrderFromItem(item);
    });
  });

  initImageSkeletons(grid);
}

function initWinterToggle() {
  const moreBtn = document.getElementById("winterMoreBtn");
  if (!moreBtn) return;
  moreBtn.addEventListener("click", () => {
    showAllWinter = !showAllWinter;
    renderWinterCollection();
    if (!showAllWinter) {
      document.getElementById("winter").scrollIntoView({ behavior: "smooth" });
    }
  });
}

/* ---------- Catalog Rendering & Filters ---------- */
function updateFilterCounts() {
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    const filter = btn.dataset.filter;
    const countEl = btn.querySelector(".count");
    if (!countEl) return;
    const count =
      filter === "all"
        ? CATALOG_ITEMS.length
        : CATALOG_ITEMS.filter((item) => item.category === filter).length;
    countEl.textContent = String(count);
  });
}

function renderCatalog(filter) {
  const grid = document.getElementById("catalogGrid");
  const moreWrap = document.getElementById("catalogMoreWrap");
  const moreBtn = document.getElementById("catalogMoreBtn");

  const fullList =
    filter === "all"
      ? CATALOG_ITEMS
      : CATALOG_ITEMS.filter((item) => item.category === filter);

  const limit = isMobileViewport() ? INITIAL_MOBILE_CATALOG_LIMIT : INITIAL_ALL_LIMIT;
  const shouldTruncate = !showAllCatalog && fullList.length > limit;
  const visibleItems = shouldTruncate ? fullList.slice(0, limit) : fullList;

  lightboxItems = visibleItems;

  grid.innerHTML = visibleItems
    .map(
      (item, idx) => `
      <article class="cake-card" style="--stagger: ${Math.min(idx, 7) * 40}ms">
        <div class="cake-media" data-open-lightbox="${idx}" tabindex="0" role="button" aria-label="Открыть фото: ${escapeHtml(item.title)}">
          <img src="${item.image}" alt="${escapeHtml(item.title)}" loading="lazy" />
          <span class="cake-badge">${escapeHtml(item.categoryLabel)}</span>
          <button type="button" class="cake-zoom-hint" aria-label="Увеличить фото ${escapeHtml(item.title)}">⤢</button>
        </div>
        <div class="cake-body">
          <h3 class="cake-title">${escapeHtml(item.title)}</h3>
          <p class="cake-desc">${escapeHtml(item.desc)}</p>
          <div class="cake-footer">
            <span class="cake-weight">${escapeHtml(item.weight)}</span>
            <button type="button" class="text-link" data-order-item="${item.id}">
              Хочу такой →
            </button>
          </div>
        </div>
      </article>
    `
    )
    .join("");

  if (moreWrap && moreBtn) {
    if (fullList.length > limit) {
      moreWrap.hidden = false;
      moreBtn.textContent = showAllCatalog
        ? "Свернуть каталог"
        : `Показать все работы (${fullList.length})`;
    } else {
      moreWrap.hidden = true;
    }
  }

  grid.querySelectorAll("[data-open-lightbox]").forEach((el) => {
    const open = () => openLightbox(visibleItems, Number(el.dataset.openLightbox));
    el.addEventListener("click", open);
    el.addEventListener("keydown", (e) => {
      if (e.target !== el) return;
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
  });

  grid.querySelectorAll("[data-order-item]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = CATALOG_ITEMS.find((entry) => entry.id === btn.dataset.orderItem);
      if (item) prefillOrderFromItem(item);
    });
  });

  initImageSkeletons(grid);
}

function initCatalogFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.dataset.filter;
      showAllCatalog = false;
      buttons.forEach((b) => {
        const isCurrent = b === btn;
        b.classList.toggle("is-active", isCurrent);
        b.setAttribute("aria-selected", String(isCurrent));
      });
      renderCatalog(activeFilter);
    });
  });

  const moreBtn = document.getElementById("catalogMoreBtn");
  if (moreBtn) {
    moreBtn.addEventListener("click", () => {
      showAllCatalog = !showAllCatalog;
      renderCatalog(activeFilter);
      if (!showAllCatalog) {
        document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
      }
    });
  }
}

/* ---------- Fillings Rendering & Filters ---------- */
function renderFillings(filter) {
  const grid = document.getElementById("fillingsGrid");
  const moreWrap = document.getElementById("fillingsMoreWrap");
  const moreBtn = document.getElementById("fillingsMoreBtn");

  const fullList =
    filter === "all"
      ? FILLINGS
      : FILLINGS.filter((item) => item.group === filter);

  const isMobile = isMobileViewport();
  const shouldTruncate = !isMobile && !showAllFillings && fullList.length > INITIAL_FILLINGS_LIMIT;
  const list = shouldTruncate ? fullList.slice(0, INITIAL_FILLINGS_LIMIT) : fullList;

  grid.innerHTML = list
    .map(
      (item, idx) => `
      <article class="filling-card" style="--stagger: ${Math.min(idx, 5) * 40}ms">
        <div class="filling-top">
          <span class="filling-tag ${item.tagClass}">${escapeHtml(item.tag)}</span>
          <span class="filling-num">${String(idx + 1).padStart(2, "0")}</span>
        </div>
        <h3>${escapeHtml(item.name)}</h3>
        <p>${escapeHtml(item.desc)}</p>
        <div class="filling-notes">
          ${item.notes.map((note) => `<span class="filling-note">${escapeHtml(note)}</span>`).join("")}
        </div>
        <button type="button" class="text-link" data-select-filling="${escapeHtml(item.name)}">
          Выбрать эту начинку →
        </button>
      </article>
    `
    )
    .join("");

  if (moreWrap && moreBtn) {
    if (!isMobile && fullList.length > INITIAL_FILLINGS_LIMIT) {
      moreWrap.hidden = false;
      moreBtn.textContent = showAllFillings
        ? "Свернуть начинки"
        : `Показать все начинки (${fullList.length})`;
    } else {
      moreWrap.hidden = true;
    }
  }

  grid.querySelectorAll("[data-select-filling]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const categorySelect = document.getElementById("orderCategory");
      if (categorySelect && categorySelect.value === WINTER_CATEGORY) {
        categorySelect.value = "Бисквитный торт (мин. декор)";
      }
      const fillingSelect = document.getElementById("orderFilling");
      const targetVal = btn.dataset.selectFilling;
      if ([...fillingSelect.options].some((o) => o.value === targetVal)) {
        fillingSelect.value = targetVal;
      } else {
        fillingSelect.value = "Посоветуйте начинку";
      }
      updateOrderSummary();
      document.getElementById("order").scrollIntoView({ behavior: "smooth" });
      showToast(`Начинка «${targetVal}» добавлена в заявку`);
    });
  });
}

function initFillingFilters() {
  const tabs = document.querySelectorAll(".filling-tab");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      activeFillingFilter = tab.dataset.fillingFilter;
      showAllFillings = false;
      tabs.forEach((t) => {
        const isCurrent = t === tab;
        t.classList.toggle("is-active", isCurrent);
        t.setAttribute("aria-selected", String(isCurrent));
      });
      renderFillings(activeFillingFilter);
    });
  });

  const moreBtn = document.getElementById("fillingsMoreBtn");
  if (moreBtn) {
    moreBtn.addEventListener("click", () => {
      showAllFillings = !showAllFillings;
      renderFillings(activeFillingFilter);
      if (!showAllFillings) {
        document.getElementById("fillings").scrollIntoView({ behavior: "smooth" });
      }
    });
  }
}

/* ---------- Mobile Price List Tabs ---------- */
function initPriceTabs() {
  const tabs = document.querySelectorAll("[data-price-tab]");
  const panels = document.querySelectorAll("[data-price-panel]");
  if (!tabs.length || !panels.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.priceTab;
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      panels.forEach((panel) => {
        panel.classList.toggle("is-mobile-active", panel.dataset.pricePanel === target);
      });
    });
  });
}

/* ---------- Price List Row Clicks ---------- */
function initPriceRows() {
  document.querySelectorAll("[data-price-select]").forEach((row) => {
    row.setAttribute("tabindex", "0");
    row.setAttribute("role", "button");
    const selectRow = () => {
      const cat = row.dataset.priceSelect;
      const note = row.dataset.priceNote || "";
      const categorySelect = document.getElementById("orderCategory");
      if ([...categorySelect.options].some((o) => o.value === cat)) {
        categorySelect.value = cat;
      }

      if (cat === "Бенто-торт") {
        selectWeightPill("Бенто (~0.5 кг, 1–3 гостя)");
      } else if (cat === "Меренговый рулет") {
        selectWeightPill("1 кг (5–6 гостей)");
      } else if (cat.includes("от 3 ярусов")) {
        selectWeightPill("6–14 кг (свадебный / ярусный)");
      } else if (
        cat.includes("Штучные") ||
        cat.includes("Макаронс") ||
        cat.includes("Новогодняя коллекция")
      ) {
        selectWeightPill(note.includes("медовые торты") ? "1 кг (5–6 гостей)" : "Набор / рулет");
      } else if (selectedWeight.includes("Набор") || selectedWeight.includes("Бенто")) {
        selectWeightPill("2 кг (10–12 гостей)");
      }

      if (cat === WINTER_CATEGORY && note) {
        selectWinterDessertByMatch(note);
      }

      if (note) {
        document.getElementById("orderReference").value = note;
      }

      updateOrderSummary();
      document.getElementById("order").scrollIntoView({ behavior: "smooth" });
      showToast(`Выбрано: ${note || cat}`);
    };
    row.addEventListener("click", selectRow);
    row.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        selectRow();
      }
    });
  });
}

/* ---------- Format Cards Prefill ---------- */
function initFormatPrefills() {
  document.querySelectorAll("[data-prefill-category]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.dataset.prefillCategory;
      const categorySelect = document.getElementById("orderCategory");
      if ([...categorySelect.options].some((o) => o.value === cat)) {
        categorySelect.value = cat;
      }

      if (cat.includes("Свадебный") || cat.includes("от 3 ярусов")) {
        selectWeightPill("6–14 кг (свадебный / ярусный)");
      } else if (cat.includes("Макаронс") || cat.includes("Штучные") || cat.includes("рулет")) {
        selectWeightPill("Набор / рулет");
      } else if (selectedWeight.includes("Набор") || selectedWeight.includes("Бенто")) {
        selectWeightPill("2 кг (10–12 гостей)");
      }

      updateOrderSummary();
      document.getElementById("order").scrollIntoView({ behavior: "smooth" });
      showToast(`Выбран формат: ${cat}`);
    });
  });
}

/* ---------- Lightbox ---------- */
function initLightbox() {
  const lightbox = document.getElementById("lightbox");
  const prevBtn = document.getElementById("lightboxPrev");
  const nextBtn = document.getElementById("lightboxNext");
  const orderBtn = document.getElementById("lightboxOrderBtn");

  lightbox.querySelectorAll("[data-lightbox-close]").forEach((el) => {
    el.addEventListener("click", closeLightbox);
  });

  prevBtn.addEventListener("click", () => showLightboxSlide(lightboxIndex - 1));
  nextBtn.addEventListener("click", () => showLightboxSlide(lightboxIndex + 1));

  orderBtn.addEventListener("click", () => {
    const current = lightboxItems[lightboxIndex];
    closeLightbox();
    if (current) prefillOrderFromItem(current);
  });

  document.addEventListener("keydown", (event) => {
    if (!lightbox.classList.contains("is-open")) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") showLightboxSlide(lightboxIndex - 1);
    if (event.key === "ArrowRight") showLightboxSlide(lightboxIndex + 1);
  });
}

let lastFocusedBeforeLightbox = null;

function openLightbox(items, index) {
  lastFocusedBeforeLightbox = document.activeElement;
  lightboxItems = items;
  const lightbox = document.getElementById("lightbox");
  showLightboxSlide(index);
  lightbox.classList.add("is-open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  const closeBtn = lightbox.querySelector(".lightbox-close");
  if (closeBtn) closeBtn.focus();
}

function closeLightbox() {
  const lightbox = document.getElementById("lightbox");
  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (lastFocusedBeforeLightbox && typeof lastFocusedBeforeLightbox.focus === "function") {
    lastFocusedBeforeLightbox.focus();
  }
}

function showLightboxSlide(index) {
  if (!lightboxItems.length) return;
  lightboxIndex = (index + lightboxItems.length) % lightboxItems.length;
  const item = lightboxItems[lightboxIndex];

  const img = document.getElementById("lightboxImg");
  img.src = item.image;
  img.alt = item.title;
  document.getElementById("lightboxTag").textContent = item.categoryLabel;
  document.getElementById("lightboxTitle").textContent = item.title;
  document.getElementById("lightboxDesc").textContent = item.desc;
  document.getElementById("lightboxMeta").textContent = `Формат / вес: ${item.weight}`;
}

/* ---------- Order Constructor ---------- */
const WINTER_CATEGORY = "Новогодняя коллекция / Подарочный набор";
const CAKE_CATEGORIES = new Set([
  "Бисквитный торт (мин. декор)",
  "Бисквитный торт (сложный декор / ганаш)",
  "Торт-цифра / буква / форма",
  "Свадебный / ярусный торт (от 3 ярусов)",
  "Муссовый торт",
  "Бенто-торт",
  "Меренговый рулет"
]);

function isCakeCategory(category) {
  return CAKE_CATEGORIES.has(category);
}

function selectWinterDessertByMatch(idOrText) {
  const winterSelect = document.getElementById("orderWinterDessert");
  if (!winterSelect || !idOrText) return;
  const options = [...winterSelect.options];
  const byId = options.find((opt) => opt.dataset.itemId === idOrText);
  if (byId) {
    winterSelect.value = byId.value;
    return;
  }
  const needle = idOrText.toLowerCase();
  const matchRules = [
    ["картошка", "winter-kartoshka"],
    ["круглый", "winter-hatboxes-retro"],
    ["медов", "winter-honey-cakes"],
    ["ёлочк", "winter-honey-cakes"],
    ["штоллен", "winter-stollen"],
    ["кекс", "winter-gift-boxes"],
    ["мадлен", "winter-gift-boxes"],
    ["макаронс", "winter-macarons-snowman"]
  ];
  for (const [kw, itemId] of matchRules) {
    if (needle.includes(kw)) {
      const matched = options.find((opt) => opt.dataset.itemId === itemId);
      if (matched) {
        winterSelect.value = matched.value;
        return;
      }
    }
  }
}

function getSelectedWinterOption() {
  const winterSelect = document.getElementById("orderWinterDessert");
  if (!winterSelect) return null;
  return winterSelect.selectedOptions[0] || winterSelect.options[0] || null;
}

function syncCategoryOrderFields(category) {
  const isWinter = category === WINTER_CATEGORY;
  const showWeight = isCakeCategory(category);
  const fillingGroup = document.getElementById("fillingGroup");
  const winterGroup = document.getElementById("winterDessertGroup");
  const weightGroup = document.getElementById("weightGroup");
  const sumWeightRow = document.getElementById("sumWeightRow");
  const sumFillingLabel = document.getElementById("sumFillingLabel");
  const winterPriceHint = document.getElementById("winterDessertPriceHint");

  if (fillingGroup) fillingGroup.hidden = isWinter;
  if (winterGroup) winterGroup.hidden = !isWinter;
  if (weightGroup) weightGroup.hidden = !showWeight;
  if (sumWeightRow) sumWeightRow.hidden = !showWeight;
  if (sumFillingLabel) {
    sumFillingLabel.textContent = isWinter ? "Новогодний десерт" : "Начинка";
  }

  if (isWinter && winterPriceHint) {
    const opt = getSelectedWinterOption();
    const priceText = opt?.dataset.price || "По прайсу";
    winterPriceHint.innerHTML = `Прайс: <strong>${priceText}</strong>`;
  }
}

function initOrderConstructor() {
  const form = document.getElementById("orderForm");
  const dateInput = document.getElementById("orderDate");
  const copyBtn = document.getElementById("copyOrderBtn");
  const maxSubmitBtn = document.getElementById("maxSubmit");
  const maxContactCard = document.getElementById("maxContactCard");
  const categorySelect = document.getElementById("orderCategory");
  const winterSelect = document.getElementById("orderWinterDessert");

  const today = new Date();
  const isoToday = today.toISOString().split("T")[0];
  dateInput.min = isoToday;

  document.querySelectorAll(".weight-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      selectWeightPill(pill.dataset.weight);
      updateOrderSummary();
    });
  });

  if (categorySelect) {
    categorySelect.addEventListener("change", () => {
      const cat = categorySelect.value;
      if (cat === "Бенто-торт") {
        selectWeightPill("Бенто (~0.5 кг, 1–3 гостя)");
      } else if (cat === "Меренговый рулет") {
        selectWeightPill("1 кг (5–6 гостей)");
      } else if (cat.includes("от 3 ярусов")) {
        selectWeightPill("6–14 кг (свадебный / ярусный)");
      } else if (isCakeCategory(cat) && (selectedWeight.includes("Набор") || selectedWeight.includes("Бенто"))) {
        selectWeightPill("2 кг (10–12 гостей)");
      }
      updateOrderSummary();
    });
  }

  if (winterSelect) {
    winterSelect.addEventListener("change", () => {
      updateOrderSummary();
    });
  }

  form.addEventListener("input", updateOrderSummary);
  form.addEventListener("change", updateOrderSummary);

  const tgSubmitBtn = document.getElementById("telegramSubmit");
  const waSubmitBtn = document.getElementById("whatsappSubmit");
  const consentCheckbox = document.getElementById("orderConsent");
  const consentLabel = document.getElementById("consentCheckLabel");

  const ensureConsent = (event) => {
    if (!consentCheckbox || consentCheckbox.checked) {
      if (consentLabel) consentLabel.classList.remove("is-error");
      return true;
    }
    if (event) event.preventDefault();
    if (consentLabel) consentLabel.classList.add("is-error");
    consentCheckbox.focus();
    showToast("Отметьте согласие с условиями заказа и политикой данных");
    return false;
  };

  if (consentCheckbox) {
    consentCheckbox.addEventListener("change", () => {
      if (consentCheckbox.checked && consentLabel) {
        consentLabel.classList.remove("is-error");
      }
    });
  }

  if (tgSubmitBtn) {
    tgSubmitBtn.addEventListener("click", (event) => {
      ensureConsent(event);
    });
  }

  if (waSubmitBtn) {
    waSubmitBtn.addEventListener("click", (event) => {
      ensureConsent(event);
    });
  }

  copyBtn.addEventListener("click", async (event) => {
    if (!ensureConsent(event)) return;
    await copyTextWithFallback(buildOrderMessage());
    showToast("Текст заявки скопирован — можно вставить в MAX, Direct или Telegram");
  });

  if (maxSubmitBtn) {
    maxSubmitBtn.addEventListener("click", async (event) => {
      if (!ensureConsent(event)) return;
      await copyTextWithFallback(buildOrderMessage());
      showToast("Заявка скопирована! Найдите +7 (906) 432-98-70 в MAX и вставьте текст");
    });
  }

  if (maxContactCard) {
    maxContactCard.addEventListener("click", async () => {
      await copyTextWithFallback("+79064329870");
      showToast("Номер +7 (906) 432-98-70 скопирован для поиска в MAX");
    });
  }

  updateOrderSummary();
}

function selectWeightPill(weightValue) {
  selectedWeight = weightValue;
  document.querySelectorAll(".weight-pill").forEach((pill) => {
    pill.classList.toggle("is-active", pill.dataset.weight === weightValue);
  });
  const hint = document.getElementById("guestHint");
  if (hint && WEIGHT_HINTS[weightValue]) {
    hint.textContent = WEIGHT_HINTS[weightValue];
  }
}

function prefillOrderFromItem(item) {
  document.getElementById("orderCategory").value = item.orderCategory;
  document.getElementById("orderReference").value = item.title;
  if (item.orderCategory === WINTER_CATEGORY) {
    selectWinterDessertByMatch(item.id || item.title);
  }
  if (isCakeCategory(item.orderCategory) && item.defaultWeight) {
    selectWeightPill(item.defaultWeight);
  }
  updateOrderSummary();
  document.getElementById("order").scrollIntoView({ behavior: "smooth" });
  showToast(`Референс «${item.title}» добавлен в заявку`);
}

function formatDateRu(isoDate) {
  if (!isoDate) return "Уточню при переписке";
  const parts = isoDate.split("-");
  if (parts.length !== 3) return isoDate;
  return `${parts[2]}.${parts[1]}.${parts[0]}`;
}

function buildOrderMessage() {
  const category = document.getElementById("orderCategory").value;
  const isWinter = category === WINTER_CATEGORY;
  const showWeight = isCakeCategory(category);
  const filling = document.getElementById("orderFilling").value;
  const winterOpt = getSelectedWinterOption();
  const dateVal = formatDateRu(document.getElementById("orderDate").value);
  const reference = document.getElementById("orderReference").value.trim();
  const name = document.getElementById("orderName").value.trim();
  const delivery = document.getElementById("orderDelivery").value;
  const notes = document.getElementById("orderNotes").value.trim();

  const lines = [
    "Здравствуйте, Екатерина! Хочу оформить заказ в Mon Ami Sweets:",
    `• Категория: ${category}`,
    isWinter && winterOpt
      ? `• Новогодний десерт: ${winterOpt.value} (${winterOpt.dataset.price})`
      : `• Начинка: ${filling}`
  ];

  if (showWeight) {
    lines.push(`• Вес / формат: ${selectedWeight}`);
  }
  lines.push(`• Дата праздника: ${dateVal}`);
  lines.push(`• Получение: ${delivery}`);

  if (reference) lines.push(`• Понравившийся десерт (референс): ${reference}`);
  if (notes) lines.push(`• Пожелания по декору: ${notes}`);
  if (name) lines.push(`• Имя: ${name}`);

  return lines.join("\n");
}

function formatRub(amount) {
  return `${Math.round(amount).toLocaleString("ru-RU")} ₽`;
}

function estimateOrderPrice(category, weightLabel) {
  if (category === WINTER_CATEGORY) {
    const winterOpt = getSelectedWinterOption();
    if (winterOpt && winterOpt.dataset.price) {
      return winterOpt.dataset.price;
    }
    return "900 – 4 600 ₽ (по прайсу)";
  }
  if (category === "Бенто-торт") return "1 500 – 1 800 ₽";
  if (category === "Макаронс / Подарочный набор") return "190 ₽ / шт (от 6 шт — от 1 140 ₽)";
  if (category === "Штучные сладости (от 6 шт)") return "70 – 450 ₽ / шт (заказ от 6 шт)";

  const rateMap = {
    "Бисквитный торт (мин. декор)": 2700,
    "Бисквитный торт (сложный декор / ганаш)": 2900,
    "Торт-цифра / буква / форма": 2900,
    "Свадебный / ярусный торт (от 3 ярусов)": 3200,
    "Муссовый торт": 4000,
    "Меренговый рулет": 2000
  };
  const rate = rateMap[category];
  if (!rate) return "По прайсу";

  const weightRangeMap = {
    "1 кг (5–6 гостей)": [1, 1],
    "2 кг (10–12 гостей)": [2, 2],
    "2.5–3 кг (14–18 гостей)": [2.5, 3],
    "4–5 кг (20–30 гостей)": [4, 5],
    "6–14 кг (свадебный / ярусный)": [6, 14]
  };
  const range = weightRangeMap[weightLabel];
  if (!range) return `${formatRub(rate)} / кг`;
  if (range[0] === range[1]) {
    return `${formatRub(rate * range[0])} (${formatRub(rate)}/кг)`;
  }
  return `${formatRub(rate * range[0])} – ${formatRub(rate * range[1])}`;
}

function updateOrderSummary() {
  const category = document.getElementById("orderCategory").value;
  const isWinter = category === WINTER_CATEGORY;
  const filling = document.getElementById("orderFilling").value;
  const winterOpt = getSelectedWinterOption();
  const dateVal = formatDateRu(document.getElementById("orderDate").value);
  const reference = document.getElementById("orderReference").value.trim();
  const delivery = document.getElementById("orderDelivery").value;

  syncCategoryOrderFields(category);

  document.getElementById("sumCategory").textContent = category;
  document.getElementById("sumWeight").textContent = selectedWeight;
  document.getElementById("sumFilling").textContent = isWinter && winterOpt ? winterOpt.value : filling;
  document.getElementById("sumDate").textContent = dateVal;
  document.getElementById("sumDelivery").textContent = delivery;

  const priceEl = document.getElementById("sumPrice");
  if (priceEl) {
    priceEl.textContent = estimateOrderPrice(category, selectedWeight, reference);
  }

  const refRow = document.getElementById("sumRefRow");
  if (reference) {
    refRow.hidden = false;
    document.getElementById("sumReference").textContent = reference;
  } else {
    refRow.hidden = true;
  }

  const message = buildOrderMessage();
  const encodedMessage = encodeURIComponent(message);
  const waBtn = document.getElementById("whatsappSubmit");
  const tgBtn = document.getElementById("telegramSubmit");
  if (waBtn) waBtn.href = `https://wa.me/${PHONE_NUMBER}?text=${encodedMessage}`;
  if (tgBtn) tgBtn.href = `https://t.me/+${PHONE_NUMBER}?text=${encodedMessage}`;
}

/* ---------- Horizontal Mouse Wheel & Drag Scroll (Desktop Narrow View) ---------- */
function initHorizontalWheelScroll() {
  const selectors = [
    ".winter-grid",
    ".fillings-grid",
    ".formats-grid",
    ".filter-bar",
    ".winter-highlights",
    ".weight-pills"
  ];
  const scrollers = document.querySelectorAll(selectors.join(", "));

  scrollers.forEach((el) => {
    const isCardCarousel = el.matches(".winter-grid, .fillings-grid, .formats-grid");
    const wheelMultiplier = isCardCarousel ? 3.2 : 2.5;
    const dragMultiplier = isCardCarousel ? 1.85 : 1.5;

    let wheelTarget = el.scrollLeft;
    let wheelRaf = null;
    let coastRaf = null;

    const stopAnimations = () => {
      if (wheelRaf) {
        cancelAnimationFrame(wheelRaf);
        wheelRaf = null;
      }
      if (coastRaf) {
        cancelAnimationFrame(coastRaf);
        coastRaf = null;
      }
    };

    const animateWheel = () => {
      const diff = wheelTarget - el.scrollLeft;
      if (Math.abs(diff) < 0.75) {
        el.scrollLeft = wheelTarget;
        wheelRaf = null;
        return;
      }
      el.scrollLeft += diff * 0.28;
      wheelRaf = requestAnimationFrame(animateWheel);
    };

    el.addEventListener("touchstart", stopAnimations, { passive: true });

    el.addEventListener(
      "wheel",
      (event) => {
        const maxScrollLeft = el.scrollWidth - el.clientWidth;
        if (maxScrollLeft <= 2) return;

        let delta = event.deltaY;
        if (event.deltaMode === 1) delta *= 32;
        else if (event.deltaMode === 2) delta *= el.clientWidth;

        if (Math.abs(delta) <= Math.abs(event.deltaX)) return;

        const scrollingRight = delta > 0;
        const currentPos = wheelRaf ? wheelTarget : el.scrollLeft;
        const atStart = currentPos <= 1;
        const atEnd = currentPos >= maxScrollLeft - 1;

        if ((scrollingRight && atEnd) || (!scrollingRight && atStart)) {
          return;
        }

        event.preventDefault();
        if (coastRaf) {
          cancelAnimationFrame(coastRaf);
          coastRaf = null;
        }
        if (!wheelRaf) {
          wheelTarget = el.scrollLeft;
        }
        wheelTarget = Math.max(0, Math.min(maxScrollLeft, wheelTarget + delta * wheelMultiplier));
        if (!wheelRaf) {
          wheelRaf = requestAnimationFrame(animateWheel);
        }
      },
      { passive: false }
    );

    // Responsive click-and-drag scrolling with momentum on PC
    let isDown = false;
    let startX = 0;
    let startScroll = 0;
    let lastX = 0;
    let velocity = 0;
    let moved = false;

    el.addEventListener("mousedown", (e) => {
      if (e.button !== 0) return;
      if (el.scrollWidth <= el.clientWidth + 2) return;
      if (e.target.closest("button, a, input, select")) return;
      stopAnimations();
      isDown = true;
      moved = false;
      startX = e.pageX;
      lastX = e.pageX;
      velocity = 0;
      startScroll = el.scrollLeft;
      el.classList.add("is-dragging");
    });

    window.addEventListener("mousemove", (e) => {
      if (!isDown) return;
      const dx = e.pageX - startX;
      const stepDx = e.pageX - lastX;
      lastX = e.pageX;
      velocity = -stepDx * dragMultiplier;
      if (Math.abs(dx) > 5) moved = true;
      el.scrollLeft = startScroll - dx * dragMultiplier;
    });

    window.addEventListener("mouseup", () => {
      if (!isDown) return;
      isDown = false;
      el.classList.remove("is-dragging");

      if (Math.abs(velocity) > 2) {
        const coast = () => {
          el.scrollLeft += velocity;
          velocity *= 0.92;
          if (Math.abs(velocity) > 0.6) {
            coastRaf = requestAnimationFrame(coast);
          } else {
            coastRaf = null;
          }
        };
        coastRaf = requestAnimationFrame(coast);
      }
    });

    el.addEventListener(
      "click",
      (e) => {
        if (moved) {
          e.preventDefault();
          e.stopPropagation();
          moved = false;
        }
      },
      true
    );
  });
}

/* ---------- Scroll Reveal & Editorial Anime.js Motion ---------- */
function prefersReducedMotion() {
  return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function initMotionAndCounters() {
  if (prefersReducedMotion() || typeof window.anime !== "function") return;

  const heroItems = document.querySelectorAll(".hero-stagger");
  if (heroItems.length) {
    window.anime({
      targets: heroItems,
      translateY: [16, 0],
      opacity: [0, 1],
      delay: window.anime.stagger(70),
      duration: 650,
      easing: "easeOutCubic"
    });
  }

  const heroMedia = document.querySelectorAll(".hero-main-card, .hero-float-card, .hero-badge");
  if (heroMedia.length) {
    window.anime({
      targets: heroMedia,
      translateY: [18, 0],
      opacity: [0, 1],
      delay: window.anime.stagger(110, { start: 160 }),
      duration: 740,
      easing: "easeOutExpo"
    });
  }

  document.querySelectorAll("[data-count-to]").forEach((el) => {
    const target = Number(el.dataset.countTo);
    const suffix = el.dataset.countSuffix || "";
    if (!Number.isFinite(target)) return;
    const state = { val: 0 };
    window.anime({
      targets: state,
      val: target,
      round: 1,
      duration: 900,
      delay: 260,
      easing: "easeOutExpo",
      update: () => {
        el.textContent = `${state.val}${suffix}`;
      }
    });
  });
}

function initScrollReveal() {
  const elements = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window) || prefersReducedMotion()) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const useAnime = typeof window.anime === "function";

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const target = entry.target;
          if (useAnime) {
            target.style.transition = "none";
            target.classList.add("is-visible");
            window.anime({
              targets: target,
              translateY: [14, 0],
              opacity: [0, 1],
              duration: 580,
              easing: "easeOutCubic",
              complete: () => {
                target.style.transform = "";
                target.style.opacity = "";
                target.style.transition = "";
              }
            });
          } else {
            target.classList.add("is-visible");
          }
          observer.unobserve(target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -24px 0px" }
  );

  elements.forEach((el) => observer.observe(el));
}

/* ---------- Cookie & Local Storage Notice Banner ---------- */
function initCookieBanner() {
  const banner = document.getElementById("cookieBanner");
  const acceptBtn = document.getElementById("cookieAcceptBtn");
  const essentialBtn = document.getElementById("cookieEssentialBtn");
  if (!banner) return;

  const storageKey = "monami_cookie_choice";
  let saved = null;
  try {
    saved = window.localStorage.getItem(storageKey);
  } catch {
    saved = null;
  }

  if (!saved) {
    banner.hidden = false;
  }

  const dismiss = (choice) => {
    try {
      window.localStorage.setItem(storageKey, choice);
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
    banner.hidden = true;
  };

  if (acceptBtn) acceptBtn.addEventListener("click", () => dismiss("accepted"));
  if (essentialBtn) essentialBtn.addEventListener("click", () => dismiss("essential"));
}

/* ---------- Toast & Utils ---------- */
let toastTimer;
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 3000);
}

async function copyTextWithFallback(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const temp = document.createElement("textarea");
    temp.value = text;
    document.body.appendChild(temp);
    temp.select();
    document.execCommand("copy");
    temp.remove();
  }
}

function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
