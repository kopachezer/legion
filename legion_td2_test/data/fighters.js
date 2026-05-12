export const fighters = [
  {
    id: 1,
    name: 'Врата',
    image: 'images_fighters/vrata.jpg',
    attackType: 'Не атакует',
    armorType: 'Естественная',
    independence: false,
    hasParent: false,
    children: [2, 3]
  },
  {
    id: 2,
    name: 'Дебошир',
    image: 'images_fighters/Hellion.webp',
    attackType: 'Ударный',
    armorType: 'Естественная',
    independence: true,
    hasParent: true,
    children: null
  },
  {
    id: 3,
    name: 'Полуночник',
    image: 'images_fighters/Nightcrawler.webp',
    attackType: 'Магический',
    armorType: 'Естественная',
    independence: true,
    hasParent: true,
    children: null
  },
    {
    id: 4,
    name: 'Кошмар',
    image: 'images_fighters/Nightmare.webp',
    attackType: 'Пронзающий',
    armorType: 'Ловкая',
    independence: true,
    hasParent: false,
    children: null
  },
  {
    id: 5,
    name: 'Банановый бункер',
    image: 'images_fighters/BananaHaven.webp',
    attackType: 'Пронзающий',
    armorType: 'Укреплённая',
    independence: true,
    hasParent: false,
    children: null
  },
  {
    id: 6,
    name: 'Акула',
    image: 'images_fighters/akula.webp',
    attackType: 'Пронзающий',
    armorType: 'Укреплённая',
    independence: true,
    hasParent: false,
    children: null
  },
  {
    id: 7,
    name: 'Орхидея',
    image: 'images_fighters/Orchid.webp',
    attackType: 'Магический',
    armorType: 'Ловкая',
    independence: true,
    hasParent: false,
    children: null
  },
  {
    id: 8,
    name: 'Орудие Гатлинга',
    image: 'images_fighters/Gatling_Gun.webp',
    attackType: 'Пронзающий',
    armorType: 'Укреплённая',
    independence: true,
    hasParent: false,
    children: null
  },
  {
    id: 9,
    name: 'Гидра',
    image: 'images_fighters/Hydra.webp',
    attackType: 'Ударный',
    armorType: 'Естественная',
    independence: true,
    hasParent: false,
    children: null
  },
  {
    id: 10,
    name: 'Аид',
    image: 'images_fighters/Hades.webp',
    attackType: 'Магический',
    armorType: 'Мистическая',
    independence: true,
    hasParent: false,
    children: [11]
  },
  {
    id: 11,
    name: 'Дракон Аида',
    image: 'images_fighters/Thanatos_dragon.webp',
    attackType: 'Магический',
    armorType: 'Мистическая',
    independence: true,
    hasParent: true,
    children: null
  },
  {
    id: 12,
    name: 'Повелитель огня (феникс)',
    image: 'images_fighters/FireLord.webp',
    attackType: 'Магический',
    armorType: 'Ловкая',
    independence: true,
    hasParent: false,
    children: null
  },
  {
    id: 13,
    name: 'Берсерк',
    image: 'images_fighters/Fatalizer.webp',
    attackType: 'Пронзающий',
    armorType: 'Ловкая',
    independence: true,
    hasParent: false,
    children: null
  },
  {
    id: 14,
    name: 'Привратник',
    image: 'images_fighters/Gateguard.webp',
    attackType: 'Ударный',
    armorType: 'Укреплённая',
    independence: true,
    hasParent: false,
    children: [15]
  },
  {
    id: 15,
    name: 'Гончая хаоса',
    image: 'images_fighters/psina.webp',
    attackType: 'Ударный',
    armorType: 'Укреплённая',
    independence: true,
    hasParent: true,
    children: null
  }, 
  {
    id: 16,
    name: 'Властитель',
    image: 'images_fighters/HolyAvenger.webp',
    attackType: 'Ударный',
    armorType: 'Ловкая',
    independence: true,
    hasParent: false,
    children: null
  }, 
  {
    id: 17,
    name: 'Культист',
    image: 'images_fighters/kultist.jpg',
    attackType: 'Магический',
    armorType: 'Ловкая',
    independence: true,
    hasParent: false,
    children: [18]
  }, 
  {
    id: 18,
    name: 'Краблинг',
    image: 'images_fighters/crabling.png',
    attackType: 'Пронзающий',
    armorType: 'Укреплённая',
    independence: true,
    hasParent: true,
    children: null
  }
];