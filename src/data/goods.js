const imagesPath = process.env.PUBLIC_URL + '/images/';

const goods = [
  {
    id: 1,
    image: imagesPath + 'vyshyvanka.jpeg',
    name: 'Вишиванка',
    price: 2500,
  },
  {
    id: 2,
    image: imagesPath + 'magnet.jpeg',
    name: 'Магніт «Яремче»',
    price: 80,
  },
  {
    id: 3,
    image: imagesPath + 'honey.jpeg',
    name: 'Хвойний мед',
    price: 120,
  },
  {
    id: 4,
    image: imagesPath + 'bryndza.jpeg',
    name: 'Бринза',
    price: 350,
  },
  {
    id: 5,
    image: imagesPath + 'comb.jpeg',
    name: "Дерев'яний гребінець",
    price: 100,
  },
  {
    id: 6,
    image: imagesPath + 'soap.jpeg',
    name: 'Мило ручної роботи',
    price: 70,
  },
];

export default goods;
