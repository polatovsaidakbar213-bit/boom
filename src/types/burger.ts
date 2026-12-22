export type BuilderStep = 1 | 2 | 3 | 4 | 5;

export interface MediaCrop {
  src: string;
  position: string;
  scale?: number;
  filter?: string;
}

export interface BreadOption {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  price: number;
  weightG: number;
  kcal: number;
  note?: string;
  media: MediaCrop;
  topColor: string;
  bottomColor: string;
  crustHighlight: string;
  seedStyle?: 'none' | 'white' | 'mixed' | 'dark';
}

export interface MeatOption {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  price: number;
  weightG: number;
  kcal: number;
  pattyCount: number;
  proteinType: 'beef' | 'chicken';
  note?: string;
  media?: MediaCrop;
  fallbackArt: 'beef' | 'chicken' | 'double' | 'extra-beef' | 'extra-chicken';
  pattyColor: string;
  searColor: string;
}

export interface ExtraMeatOption {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  weightG: number;
  kcal: number;
  proteinType: 'beef' | 'chicken';
  maxQty: number;
  media?: MediaCrop;
  fallbackArt: 'extra-beef' | 'extra-chicken';
}

export interface ToppingOption {
  id: string;
  name: string;
  category: 'vegetable' | 'cheese' | 'extra';
  description: string;
  price: number;
  weightG: number;
  kcal: number;
  maxQty: number;
  media?: MediaCrop;
  fallbackArt?: 'caramel-onion' | 'mushroom' | 'mozzarella' | 'bacon';
  visualType:
    | 'tomato'
    | 'pickle'
    | 'lettuce'
    | 'onion'
    | 'cheddar'
    | 'jalapeno'
    | 'caramel-onion'
    | 'mushroom'
    | 'mozzarella'
    | 'bacon';
}

export interface SauceOption {
  id: string;
  name: string;
  description: string;
  flavorNote: string;
  price: number;
  weightG: number;
  kcal: number;
  color: string;
  highlightColor: string;
  media?: MediaCrop;
  fallbackArt?: 'gosht-special' | 'chili' | 'ranch';
  isSpicy?: boolean;
}

export interface BurgerSelection {
  breadId: string;
  meatId: string;
  extraMeats: Record<string, number>;
  toppings: Record<string, number>;
  sauceIds: string[];
  customName: string;
  note: string;
}

export interface PresetBurger {
  id: string;
  name: string;
  tagline: string;
  description: string;
  selection: Omit<BurgerSelection, 'customName' | 'note'>;
  media: MediaCrop;
}

export interface CartItem {
  id: string;
  selection: BurgerSelection;
  quantity: number;
  unitPrice: number;
  unitWeightG: number;
  unitKcal: number;
  createdAt: number;
}

export interface OrderRecord {
  orderNumber: string;
  createdAt: number;
  customerName: string;
  phone: string;
  deliveryType: 'delivery' | 'pickup';
  address: string;
  paymentMethod: 'cash' | 'click' | 'payme';
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
}
