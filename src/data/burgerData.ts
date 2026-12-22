import {
  BreadOption,
  BurgerSelection,
  ExtraMeatOption,
  MeatOption,
  PresetBurger,
  SauceOption,
  ToppingOption,
} from '../types/burger';

export const IMAGES = {
  hero: '/src/assets/images/hero_gosht_burger_1797943708242.jpg',
  brioche: '/src/assets/images/bread_brioche_bun_1797943707647.jpg',
  sesame: '/src/assets/images/bread_sesame_bun_1797943709473.jpg',
  beef: '/src/assets/images/meat_beef_patty_1797943709017.jpg',
  toppings: '/src/assets/images/toppings_fresh_spread_1797943708851.jpg',
  sauces: '/src/assets/images/sauces_gourmet_bowls_1797943708368.jpg',
} as const;

export const STEP_META = [
  { step: 1 as const, key: 'BREAD', shortTitle: 'Non', title: 'Non tanlash' },
  { step: 2 as const, key: 'MEAT', shortTitle: "Go'sht", title: "Go'sht tanlash" },
  { step: 3 as const, key: 'TOPPINGS', shortTitle: 'Qo‘shimcha', title: 'Sabzavot va pishloqlar' },
  { step: 4 as const, key: 'SAUCES', shortTitle: 'Souslar', title: 'Souslar' },
  { step: 5 as const, key: 'FINAL', shortTitle: 'Yakuniy', title: 'Tayyor burger' },
];

export const FREE_DELIVERY_THRESHOLD = 120000;
export const STANDARD_DELIVERY_FEE = 18000;

export const BREAD_OPTIONS: BreadOption[] = [
  {
    id: 'classic',
    name: 'Oddiy non',
    subtitle: 'Klassik yumshoq non',
    description: "Har kuni yangi pishiriladigan, yengil qovurilgan klassik yumshoq burger noni.",
    price: 8000,
    weightG: 75,
    kcal: 210,
    media: {
      src: IMAGES.brioche,
      position: '50% 62%',
      scale: 1.05,
      filter: 'saturate(0.76) brightness(1.06)',
    },
    topColor: '#D2924A',
    bottomColor: '#BC7E3A',
    crustHighlight: '#E6AF6B',
    seedStyle: 'none',
  },
  {
    id: 'sesame',
    name: 'Sedanali non',
    subtitle: 'Oq va qora sedana bilan',
    description: "Xushbo'y oq va qora sedana urug'lari sepilgan, qarsildoq qobiqli grill noni.",
    price: 10000,
    weightG: 80,
    kcal: 225,
    note: 'Mashhur tanlov',
    media: {
      src: IMAGES.sesame,
      position: '50% 58%',
      scale: 1.04,
    },
    topColor: '#C9843B',
    bottomColor: '#AE6D2B',
    crustHighlight: '#E1A45E',
    seedStyle: 'mixed',
  },
  {
    id: 'brioche',
    name: 'Briosh non',
    subtitle: 'Sariyog‘li oltin non',
    description: "Tabiiy sariyog' asosida tayyorlangan, yaltiroq, mayin va shirinroq ta'mli premium briosh.",
    price: 12000,
    weightG: 85,
    kcal: 255,
    note: 'Chef tavsiyasi',
    media: {
      src: IMAGES.brioche,
      position: '50% 55%',
      scale: 1.0,
    },
    topColor: '#D98E2B',
    bottomColor: '#BA721F',
    crustHighlight: '#F5BC5E',
    seedStyle: 'none',
  },
  {
    id: 'black-brioche',
    name: "Qora ko'mir non",
    subtitle: 'Faollashtirilgan ko‘mir bilan',
    description: "O'ziga xos qora tusdagi yumshoq briosh — tashqi ko'rinishi va ta'mi bilan ajralib turadi.",
    price: 14000,
    weightG: 85,
    kcal: 250,
    note: 'Cheklangan',
    media: {
      src: IMAGES.sesame,
      position: '50% 58%',
      scale: 1.05,
      filter: 'grayscale(0.92) contrast(1.28) brightness(0.68)',
    },
    topColor: '#252528',
    bottomColor: '#18181B',
    crustHighlight: '#47474D',
    seedStyle: 'white',
  },
];

export const MEAT_OPTIONS: MeatOption[] = [
  {
    id: 'beef-single',
    name: "Mol go'shti",
    subtitle: '140 g · Black Angus kotlet',
    description: "Ochiq olovda pishirilgan, sersuv va xushbo'y 100% tabiiy mol go'shti kotleti.",
    price: 28000,
    weightG: 140,
    kcal: 330,
    pattyCount: 1,
    proteinType: 'beef',
    note: 'Halol · Grillda',
    media: {
      src: IMAGES.beef,
      position: '50% 60%',
      scale: 1.06,
    },
    fallbackArt: 'beef',
    pattyColor: '#4E2A1A',
    searColor: '#24110A',
  },
  {
    id: 'chicken-crispy',
    name: "Tovuq go'shti",
    subtitle: '135 g · Qarsildoq file',
    description: "Ziravorlarda marinadlangan, oltinrang qarsildoq qobiqda qovurilgan yumshoq tovuq filesi.",
    price: 24000,
    weightG: 135,
    kcal: 290,
    pattyCount: 1,
    proteinType: 'chicken',
    note: 'Halol · Mayin',
    fallbackArt: 'chicken',
    pattyColor: '#D4943A',
    searColor: '#A06219',
  },
  {
    id: 'beef-double',
    name: "Ikki qavatli go'sht",
    subtitle: '2 × 130 g · Double Smash',
    description: "Ikki qavat yuqori haroratda qovurilgan mol go'shti — haqiqiy to'yimli GÖSHT klassikasi.",
    price: 46000,
    weightG: 260,
    kcal: 610,
    pattyCount: 2,
    proteinType: 'beef',
    note: 'Eng mashhur',
    media: {
      src: IMAGES.hero,
      position: '50% 50%',
      scale: 1.68,
    },
    fallbackArt: 'double',
    pattyColor: '#472315',
    searColor: '#1E0D07',
  },
];

export const EXTRA_MEAT_OPTIONS: ExtraMeatOption[] = [
  {
    id: 'extra-beef',
    name: "Qo'shimcha mol go'shti",
    subtitle: '+120 g grill kotlet',
    price: 22000,
    weightG: 120,
    kcal: 280,
    proteinType: 'beef',
    maxQty: 3,
    media: {
      src: IMAGES.beef,
      position: '50% 42%',
      scale: 1.32,
    },
    fallbackArt: 'extra-beef',
  },
  {
    id: 'extra-chicken',
    name: "Qo'shimcha tovuq filesi",
    subtitle: '+110 g qarsildoq file',
    price: 18000,
    weightG: 110,
    kcal: 235,
    proteinType: 'chicken',
    maxQty: 3,
    fallbackArt: 'extra-chicken',
  },
];

export const TOPPING_OPTIONS: ToppingOption[] = [
  {
    id: 'cheddar',
    name: 'Cheddar pishloq',
    category: 'cheese',
    description: "Kotlet ustida erib turadigan, boy qaymoqli ta'mga ega asl cheddar bo'lagi.",
    price: 6000,
    weightG: 25,
    kcal: 95,
    maxQty: 3,
    media: {
      src: IMAGES.toppings,
      position: '18% 92%',
      scale: 2.35,
    },
    visualType: 'cheddar',
  },
  {
    id: 'tomato',
    name: 'Pomidor',
    category: 'vegetable',
    description: "Pishgan, sersuv va yangi to'g'ralgan qizil pomidor halqalari.",
    price: 3000,
    weightG: 35,
    kcal: 8,
    maxQty: 2,
    media: {
      src: IMAGES.toppings,
      position: '18% 12%',
      scale: 2.35,
    },
    visualType: 'tomato',
  },
  {
    id: 'pickle',
    name: 'Tuzlangan bodring',
    category: 'vegetable',
    description: "Qarsildoq to'lqinsimon kesilgan, yengil nordon-sho'r bodring bo'laklari.",
    price: 3000,
    weightG: 25,
    kcal: 6,
    maxQty: 2,
    media: {
      src: IMAGES.toppings,
      position: '82% 14%',
      scale: 2.45,
    },
    visualType: 'pickle',
  },
  {
    id: 'lettuce',
    name: 'Aysberg salati',
    category: 'vegetable',
    description: "Burgerga yengillik va musaffo qarsillash beruvchi barra salat barglari.",
    price: 3000,
    weightG: 20,
    kcal: 5,
    maxQty: 2,
    media: {
      src: IMAGES.toppings,
      position: '19% 50%',
      scale: 2.25,
    },
    visualType: 'lettuce',
  },
  {
    id: 'onion',
    name: 'Qizil piyoz',
    category: 'vegetable',
    description: "Yupqa to'g'ralgan, xushbo'y va yengil shirin qizil piyoz halqalari.",
    price: 2500,
    weightG: 20,
    kcal: 10,
    maxQty: 2,
    media: {
      src: IMAGES.toppings,
      position: '84% 50%',
      scale: 2.4,
    },
    visualType: 'onion',
  },
  {
    id: 'jalapeno',
    name: 'Jalapeno qalampiri',
    category: 'extra',
    description: "Achchiq ta'm ixlosmandlari uchun marinadlangan yashil jalapeno bo'laklari.",
    price: 4000,
    weightG: 15,
    kcal: 5,
    maxQty: 2,
    media: {
      src: IMAGES.toppings,
      position: '83% 88%',
      scale: 2.45,
    },
    visualType: 'jalapeno',
  },
  {
    id: 'mozzarella',
    name: 'Dudlangan moxarella',
    category: 'cheese',
    description: "Yengil tutun isli, cho'ziluvchan va yumshoq moxarella pishloqi.",
    price: 7000,
    weightG: 28,
    kcal: 90,
    maxQty: 2,
    fallbackArt: 'mozzarella',
    visualType: 'mozzarella',
  },
  {
    id: 'caramel-onion',
    name: 'Karamellangan piyoz',
    category: 'extra',
    description: "Past olovda uzoq qovurilib, shirin-karamel tusiga kirgan mayin piyoz.",
    price: 5000,
    weightG: 30,
    kcal: 45,
    maxQty: 2,
    fallbackArt: 'caramel-onion',
    visualType: 'caramel-onion',
  },
  {
    id: 'mushroom',
    name: "Grill qo'ziqorin",
    category: 'extra',
    description: "Sariyog' va sarimsoqda grill qilingan xushbo'y shampinyon bo'laklari.",
    price: 6000,
    weightG: 35,
    kcal: 38,
    maxQty: 2,
    fallbackArt: 'mushroom',
    visualType: 'mushroom',
  },
  {
    id: 'bacon',
    name: 'Halol beef bekon',
    category: 'extra',
    description: "Qarsildoq qilib qovurilgan, dudlangan mol go'shti bekon bo'laklari.",
    price: 9000,
    weightG: 30,
    kcal: 110,
    maxQty: 2,
    fallbackArt: 'bacon',
    visualType: 'bacon',
  },
];

export const SAUCE_OPTIONS: SauceOption[] = [
  {
    id: 'ketchup',
    name: 'Ketchup',
    description: "Pishgan pomidor va yengil ziravorlardan tayyorlangan klassik ketchup.",
    flavorNote: 'Shirin · Klassik',
    price: 3000,
    weightG: 25,
    kcal: 28,
    color: '#B91C1C',
    highlightColor: '#EF4444',
    media: {
      src: IMAGES.sauces,
      position: '15% 18%',
      scale: 2.55,
    },
  },
  {
    id: 'mayo',
    name: 'Mayonez',
    description: "Mayin qaymoqli va yengil sarimsoq notali klassik burger mayonezi.",
    flavorNote: 'Qaymoqli · Mayin',
    price: 3000,
    weightG: 25,
    kcal: 95,
    color: '#F3EFE0',
    highlightColor: '#FFFFFF',
    media: {
      src: IMAGES.sauces,
      position: '38% 36%',
      scale: 2.55,
    },
  },
  {
    id: 'bbq',
    name: 'BBQ sous',
    description: "Tutunli va shirin-nordon amerika uslubidagi quyuq barbekyu sousi.",
    flavorNote: 'Tutunli · Quyuq',
    price: 4000,
    weightG: 25,
    kcal: 45,
    color: '#451A03',
    highlightColor: '#7C2D12',
    media: {
      src: IMAGES.sauces,
      position: '60% 58%',
      scale: 2.55,
    },
  },
  {
    id: 'cheese-sauce',
    name: 'Pishloqli sous',
    description: "Iliq eritilgan cheddar pishloqidan tayyorlangan oltinrang quyuq sous.",
    flavorNote: 'Boy · Pishloqli',
    price: 5000,
    weightG: 30,
    kcal: 110,
    color: '#EAB308',
    highlightColor: '#FDE047',
    media: {
      src: IMAGES.sauces,
      position: '85% 82%',
      scale: 2.45,
    },
  },
  {
    id: 'gosht-special',
    name: 'Maxsus GÖSHT sous',
    description: "Chefimizning sirli retsepti: dudlangan paprika, tuzlangan bodring va mayin krem uyg'unligi.",
    flavorNote: 'Firma sousi',
    price: 6000,
    weightG: 30,
    kcal: 88,
    color: '#D97706',
    highlightColor: '#FBBF24',
    fallbackArt: 'gosht-special',
  },
  {
    id: 'chili',
    name: 'Achchiq Chili sous',
    description: "Shirin qalampir va qizil chili uyg'unligidagi olovli, yorqin ta'mli sous.",
    flavorNote: 'Achchiq · Yorqin',
    price: 4000,
    weightG: 25,
    kcal: 35,
    color: '#DC2626',
    highlightColor: '#FB923C',
    fallbackArt: 'chili',
    isSpicy: true,
  },
  {
    id: 'ranch',
    name: 'Sarimsoqli Ranch',
    description: "Ko'katlar, qovurilgan sarimsoq va smetana asosidagi salqin va mayin sous.",
    flavorNote: "Ko'katli · Mayin",
    price: 4500,
    weightG: 25,
    kcal: 82,
    color: '#E7ECE2',
    highlightColor: '#FFFFFF',
    fallbackArt: 'ranch',
  },
];

export const DEFAULT_SELECTION: BurgerSelection = {
  breadId: 'brioche',
  meatId: 'beef-single',
  extraMeats: {},
  toppings: {
    cheddar: 1,
    tomato: 1,
    pickle: 1,
    lettuce: 1,
  },
  sauceIds: ['gosht-special'],
  customName: 'Mening GÖSHT Burgerim',
  note: '',
};

export const PRESET_BURGERS: PresetBurger[] = [
  {
    id: 'gosht-double-smash',
    name: 'Double Cheese Smash',
    tagline: 'Ikki qavat go‘sht · Briosh · Pishloqli sous',
    description: "Bizning eng mashhur retseptimiz: double smash kotlet, ikki hissa cheddar va firma sousi.",
    selection: {
      breadId: 'brioche',
      meatId: 'beef-double',
      extraMeats: {},
      toppings: {
        cheddar: 2,
        pickle: 1,
        onion: 1,
        lettuce: 1,
        tomato: 1,
      },
      sauceIds: ['gosht-special', 'cheese-sauce'],
    },
    media: {
      src: IMAGES.hero,
      position: '50% 50%',
      scale: 1.0,
    },
  },
  {
    id: 'smoky-bbq-beef',
    name: 'Smoky BBQ Beef',
    tagline: 'Sedanali non · Halol bekon · BBQ',
    description: "Tutunli BBQ, karamellangan piyoz va qarsildoq beef bekon bilan to'yimli grill burgeri.",
    selection: {
      breadId: 'sesame',
      meatId: 'beef-single',
      extraMeats: {},
      toppings: {
        cheddar: 1,
        bacon: 1,
        'caramel-onion': 1,
        pickle: 1,
      },
      sauceIds: ['bbq', 'mayo'],
    },
    media: {
      src: IMAGES.beef,
      position: '50% 52%',
      scale: 1.02,
    },
  },
  {
    id: 'black-chili-fire',
    name: 'Black Chili Fire',
    tagline: 'Qora non · Jalapeno · Chili sous',
    description: "Qora ko'mir briosh nonida achchiq jalapeno, dudlangan moxarella va olovli chili.",
    selection: {
      breadId: 'black-brioche',
      meatId: 'beef-double',
      extraMeats: {},
      toppings: {
        mozzarella: 1,
        jalapeno: 2,
        onion: 1,
        lettuce: 1,
      },
      sauceIds: ['chili', 'gosht-special'],
    },
    media: {
      src: IMAGES.sesame,
      position: '50% 55%',
      scale: 1.04,
      filter: 'grayscale(0.85) contrast(1.22) brightness(0.75)',
    },
  },
];

export function formatSom(amount: number): string {
  return `${amount.toLocaleString('uz-UZ').replace(/,/g, ' ')} so'm`;
}

export interface PriceBreakdownItem {
  id: string;
  group: string;
  name: string;
  qty: number;
  unitPrice: number;
  totalPrice: number;
  weightG: number;
  kcal: number;
  step: 1 | 2 | 3 | 4;
}

export function calculateBurgerStats(selection: BurgerSelection) {
  const items: PriceBreakdownItem[] = [];
  let total = 0;
  let weightG = 0;
  let kcal = 0;

  const bread = BREAD_OPTIONS.find((b) => b.id === selection.breadId) ?? BREAD_OPTIONS[0];
  items.push({
    id: `bread-${bread.id}`,
    group: 'Non',
    name: bread.name,
    qty: 1,
    unitPrice: bread.price,
    totalPrice: bread.price,
    weightG: bread.weightG,
    kcal: bread.kcal,
    step: 1,
  });
  total += bread.price;
  weightG += bread.weightG;
  kcal += bread.kcal;

  const meat = MEAT_OPTIONS.find((m) => m.id === selection.meatId) ?? MEAT_OPTIONS[0];
  items.push({
    id: `meat-${meat.id}`,
    group: "Go'sht",
    name: meat.name,
    qty: 1,
    unitPrice: meat.price,
    totalPrice: meat.price,
    weightG: meat.weightG,
    kcal: meat.kcal,
    step: 2,
  });
  total += meat.price;
  weightG += meat.weightG;
  kcal += meat.kcal;

  for (const extra of EXTRA_MEAT_OPTIONS) {
    const qty = selection.extraMeats[extra.id] || 0;
    if (qty > 0) {
      items.push({
        id: `extra-${extra.id}`,
        group: "Qo'shimcha go'sht",
        name: extra.name,
        qty,
        unitPrice: extra.price,
        totalPrice: extra.price * qty,
        weightG: extra.weightG * qty,
        kcal: extra.kcal * qty,
        step: 2,
      });
      total += extra.price * qty;
      weightG += extra.weightG * qty;
      kcal += extra.kcal * qty;
    }
  }

  for (const topping of TOPPING_OPTIONS) {
    const qty = selection.toppings[topping.id] || 0;
    if (qty > 0) {
      items.push({
        id: `topping-${topping.id}`,
        group: 'Sabzavot va pishloq',
        name: topping.name,
        qty,
        unitPrice: topping.price,
        totalPrice: topping.price * qty,
        weightG: topping.weightG * qty,
        kcal: topping.kcal * qty,
        step: 3,
      });
      total += topping.price * qty;
      weightG += topping.weightG * qty;
      kcal += topping.kcal * qty;
    }
  }

  for (const sauceId of selection.sauceIds) {
    const sauce = SAUCE_OPTIONS.find((s) => s.id === sauceId);
    if (sauce) {
      items.push({
        id: `sauce-${sauce.id}`,
        group: 'Sous',
        name: sauce.name,
        qty: 1,
        unitPrice: sauce.price,
        totalPrice: sauce.price,
        weightG: sauce.weightG,
        kcal: sauce.kcal,
        step: 4,
      });
      total += sauce.price;
      weightG += sauce.weightG;
      kcal += sauce.kcal;
    }
  }

  const ingredientCount = items.reduce((acc, it) => acc + it.qty, 0);

  return {
    bread,
    meat,
    items,
    total,
    weightG,
    kcal,
    ingredientCount,
  };
}
