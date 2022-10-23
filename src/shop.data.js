const SHOP_DATA = [
  {
    id: 1,
    title: 'Gree',
    routeName: 'gree',
    items: [
      {
        id: 1,
        name: 'Gree Fairy 9',
        desc: 'Инверторен климатик с 5г. гаранция.  Енергиен клас на отопление А+ и А++ на охлаждане.  Цената включва стандартен монтаж.',
        imageUrl: 'https://firebasestorage.googleapis.com/v0/b/e-commerce-app-69feb.appspot.com/o/Gree-GWH-Fairy-snimka-3.jpg?alt=media&token=26e99353-01d0-44b0-90a8-a64a71eccbc9',
        price: 1518
      },
      {
        id: 2,
        name: 'Gree Fairy 12',
        desc: 'Инверторен климатик с 5г. гаранция.  Енергиен клас на отопление А+ и А++ на охлаждане.  Цената включва стандартен монтаж.',
        imageUrl: 'https://firebasestorage.googleapis.com/v0/b/e-commerce-app-69feb.appspot.com/o/Gree-GWH-Fairy-snimka-3.jpg?alt=media&token=26e99353-01d0-44b0-90a8-a64a71eccbc9',
        price: 1596
      },
      {
        id: 3,
        name: 'Gree Fairy 18',
        desc: 'Инверторен климатик с 5г. гаранция.  Енергиен клас на отопление А+ и А++ на охлаждане.  Цената включва стандартен монтаж.',
        imageUrl: 'https://firebasestorage.googleapis.com/v0/b/e-commerce-app-69feb.appspot.com/o/Gree-GWH-Fairy-snimka-3.jpg?alt=media&token=26e99353-01d0-44b0-90a8-a64a71eccbc9',
        price: "По запитване"
      },
      {
        id: 4,
        name: 'Gree Fairy 24',
        desc: 'Инверторен климатик с 5г. гаранция.  Енергиен клас на отопление А+ и А++ на охлаждане.  Цената включва стандартен монтаж.',
        imageUrl: 'https://firebasestorage.googleapis.com/v0/b/e-commerce-app-69feb.appspot.com/o/Gree-GWH-Fairy-snimka-3.jpg?alt=media&token=26e99353-01d0-44b0-90a8-a64a71eccbc9',
        price: "По запитване"
      },
      {
        id: 5,
        name: 'Gree Amber 9',
        desc: 'Инверторен климатик с 5г. гаранция.  Енергиен клас на отопление А+ и А++ на охлаждане.  Цената включва стандартен монтаж.',
        imageUrl: 'https://firebasestorage.googleapis.com/v0/b/e-commerce-app-69feb.appspot.com/o/gree-amber.png?alt=media&token=37a497bd-015f-4b96-9135-80ecf9907346',
        price: 2290
      },
      {
        id: 6,
        name: 'Gree Amber 12',
        desc: 'Инверторен климатик с 5г. гаранция.  Енергиен клас на отопление А+ и А++ на охлаждане.  Цената включва стандартен монтаж.',
        imageUrl: 'https://firebasestorage.googleapis.com/v0/b/e-commerce-app-69feb.appspot.com/o/gree-amber.png?alt=media&token=37a497bd-015f-4b96-9135-80ecf9907346',
        price: 2380
      },
      {
        id: 7,
        name: 'Gree Amber 18',
        desc: 'Инверторен климатик с 5г. гаранция.  Енергиен клас на отопление А+ и А++ на охлаждане.  Цената включва стандартен монтаж.',
        imageUrl: 'https://firebasestorage.googleapis.com/v0/b/e-commerce-app-69feb.appspot.com/o/gree-amber.png?alt=media&token=37a497bd-015f-4b96-9135-80ecf9907346',
        price: "По запитване"
      },
      {
        id: 8,
        name: 'Gree Amber 24',
        desc: 'Инверторен климатик с 5г. гаранция.  Енергиен клас на отопление А+ и А++ на охлаждане.  Цената включва стандартен монтаж.',
        imageUrl: 'https://firebasestorage.googleapis.com/v0/b/e-commerce-app-69feb.appspot.com/o/gree-amber.png?alt=media&token=37a497bd-015f-4b96-9135-80ecf9907346',
        price: "По запитване"
      },
      {
        id: 9,
        name: 'Gree Soyal 9',
        desc: 'Инверторен климатик с 5г. гаранция.  Енергиен клас на отопление А+ и А++ на охлаждане.  Цената включва стандартен монтаж.',
        imageUrl: 'https://firebasestorage.googleapis.com/v0/b/e-commerce-app-69feb.appspot.com/o/gree-soyal.png?alt=media&token=84931184-e859-44a3-ab2d-53c7f2f6225d',
        price: 2385
      },
      {
        id: 10,
        name: 'Gree Soyal 12',
        desc: 'Инверторен климатик с 5г. гаранция.  Енергиен клас на отопление А+ и А++ на охлаждане.  Цената включва стандартен монтаж.',
        imageUrl: 'https://firebasestorage.googleapis.com/v0/b/e-commerce-app-69feb.appspot.com/o/gree-soyal.png?alt=media&token=84931184-e859-44a3-ab2d-53c7f2f6225d',
        price: 2430
      },
      {
        id: 11,
        name: 'Gree Soyal 18',
        desc: 'Инверторен климатик с 5г. гаранция.  Енергиен клас на отопление А+ и А++ на охлаждане.  Цената включва стандартен монтаж.',
        imageUrl: 'https://firebasestorage.googleapis.com/v0/b/e-commerce-app-69feb.appspot.com/o/gree-soyal.png?alt=media&token=84931184-e859-44a3-ab2d-53c7f2f6225d',
        price: "По запитване"
      },
      {
        id: 12,
        name: 'Gree Pular 9',
        desc: 'Инверторен климатик с 5г. гаранция.  Енергиен клас на отопление А+ и А++ на охлаждане.  Цената включва стандартен монтаж.',
        imageUrl: 'https://firebasestorage.googleapis.com/v0/b/e-commerce-app-69feb.appspot.com/o/gree-pular.png?alt=media&token=9eafa402-9c12-4114-a222-b065af36782b',
        price: 1316
      },
      {
        id: 13,
        name: 'Gree Pular 12',
        desc: 'Инверторен климатик с 5г. гаранция.  Енергиен клас на отопление А+ и А++ на охлаждане.  Цената включва стандартен монтаж.',
        imageUrl: 'https://firebasestorage.googleapis.com/v0/b/e-commerce-app-69feb.appspot.com/o/gree-pular.png?alt=media&token=9eafa402-9c12-4114-a222-b065af36782b',
        price: 1399
      },
      {
        id: 14,
        name: 'Gree Pular 18',
        desc: 'Инверторен климатик с 5г. гаранция.  Енергиен клас на отопление А+ и А++ на охлаждане.  Цената включва стандартен монтаж.',
        imageUrl: 'https://firebasestorage.googleapis.com/v0/b/e-commerce-app-69feb.appspot.com/o/gree-pular.png?alt=media&token=9eafa402-9c12-4114-a222-b065af36782b',
        price: "По запитване"
      },
      {
        id: 15,
        name: 'Gree Pular 24',
        desc: 'Инверторен климатик с 5г. гаранция.  Енергиен клас на отопление А+ и А++ на охлаждане.  Цената включва стандартен монтаж.',
        imageUrl: 'https://firebasestorage.googleapis.com/v0/b/e-commerce-app-69feb.appspot.com/o/gree-pular.png?alt=media&token=9eafa402-9c12-4114-a222-b065af36782b',
        price: "По запитване"
      },
    ],
  },
  {
    id: 2,
    title: 'Crystal',
    routeName: 'crystal',
    items: [
      {
        id: 1,
        name: 'Crystal 9S-2A',
        desc: 'Инверторен климатик с 3г. гаранция. Енергиен клас на отопление А+ и А++ на охлаждане. Цената включва стандартен монтаж.',
        imageUrl: 'https://firebasestorage.googleapis.com/v0/b/e-commerce-app-69feb.appspot.com/o/crystal.png?alt=media&token=96da2aac-5b12-4c83-a6b8-7f9b48a7a541',
        price: 1250
      },
      {
        id: 2,
        name: 'Crystal 9S-12A',
        desc: 'Инверторен климатик с 3г. гаранция. Енергиен клас на отопление А+ и А++ на охлаждане. Цената включва стандартен монтаж.',
        imageUrl: 'https://firebasestorage.googleapis.com/v0/b/e-commerce-app-69feb.appspot.com/o/crystal.png?alt=media&token=96da2aac-5b12-4c83-a6b8-7f9b48a7a541',
        price: 1450
      },
      {
        id: 3,
        name: 'Crystal 9S-18A',
        desc: 'Инверторен климатик с 3г. гаранция. Енергиен клас на отопление А+ и А++ на охлаждане. Цената включва стандартен монтаж.',
        imageUrl: 'https://firebasestorage.googleapis.com/v0/b/e-commerce-app-69feb.appspot.com/o/crystal.png?alt=media&token=96da2aac-5b12-4c83-a6b8-7f9b48a7a541',
        price: 2090
      }
    ]
  },
  {
    id: 3,
    title: 'Crystal',
    routeName: 'crystal-console',
    items: [
      {
        id: 1,
        name: 'Crystal CCI-09H-UR4',
        desc: 'Инверторен климатик с 3г. гаранция. Енергиен клас на отопление А+ и А++ на охлаждане. Цената включва стандартен монтаж.',
        imageUrl: 'https://firebasestorage.googleapis.com/v0/b/e-commerce-app-69feb.appspot.com/o/konzol.png?alt=media&token=94149760-bb79-4202-8bdd-aa9e41499a0a',
        price: 1950
      },
      {
        id: 2,
        name: 'Crystal CCI-12H-UR4',
        desc: 'Инверторен климатик с 3г. гаранция. Енергиен клас на отопление А+ и А++ на охлаждане. Цената включва стандартен монтаж.',
        imageUrl: 'https://firebasestorage.googleapis.com/v0/b/e-commerce-app-69feb.appspot.com/o/konzol.png?alt=media&token=94149760-bb79-4202-8bdd-aa9e41499a0a',
        price: 2110
      },
      {
        id: 3,
        name: 'Crystal CCI-18H-UR4',
        desc: 'Инверторен климатик с 3г. гаранция. Енергиен клас на отопление А+ и А++ на охлаждане. Цената включва стандартен монтаж.',
        imageUrl: 'https://firebasestorage.googleapis.com/v0/b/e-commerce-app-69feb.appspot.com/o/konzol.png?alt=media&token=94149760-bb79-4202-8bdd-aa9e41499a0a',
        price: 2590
      }
    ]
  },
  {
    id: 4,
    title: 'Williams',
    routeName: 'williams',
    items: [
      {
        id: 1,
        name: 'Williams Aurora WSAM-09HRF8N/WOB30-09HF8N',
        desc: 'Инверторен климатик. Енергиен клас на отопление А+ и А++ на охлаждане. Стандартен монтаж + 260лв.',
        imageUrl: 'https://firebasestorage.googleapis.com/v0/b/e-commerce-app-69feb.appspot.com/o/invertoren-klimatik-stenen-williams-aurora-n-wsam-18hrf8nwob30-18hf8n.png?alt=media&token=e04c11ec-df06-4f74-9c21-2df4898f5012',
        price: 1199
      },
      {
        id: 2,
        name: 'Williams Aurora WSAM-12HRF8N/WOB30-12HF8N',
        desc: 'Инверторен климатик. Енергиен клас на отопление А+ и А++ на охлаждане. Стандартен монтаж + 260лв.',
        imageUrl: 'https://firebasestorage.googleapis.com/v0/b/e-commerce-app-69feb.appspot.com/o/invertoren-klimatik-stenen-williams-aurora-n-wsam-18hrf8nwob30-18hf8n.png?alt=media&token=e04c11ec-df06-4f74-9c21-2df4898f5012',
        price: 1299
      },
      {
        id: 3,
        name: 'Williams Aurora WSAM-18HRF8N/WOB30-18HF8N',
        desc: 'Инверторен климатик. Енергиен клас на отопление А+ и А++ на охлаждане. Стандартен монтаж + 290лв.',
        imageUrl: 'https://firebasestorage.googleapis.com/v0/b/e-commerce-app-69feb.appspot.com/o/invertoren-klimatik-stenen-williams-aurora-n-wsam-18hrf8nwob30-18hf8n.png?alt=media&token=e04c11ec-df06-4f74-9c21-2df4898f5012',
        price: 1849
      },
      {
        id: 4,
        name: 'Williams Aurora WSAM-24HRF8N/WOB30-24HF8N',
        desc: 'Инверторен климатик. Енергиен клас на отопление А+ и А++ на охлаждане. Стандартен монтаж + 320лв.',
        imageUrl: 'https://firebasestorage.googleapis.com/v0/b/e-commerce-app-69feb.appspot.com/o/invertoren-klimatik-stenen-williams-aurora-n-wsam-18hrf8nwob30-18hf8n.png?alt=media&token=e04c11ec-df06-4f74-9c21-2df4898f5012',
        price: 2249
      },
    ]
  },
  {
    id: 5,
    title: 'Maintanance',
    routeName: 'maintanance',
    items: [
      {
        id: 0,
        name: 'До 14 000 BTU Годишна профилактика',
        desc: 'Преглед и почистване на вътрешно тяло на климатик. Преглед на външно тяло. Проверка на работните параметри. Почистване на филтърна секция. Проверка на електрически връзки. Преглед и почистване на дренажна система. Допълнително почистване на турбина (+20 лв.).',
        imageUrl: 'https://firebasestorage.googleapis.com/v0/b/e-commerce-app-69feb.appspot.com/o/maintanace-airco.jpg?alt=media&token=6ef2ccd6-8518-4835-b5c0-fc485ef50669',
        price: 50
      },
      {
        id: 1,
        name: '15 - 24 000 BTU Годишна профилактика',
        desc: 'Преглед и почистване на вътрешно тяло на климатик. Преглед на външно тяло. Проверка на работните параметри. Почистване на филтърна секция. Проверка на електрически връзки. Преглед и почистване на дренажна система. Допълнително почистване на турбина (+20 лв.).',
        imageUrl: 'https://firebasestorage.googleapis.com/v0/b/e-commerce-app-69feb.appspot.com/o/maintanace-airco.jpg?alt=media&token=6ef2ccd6-8518-4835-b5c0-fc485ef50669',
        price: 60
      },
      {
        id: 2,
        name: 'Над 24 000 BTU Годишна профилактика',
        desc: 'Преглед и почистване на вътрешно тяло на климатик. Преглед на външно тяло. Проверка на работните параметри. Почистване на филтърна секция. Проверка на електрически връзки. Преглед и почистване на дренажна система. Допълнително почистване на турбина (+20 лв.).',
        imageUrl: 'https://firebasestorage.googleapis.com/v0/b/e-commerce-app-69feb.appspot.com/o/maintanace-airco.jpg?alt=media&token=6ef2ccd6-8518-4835-b5c0-fc485ef50669',
        price: 70
      },
    ]
  },
  {
    id: 5,
    title: 'Mens',
    routeName: 'mens',
    items: [
      {
        id: 30,
        name: 'Camo Down Vest',
        imageUrl: 'https://i.ibb.co/xJS0T3Y/camo-vest.png',
        price: 325
      },
      {
        id: 31,
        name: 'Floral T-shirt',
        imageUrl: 'https://i.ibb.co/qMQ75QZ/floral-shirt.png',
        price: 20
      },
      {
        id: 32,
        name: 'Black & White Longsleeve',
        imageUrl: 'https://i.ibb.co/55z32tw/long-sleeve.png',
        price: 25
      },
      {
        id: 33,
        name: 'Pink T-shirt',
        imageUrl: 'https://i.ibb.co/RvwnBL8/pink-shirt.png',
        price: 25
      },
      {
        id: 34,
        name: 'Jean Long Sleeve',
        imageUrl: 'https://i.ibb.co/VpW4x5t/roll-up-jean-shirt.png',
        price: 40
      },
      {
        id: 35,
        name: 'Burgundy T-shirt',
        imageUrl: 'https://i.ibb.co/mh3VM1f/polka-dot-shirt.png',
        price: 25
      }
    ]
  }
];

export default SHOP_DATA;
