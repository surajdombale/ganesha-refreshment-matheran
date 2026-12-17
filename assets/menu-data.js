// Menu shared by index.html and menu.html.
// Transcribed from the cafe's own menu cards (Google Maps photos). Prices in rupees; 'a / b' = two sizes/options.
const img = (id, w = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`; // free Unsplash photos, placeholders

/* ---------- Menu: transcribed from the cafe's own menu cards (Google Maps photos) ---------- */
const TABS = {
  breakfast: {
    title: 'All-Day Snacks & Breakfast',
    blurb: 'No booking needed: walk in from 9 AM for eggs, parathas, pancakes, Maggi and something hot or cold to drink.',
    photo: { src: img('1525351484163-7529414344d8'), alt: 'A fried egg on toast with herbs' },
    wa: "Hi! I'd like to order from your All-Day Breakfast menu: ",
    picks: [
      { name: 'Spanish Omelette', price: '200', desc: 'Fluffy omelette loaded with vegetables', tag: 'House pick' },
      { name: 'Akuri (Parsi Bhurjee)', price: '180', desc: 'Soft, spiced Parsi-style scrambled eggs' },
      { name: 'Cheese Aloo Paratha', price: '180', desc: 'Stuffed potato paratha with melting cheese' },
      { name: 'Chocolate French Toast', price: '160', desc: 'Thick bread, golden and sweet' },
      { name: 'Chocolate Pancake', price: '250', desc: 'A stack for the sweet tooth' },
      { name: 'Coffee', price: '50', desc: 'Hot coffee, or Cold Coffee for ₹100' },
    ],
    full: [
      ['Hot & Cold', [['Tea',30],['Coffee',50],['Milk',50],['Cold Coffee',100],['Hot Chocolate',100],['Lemon Tea',50],['Chocolate Coffee',100],['Chaas',30]]],
      ['Eggs', [['Sunny Side Up',100],['Cheese Sunny Side Up',120],['Masala Omelette',120],['Cheese Omelette',150],['Spanish Omelette',200],['Omelette Spinach & Mushroom',250],['Western Omelette',280],['Bhurjee Pav',120],['Cheese Bhurjee Pav',160],['Akuri (Parsi Bhurjee)',180],['Scrambled with Toast',180],['Cheese Scrambled with Toast',200],['Egg White Omelette',150]]],
      ['Breads', [['Bread Butter',60],['Toast Bread Butter',80],['Jam Bread',60],['Plain Cheese Sandwich',80],['Cheese Toast Bread',100],['Veg Sandwich',80],['Cheese Veg Sandwich',120],['Veg Toast',100],['Cheese Veg Toast',120],['Chocolate Sandwich',120],['Cheese Chocolate Sandwich',150],['French Toast',150],['Cheese French Toast',180],['Chocolate French Toast',160],['Cheese Chocolate French Toast',200],['Spinach Mushroom Toast',200],['Cheese Spinach Mushroom Toast',230]]],
      ['Parathas', [['Aloo Paratha (2)',150],['Cheese Aloo Paratha',180],['Cheese Onion Paratha',180],['Paneer Paratha',160],['Cheese Paneer Paratha',200],['Egg Paratha',150],['Cheese Egg Paratha',180]]],
      ['Maggi', [['Plain Maggi',50],['Masala Maggi',80],['Plain Cheese Maggi',100],['Cheese Masala Maggi',120],['Omelette Maggi',100],['Cheese Omelette Maggi',130],['Schezwan Maggi',100],['Cheese Schezwan Maggi',120]]],
      ['Pancakes', [['Pancake with Honey',180],['Pancake with Caramel',250],['Chocolate Pancake',250],['Banana Pancake',250]]],
      ['Smoothies', [['Chocolate',120],['Mango',120],['Pineapple',120],['Strawberry',120],['Blueberry',120]]],
      ['Coolers', [['Lemon Juice',40],['Kokam Juice',50],['Kokam Mojito',100],['Fresh Lime Soda',60],['Mint Lime Fizz',60],['Sprite Mojito',80]]],
    ],
  },
  mains: {
    title: 'Signature Mains',
    note: 'Pre-order recommended: message us a few hours or a day ahead so we can cook it fresh.',
    blurb: 'Parsi and Goan home cooking for lunch and dinner, plus thalis, biryani by the kilo and simple veg curries.',
    photo: { src: img('1585937421612-70a008356fbe'), alt: 'Pots of Indian curry with rice' },
    wa: "Hi! I'd like to pre-order lunch/dinner: ",
    picks: [
      { name: 'Chicken / Mutton Dhansak', price: '500 / 600', desc: 'The Parsi classic: meat simmered in lentils and vegetables', tag: 'Pre-order' },
      { name: 'White Pepper Chicken Brun', price: '450', desc: 'Peppery chicken with crusty brun pav', tag: 'Pre-order' },
      { name: 'Chicken / Mutton Pulav with Dal', price: '400 / 500', desc: 'Fragrant Parsi pulav served with dal' },
      { name: 'Salli Boti with Brun Pav', price: '500', desc: 'Sweet-sour mutton topped with crisp potato straws' },
      { name: 'Chicken Xacuti', price: '400', desc: 'Goan roasted-coconut curry' },
      { name: 'Chicken Cutlets (6 pcs)', price: '380', desc: 'Crumbed Parsi-style cutlets' },
    ],
    full: [
      ['Thalis', [['Veg Thali',200],['Chicken Thali',280],['Mutton Thali',380],['Fish Thali',400]]],
      ['Parsi Cuisine', [['Chicken / Mutton Dhansak','500 / 600'],['Veg Dhansak',350],['Chicken / Mutton Pulav with Dal','400 / 500'],['Chicken / Mutton Stew with Brown Rice','500 / 600'],['Salli Boti with Brun Pav',500],['Mutton Kheema Pav',250],['Mutton Paya Pav',550],['Baked Potato with Chicken & Cheese',600],["Shepherd's Pie",650],['White Pepper Chicken Brun',450]]],
      ['Poultry & Mutton', [['Chicken Masala (6 pcs)',350],['Mutton Masala',450],['Chicken Vindaloo',400],['Mutton Vindaloo',450],['Chicken Xacuti',400],['Mutton Xacuti',500],['Chicken Malwani',380],['Chicken Goan',400],['Mutton Goan',450],['Egg Masala',250]]],
      ['Appetizers', [['Murg Musallam (½ kg)',750],['Chicken Cutlets (6 pcs)',380],['Mutton Cutlets (6 pcs)',450],['Chicken Pattice (6 pcs)',380],['Mutton Pattice (6 pcs)',450],['Mutton Chops (6 pcs)',600],['Mutton Crumb Chops (6 pcs)',600],['Roasted Chicken (½ kg)',750],['Chicken Sukka',380],['Chicken Farcha (8 pcs)',600],['Shammi Kabab (6 pcs)',450]]],
      ['Veg Treat', [['Green Salad',100],['Aloo Mattar',180],['Bhindi Masala',200],['Veg Korma',280],['Dal Fry',150],['Paneer Tikka Masala',350],['Baingan Masala',200],['Solkadi',50]]],
      ['Biryani (1 kg)', [['Veg Biryani',1400],['Chicken Biryani',1500],['Mutton Biryani',1800]]],
      ['Rice & Extras', [['Steam Rice',100],['Jeera Rice',120],['Chapati / Bhakri','15 / 30'],['Dal / Rice / Bhaji',40],['Gravy',80],['Boiled Egg',20],['Papad','10 / 15']]],
    ],
  },
  cakes: {
    title: 'Homemade Bakery & Desserts',
    note: 'Ganesha\u2019s Cakes: birthday, anniversary, engagement, wedding and photo cakes. Order ½ kg or more on WhatsApp.',
    blurb: 'Our cakes are baked to order. Pick a flavour below and tell us the date, size and message for the top.',
    photo: { src: img('1578985545062-69928b1d9587'), alt: 'A chocolate cake with ganache drip and chocolate swirls' },
    wa: "Hi! I'd like to order a cake: ",
    picks: [
      { name: 'Dutch Truffle', price: '600', desc: 'Rich dark chocolate truffle · ½ kg', tag: 'Chocolate' },
      { name: 'Rasmalai Cake', price: '700', desc: 'Saffron, cardamom and rasmalai · ½ kg' },
      { name: 'Red Velvet Truffle', price: '700', desc: 'Soft red velvet layers · ½ kg' },
      { name: 'Whole Mango Cake', price: '700', desc: 'Loaded with mango · ½ kg' },
      { name: 'Bread Pudding', price: '100', desc: 'Parsi-style, per piece' },
      { name: 'Custard', price: '75', desc: 'Per piece' },
    ],
    full: [
      ['Chocolate Cakes (½ kg)', [['Dutch Truffle',600],['Belgium Choc. Truffle',700],['Rasmalai Ganache Cake',700],['Blueberry Ganache Cake',800],['Caramel Coffee Ganache Cake',800],['Chocolate Hazelnut Truffle',900],['Chocolate Almond Truffle',800],['Chocolate Walnut Truffle',900],['Chocolate Dry Fruit Truffle',1000],['Black Forest Cake',500],['Oreo Chocolate Cake',550],['Mocha (Coffee) Cake',500],['Chocolate Mousse Cake',550],['Chocolate Strawberry',500],['Chocolate Mango',500],['White Forest Cake',750],['Red Velvet Truffle',700],['Red Velvet Cheese Cake',800],['Butterscotch Truffle',650],['Chocolate Raspberry Cake',900]]],
      ['Vanilla Cakes (½ kg)', [['Pineapple Cake',450],['Strawberry Cake',450],['Very Berry Cake',500],['Blueberry Cake',550],['Mango Cake',500],['Whole Mango Cake',700],['Fresh Fruit Cake',600],['Caramel Butterscotch Cake',650],['Caramel Coffee Cake',600],['Cotton Candy Cake',600],['Rasmalai Cake',700],['Rabdi Cake',700],['Rose Falooda Cake',600]]],
      ['Desserts', [['Custard (1 piece)',75],['Bread Pudding (1 piece)',100]]],
    ],
  },
};
