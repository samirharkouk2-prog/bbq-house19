
import { MenuCategory } from './types';

export const IMAGES = [
  new URL('./images/475325988_18142037545374088_555850257214914016_n.jpg', import.meta.url).href,
  new URL('./images/475871232_18142037593374088_549509909906951779_n.jpg', import.meta.url).href,
  new URL('./images/479728333_18143223679374088_4541185687303633978_n.jpg', import.meta.url).href,
  new URL('./images/481848327_18144800071374088_4450905657815963087_n.jpg', import.meta.url).href,
  new URL('./images/488581677_18148521226374088_4182787097418499979_n.jpg', import.meta.url).href,
  new URL('./images/491211442_18149197699374088_1791071867969436275_n.jpg', import.meta.url).href,
  new URL('./images/491414994_18148912168374088_5549233324549835111_n.jpg', import.meta.url).href,
  new URL('./images/491415253_18149801353374088_3663757271095677616_n.jpg', import.meta.url).href,
  new URL('./images/491418139_18148957183374088_2893066532898674432_n.jpg', import.meta.url).href,
  new URL('./images/491512486_18149640559374088_2799577149318098249_n.jpg', import.meta.url).href,
  new URL('./images/495375854_18151018090374088_620414671094766579_n.jpg', import.meta.url).href,
  new URL('./images/523361391_18158885656374088_1171495519287915249_n.jpg', import.meta.url).href,
  new URL('./images/527496032_18159629443374088_3329657711235337019_n.jpg', import.meta.url).href,
  new URL('./images/540452832_18161739382374088_6188194474863535141_n.jpg', import.meta.url).href,
  new URL('./images/564195831_18167477401374088_3588245921277355222_n.jpg', import.meta.url).href,
  new URL('./images/580552030_18171271912374088_7151974504019112117_n.jpg', import.meta.url).href
];

export const MENU_DATA: MenuCategory[] = [
  {
    id: 'burgers',
    title: 'Burgers',
    items: [
      { name: 'Chicken', price: '350 DA', category: 'Burgers' },
      { name: 'Classic', price: '450 DA', category: 'Burgers' },
      { name: 'Normandy Poulet', price: '500 DA', category: 'Burgers' },
      { name: 'Normandy Viande', price: '550 DA', category: 'Burgers' },
      { name: 'Sauvage Poulet', price: '500 DA', category: 'Burgers' },
      { name: 'Sauvage Viande', price: '550 DA', category: 'Burgers' },
      { name: 'Mixed', price: '550 DA', category: 'Burgers' },
      { name: 'Happy Belly Chicken', price: '550 DA', category: 'Burgers' },
      { name: 'Happy Belly Viande', price: '650 DA', category: 'Burgers' },
      { name: 'Special One Chicken', price: '550 DA', category: 'Burgers' },
      { name: 'Special One Viande', price: '600 DA', category: 'Burgers' },
      { name: 'Carnivor', price: '650 DA', category: 'Burgers' },
      { name: 'BBQ Burger', price: '850 DA', category: 'Burgers' },
    ]
  },
  {
    id: 'plats',
    title: 'Plats Principaux',
    items: [
      { name: 'Escalope grillée', price: '800 DA', category: 'Plats' },
      { name: 'Escalope à l’anglaise', price: '900 DA', category: 'Plats' },
      { name: 'Escalope à la crème', price: '1000 DA', category: 'Plats' },
      { name: 'Entre côte grillée', price: '1300 DA', category: 'Plats' },
      { name: 'Rumsteck grillé', price: '1500 DA', category: 'Plats' },
      { name: 'Rumsteck à la crème', price: '1700 DA', category: 'Plats' },
      { name: 'Filet grillé', price: '1800 DA', category: 'Plats' },
      { name: 'Filet à la crème', price: '2000 DA', category: 'Plats' },
      { name: 'BBQ Mix', price: '2500 DA', category: 'Plats' },
    ]
  },
  {
    id: 'pizza-rouge',
    title: 'Pizza Sauce Rouge',
    items: [
      { name: 'Margarita', price: '350 DA', category: 'Pizza' },
      { name: 'Végétarienne', price: '450 DA', category: 'Pizza' },
      { name: 'Poulet', price: '500 DA', category: 'Pizza' },
      { name: 'Merguez', price: '550 DA', category: 'Pizza' },
      { name: 'Buffalo', price: '600 DA', category: 'Pizza' },
      { name: 'Poulet fumé', price: '600 DA', category: 'Pizza' },
      { name: '3 Fromages', price: '600 DA', category: 'Pizza' },
      { name: 'Mix', price: '600 DA', category: 'Pizza' },
      { name: 'Thon', price: '700 DA', category: 'Pizza' },
      { name: 'Crevette', price: '950 DA', category: 'Pizza' },
    ]
  },
  {
    id: 'pizza-maison',
    title: 'Pizza Maison',
    items: [
      { name: 'Chef', price: '900 DA', category: 'Pizza Maison' },
      { name: 'Italienne', price: '900 DA', category: 'Pizza Maison' },
      { name: 'Carnivor', price: '1200 DA', category: 'Pizza Maison' },
      { name: 'BBQ', price: '1400 DA', category: 'Pizza Maison' },
    ]
  },
  {
    id: 'pasta',
    title: 'Pasta',
    items: [
      { name: 'Bolognaise', price: '600 DA', category: 'Pasta' },
      { name: 'Carbonara', price: '800 DA', category: 'Pasta' },
      { name: 'Italienne', price: '900 DA', category: 'Pasta' },
      { name: 'Crevette', price: '1100 DA', category: 'Pasta' },
      { name: 'BBQ', price: '1300 DA', category: 'Pasta' },
    ]
  },
  {
    id: 'tacos',
    title: 'Tacos & Sandwichs',
    items: [
      { name: 'Poulet Tacos', price: '400 DA', category: 'Tacos' },
      { name: 'Viande Tacos', price: '500 DA', category: 'Tacos' },
      { name: 'Mix Tacos', price: '550 DA', category: 'Tacos' },
      { name: 'BBQ Tacos', price: '700 DA', category: 'Tacos' },
      { name: 'Poulet Sandwich', price: '350 DA', category: 'Sandwich' },
      { name: 'Merguez Sandwich', price: '450 DA', category: 'Sandwich' },
      { name: 'Viande Sandwich', price: '550 DA', category: 'Sandwich' },
    ]
  },
  {
    id: 'desserts',
    title: 'Desserts & Jus',
    items: [
      { name: 'Crème brûlée', price: '200 DA', category: 'Dessert' },
      { name: 'Tiramisu', price: '250 DA', category: 'Dessert' },
      { name: 'Mousse au chocolat', price: '300 DA', category: 'Dessert' },
      { name: 'Cheesecake', price: '450 DA', category: 'Dessert' },
      { name: 'Jus pressé', price: '250 DA', category: 'Drinks' },
      { name: 'Mojito bleu', price: '550 DA', category: 'Drinks' },
      { name: 'Piña colada', price: '650 DA', category: 'Drinks' },
    ]
  }
];
