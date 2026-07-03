export interface MenuItem {
  name: string;
  hindiName: string;
  price: number | string;
  prices?: { label: string; value: number }[]; // for multi-price items like momos
  description?: string;
  isBestseller?: boolean;
}

export interface MenuCategory {
  id: string;
  title: string;
  hindiTitle: string;
  items: MenuItem[];
}

export const menuCategories: MenuCategory[] = [
  {
    id: 'fast-food',
    title: 'Fast Food / Chaat',
    hindiTitle: 'फास्ट फूड & चाट',
    items: [
      { name: 'Aalu Patties', hindiName: 'आलू पेटिस', price: 20, description: 'Crispy warm baked pastry stuffed with spiced potato filling.', isBestseller: true },
      { name: 'Paneer Patties', hindiName: 'पनीर पेटिस', price: 40, description: 'Golden flaky layers filled with savory spiced cottage cheese.' },
      { name: 'Pizza Patties', hindiName: 'पलेज पेटिस / पिज्जा पेटिस', price: 50, description: 'Loaded with cheese, capsicum, corn and pizza sauce.' },
      { name: 'Bread Pakoda', hindiName: 'ब्रेड पकोड़ा', price: 30, description: 'Deep fried sandwich pakoda stuffed with spiced potatoes.' },
      { name: 'Bhel', hindiName: 'भेल', price: 20, description: 'Tangy, light mixture of puffed rice, peanuts, onions, sev and chutneys.' },
      { name: 'Sev Puri', hindiName: 'सेव पुरी', price: 30, description: 'Crispy puris topped with potatoes, sweetened yogurt, and lots of sev.' },
      { name: 'Special Bhel', hindiName: 'स्पेशल भेल', price: 50, description: 'Premium version of Bhel with loaded dry fruits, pomegranate and extra spices.', isBestseller: true },
      { name: '5 Pani Phulki', hindiName: '5 पानी फुल्की', price: 10, description: 'Classic golgappas served with refreshing spiced mint and tamarind water.' },
      { name: '5 Dahi Phulki', hindiName: '5 दही फुल्की', price: 10, description: 'Golgappas filled with sweet curd, sweet chutney, and spices.' },
      { name: '6 Fruit Dahi Phulki', hindiName: '6 फ़्रूट दही फुल्की', price: 20, description: 'Special golgappas topped with fresh fruits, thick sweet curd and syrups.', isBestseller: true },
      { name: 'Aalu Chaat', hindiName: 'आलू चाट', price: 20, description: 'Tangy and spicy fried potato cubes tossed in green chutney and lime juice.' },
      { name: 'Papdi Aalu Chaat', hindiName: 'पापड़ी आलू चाट', price: 30, description: 'Crisp flat papdis served with boiled potatoes, curd, chutneys and sev.' },
      { name: 'Samosa', hindiName: 'समोसा', price: 10, description: 'The legendary triangular fried snack with savory potato-peas filling.' },
      { name: 'Bada Pav', hindiName: 'बड़ा पाव', price: 15, description: 'Mumbai style spicy potato fritter placed inside a soft bun with garlic chutneys.' },
      { name: 'Chole Bhature', hindiName: 'छोले भटूरे', price: 80, description: 'Puffy deep-fried leavened bread served with rich, spicy chickpeas curry.', isBestseller: true },
      { name: 'Paneer Kulcha', hindiName: 'पनीर कुलचा', price: 100, description: 'Soft flatbread stuffed with spiced paneer, served with spicy chole.' },
      { name: 'Chole Kulcha', hindiName: 'छोले कुलचा', price: 100, description: 'Classic Amritsari style kulcha served with tangy chole and pickle.' },
      { name: 'Pav Bhaji', hindiName: 'पाव भाजी', price: 50, description: 'Thick, spicy vegetable mash cooked with special spices, served with soft toasted pav.' },
      { name: 'Butter Pav Bhaji', hindiName: 'बटर पावभाजी', price: 60, description: 'Our signature pav bhaji loaded with melting butter for supreme taste.' }
    ]
  },
  {
    id: 'chinese',
    title: 'Chinese & Street Bites',
    hindiTitle: 'चाउमिन, मन्चूरियन & पास्ता',
    items: [
      { name: 'Veg Chowmein', hindiName: 'वेज चाउमिन', price: 50, description: 'Wok-tossed noodles with fresh seasonal veggies, soy sauce, and aromatic spices.' },
      { name: 'Hakka Noodles', hindiName: 'हक्का नूडल्स', price: 50, description: 'Stir-fried thin noodles prepared in authentic Indo-Chinese style with subtle garlic flavor.' },
      { name: 'Manchurian Chowmein', hindiName: 'मन्चूरियन चाउमिन', price: 50, description: 'Delicious fusion combining crispy vegetable manchurian balls with noodles.' },
      { name: 'Dry Manchurian', hindiName: 'ड्राई मन्चूरियन', price: 50, description: 'Fried vegetable balls tossed in dynamic hot, sweet, and sour soy-chilli sauce.', isBestseller: true },
      { name: 'Gravy Manchurian', hindiName: 'ग्रेबी मन्चूरियन', price: 50, description: 'Fried vegetable balls dipped in seasoned thick Chinese gravy, best with fried rice.' },
      { name: 'Manchurian Rice', hindiName: 'मन्चूरियन राईस', price: 60, description: 'Sizzling hot fried rice served with rich, savory manchurian gravy on the side.' },
      { name: 'Veg Pasta', hindiName: 'वेज पास्ता', price: 60, description: 'Rich pasta tossed with mixed vegetables in a savory home style sauce.' },
      { name: 'Red Sauce Pasta', hindiName: 'रेड सॉस पास्ता', price: 60, description: 'Italian pasta cooked in hot, tangy tomato basil sauce with dynamic Italian herbs.' },
      { name: 'White Sauce Pasta', hindiName: 'व्हाइट सॉस पास्ता', price: 80, description: 'Rich, creamy and cheesy pasta loaded with butter, milk, and black pepper flavor.', isBestseller: true },
      { name: 'Cheese Pasta', hindiName: 'चीज पास्ता', price: 90, description: 'Our classic pasta baked and topped with bubbling layers of mozzarella cheese.' },
      { name: 'Corn Cheese Pasta', hindiName: 'कॉर्न चीज पास्ता', price: 90, description: 'Golden sweet corn kernels combined with creamy, gooey melted cheese pasta.' },
      { name: 'Hot Garlic Pasta', hindiName: 'होट गार्लिक पास्ता', price: 90, description: 'Spicy, fiery pasta cooked with roasted garlic, red chillies and dynamic herbs.' },
      { name: 'Plain Maggi', hindiName: 'प्लेन मेगी', price: 30, description: 'The ultimate comfort food made in classic Maggi masala style.' },
      { name: 'Veg Maggi', hindiName: 'वेज मेगी', price: 30, description: 'Classic Maggi upgraded with sautéed onions, peas, and tomatoes.' },
      { name: 'Cheese Maggi', hindiName: 'चीज मेगी', price: 40, description: 'Maggi loaded with a generous slice of cheese melting into the hot noodles.' },
      { name: 'Corn Cheese Maggi', hindiName: 'कॉर्न चीज मेगी', price: 60, description: 'Sweet corn and melting cheese loaded into spicy Maggi noodles.', isBestseller: true },
      { name: 'Chana Roast', hindiName: 'चना रोस्ट', price: 60, description: 'Crispy, dry roasted spiced chickpeas, perfect for a quick crunchy snack.' },
      { name: 'Veg Chana Roast', hindiName: 'वेज चना रोस्ट', price: 70, description: 'Roasted chickpeas tossed with chopped onions, tomatoes, coriander and spices.' }
    ]
  },
  {
    id: 'pizza-burgers',
    title: 'Pizza, Burgers & Sandwiches',
    hindiTitle: 'पिज़्ज़ा, बर्गर & सैंडविच',
    items: [
      { name: 'Veg Sandwich', hindiName: 'वेज सैंडविच', price: 50, description: 'Fresh bread sandwich layered with cucumber, tomato, potato, and green mint chutney.' },
      { name: 'Veg Cheese Sandwich', hindiName: 'वेज चीज सैंडविच', price: 60, description: 'Our fresh veg sandwich loaded with rich grated processed cheese.' },
      { name: 'Corn Cheese Sandwich', hindiName: 'कोन चीज सैंडविच', price: 70, description: 'Toasted sandwich packed with sweet golden corn and hot melting mozzarella.', isBestseller: true },
      { name: 'Veg Paneer Sandwich', hindiName: 'चीज पनीर सैंडविच', price: 80, description: 'Loaded with spiced crumbled paneer, capsicum, and premium sandwich sauces.' },
      { name: 'Veg Pizza', hindiName: 'वेज पिज्जा', price: 80, description: 'Classic crust topped with tomato sauce, sweet onions, capsicum, and cheese.' },
      { name: 'Veg Corn Pizza', hindiName: 'वेज कॉर्न पिज्जा', price: 120, description: 'Cheesy pizza loaded with golden sweet corn and fresh green capsicums.' },
      { name: 'Cheese Paneer Pizza', hindiName: 'चीज पनीर पिज्जा', price: 150, description: 'Topped with premium spiced cottage cheese cubes, liquid cheese, and onions.', isBestseller: true },
      { name: 'House Full Pizza', hindiName: 'हाउस फुल पिज्जा', price: 150, description: 'Our signature pizza loaded with onions, capsicum, tomato, sweet corn, paneer and double cheese.' },
      { name: 'Veg Burger', hindiName: 'वेज बर्गर', price: 50, description: 'Crispy vegetable patty in soft buns with lettuce, tomato, onion, and burger mayo.' },
      { name: 'Veg Cheese Burger', hindiName: 'वेज चीज बर्गर', price: 60, description: 'Our veg burger layered with a rich cheddar cheese slice.' },
      { name: 'Paneer Cheese Burger', hindiName: 'पनीर चीज बर्गर', price: 70, description: 'Upgraded burger with a crispy paneer slice, fresh veggies, and secret spices.', isBestseller: true },
      { name: 'Classic Sweetcorn', hindiName: 'क्लासिक स्वीट कॉर्न', price: 60, description: 'Hot steamed sweet corn kernels tossed with butter, salt and pepper.' },
      { name: 'Peri Peri Sweetcorn', hindiName: 'पेरी पेरी स्वीट कॉर्न', price: 70, description: 'Steamed corn tossed in spicy, tangy peri-peri seasoning and butter.' },
      { name: 'Crispy Corn', hindiName: 'कस्पी कॉर्न', price: 80, description: 'Deep fried corn kernels tossed in Chinese spices, spring onions, and lime.' },
      { name: 'Cheese Crispy Corn', hindiName: 'बेज कस्पी कॉर्न', price: 90, description: 'Our ultra-popular crispy corn topped with a warm creamy cheese sauce.', isBestseller: true },
      { name: 'Masala Fries', hindiName: 'मसाला फाईज', price: 50, description: 'Golden crispy potato fingers tossed in spicy, tangy Indian spices.' },
      { name: 'Cheese Masala Fries', hindiName: 'चीज मसाला फाईज', price: 60, description: 'Spicy masala fries loaded with a rich hot cheese sauce pouring over.' },
      { name: 'Chilli Potato', hindiName: 'चिल्ली पटेटो', price: 60, description: 'Crispy fried potato wedges tossed in hot sweet-spicy garlic chilli sauce.' }
    ]
  },
  {
    id: 'main-course',
    title: 'Main Course & Paneer Specialities',
    hindiTitle: 'मुख्य भोजन & पनीर बहार',
    items: [
      { name: 'Matar Paneer', hindiName: 'मटर पनीर', price: 130, description: 'Soft cottage cheese cubes and sweet green peas cooked in a rich onion-tomato gravy.' },
      { name: 'Paneer Masala', hindiName: 'पनीर मसाला', price: 140, description: 'Spicy and delicious Punjabi dish made of paneer cooked in thick, fragrant masala gravy.', isBestseller: true },
      { name: 'Palak Paneer', hindiName: 'पालक पनीर', price: 130, description: 'Fresh paneer cubes dipped in highly nutritious, creamy, spiced spinach puree.' },
      { name: 'Kadai Paneer', hindiName: 'कढ़ाई पनीर', price: 150, description: 'Paneer cooked with bell peppers, tomatoes and freshly ground kadai spices in a wok.' },
      { name: 'Shahi Paneer', hindiName: 'शाही पनीर', price: 150, description: 'A royal, mild sweet gravy cooked with cashew paste, cream, saffron and paneer.', isBestseller: true },
      { name: 'Paneer Bhurji', hindiName: 'पनीर भुर्जी', price: 160, description: 'Scrambled cottage cheese stir-fried with chopped onions, tomatoes, and spicy green chillies.' },
      { name: 'Paneer Lababdar', hindiName: 'पनीर लबाबदार', price: 160, description: 'Luscious, rich cream gravy cooked with tomato, melon seeds, onions, grated paneer.' },
      { name: 'Paneer Angara', hindiName: 'पनीर अंगारा', price: 170, description: 'A fiery, smoky-flavored hot paneer curry served in a hot rich spicy red gravy.', isBestseller: true },
      { name: 'Mix Veg Special', hindiName: 'मिक्स वेज', price: 120, description: 'Assortment of fresh cauliflowers, beans, carrots, peas, and potatoes tossed in rich spices.' },
      { name: 'Dal Fry', hindiName: 'दाल फ्राई', price: 90, description: 'Boiled yellow lentils tempered with ghee, cumin, onions, garlic, and fresh green chillies.' },
      { name: 'Dal Tadka Special', hindiName: 'दाल तड़का', price: 100, description: 'Creamy yellow lentils with double tempering of red dry chillies and aromatic asafoetida.' },
      { name: 'Tandoori Butter Roti', hindiName: 'तंदूरी बटर रोटी', price: 15, description: 'Whole wheat flour bread baked in clay oven topped with premium butter.' },
      { name: 'Plain Naan', hindiName: 'प्लेन नान', price: 30, description: 'Leavened clay-oven flatbread, perfectly soft and fluffy.' },
      { name: 'Butter Naan', hindiName: 'बटर नान', price: 40, description: 'Soft, buttery leavened flatbread, perfect accomplice to paneer gravies.', isBestseller: true }
    ]
  },
  {
    id: 'biryani-pulao',
    title: 'Biryani, Pulao & South Indian',
    hindiTitle: 'बिरयानी, पुलाव & डोसा',
    items: [
      { name: 'Veg Biryani', hindiName: 'बेज बिरयानी', price: 90, description: 'Fragrant basmati rice layered with spiced vegetables, saffron, and mint.' },
      { name: 'Paneer Biryani', hindiName: 'पनीर बिरयानी', price: 120, description: 'Slow-cooked aromatic basmati rice layered with rich marinated paneer cubes and herbs.', isBestseller: true },
      { name: 'Matar Biryani', hindiName: 'मटर बिरयानी', price: 100, description: 'Steaming basmati rice layered with sweet peas, mild spices, and brown onions.' },
      { name: 'Veg Soya Biryani', hindiName: 'बेज सोया बिरयानी', price: 110, description: 'High-protein basmati rice cooked with spiced soya chunks and fragrant spices.' },
      { name: 'Veg Handi Biryani', hindiName: 'बेज हांडी बिरयानी', price: 150, description: 'Authentic clay-pot cooked biryani giving dynamic traditional earthy smoky flavor.', isBestseller: true },
      { name: 'Veg Hyderabadi Biryani', hindiName: 'बेज हैदराबादी बिरयानी', price: 130, description: 'Spicy Hyderabadi style biryani prepared with spicy gravy, mint, and fried onions.' },
      { name: 'Veg Pulao', hindiName: 'बेज पुलाव', price: 70, description: 'Mildly spiced aromatic basmati rice cooked with mixed vegetables and ghee.' },
      { name: 'Veg Matar Pulao', hindiName: 'बेज मटर पुलाव', price: 80, description: 'Sweet peas and premium cumin seeds fried with long-grain basmati rice.' },
      { name: 'Veg Soya Pulao', hindiName: 'बेज सोया पुलाव', price: 90, description: 'Nutritious basmati pulao tossed with soft spiced soya nuggets.' },
      { name: 'Veg Paneer Pulao', hindiName: 'बेज पनीर पुलाव', price: 100, description: 'Golden fried paneer chunks tossed with aromatic basmati rice and nuts.' },
      { name: 'Plain Dosa', hindiName: 'प्लेन डोसा', price: 40, description: 'Crispy paper-thin rice crepe served with flavorful sambhar and fresh coconut chutney.' },
      { name: 'Masala Dosa', hindiName: 'मसाला डोसा', price: 50, description: 'Crispy rice crepe filled with savory, buttery smashed spiced potato-onion filling.', isBestseller: true },
      { name: 'Paneer Dosa', hindiName: 'पनीर डोसा', price: 60, description: 'Grateful crispy dosa stuffed with spiced paneer mash, served with rich sambhar.' }
    ]
  },
  {
    id: 'momos-tikkas',
    title: 'Momos & Tikka Starters',
    hindiTitle: 'मोमोज & तिक्का',
    items: [
      {
        name: 'Veg Momos (Steam/Fried/Crispy)',
        hindiName: 'बेज मोमोज',
        price: '40 / 50 / 70',
        prices: [
          { label: 'Steam', value: 40 },
          { label: 'Fried', value: 50 },
          { label: 'Crispy', value: 70 }
        ],
        description: 'Delicate flour dumplings stuffed with finely minced cabbage, carrots and onions.',
        isBestseller: true
      },
      {
        name: 'Paneer Momos (Steam/Fried/Crispy)',
        hindiName: 'पनीर मोमोज',
        price: '50 / 60 / 80',
        prices: [
          { label: 'Steam', value: 50 },
          { label: 'Fried', value: 60 },
          { label: 'Crispy', value: 80 }
        ],
        description: 'Stuffed with fresh spiced cottage cheese and minced herbs, served with spicy red chilli sauce.'
      },
      {
        name: 'Cheese Momos (Steam/Fried/Crispy)',
        hindiName: 'चीज मोमोज',
        price: '60 / 70 / 90',
        prices: [
          { label: 'Steam', value: 60 },
          { label: 'Fried', value: 70 },
          { label: 'Crispy', value: 90 }
        ],
        description: 'A pocket of pure indulgence loaded with gooey melted cheese and sweet corn.',
        isBestseller: true
      },
      {
        name: 'Paneer Cheese Momos (Steam/Fried/Crispy)',
        hindiName: 'पनीर चीज मोमोज',
        price: '70 / 80 / 100',
        prices: [
          { label: 'Steam', value: 70 },
          { label: 'Fried', value: 80 },
          { label: 'Crispy', value: 100 }
        ],
        description: 'The ultimate momo loaded with spiced paneer and melting processed cheese.'
      },
      { name: 'Veg Paneer Tikka', hindiName: 'वेज पनीर टिक्का', price: 120, description: 'Cottage cheese chunks and vegetables marinated in spiced yogurt and roasted in tandoor.' },
      { name: 'Paneer Tikka Classic', hindiName: 'पनीर टिक्का', price: 130, description: 'Traditional clay-oven roasted paneer cubes marinated with red Kashmiri chillies and curd.', isBestseller: true },
      { name: 'Aalu Tikka Tandoori', hindiName: 'आलू टिक्का', price: 90, description: 'Scooped baby potatoes stuffed with spices and roasted to golden perfection.' },
      { name: 'Lahsuni Paneer Tikka', hindiName: 'लहसुनी पनीर टिक्का', price: 150, description: 'Paneer tikkas with rich punchy roasted garlic marinade and green herbs.', isBestseller: true }
    ]
  },
  {
    id: 'beverages',
    title: 'Beverages & Shakes',
    hindiTitle: 'पेय पदार्थ & शेक्स',
    items: [
      { name: 'Special Tea', hindiName: 'स्पेशल चाय', price: 10, description: 'In-house brewed tea with rich milk, ginger, and cardamom.' },
      { name: 'Masala Tea', hindiName: 'मसाला चाय', price: 20, description: 'Aromatic tea infused with robust dry spices like ginger, black pepper, clove, nutmeg.' },
      { name: 'Hot Coffee', hindiName: 'हॉट कॉफी', price: 20, description: 'Rich whipped creamy hot coffee topped with chocolate powder dusting.' },
      { name: 'Strong Coffee', hindiName: 'स्ट्रॉग कॉफी', price: 30, description: 'Extra shot of premium roasted espresso beans whipped with warm milk.' },
      { name: 'Cold Coffee Classic', hindiName: 'कोल्ड कॉफी', price: 60, description: 'Thick, creamy blended cold coffee served chilled.', isBestseller: true },
      { name: 'Ice Cream Cold Coffee', hindiName: 'आइसक्रीम कोल्ड कॉफी', price: 80, description: 'Our cold coffee topped with a massive scoop of premium vanilla ice cream.' },
      { name: 'Chocolate Cold Coffee', hindiName: 'चॉकलेट कोल्ड कॉफी', price: 80, description: 'Rich chocolate syrup blended with premium creamy cold coffee.', isBestseller: true },
      { name: 'Plain Lassi', hindiName: 'प्लेन लस्सी', price: 40, description: 'Sweetened thick churned yogurt beverage, served with fresh malai topping.' },
      { name: 'Mango Lassi', hindiName: 'मैंगो लस्सी', price: 50, description: 'Traditional churned yogurt shake infused with rich Alfonso mango pulp.' },
      { name: 'Dry Fruit Lassi', hindiName: 'ड्राई फूट लस्सी', price: 50, description: 'Thick sweet lassi loaded with chopped almonds, pistachios, cashews, raisins.', isBestseller: true },
      { name: 'Roohafza Lassi', hindiName: 'रूआवजा लस्सी', price: 60, description: 'Chilled sweet lassi flavored with refreshing red rose Roohafza syrup.' },
      { name: 'Punjabi Lassi Special', hindiName: 'पंजाबी लस्सी', price: 70, description: 'The grand heavy yogurt shake served in tall glasses topped with dry fruit cardamoms.' },
      { name: 'Lime Soda', hindiName: 'लाईम सोडा', price: 20, description: 'Refreshing fizzy soda made of fresh squeezed lemon juice and mint.' },
      { name: 'Meetha Soda', hindiName: 'मीठा सोडा', price: 30, description: 'Sweet chilled soda water blended with fresh lime juice.' },
      { name: 'Masala Soda', hindiName: 'मसाला सोडा', price: 30, description: 'Refreshing fizzy soda blended with our special hand-crafted chatpata masala.' },
      { name: 'Jaljeera Soda', hindiName: 'जलजीरा सोडा', price: 30, description: 'Tangy and cooling soda drink flavored with cumin, mint, ginger and black salt.' },
      { name: 'Mango Shake', hindiName: 'मैंगो शेक', price: 60, description: 'Thick, creamy shake made of sweet mango pulp, milk, and vanilla ice cream.' },
      { name: 'Kitkat Shake', hindiName: 'किट कैट शेक', price: 80, description: 'Premium thick shake blended with chocolate chips, milk, and crunchy KitKat bars.', isBestseller: true },
      { name: 'Oreo Shake', hindiName: 'ओरियो शेक', price: 80, description: 'Delectable thick shake blended with cocoa cream Oreo biscuits and chocolate drizzle.' },
      { name: 'Chocolate Shake Special', hindiName: 'चॉकलेट शेक', price: 80, description: 'Indulgent thick shake loaded with rich cocoa powder, chocolate syrup, and ice cream.' }
    ]
  },
  {
    id: 'combos',
    title: 'Value Combo Offers',
    hindiTitle: 'कॉम्बो ऑफर्स',
    items: [
      { name: 'Sandwich with Cold Coffee', hindiName: 'सैंडविच विथ कोल्ड कॉफी', price: 69, description: 'Toasted Veg Sandwich paired perfectly with a chilled, frothy classic Cold Coffee.', isBestseller: true },
      { name: 'Veg Momos with Cold Coffee', hindiName: 'वेज मोमोज विथ कोल्ड कॉफी', price: 89, description: '5 pieces of steamed Veg Momos served alongside our refreshing Cold Coffee.' },
      { name: 'Fries with Coke', hindiName: 'फाईज विथ कोक', price: 49, description: 'Salty golden French Fries served with a chilled, bubbling glass of Coca-Cola.', isBestseller: true },
      { name: 'Burger with Coke', hindiName: 'बर्गर विथ कोक', price: 49, description: 'Classic Veg Burger with a crisp patty served with a chilled glass of Coca-Cola.' },
      { name: 'Burger, Fries with Coke', hindiName: 'बर्गर, फाईज विथ कोक', price: 99, description: 'The Ultimate Feast: Crispy Veg Burger, portion of French Fries, and a chilled Coca-Cola.', isBestseller: true },
      { name: 'Chole Aalu Paratha Combo', hindiName: 'छोले आलू पराठा', price: 70, description: '2 spiced potato-stuffed parathas cooked on griddle, served with rich spicy chole.' },
      { name: 'Chole Lachha Paratha Combo', hindiName: 'छोले लच्छा पराठा', price: 90, description: 'Layered wheat paratha served with delicious spicy chickpeas curry.' },
      { name: 'Chole Paneer Paratha Combo', hindiName: 'छोले पनीर पराठा', price: 100, description: 'Premium stuffed paneer paratha griddled in pure ghee, served with tangy chole.', isBestseller: true },
      { name: 'Chole Do Naan Combo', hindiName: 'छोले दो नान', price: 70, description: '2 freshly baked tandoori naans served with our signature spicy Punjabi chole.' },
      { name: 'Butter Paneer Do Naan Combo', hindiName: 'वटर पनीर दो नान', price: 100, description: 'Rich and cream Paneer Masala served with 2 hot buttery tandoori naans.', isBestseller: true }
    ]
  },
  {
    id: 'cakes-bakery',
    title: 'Fresh Cakes & Bakery',
    hindiTitle: 'ताज़ा केक & बेकरी',
    items: [
      { name: 'Fresh Cream Cake (500g)', hindiName: 'केक 500 ,G', price: 249, description: 'Freshly baked eggless cake in delightful flavors (Pineapple/Butterscotch/Strawberry).', isBestseller: true },
      { name: 'Fresh Cream Cake (1KG)', hindiName: 'केक 1 KG', price: 450, description: 'Perfect size for parties. Available in pineapple, butterscotch, and strawberry.' },
      { name: 'Premium Chocolate Cake (1KG)', hindiName: 'चॉकलेट केक 1 KG', price: 500, description: 'Delectable, rich eggless chocolate sponge layered with dark chocolate ganache.', isBestseller: true },
      { name: 'Exclusive Doll Cake (1KG)', hindiName: 'डॉल केक 1KG', price: 550, description: 'Stunning premium dress-design themed doll cake for kids birthday parties.' }
    ]
  }
];

export const galleryItems = [
  {
    title: 'Deluxe Celebration Hall',
    description: 'Our beautifully decorated, air-conditioned seating area with plush blue sofas and balloon setups, perfect for family dining, birthday celebrations, and small get-togethers.',
    image: '/Delux_hall_Image.png',
    category: 'Ambiance'
  },
  {
    title: 'Authentic Indian Thali & Paneer',
    description: 'Sizzling hot, freshly prepared premium matar paneer, paneer butter masala, and hand-rolled tandoori butter rotis served hot.',
    image: '/paneer_Image.png',
    category: 'Main Course'
  },
  {
    title: 'Indo-Chinese Platters',
    description: 'Freshly wok-tossed Hakka Noodles, dry gravy Manchurian balls, and piping hot red sauce Italian pasta.',
    image: '/Noodal_Image.png',
    category: 'Fast Food'
  },
  {
    title: 'Crispy Samosas & Chaat Point',
    description: 'Golden triangular samosas, crisp golgappas (Pani Phulki), sev puri, and delicious dahi phulki starters.',
    image: '/samose_Image.png',
    category: 'Chaat'
  },
  {
    title: 'Rich Shakes & Chilled Lassis',
    description: 'Aromatic Masala Tea, Chocolate Cold Coffee with vanilla ice cream, and tall glasses of Punjabi Dry Fruit Lassi.',
    image: '/cold_Coffe_Image.png',
    category: 'Beverages'
  },
  {
    title: 'Eggless Designer Cakes',
    description: 'In-house freshly baked chocolate and doll cakes designed beautifully, pre-ordered 1 day in advance for special celebrations.',
    image: '/Doll_Cakes_Image.png',
    category: 'Bakery'
  },
  {
    title: 'Birthday Celebration Display',
    description: 'A beautiful birthday celebration setup featuring our cake designs and festive decor for special events.',
    image: '/Birthday_Image.png',
    category: 'Bakery'
  },
  {
    title: 'Premium Seating Hall',
    description: 'Comfortable decorated seating spaces ideal for family dining, birthday parties, and small gatherings.',
    image: '/seat_hall_Image.png',
    category: 'Ambiance'
  },
  {
    title: 'Guruji Welcome & Puja',
    description: 'Auspicious traditional puja and holy welcoming of Pujya Guruji to bless Krishna Hotel during our grand opening ceremony.',
    image: '/guruji_Image.jpeg',
    category: 'Grand Opening'
  },
  {
    title: "Guruji's Holy Blessings",
    description: 'Pujya Guruji offering blessings to the hotel family, starting our culinary journey with divine grace and prosperity.',
    image: '/guruji_Image.jpeg',
    category: 'Grand Opening'
  },
  {
    title: 'Grand Opening Celebration',
    description: 'Our complete family, staff, and guests gathering together under Guruji’s holy presence to celebrate the launch of Krishna Hotel.',
    image: '/grand_opening_Image.jpeg',
    category: 'Grand Opening'
  }
];

export const reviews = [
  {
    name: 'Santosh Kumar',
    rating: 5,
    date: '2 weeks ago',
    text: 'Khimlasa me sabse badiya family restaurant hai. Paneer Masala and Butter Naan are exceptionally delicious. The ambiance with balloon decoration is clean and beautiful. Highly recommended!',
    source: 'Google Review'
  },
  {
    name: 'Priyanka Bundela',
    rating: 5,
    date: '1 month ago',
    text: 'Great experience! We ordered a doll cake for my sister’s birthday and it was beautiful and tasty. Fast food options like samosa, patties, and cold coffee are very affordable and hygienic.',
    source: 'Google Review'
  },
  {
    name: 'Dr. Vivek Jain',
    rating: 5,
    date: '3 weeks ago',
    text: 'Very hygienic and family-friendly place. Pure veg food with authentic local taste. The special bhel and dahi phulki are out of this world. Clean seating and fast service.',
    source: 'Google Review'
  },
  {
    name: 'Aniket Chaurasia',
    rating: 4,
    date: '2 months ago',
    text: 'Dine-in experience is wonderful. Visited with my friends and ordered the burger, fries, and coke combo for just ₹99, incredibly cheap and tastes excellent. Staff is very humble.',
    source: 'Google Review'
  }
];

export const faqs = [
  {
    q: 'Where is Krishna Restaurant located?',
    a: 'We are located at Malthon road main bus stand khimlasa , MP 470118. You can easily find us on Google Maps by clicking our "Get Directions" buttons.'
  },
  {
    q: 'Is Krishna Restaurant pure vegetarian?',
    a: 'Yes, we are a 100% Pure Veg restaurant. We follow strict hygiene and vegetarian cooking practices in our kitchen.'
  },
  {
    q: 'Do you offer home delivery or takeaway?',
    a: 'Yes, we offer Dine-in, Drive-through, and local takeaway/delivery. You can call us directly at 7240897614 to place your orders.'
  },
  {
    q: 'How can I order custom cakes?',
    a: 'Our fresh cream cakes, chocolate cakes, and special doll cakes are baked in-house. Please place your cake orders at least 1 day in advance by calling us or submitting our Cake Order Enquiry form.'
  },
  {
    q: 'Can we book the party hall for birthdays or celebrations?',
    a: 'Absolutely! Our restaurant features beautiful sofa seating with celebratory balloon and floral decorations, perfect for birthdays, anniversaries, and small gatherings. You can submit an enquiry form or contact us on WhatsApp/Call to book.'
  },
  {
    q: 'What are the opening hours of the restaurant?',
    a: 'We are open every day from 11:00 AM to 11:00 PM.'
  }
];
