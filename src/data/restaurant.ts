export type MenuCategoryId = 'starters' | 'mains' | 'desserts' | 'drinks';

export interface DishItem {
  id: string;
  title: string;
  price: string;
  subtitle: string;
  description: string;
  src: string;
  alt: string;
}

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  preset: 'orbit' | 'cylinder' | 'panorama' | 'wheel';
  note: string;
  items: DishItem[];
}

export interface SignatureCardItem {
  id: string;
  title: string;
  course: string;
  price: string;
  caption: string;
  image: string;
  alt: string;
  preset: 'gold' | 'bursts' | 'cosmos';
}

export const RESTAURANT = {
  name: 'Osteria Brava',
  cuisine: 'Wood-Fired Italian',
  city: 'Chicago',
  neighborhood: 'West Loop',
  tagline: 'Fire, flour, and slow patience.',
  address: '842 W Randolph St, Chicago, IL 60607',
  directionsUrl: 'https://maps.google.com/?q=842+W+Randolph+St+Chicago+IL+60607',
  phone: '(312) 555-0194',
  phoneHref: 'tel:+13125550194',
  email: 'reservations@osteriabrava.com',
  transportNote:
    'Two blocks west of Morgan Station on the Green and Pink lines. Complimentary valet is stationed at the Randolph Street doors nightly from 5:00 PM.',
  hours: [
    { days: 'Tuesday – Thursday', time: '5:00 PM – 10:30 PM' },
    { days: 'Friday – Saturday', time: '5:00 PM – 11:30 PM' },
    { days: 'Sunday', time: '4:30 PM – 9:30 PM' },
    { days: 'Monday', time: 'Closed for dough & stock prep' },
  ],
} as const;

export const HERO_MEDIA = {
  src: '/src/assets/images/hero_dining_hearth_1795705028664.jpg',
  alt: 'Candlelit walnut dining tables and glowing brick wood hearth inside Osteria Brava',
};

export const ABOUT_MEDIA = {
  src: '/src/assets/images/about_pasta_craft_1795705028451.jpg',
  alt: 'Freshly cut golden tagliolini ribbons on a seasoned walnut board beside aged Parmigiano Reggiano and copper cookware',
};

export const ABOUT_COUNTERS = [
  { id: 'years', target: 14, suffix: '', label: 'Winters by the West Loop hearth' },
  { id: 'plates', target: 48, suffix: 'k', label: 'Handmade pasta plates rolled each year' },
  { id: 'cellar', target: 320, suffix: '+', label: 'Piedmont & Tuscan cellar vintages' },
] as const;

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'starters',
    label: 'Starters',
    preset: 'orbit',
    note: 'Cold-pressed oils, cellar salumi, and wood-blistered antipasti for the center of the table.',
    items: [
      {
        id: 'st-burrata',
        title: 'Burrata & Charred Figs',
        price: '$22',
        subtitle: '$22 · Roasted figs & Bronte pistachio',
        description: 'Pugliese burrata, hearth-caramelized black mission figs, 12-year Modena saba, and toasted Sicilian pistachios.',
        src: '/src/assets/images/dish_starters_burrata_1795705033069.jpg',
        alt: 'Creamy Pugliese burrata plated with charred figs and crushed pistachios',
      },
      {
        id: 'st-carpaccio',
        title: 'Carpaccio di Manzo',
        price: '$26',
        subtitle: '$26 · Black truffle & 36-month Parmigiano',
        description: 'Hand-sliced dry-aged tenderloin, shaved Umbrian black truffle, wild arugula, and cold-pressed Meyer lemon oil.',
        src: '/src/assets/images/dish_starters_carpaccio_1795705033261.jpg',
        alt: 'Paper-thin beef carpaccio topped with black truffle shavings and aged cheese',
      },
      {
        id: 'st-focaccia',
        title: 'Focaccia al Rosmarino',
        price: '$14',
        subtitle: '$14 · Sea salt & warm olive oil',
        description: '48-hour sourdough focaccia baked directly on the brick deck, finished with blistered rosemary and flaky Trapani salt.',
        src: '/src/assets/images/gallery_candle_table_1795705035714.jpg',
        alt: 'Warm golden rosemary focaccia served on a wooden board by candlelight',
      },
      {
        id: 'st-crudo',
        title: 'Branzino Crudo',
        price: '$25',
        subtitle: '$25 · Fennel pollen & caper berries',
        description: 'Line-caught Mediterranean sea bass dressed with Pantelleria caper brine, blood orange zest, and crushed pink peppercorn.',
        src: '/cards/branzino.jpg',
        alt: 'Chilled sea bass crudo garnished with caper berries and citrus',
      },
      {
        id: 'st-gnocco',
        title: 'Gnocco Fritto & Prosciutto',
        price: '$24',
        subtitle: '$24 · 24-month Parma & whipped lardo',
        description: 'Crisp Modenese puffed dough pillows served warm with paper-thin Prosciutto di Parma and rosemary honey.',
        src: '/src/assets/images/dish_starters_carpaccio_1795705033261.jpg',
        alt: 'Cured prosciutto ribbons arranged with warm Modenese gnocco fritto',
      },
      {
        id: 'st-carciofi',
        title: 'Carciofi alla Brace',
        price: '$20',
        subtitle: '$20 · White oak embers & mint aioli',
        description: 'Baby purple artichokes roasted over white oak coals until crisp-leaved, paired with preserved lemon and pecorino.',
        src: '/src/assets/images/dish_starters_burrata_1795705033069.jpg',
        alt: 'Wood-roasted baby artichokes with herb emulsion on stoneware',
      },
      {
        id: 'st-marrow',
        title: 'Midollo Arrostito',
        price: '$23',
        subtitle: '$23 · Hearth bone marrow & gremolata',
        description: 'Split femur marrow blistered in the hearth oven with parsley-shallot gremolata and charred country levain.',
        src: '/src/assets/images/dish_mains_ossobuco_1795705034523.jpg',
        alt: 'Roasted bone marrow with bright herb gremolata and grilled sourdough',
      },
      {
        id: 'st-suppli',
        title: 'Supplì al Telefono',
        price: '$18',
        subtitle: '$18 · Saffron risotto & smoked scamorza',
        description: 'Crisp Roman Carnaroli rice croquettes filled with molten smoked scamorza and slow-simmered San Marzano sugo.',
        src: '/src/assets/images/about_pasta_craft_1795705028451.jpg',
        alt: 'Golden crisp risotto supplì resting on dark stoneware',
      },
    ],
  },
  {
    id: 'mains',
    label: 'Mains',
    preset: 'cylinder',
    note: 'Egg-rich Emilia-Romagna pasta rolled on beechwood alongside cuts seared over seasoned white oak.',
    items: [
      {
        id: 'mn-ossobuco',
        title: 'Ossobuco alla Milanese',
        price: '$54',
        subtitle: '$54 · Saffron risotto & marrow jus',
        description: 'Six-hour braised veal shank glazed in Barolo reduction over Acquerello saffron risotto and citrus gremolata.',
        src: '/src/assets/images/dish_mains_ossobuco_1795705034523.jpg',
        alt: 'Braised veal ossobuco over golden saffron risotto in a stoneware bowl',
      },
      {
        id: 'mn-tajarin',
        title: 'Tajarin al Tartufo Bianco',
        price: '$62',
        subtitle: '$62 · 40-yolk ribbons & Alba truffle',
        description: 'Hand-cut 40-yolk Piedmontese pasta tossed in cultured Normandy butter, Parmigiano, and fresh shaved white truffle.',
        src: '/cards/truffle.jpg',
        alt: 'Hand-rolled tajarin pasta crowned with shaved white Alba truffle',
      },
      {
        id: 'mn-bistecca',
        title: 'Bistecca alla Fiorentina',
        price: '$138',
        subtitle: '$138 · 45-day dry-aged porterhouse for two',
        description: '36 oz prime porterhouse seared over white oak embers, carved tableside with roasted rosemary and Tuscan olive oil.',
        src: '/cards/bistecca.jpg',
        alt: 'Thick-cut wood-fired Bistecca alla Fiorentina sliced on charred oak',
      },
      {
        id: 'mn-branzino',
        title: 'Branzino al Forno',
        price: '$48',
        subtitle: '$48 · Charred Meyer lemon & capers',
        description: 'Whole hearth-roasted Mediterranean sea bass stuffed with wild fennel fronds, thyme, and Castelvetrano olives.',
        src: '/cards/branzino.jpg',
        alt: 'Whole wood-roasted Branzino sea bass on slate with charred lemon',
      },
      {
        id: 'mn-tagliatelle',
        title: 'Tagliatelle al Ragù Bolognese',
        price: '$34',
        subtitle: '$34 · Heritage pork, beef & Lambrusco',
        description: 'Silky hand-rolled egg ribbons bound in an eight-hour soffritto ragù finished with aged Parmigiano Reggiano.',
        src: '/src/assets/images/about_pasta_craft_1795705028451.jpg',
        alt: 'Freshly rolled tagliatelle ribbons prepared in the kitchen',
      },
      {
        id: 'mn-agnolotti',
        title: 'Agnolotti del Plin',
        price: '$36',
        subtitle: '$36 · Braised rabbit, sage & brown butter',
        description: 'Pinched Piedmontese pasta parcels filled with roasted rabbit and fontina, glazed in hazelnut brown butter.',
        src: '/src/assets/images/dish_mains_ossobuco_1795705034523.jpg',
        alt: 'Delicate pinched agnolotti pasta glazed with sage butter',
      },
      {
        id: 'mn-anatra',
        title: 'Petto d’Anatra al Fuoco',
        price: '$46',
        subtitle: '$46 · Spiced sour cherry & charred radicchio',
        description: 'Crisp-skinned Rohan duck breast roasted over grapevine embers with Tardivo radicchio and Amarone reduction.',
        src: '/cards/bistecca.jpg',
        alt: 'Hearth-roasted duck breast carved beside charred bitter greens',
      },
      {
        id: 'mn-risotto',
        title: 'Risotto ai Funghi Porcini',
        price: '$38',
        subtitle: '$38 · Wild porcini & thyme oil',
        description: 'Slow-stirred Carnaroli rice finished with wood-roasted porcini caps, mountain butter, and aged piave vecchio.',
        src: '/cards/truffle.jpg',
        alt: 'Creamy wild mushroom risotto topped with roasted porcini',
      },
    ],
  },
  {
    id: 'desserts',
    label: 'Desserts',
    preset: 'panorama',
    note: 'Espresso-steeped classics, warm orchard tarts, and aged digestif pairings.',
    items: [
      {
        id: 'ds-tiramisu',
        title: 'Tiramisù della Casa',
        price: '$17',
        subtitle: '$17 · Smoked coupe & Valrhona cocoa',
        description: 'House-baked savoiardi steeped in dark-roast espresso and Marsala Superiore, layered with whipped mascarpone.',
        src: '/src/assets/images/dish_desserts_tiramisu_1795705038110.jpg',
        alt: 'Tiramisu served in a smoked glass coupe dusted tableside with dark cocoa',
      },
      {
        id: 'ds-torta',
        title: 'Torta all’Olio d’Oliva',
        price: '$16',
        subtitle: '$16 · Blood orange & crème fraîche',
        description: 'Warm Tuscan olive oil cake baked in cast iron with candied blood orange peel and cultured cream.',
        src: '/src/assets/images/gallery_candle_table_1795705035714.jpg',
        alt: 'Warm golden olive oil cake slice with citrus zest',
      },
      {
        id: 'ds-pannacotta',
        title: 'Panna Cotta alla Vaniglia',
        price: '$16',
        subtitle: '$16 · Aged Modena balsamic & figs',
        description: 'Madagascar vanilla bean custard set softly in cream, crowned with roasted black figs and syrupy balsamic.',
        src: '/src/assets/images/dish_starters_burrata_1795705033069.jpg',
        alt: 'Silky vanilla panna cotta garnished with caramelized figs',
      },
      {
        id: 'ds-cannoli',
        title: 'Cannoli Siciliani',
        price: '$15',
        subtitle: '$15 · Sheep ricotta & Bronte pistachio',
        description: 'Crisp Marsala-fried shells piped to order with whipped sheep’s milk ricotta, candied citron, and crushed pistachio.',
        src: '/src/assets/images/dish_desserts_tiramisu_1795705038110.jpg',
        alt: 'Crisp Sicilian cannoli dusted with pistachio and confectioners sugar',
      },
      {
        id: 'ds-affogato',
        title: 'Affogato al Tartufo Nero',
        price: '$18',
        subtitle: '$18 · Fior di latte & hazelnut espresso',
        description: 'House-churned fior di latte gelato drowned in double ristretto espresso and toasted Piedmontese hazelnuts.',
        src: '/src/assets/images/dish_drinks_negroni_1795705034677.jpg',
        alt: 'Chilled fior di latte gelato with hot espresso poured over top',
      },
      {
        id: 'ds-crostata',
        title: 'Crostata di Pere',
        price: '$16',
        subtitle: '$16 · Spiced pear & almond frangipane',
        description: 'Wood-baked buckwheat pastry tart filled with red-wine poached Bartlett pears and warm amaretto cream.',
        src: '/src/assets/images/about_pasta_craft_1795705028451.jpg',
        alt: 'Rustic pear frangipane tart fresh from the wood oven',
      },
      {
        id: 'ds-semifreddo',
        title: 'Semifreddo al Pistacchio',
        price: '$17',
        subtitle: '$17 · Dark chocolate & sea salt',
        description: 'Chilled roasted pistachio mousse folded with caramelized white chocolate and warm dark ganache.',
        src: '/src/assets/images/dish_desserts_tiramisu_1795705038110.jpg',
        alt: 'Chilled pistachio semifreddo drizzled with glossy dark chocolate',
      },
      {
        id: 'ds-vin-santo',
        title: 'Cantucci & Vin Santo',
        price: '$21',
        subtitle: '$21 · Almond biscotti & 1998 Tuscan dessert wine',
        description: 'Twice-baked toasted almond biscuits served beside a chilled glass of amber Chianti Classico Vin Santo.',
        src: '/src/assets/images/gallery_cellar_wine_1795705088204.jpg',
        alt: 'Crisp almond cantucci biscuits paired with amber Vin Santo',
      },
    ],
  },
  {
    id: 'drinks',
    label: 'Drinks',
    preset: 'wheel',
    note: 'Barrel-aged aperitivi, bitter alpine amari, and library bottles pulled from the vault.',
    items: [
      {
        id: 'dr-negroni',
        title: 'Negroni Invecchiato',
        price: '$20',
        subtitle: '$20 · Oak-aged gin, Campari & Carpano Antica',
        description: 'Rested 60 days in charred Piedmontese oak casks, poured over hand-carved crystal ice with flamed blood orange.',
        src: '/src/assets/images/dish_drinks_negroni_1795705034677.jpg',
        alt: 'Barrel-aged Negroni in cut crystal glass with flamed orange twist',
      },
      {
        id: 'dr-barolo',
        title: '2010 Barolo Cannubi DOCG',
        price: '$38',
        subtitle: '$38 / glass · Cellar pour from Marchesi di Barolo',
        description: 'Dried rose petal, tar, wild cherry, and velvety tannins decanted from our brick cellar.',
        src: '/src/assets/images/gallery_cellar_wine_1795705088204.jpg',
        alt: 'Vintage Barolo bottle resting in the candlelit brick wine vault',
      },
      {
        id: 'dr-spritz',
        title: 'Veneziano al Rabarbaro',
        price: '$18',
        subtitle: '$18 · Smoked rhubarb amaro & Franciacorta',
        description: 'Zucca Rabarbaro, dry Lombardy sparkling wine, rosemary sprig, and a whisper of green olive brine.',
        src: '/src/assets/images/dish_drinks_negroni_1795705034677.jpg',
        alt: 'Amber rhubarb aperitivo spritz served in stemmed crystal',
      },
      {
        id: 'dr-espresso',
        title: 'Espresso Brava',
        price: '$19',
        subtitle: '$19 · Vecchio Amaro del Capo & cold-brew crema',
        description: 'Double-pull Italian espresso shaken hard with Calabrian herb liqueur, Borghetti, and grated nutmeg.',
        src: '/src/assets/images/dish_desserts_tiramisu_1795705038110.jpg',
        alt: 'Rich espresso cocktail crowned with velvety crema',
      },
      {
        id: 'dr-brunello',
        title: '2009 Brunello Riserva',
        price: '$44',
        subtitle: '$44 / glass · Montalcino library Coravin pour',
        description: 'Fig preserve, cedar smoke, and dark plum depth from a warm Tuscan hillside vintage.',
        src: '/src/assets/images/gallery_cellar_wine_1795705088204.jpg',
        alt: 'Library Brunello di Montalcino bottle on aged oak racking',
      },
      {
        id: 'dr-vesper',
        title: 'Milano-Torino Sbagliato',
        price: '$19',
        subtitle: '$19 · Punt e Mes, Select Aperitivo & prosecco',
        description: 'Bitter Venetian aperitivo balanced by Piedmontese sweet vermouth and crisp Valdobbiadene bubbles.',
        src: '/src/assets/images/dish_drinks_negroni_1795705034677.jpg',
        alt: 'Ruby red aperitivo cocktail over clear ice with citrus peel',
      },
      {
        id: 'dr-amaro',
        title: 'Volo d’Amari',
        price: '$24',
        subtitle: '$24 · Three alpine & Sicilian digestifs',
        description: 'Curated post-dinner tasting flight of Braulio Riserva, Montenegro, and Sicilian Averna with candied orange.',
        src: '/src/assets/images/gallery_candle_table_1795705035714.jpg',
        alt: 'Three digestif glasses arranged on a candlelit walnut table',
      },
      {
        id: 'dr-zero',
        title: 'Chinotto & Bergamotto',
        price: '$13',
        subtitle: '$13 · Zero-proof bitter citrus tonic',
        description: 'Ligurian chinotto reduction, Calabrian bergamot juice, thyme blossom, and sparkling mineral water.',
        src: '/src/assets/images/dish_drinks_negroni_1795705034677.jpg',
        alt: 'Sparkling dark citrus chinotto mocktail with fresh thyme',
      },
    ],
  },
];

export const SIGNATURE_CARDS: SignatureCardItem[] = [
  {
    id: 'sig-bistecca',
    title: 'Bistecca alla Fiorentina',
    course: 'Wood Hearth · 36 oz',
    price: '$138',
    caption: '45-day dry-aged prime porterhouse seared over white oak embers and carved tableside.',
    image: '/cards/bistecca.jpg',
    alt: 'Collector card of wood-fired Bistecca alla Fiorentina on charred oak with rosemary',
    preset: 'gold',
  },
  {
    id: 'sig-truffle',
    title: 'Tajarin al Tartufo Bianco',
    course: 'Pasta Bench · 40-Yolk',
    price: '$62',
    caption: 'Hand-cut golden ribbons folded into cultured butter with freshly shaved Alba white truffle.',
    image: '/cards/truffle.jpg',
    alt: 'Collector card of Tajarin pasta nests crowned with shaved white truffle',
    preset: 'bursts',
  },
  {
    id: 'sig-branzino',
    title: 'Branzino al Forno',
    course: 'Dish of the Season · Hearth',
    price: '$48',
    caption: 'Whole roasted Mediterranean sea bass blistered with Meyer lemon, caper berries, and wild fennel.',
    image: '/cards/branzino.jpg',
    alt: 'Collector card of whole hearth-roasted Branzino sea bass on dark slate',
    preset: 'cosmos',
  },
];

export const GALLERY_MOMENTS = [
  {
    id: 'gal-1',
    url: '/src/assets/images/gallery_candle_table_1795705035714.jpg',
    title: 'Candlelit dining tables set with sourdough focaccia and brass candlesticks',
  },
  {
    id: 'gal-2',
    url: '/src/assets/images/gallery_cellar_wine_1795705088204.jpg',
    title: 'Brick subterranean wine cellar stocked with aged Barolo and Brunello vintages',
  },
  {
    id: 'gal-3',
    url: '/src/assets/images/hero_dining_hearth_1795705028664.jpg',
    title: 'Evening service beside the glowing wood-fired brick hearth',
  },
  {
    id: 'gal-4',
    url: '/src/assets/images/about_pasta_craft_1795705028451.jpg',
    title: 'Morning tagliolini bench with semolina flour and aged Parmigiano',
  },
  {
    id: 'gal-5',
    url: '/src/assets/images/dish_mains_ossobuco_1795705034523.jpg',
    title: 'Slow-braised Milanese ossobuco plated over saffron risotto',
  },
  {
    id: 'gal-6',
    url: '/src/assets/images/dish_drinks_negroni_1795705034677.jpg',
    title: 'Oak-aged Negroni finished with a flamed blood orange peel at the brass bar',
  },
  {
    id: 'gal-7',
    url: '/src/assets/images/dish_desserts_tiramisu_1795705038110.jpg',
    title: 'Tableside cocoa dusting over smoked glass tiramisu',
  },
  {
    id: 'gal-8',
    url: '/src/assets/images/dish_starters_burrata_1795705033069.jpg',
    title: 'Pugliese burrata with blistered figs and toasted pistachios',
  },
];

export const MARQUEE_INGREDIENTS = [
  'Alba White Truffle',
  '36-Month Parmigiano',
  'Tuscan Olive Oil',
  'White Oak Embers',
  'Stone-Milled Semolina',
  'Bronte Pistachio',
  'Modena Saba',
];
