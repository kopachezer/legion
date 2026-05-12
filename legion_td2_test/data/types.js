// Типы атаки и брони
export const DAMAGE_TYPES = [
  { type: 'Ударный', image: 'images_attack_types/Impact.webp' },
  { type: 'Пронзающий', image: 'images_attack_types/Pierce.webp' },
  { type: 'Магический', image: 'images_attack_types/Magic.webp' },
  { type: 'Чистый', image: 'images_attack_types/Pure.webp' },
  { type: 'Не атакует', image: 'images_attack_types/noAttack.png' },
];
export const ARMOR_TYPES = [
  { type: 'Ловкая', image: 'images_armor_types/Swift.webp' },
  { type: 'Естественная', image: 'images_armor_types/Natural.webp' },
  { type: 'Укреплённая', image: 'images_armor_types/Fortified.webp' },
  { type: 'Мистическая', image: 'images_armor_types/Arcane.webp' },
  { type: 'Нематериальная', image: 'images_armor_types/Immaterial.webp' },
];

// Генерация базовой матрицы
const effectiveness = {};
for (const dmg of DAMAGE_TYPES) {
  effectiveness[dmg.type] = {};
  for (const arm of ARMOR_TYPES) {
    effectiveness[dmg.type][arm.type] = 0;
  }
}

// Заполняем осмысленными значениями (только отличия от нуля)
effectiveness["Ударный"]["Ловкая"] = -20;
effectiveness["Ударный"]["Естественная"] = -10;
effectiveness["Ударный"]["Укреплённая"] = 15;
effectiveness["Ударный"]["Мистическая"] = 15;

effectiveness["Пронзающий"]["Ловкая"] = 20;
effectiveness["Пронзающий"]["Естественная"] = -15;
effectiveness["Пронзающий"]["Укреплённая"] = -20;
effectiveness["Пронзающий"]["Мистическая"] = 15;

effectiveness["Магический"]["Естественная"] = 25;
effectiveness["Магический"]["Укреплённая"] = 5;
effectiveness["Магический"]["Мистическая"] = -25;
// 'Чистый' уже весь 0 – ничего не меняем

export { effectiveness };
