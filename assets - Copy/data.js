/* Search Sphere Addis — site settings and content. Every business, event and review here is fictional sample data. */
(function () {
  'use strict';

  // ---------- Site settings (edit these) ----------
  const SITE = {
    whatsapp: '251900000000',     // WhatsApp number, international format with no + or spaces
    telegram: 'example',          // Telegram username for the site, without @
    telegramChannel: 'example',   // Telegram channel people can join for updates
    email: 'hello@example.com'
  };

  const AREAS = ['Arat Kilo', 'Bole', 'CMC', 'Gerji', 'Kazanchis', 'Megenagna', 'Old Airport', 'Piassa', 'Sarbet', 'Summit'];
  // One line about each area, shown on the Areas page
  const AREA_NOTES = {
    'Arat Kilo': 'Historic quarter in the north, close to the university.',
    'Bole': 'The airport, Bole Road, cafés, hotels and shopping.',
    'CMC': 'Residential neighbourhood on the east side.',
    'Gerji': 'Growing residential area east of Bole.',
    'Kazanchis': 'Offices, hotels and evenings out near the centre.',
    'Megenagna': 'Busy junction on the ring road, with shops and transport.',
    'Old Airport': 'Quiet, leafy residential area in the south-west.',
    'Piassa': 'The old city centre, with historic buildings and cafés.',
    'Sarbet': 'Residential south-west, with garden cafés.',
    'Summit': 'Residential area on the eastern edge of the city.'
  };
  const CATEGORIES = [
    // 'Cafes' is spelt without the accent so it does not match the category name on every listing
    { id: 'restaurants', name: 'Restaurants and cafés', booking: 'table', sub: ['Healthy', 'Specialized', 'Cafes', 'Ethiopian', 'High-end'] },
    { id: 'hotels', name: 'Hotels', booking: 'room' },
    // sub: quick filters shown on the places page; each one searches for that word in a place's tags
    { id: 'wellness', name: 'Wellness', booking: 'daypass, swim, appointment or order', sub: ['Gym', 'Swim', 'Spa', 'Nutrition', 'Supplements'] },
    { id: 'shops', name: 'Shops', booking: 'enquiry or order', sub: ['Open markets', 'Malls', 'Bakery', 'Meat', 'Home', 'Electronics', 'Wholesale'] },
    { id: 'health', name: 'Pharmacies and clinics', booking: 'order or appointment' },
    { id: 'beauty', name: 'Beauty', booking: 'appointment', sub: ['Spa', 'Head spa', 'Salon', 'Make-up', 'Dermatology', 'Men'] },
    { id: 'services', name: 'Services', booking: 'service', sub: ['Cleaning', 'Security', 'Tutoring', 'Laundry', 'Delivery', 'Movers'] },
    { id: 'home', name: 'Home', booking: 'service or order' },
    { id: 'pets', name: 'Pets', booking: 'appointment, order, service or enquiry', sub: ['Pet shops', 'Veterinary', 'Breeders', 'Trainers', 'House doctor'] },
    { id: 'gifts', name: 'Gift shops', booking: 'order' },
    { id: 'fashion', name: 'Fashion', booking: 'order', sub: ['Clothes', 'Leather', 'Bags', 'Footwear', 'Jewellery'] },
    { id: 'handcrafts', name: 'Handcrafts', booking: 'order or enquiry' },
    { id: 'books', name: 'Books', booking: 'order, daypass or enquiry', sub: ['Bookshop', 'Library', 'Second-hand', 'Children', 'Amharic'] },
    { id: 'schools', name: 'Schools', booking: 'enquiry' },
    { id: 'date-spots', name: 'Date spots', booking: 'table', editorsOnly: true }, // editorsOnly: chosen by our editors, so not offered on the Add your business form
    { id: 'nightlife', name: 'Nightlife', booking: 'table', sub: ['Live', 'DJ'] },
    { id: 'ethiopian', name: 'Ethiopian', booking: 'table or enquiry' },
    { id: 'jobs', name: 'Jobs', booking: 'enquiry' },
    { id: 'cowork', name: 'Co-work spaces', booking: 'daypass' },
    { id: 'city-guide', name: 'City guide', booking: 'daypass or enquiry' },
    { id: 'travel', name: 'Travel', booking: 'enquiry or service' },
    { id: 'startup-guide', name: 'Start-up guide', booking: 'appointment or enquiry', sub: ['Registration', 'Funding', 'Incubator', 'Legal', 'Accounting'] },
    { id: 'social-clubs', name: 'Social clubs', booking: 'enquiry', sub: ['Sports', 'Books', 'Games', 'Outdoors', 'Networking'] },
    { id: 'event-organizers', name: 'Event organizers', booking: 'appointment or enquiry' },
    { id: 'art-houses', name: 'Art houses', booking: 'daypass, order or enquiry' },
    { id: 'agriculture', name: 'Agriculture', booking: 'order, appointment or enquiry', sub: ['Seeds', 'Tools', 'Livestock', 'Advice'] }
  ];
  const EVENT_CATEGORIES = ['Music', 'Food', 'Business', 'Sport', 'Arts', 'Family'];
  const TOPICS = ['Events', 'Food and drink', 'Shopping and markets', 'Fitness', 'Health and beauty', 'Hotels and travel', 'Government updates'];
  const PLANS = [
    { id: 'basic', name: 'Basic', monthly: 0, perks: ['Your listing in the directory', 'Reviews and opening hours'] },
    { id: 'featured', name: 'Featured', monthly: 1500, perks: ['Everything in Basic', 'Top of your category', 'Featured on the front page'] },
    { id: 'premium', name: 'Premium', monthly: 4000, perks: ['Everything in Featured', 'Booking requests sent to you', 'Monthly views report'] }
  ];

  // Opening hours, Sunday first. null = closed.
  const H = {
    restaurant: [['10:00', '22:00'], ['07:00', '22:00'], ['07:00', '22:00'], ['07:00', '22:00'], ['07:00', '23:00'], ['07:00', '23:30'], ['08:00', '23:30']],
    night: [null, null, ['18:00', '01:00'], ['18:00', '01:00'], ['18:00', '02:00'], ['18:00', '03:00'], ['18:00', '03:00']],
    late: [['12:00', '23:00'], null, ['12:00', '23:00'], ['12:00', '23:00'], ['12:00', '23:00'], ['12:00', '01:00'], ['12:00', '01:00']],
    hotel: Array(7).fill(['00:00', '24:00']),
    gym: [['07:00', '14:00'], ['05:30', '22:00'], ['05:30', '22:00'], ['05:30', '22:00'], ['05:30', '22:00'], ['05:30', '22:00'], ['06:00', '20:00']],
    pool: [['08:00', '18:00'], ['06:00', '20:00'], ['06:00', '20:00'], ['06:00', '20:00'], ['06:00', '20:00'], ['06:00', '20:00'], ['07:00', '19:00']],
    office: [null, ['08:30', '17:30'], ['08:30', '17:30'], ['08:30', '17:30'], ['08:30', '17:30'], ['08:30', '17:30'], ['09:00', '13:00']],
    shop: [['10:00', '18:00'], ['09:00', '20:00'], ['09:00', '20:00'], ['09:00', '20:00'], ['09:00', '20:00'], ['09:00', '20:00'], ['09:00', '20:00']],
    market: [['07:00', '14:00'], ['06:30', '19:00'], ['06:30', '19:00'], ['06:30', '19:00'], ['06:30', '19:00'], ['06:30', '19:00'], ['06:30', '19:00']],
    weekend: [['08:00', '17:00'], null, null, null, null, null, ['08:00', '17:00']],
    pharmacy: Array(7).fill(['08:00', '22:00']),
    clinic: [null, ['08:00', '18:00'], ['08:00', '18:00'], ['08:00', '18:00'], ['08:00', '18:00'], ['08:00', '18:00'], ['08:30', '12:30']]
  };
  const LOREM = 'A sample listing for demonstration. Replace this description with real details from the business.';
  const place = (slug, name, category, area, price, tags, hours, booking, extra = {}) => ({
    slug, name, category, area, price, tags, hours, booking, summary: extra.summary || LOREM,
    phone: '+251 900 000 000', featured: !!extra.featured, rating: extra.rating || 4.4, ...extra
  });

  const PLACES = [
    place('gojo-kitchen', 'Gojo Kitchen', 'restaurants', 'Bole', 2, ['Ethiopian', 'Family friendly', 'Fasting menu'], H.restaurant,
      { type: 'table', slots: ['12:00', '13:00', '18:00', '19:00', '20:00'] }, { featured: true, rating: 4.7, summary: 'Sample listing. Traditional Ethiopian dishes in a garden setting, with a full fasting menu on Wednesdays and Fridays.' }),
    place('tej-and-tibs', 'Tej and Tibs House', 'restaurants', 'Piassa', 1, ['Ethiopian', 'Live music', 'Tej'], H.late,
      { type: 'table', slots: ['13:00', '19:00', '20:00', '21:00'] }, { rating: 4.5 }),
    place('sarbet-garden-cafe', 'Sarbet Garden Café', 'restaurants', 'Sarbet', 2, ['Cafes', 'Coffee', 'Breakfast', 'Wi-Fi'], H.restaurant,
      { type: 'table', slots: ['08:00', '10:00', '12:00', '14:00', '16:00'] }, { rating: 4.3 }),
    place('kazanchis-grill', 'Kazanchis Grill', 'restaurants', 'Kazanchis', 3, ['High-end', 'Grill', 'International', 'Business lunch'], H.restaurant,
      { type: 'table', slots: ['12:00', '13:00', '19:00', '20:00'] }, { featured: true, rating: 4.6 }),
    place('selam-vegan-corner', 'Selam Vegan Corner', 'restaurants', 'Arat Kilo', 1, ['Healthy', 'Vegan', 'Fasting menu', 'Takeaway'], H.restaurant,
      { type: 'table', slots: ['12:00', '13:00', '18:00', '19:00'] }, { rating: 4.8 }),
    place('green-bowl-bole', 'Green Bowl Bole', 'restaurants', 'Bole', 2, ['Healthy', 'Salads', 'Juice bar'], H.restaurant,
      { type: 'table', slots: ['08:00', '12:00', '13:00', '18:00'] }, { rating: 4.6 }),
    place('cmc-fresh-kitchen', 'CMC Fresh Kitchen', 'restaurants', 'CMC', 1, ['Healthy', 'Vegetarian', 'Low-oil cooking'], H.restaurant,
      { type: 'table', slots: ['12:00', '13:00', '18:00', '19:00'] }, { rating: 4.3 }),
    place('bole-pizza-oven', 'Bole Pizza Oven', 'restaurants', 'Bole', 2, ['Specialized', 'Pizza', 'Wood-fired'], H.restaurant,
      { type: 'table', slots: ['12:00', '13:00', '18:00', '19:00', '20:00'] }, { rating: 4.5 }),
    place('red-sea-fish-house', 'Red Sea Fish House', 'restaurants', 'Kazanchis', 3, ['Specialized', 'Seafood', 'Grilled fish'], H.restaurant,
      { type: 'table', slots: ['12:00', '13:00', '19:00', '20:00'] }, { rating: 4.4 }),
    place('old-airport-burger-bar', 'Old Airport Burger Bar', 'restaurants', 'Old Airport', 2, ['Specialized', 'Burgers', 'Takeaway'], H.restaurant,
      { type: 'table', slots: ['12:00', '13:00', '18:00', '19:00', '20:00'] }, { rating: 4.2 }),
    place('piassa-coffee-house', 'Piassa Coffee House', 'restaurants', 'Piassa', 1, ['Cafes', 'Coffee ceremony', 'Pastries'], H.restaurant,
      { type: 'table', slots: ['08:00', '10:00', '12:00', '14:00', '16:00'] }, { rating: 4.7 }),
    place('summit-roastery', 'Summit Roastery', 'restaurants', 'Summit', 2, ['Cafes', 'Fresh roast', 'Wi-Fi'], H.restaurant,
      { type: 'table', slots: ['08:00', '10:00', '12:00', '14:00', '16:00'] }, { rating: 4.4 }),
    place('gerji-mesob', 'Gerji Mesob', 'restaurants', 'Gerji', 2, ['Ethiopian', 'Kitfo', 'Coffee ceremony'], H.restaurant,
      { type: 'table', slots: ['12:00', '13:00', '18:00', '19:00', '20:00'] }, { rating: 4.6 }),
    place('the-entoto-table', 'The Entoto Table', 'restaurants', 'Bole', 3, ['High-end', 'Fine dining', 'Tasting menu'], H.restaurant,
      { type: 'table', slots: ['18:00', '19:00', '20:00', '21:00'] }, { featured: true, rating: 4.8 }),
    place('kazanchis-sky-lounge', 'Kazanchis Sky Lounge', 'restaurants', 'Kazanchis', 3, ['High-end', 'Rooftop', 'Wine list'], H.restaurant,
      { type: 'table', slots: ['18:00', '19:00', '20:00', '21:00'] }, { rating: 4.5 }),
    place('entoto-view-hotel', 'Entoto View Hotel', 'hotels', 'Gerji', 3, ['Mountain view', 'Spa', 'Airport shuttle'], H.hotel,
      { type: 'room', nightly: 5200 }, { featured: true, rating: 4.6 }),
    place('bole-skyline-suites', 'Bole Skyline Suites', 'hotels', 'Bole', 3, ['Near airport', 'Gym', 'Business centre'], H.hotel,
      { type: 'room', nightly: 6800 }, { rating: 4.4 }),
    place('piassa-heritage-inn', 'Piassa Heritage Inn', 'hotels', 'Piassa', 2, ['Historic building', 'Breakfast included'], H.hotel,
      { type: 'room', nightly: 3400 }, { rating: 4.2 }),
    place('old-airport-guesthouse', 'Old Airport Guesthouse', 'hotels', 'Old Airport', 1, ['Quiet', 'Kitchen', 'Long stays'], H.hotel,
      { type: 'room', nightly: 2200 }, { rating: 4.5 }),
    place('lion-fitness-bole', 'Lion Fitness Bole', 'wellness', 'Bole', 2, ['Gym', 'Weights', 'Classes', 'Sauna'], H.gym,
      { type: 'daypass', price: 450, slots: ['06:00', '08:00', '12:00', '17:00', '19:00'] }, { featured: true, rating: 4.5 }),
    place('cmc-strength-club', 'CMC Strength Club', 'wellness', 'CMC', 1, ['Gym', 'Weights', 'Powerlifting'], H.gym,
      { type: 'daypass', price: 300, slots: ['06:00', '08:00', '17:00', '19:00'] }, { rating: 4.3 }),
    place('kazanchis-yoga-loft', 'Kazanchis Yoga Loft', 'wellness', 'Kazanchis', 2, ['Gym', 'Yoga', 'Pilates', 'Women-only classes'], H.gym,
      { type: 'daypass', price: 400, slots: ['07:00', '12:30', '18:00'] }, { rating: 4.8 }),
    place('arat-kilo-boxing', 'Arat Kilo Boxing Gym', 'wellness', 'Arat Kilo', 1, ['Gym', 'Boxing', 'Conditioning'], H.gym,
      { type: 'daypass', price: 250, slots: ['06:00', '17:00', '19:00'] }, { rating: 4.4 }),
    place('bole-aqua-centre', 'Bole Aqua Centre', 'wellness', 'Bole', 2, ['Swim', 'Heated pool', 'Lanes', 'Lessons'], H.pool,
      { type: 'swim', price: 350, slots: ['06:00', '09:00', '12:00', '15:00', '18:00'] }, { featured: true, rating: 4.5 }),
    place('sarbet-swim-club', 'Sarbet Swim Club', 'wellness', 'Sarbet', 1, ['Swim', 'Outdoor pool', 'Family sessions'], H.pool,
      { type: 'swim', price: 200, slots: ['09:00', '12:00', '15:00'] }, { rating: 4.2 }),
    place('summit-leisure-pool', 'Summit Leisure Pool', 'wellness', 'Summit', 2, ['Swim', 'Kids pool', 'Café'], H.pool,
      { type: 'swim', price: 300, slots: ['10:00', '13:00', '16:00'] }, { rating: 4.3 }),
    place('megenagna-swim-school', 'Megenagna Kids Swim School', 'wellness', 'Megenagna', 2, ['Swim', 'Lessons', 'Kids', 'Women-only sessions'], H.pool,
      { type: 'swim', price: 500, slots: ['08:00', '10:00', '16:00'] }, { rating: 4.7 }),
    // Shops: ask about a product, then collect it or have it delivered.
    // The first tag of most shops is one of the category's quick filters (Open markets, Malls, Bakery, Meat, Home, Electronics).
    // Electronics
    place('bole-electronics-hub', 'Bole Electronics Hub', 'shops', 'Bole', 2, ['Electronics', 'Phones', 'Laptops', 'Repairs'], H.shop, { type: 'order' }, { featured: true, rating: 4.4 }),
    place('piassa-phone-and-accessories', 'Piassa Phone and Accessories', 'shops', 'Piassa', 1, ['Electronics', 'Phones', 'Chargers and cases'], H.shop, { type: 'order' }, { rating: 4.2 }),
    place('kazanchis-computer-centre', 'Kazanchis Computer Centre', 'shops', 'Kazanchis', 2, ['Electronics', 'Computers', 'Printers'], H.shop, { type: 'order' }, { rating: 4.5 }),
    place('megenagna-tv-and-appliances', 'Megenagna TV and Appliances', 'shops', 'Megenagna', 3, ['Electronics', 'TVs', 'Fridges and cookers'], H.shop, { type: 'order' }, { rating: 4.3 }),
    place('sarbet-fashion-house', 'Sarbet Fashion House', 'shops', 'Sarbet', 2, ['Clothing', 'Habesha kemis', 'Tailoring'], H.shop, { type: 'order' }, { rating: 4.5 }),
    // Home
    place('cmc-home-store', 'CMC Home Store', 'shops', 'CMC', 2, ['Home', 'Furniture', 'Kitchenware', 'Delivery'], H.shop, { type: 'order' }, { rating: 4.2 }),
    place('piassa-kitchenware-house', 'Piassa Kitchenware House', 'shops', 'Piassa', 1, ['Home', 'Cookware', 'Coffee sets'], H.shop, { type: 'order' }, { rating: 4.3 }),
    place('gerji-bedding-and-linen', 'Gerji Bedding and Linen', 'shops', 'Gerji', 2, ['Home', 'Bedding', 'Towels'], H.shop, { type: 'order' }, { rating: 4.4 }),
    // Open markets: no booking, just questions (the 'Open markets' tag gives them the market question box)
    place('piassa-spice-market', 'Piassa Spice and Grain Market', 'shops', 'Piassa', 1, ['Open markets', 'Berbere', 'Spices', 'Teff and grains'], H.market, { type: 'enquiry' }, { featured: true, rating: 4.6 }),
    place('merkato-bulk-traders', 'Merkato Bulk Traders', 'shops', 'Piassa', 1, ['Wholesale', 'Grains and pulses', 'Cooking oil', 'Sugar'], H.market, { type: 'order' }, { featured: true, rating: 4.4 }),
    place('kazanchis-cash-and-carry', 'Kazanchis Cash and Carry', 'shops', 'Kazanchis', 2, ['Wholesale', 'Drinks', 'Packaged food', 'For shops and cafés'], H.shop, { type: 'order' }, { rating: 4.3 }),
    place('megenagna-trade-supplies', 'Megenagna Trade Supplies', 'shops', 'Megenagna', 2, ['Wholesale', 'Cleaning products', 'Paper goods', 'Bulk orders'], H.shop, { type: 'order' }, { rating: 4.2 }),
    place('megenagna-fresh-market', 'Megenagna Fresh Produce Market', 'shops', 'Megenagna', 1, ['Open markets', 'Vegetables', 'Fruit', 'Wholesale'], H.market, { type: 'enquiry' }, { rating: 4.3 }),
    place('summit-weekend-market', 'Summit Weekend Market', 'shops', 'Summit', 1, ['Open markets', 'Crafts', 'Food stalls', 'Weekends only'], H.weekend, { type: 'enquiry' }, { rating: 4.5 }),
    place('gerji-farmers-market', "Gerji Farmers' Market", 'shops', 'Gerji', 2, ['Open markets', 'Organic', 'Honey', 'Dairy'], H.market, { type: 'enquiry' }, { rating: 4.4 }),
    // Malls: questions about shops, opening times and parking
    place('bole-junction-mall', 'Bole Junction Mall', 'shops', 'Bole', 3, ['Malls', 'Cinema', 'Food court', 'Parking'], H.shop, { type: 'enquiry' }, { featured: true, rating: 4.5 }),
    place('megenagna-plaza-mall', 'Megenagna Plaza Mall', 'shops', 'Megenagna', 2, ['Malls', 'Supermarket', 'Banks'], H.shop, { type: 'enquiry' }, { rating: 4.2 }),
    place('cmc-shopping-centre', 'CMC Shopping Centre', 'shops', 'CMC', 2, ['Malls', 'Clothing', 'Kids play area'], H.shop, { type: 'enquiry' }, { rating: 4.3 }),
    // Bakeries
    place('sarbet-bread-and-pastry', 'Sarbet Bread and Pastry', 'shops', 'Sarbet', 1, ['Bakery', 'Fresh bread', 'Pastries'], H.market, { type: 'order' }, { rating: 4.6 }),
    place('kazanchis-daily-bakery', 'Kazanchis Daily Bakery', 'shops', 'Kazanchis', 1, ['Bakery', 'Dabo', 'Open early'], H.market, { type: 'order' }, { rating: 4.4 }),
    place('old-airport-cake-house', 'Old Airport Cake House', 'shops', 'Old Airport', 2, ['Bakery', 'Birthday cakes', 'Made to order'], H.shop, { type: 'order' }, { rating: 4.7 }),
    // Meat
    place('gerji-butchery', 'Gerji Butchery', 'shops', 'Gerji', 2, ['Meat', 'Beef', 'Kitfo and tibs cuts'], H.market, { type: 'order' }, { rating: 4.5 }),
    place('arat-kilo-halal-butcher', 'Arat Kilo Halal Butcher', 'shops', 'Arat Kilo', 1, ['Meat', 'Halal', 'Lamb and goat'], H.market, { type: 'order' }, { rating: 4.4 }),
    place('summit-poultry-shop', 'Summit Poultry Shop', 'shops', 'Summit', 1, ['Meat', 'Chicken', 'Eggs'], H.market, { type: 'order' }, { rating: 4.2 }),
    // Health: pharmacies take stock questions, clinics take appointments
    place('bole-24-hour-pharmacy', 'Bole 24-Hour Pharmacy', 'health', 'Bole', 2, ['Pharmacy', 'Open 24 hours', 'Delivery'], H.hotel, { type: 'order', medicine: true }, { featured: true, rating: 4.5 }),
    place('arat-kilo-pharmacy', 'Arat Kilo Pharmacy', 'health', 'Arat Kilo', 1, ['Pharmacy', 'Baby care'], H.pharmacy, { type: 'order', medicine: true }, { rating: 4.3 }),
    place('kazanchis-family-clinic', 'Kazanchis Family Clinic', 'health', 'Kazanchis', 2, ['General practice', 'Child health', 'Lab tests'], H.clinic,
      { type: 'appointment', slots: ['08:30', '10:00', '11:30', '14:00', '16:00'], services: [['General consultation'], ['Child health check'], ['Lab tests']] }, { rating: 4.6 }),
    place('cmc-dental-care', 'CMC Dental Care', 'health', 'CMC', 3, ['Dentist', 'Check-ups', 'Whitening'], H.clinic,
      { type: 'appointment', slots: ['09:00', '11:00', '14:00', '16:00'], services: [['Check-up and cleaning'], ['Toothache'], ['Whitening consultation']] }, { rating: 4.5 }),
    // Beauty: appointments with a price for each service
    place('bole-hair-studio', 'Bole Hair Studio', 'beauty', 'Bole', 2, ['Salon', 'Hair', 'Braiding'], H.shop,
      { type: 'appointment', slots: ['09:00', '11:00', '13:00', '15:00', '17:00'], services: [['Haircut and styling', 400], ['Braiding', 1200], ['Manicure', 350]] }, { featured: true, rating: 4.7 }),
    place('piassa-barber-shop', 'Piassa Barber Shop', 'beauty', 'Piassa', 1, ['Men', 'Salon', 'Barber', 'Walk-ins'], H.shop,
      { type: 'appointment', slots: ['09:00', '10:00', '11:00', '14:00', '16:00', '18:00'], services: [['Haircut', 200], ['Haircut and beard', 300], ['Hot towel shave', 250]] }, { rating: 4.6 }),
    place('bole-gents-grooming-lounge', 'Bole Gents Grooming Lounge', 'beauty', 'Bole', 3, ['Men', 'Barber', 'Beard care', 'Facials'], H.shop,
      { type: 'appointment', slots: ['09:00', '11:00', '13:00', '15:00', '17:00', '19:00'], services: [['Haircut and wash', 450], ['Beard trim and shape', 300], ['Men\'s facial', 900]] }, { featured: true, rating: 4.7 }),
    place('kazanchis-mens-spa', 'Kazanchis Men\'s Spa', 'beauty', 'Kazanchis', 2, ['Men', 'Massage', 'Steam'], H.shop,
      { type: 'appointment', slots: ['10:00', '12:00', '14:00', '16:00', '18:00'], services: [['Sports massage, 60 minutes', 1400], ['Steam and scrub', 900], ['Manicure and pedicure', 600]] }, { rating: 4.5 }),
    place('bole-wellness-spa', 'Bole Wellness Spa', 'beauty', 'Bole', 3, ['Spa', 'Massage', 'Sauna'], H.shop,
      { type: 'appointment', slots: ['10:00', '12:00', '14:00', '16:00', '18:00'], services: [['Full body massage, 90 minutes', 2200], ['Sauna and steam', 800], ['Body scrub', 1200]] }, { rating: 4.7 }),
    place('old-airport-moroccan-bath', 'Old Airport Moroccan Bath', 'beauty', 'Old Airport', 2, ['Spa', 'Moroccan bath', 'Steam'], H.shop,
      { type: 'appointment', slots: ['10:00', '13:00', '16:00'], services: [['Moroccan bath', 1400], ['Bath and massage', 2400]] }, { rating: 4.5 }),
    place('kazanchis-beauty-salon', 'Kazanchis Beauty Salon', 'beauty', 'Kazanchis', 2, ['Salon', 'Hair', 'Nails'], H.shop,
      { type: 'appointment', slots: ['09:00', '11:00', '13:00', '15:00', '17:00'], services: [['Wash and blow-dry', 350], ['Hair colour', 1500], ['Manicure and pedicure', 600]] }, { rating: 4.4 }),
    place('cmc-nail-and-lash-salon', 'CMC Nail and Lash Salon', 'beauty', 'CMC', 2, ['Salon', 'Nails', 'Lashes'], H.shop,
      { type: 'appointment', slots: ['10:00', '12:00', '14:00', '16:00'], services: [['Gel nails', 700], ['Lash extensions', 1300], ['Brow shaping', 250]] }, { rating: 4.5 }),
    place('bole-make-up-studio', 'Bole Make-up Studio', 'beauty', 'Bole', 3, ['Make-up', 'Bridal', 'Photo shoots'], H.shop,
      { type: 'appointment', slots: ['08:00', '10:00', '13:00', '16:00'], services: [['Event make-up', 1500], ['Bridal make-up', 4500], ['Make-up lesson', 2000]] }, { featured: true, rating: 4.8 }),
    place('sarbet-bridal-make-up', 'Sarbet Bridal Make-up', 'beauty', 'Sarbet', 3, ['Make-up', 'Bridal', 'Hair styling'], H.shop,
      { type: 'appointment', slots: ['07:00', '09:00', '12:00'], services: [['Bridal make-up and hair', 6000], ['Bridesmaid make-up', 1800]] }, { rating: 4.6 }),
    place('piassa-make-up-corner', 'Piassa Make-up Corner', 'beauty', 'Piassa', 1, ['Make-up', 'Brows', 'Walk-ins'], H.shop,
      { type: 'appointment', slots: ['10:00', '12:00', '14:00', '16:00'], services: [['Day make-up', 600], ['Evening make-up', 900]] }, { rating: 4.2 }),
    place('bole-dermatology-clinic', 'Bole Dermatology Clinic', 'beauty', 'Bole', 3, ['Dermatology', 'Acne', 'Laser'], H.clinic,
      { type: 'appointment', slots: ['09:00', '10:30', '14:00', '15:30'], services: [['Skin consultation', 1200], ['Acne treatment', 1800], ['Laser session', 3500]] }, { rating: 4.7 }),
    place('kazanchis-skin-clinic', 'Kazanchis Skin Clinic', 'beauty', 'Kazanchis', 2, ['Dermatology', 'Skin checks', 'Chemical peels'], H.clinic,
      { type: 'appointment', slots: ['09:00', '11:00', '14:00', '16:00'], services: [['Skin consultation', 900], ['Chemical peel', 2000]] }, { rating: 4.5 }),
    place('megenagna-dermatology-centre', 'Megenagna Dermatology Centre', 'beauty', 'Megenagna', 2, ['Dermatology', 'Hair loss', 'Eczema'], H.clinic,
      { type: 'appointment', slots: ['08:30', '10:30', '14:30'], services: [['Skin consultation', 800], ['Follow-up visit', 500]] }, { rating: 4.4 }),
    place('bole-head-spa', 'Bole Head Spa', 'beauty', 'Bole', 3, ['Head spa', 'Scalp treatment', 'Hair wash'], H.shop,
      { type: 'appointment', slots: ['10:00', '12:00', '14:00', '16:00', '18:00'], services: [['Head spa, 60 minutes', 1800], ['Scalp analysis and treatment', 2400], ['Head spa and blow-dry', 2200]] }, { rating: 4.8 }),
    place('old-airport-scalp-and-head-spa', 'Old Airport Scalp and Head Spa', 'beauty', 'Old Airport', 2, ['Head spa', 'Scalp massage', 'Hair care'], H.shop,
      { type: 'appointment', slots: ['10:00', '13:00', '16:00'], services: [['Head spa, 45 minutes', 1300], ['Scalp detox', 1600]] }, { rating: 4.5 }),
    place('cmc-head-spa-studio', 'CMC Head Spa Studio', 'beauty', 'CMC', 2, ['Head spa', 'Scalp massage', 'Relaxation'], H.shop,
      { type: 'appointment', slots: ['11:00', '14:00', '17:00'], services: [['Head spa, 60 minutes', 1500], ['Head and shoulder massage', 1100]] }, { rating: 4.4 }),
    place('megenagna-day-spa', 'Megenagna Day Spa', 'beauty', 'Megenagna', 3, ['Spa', 'Massage', 'Facials'], H.shop,
      { type: 'appointment', slots: ['10:00', '12:00', '14:00', '16:00'], services: [['Massage, 60 minutes', 1500], ['Facial', 1100], ['Steam and scrub', 900]] }, { rating: 4.4 }),
    // Services: all ask for a date and an address.
    // The first tag of most is one of the category's quick filters (Cleaning, Security, Tutoring, Laundry, Delivery).
    place('bole-swift-movers', 'Bole Swift Movers', 'services', 'Bole', 2, ['Movers', 'House moves', 'Packing'], H.office, { type: 'service' }, { featured: true, rating: 4.6 }),
    place('kazanchis-office-relocations', 'Kazanchis Office Relocations', 'services', 'Kazanchis', 3, ['Movers', 'Office moves', 'Furniture assembly'], H.office, { type: 'service' }, { rating: 4.4 }),
    place('summit-truck-and-crew', 'Summit Truck and Crew', 'services', 'Summit', 1, ['Movers', 'Truck hire', 'Loading crew'], H.shop, { type: 'service' }, { rating: 4.2 }),
    place('fix-it-home-repairs', 'Fix-It Home Repairs', 'services', 'CMC', 2, ['Plumbing', 'Electrical', 'Painting'], H.office, { type: 'service' }, { rating: 4.3 }),
    // Cleaning
    place('clean-spaces', 'Clean Spaces', 'services', 'Old Airport', 2, ['Cleaning', 'Homes', 'Offices'], H.office, { type: 'service' }, { rating: 4.5 }),
    place('gerji-carpet-and-sofa-care', 'Gerji Carpet and Sofa Care', 'services', 'Gerji', 2, ['Cleaning', 'Carpets', 'Sofas'], H.office, { type: 'service' }, { rating: 4.4 }),
    place('summit-deep-clean-team', 'Summit Deep Clean Team', 'services', 'Summit', 3, ['Cleaning', 'Move-in and move-out', 'After building work'], H.office, { type: 'service' }, { rating: 4.6 }),
    // Security
    place('kazanchis-guard-services', 'Kazanchis Guard Services', 'services', 'Kazanchis', 2, ['Security', 'Guards', 'Offices and homes'], H.hotel, { type: 'service' }, { rating: 4.3 }),
    place('bole-cctv-and-alarms', 'Bole CCTV and Alarms', 'services', 'Bole', 3, ['Security', 'CCTV', 'Alarms'], H.office, { type: 'service' }, { rating: 4.5 }),
    place('cmc-locksmith', 'CMC Locksmith', 'services', 'CMC', 1, ['Security', 'Locks', 'Emergency call-out'], H.pharmacy, { type: 'service' }, { rating: 4.4 }),
    // Tutoring
    place('arat-kilo-home-tutors', 'Arat Kilo Home Tutors', 'services', 'Arat Kilo', 2, ['Tutoring', 'Maths and science', 'Grades 1 to 12'], H.office, { type: 'service' }, { rating: 4.7 }),
    place('old-airport-english-tutors', 'Old Airport English Tutors', 'services', 'Old Airport', 2, ['Tutoring', 'English', 'Children and adults'], H.office, { type: 'service' }, { rating: 4.5 }),
    place('megenagna-exam-prep', 'Megenagna Exam Prep', 'services', 'Megenagna', 1, ['Tutoring', 'National exams', 'Small groups'], H.office, { type: 'service' }, { rating: 4.4 }),
    // Laundry
    place('bole-laundry-co', 'Bole Laundry Co.', 'services', 'Bole', 1, ['Laundry', 'Pick-up and drop-off'], H.office, { type: 'service' }, { featured: true, rating: 4.6 }),
    place('sarbet-wash-and-fold', 'Sarbet Wash and Fold', 'services', 'Sarbet', 1, ['Laundry', 'Ironing', 'Same day'], H.shop, { type: 'service' }, { rating: 4.3 }),
    place('piassa-dry-cleaners', 'Piassa Dry Cleaners', 'services', 'Piassa', 2, ['Laundry', 'Suits and dresses', 'Habesha kemis'], H.shop, { type: 'service' }, { rating: 4.5 }),
    // Delivery
    place('quick-courier-addis', 'Quick Courier Addis', 'services', 'Bole', 1, ['Delivery', 'Documents', 'Same day'], H.office, { type: 'service' }, { rating: 4.4 }),
    place('megenagna-motorbike-riders', 'Megenagna Motorbike Riders', 'services', 'Megenagna', 1, ['Delivery', 'Food and parcels', 'Open late'], H.late, { type: 'service' }, { rating: 4.2 }),
    place('kazanchis-grocery-runners', 'Kazanchis Grocery Runners', 'services', 'Kazanchis', 2, ['Delivery', 'Groceries', 'Market shopping'], H.shop, { type: 'service' }, { rating: 4.4 }),
    // Home: tradespeople visit you; furniture and decor shops take product questions
    place('summit-garden-care', 'Summit Garden Care', 'home', 'Summit', 2, ['Gardening', 'Landscaping', 'Tree trimming'], H.office, { type: 'service' }, { featured: true, rating: 4.5 }),
    place('old-airport-furniture-workshop', 'Old Airport Furniture Workshop', 'home', 'Old Airport', 3, ['Made to order', 'Wood', 'Upholstery'], H.shop, { type: 'order' }, { rating: 4.6 }),
    place('gerji-movers', 'Gerji Movers', 'home', 'Gerji', 2, ['House moves', 'Office moves', 'Packing'], H.office, { type: 'service' }, { rating: 4.3 }),
    place('megenagna-curtains-decor', 'Megenagna Curtains and Decor', 'home', 'Megenagna', 2, ['Curtains', 'Blinds', 'Carpets'], H.shop, { type: 'order' }, { rating: 4.2 }),
    // Pets: vets and groomers take appointments, supply shops take product questions
    place('old-airport-vet-clinic', 'Old Airport Vet Clinic', 'pets', 'Old Airport', 2, ['Veterinary', 'Vaccinations', 'Dogs and cats'], H.clinic,
      { type: 'appointment', slots: ['09:00', '10:30', '14:00', '16:00'], services: [['Check-up', 600], ['Vaccination', 800], ['Deworming', 350]] }, { featured: true, rating: 4.7 }),
    place('bole-pet-supplies', 'Bole Pet Supplies', 'pets', 'Bole', 2, ['Pet shops', 'Pet food', 'Leads and beds', 'Delivery'], H.shop, { type: 'order' }, { rating: 4.4 }),
    place('cmc-dog-grooming', 'CMC Dog Grooming', 'pets', 'CMC', 2, ['Grooming', 'Wash and clip', 'Nail trim'], H.shop,
      { type: 'appointment', slots: ['09:00', '11:00', '14:00', '16:00'], services: [['Wash and dry', 500], ['Full groom', 900], ['Nail trim', 200]] }, { rating: 4.5 }),
    place('kazanchis-pet-corner', 'Kazanchis Pet Corner', 'pets', 'Kazanchis', 2, ['Pet shops', 'Aquarium fish', 'Bird cages'], H.shop, { type: 'order' }, { rating: 4.2 }),
    place('gerji-pet-mart', 'Gerji Pet Mart', 'pets', 'Gerji', 1, ['Pet shops', 'Pet food', 'Toys and collars'], H.shop, { type: 'order' }, { rating: 4.3 }),
    place('bole-animal-hospital', 'Bole Animal Hospital', 'pets', 'Bole', 3, ['Veterinary', 'Surgery', 'X-ray', 'Emergencies'], H.clinic,
      { type: 'appointment', slots: ['08:30', '10:00', '11:30', '14:00', '16:00'], services: [['Consultation', 700], ['Vaccination', 850], ['Dental clean', 1800], ['Neutering', 3500]] }, { rating: 4.8 }),
    place('summit-vet-care', 'Summit Vet Care', 'pets', 'Summit', 1, ['Veterinary', 'Vaccinations', 'Farm animals'], H.clinic,
      { type: 'appointment', slots: ['09:00', '10:30', '14:00', '15:30'], services: [['Check-up', 450], ['Vaccination', 650], ['Deworming', 300]] }, { rating: 4.4 }),
    place('entoto-shepherd-kennels', 'Entoto Shepherd Kennels', 'pets', 'Arat Kilo', 3, ['Breeders', 'German shepherds', 'Vaccinated puppies'], H.office, { type: 'enquiry' }, { rating: 4.5 }),
    place('cmc-small-breeds', 'CMC Small Breeds', 'pets', 'CMC', 2, ['Breeders', 'Small dogs', 'Health records'], H.office, { type: 'enquiry' }, { rating: 4.2 }),
    place('sarbet-cattery', 'Sarbet Cattery', 'pets', 'Sarbet', 2, ['Breeders', 'Cats', 'Visits by arrangement'], H.office, { type: 'enquiry' }, { rating: 4.4 }),
    place('good-dog-academy', 'Good Dog Academy', 'pets', 'Old Airport', 2, ['Trainers', 'Puppy classes', 'Obedience'], H.shop,
      { type: 'appointment', slots: ['09:00', '11:00', '14:00', '16:00'], services: [['Puppy class', 400], ['Obedience session', 600], ['Behaviour assessment', 900]] }, { featured: true, rating: 4.7 }),
    place('bole-k9-training', 'Bole K9 Training', 'pets', 'Bole', 3, ['Trainers', 'Guard dogs', 'At your home'], H.office, { type: 'service' }, { rating: 4.5 }),
    place('gerji-paws-school', 'Gerji Paws School', 'pets', 'Gerji', 1, ['Trainers', 'Group classes', 'Lead walking'], H.shop,
      { type: 'appointment', slots: ['09:00', '11:00', '15:00'], services: [['Group class', 250], ['One-to-one session', 500]] }, { rating: 4.3 }),
    place('vet-at-home-addis', 'Vet at Home Addis', 'pets', 'Bole', 3, ['House doctor', 'Home visits', 'Vaccinations'], H.pharmacy, { type: 'service' }, { featured: true, rating: 4.8 }),
    place('doorstep-pet-doctor', 'Doorstep Pet Doctor', 'pets', 'CMC', 2, ['House doctor', 'Home visits', 'Elderly pets'], H.office, { type: 'service' }, { rating: 4.5 }),
    place('kazanchis-mobile-vet', 'Kazanchis Mobile Vet', 'pets', 'Kazanchis', 2, ['House doctor', 'Home visits', 'Check-ups'], H.office, { type: 'service' }, { rating: 4.4 }),
    place('sarbet-pet-boarding', 'Sarbet Pet Boarding', 'pets', 'Sarbet', 2, ['Boarding', 'Day care', 'Garden'], H.office, { type: 'service' }, { rating: 4.3 }),
    // Wellness
    place('sarbet-wellness-spa', 'Sarbet Wellness Spa', 'wellness', 'Sarbet', 3, ['Massage', 'Sauna', 'Steam'], H.shop,
      { type: 'appointment', slots: ['10:00', '12:00', '14:00', '16:00'], services: [['Full body massage, 60 minutes', 1600], ['Sauna and steam', 700], ['Aromatherapy', 1900]] }, { featured: true, rating: 4.7 }),
    place('bole-meditation-room', 'Bole Meditation Room', 'wellness', 'Bole', 2, ['Meditation', 'Breathwork', 'Evening classes'], H.gym,
      { type: 'daypass', price: 300, slots: ['07:00', '12:30', '18:00'] }, { rating: 4.6 }),
    place('arat-kilo-nutrition-clinic', 'Arat Kilo Nutrition Clinic', 'wellness', 'Arat Kilo', 2, ['Nutrition', 'Diet plans', 'Weight management'], H.clinic,
      { type: 'appointment', slots: ['09:00', '11:00', '14:00'], services: [['First consultation', 900], ['Follow-up', 500]] }, { rating: 4.4 }),
    place('gerji-counselling-centre', 'Gerji Counselling Centre', 'wellness', 'Gerji', 2, ['Counselling', 'Couples', 'Amharic and English'], H.clinic,
      { type: 'appointment', slots: ['09:00', '11:00', '14:00', '16:00'], services: [['Individual session', 1200], ['Couples session', 1800]] }, { rating: 4.8 }),
    place('kazanchis-sports-nutritionist', 'Kazanchis Sports Nutritionist', 'wellness', 'Kazanchis', 2, ['Nutrition', 'Meal plans', 'Athletes'], H.clinic,
      { type: 'appointment', slots: ['09:00', '11:00', '15:00'], services: [['Assessment and meal plan', 1100], ['Follow-up', 600]] }, { rating: 4.5 }),
    place('bole-supplement-store', 'Bole Supplement Store', 'wellness', 'Bole', 2, ['Supplements', 'Protein', 'Vitamins'], H.shop, { type: 'order' }, { rating: 4.4 }),
    place('megenagna-vitamin-shop', 'Megenagna Vitamin Shop', 'wellness', 'Megenagna', 1, ['Supplements', 'Vitamins', 'Herbal teas'], H.shop, { type: 'order' }, { rating: 4.3 }),
    place('gerji-wellness-spa', 'Gerji Wellness Spa', 'wellness', 'Gerji', 3, ['Spa', 'Massage', 'Sauna'], H.shop,
      { type: 'appointment', slots: ['10:00', '12:00', '14:00', '16:00'], services: [['Relaxation massage, 60 minutes', 1600], ['Deep tissue massage', 1900], ['Sauna and steam', 700]] }, { rating: 4.6 }),
    place('summit-hot-stone-spa', 'Summit Hot Stone Spa', 'wellness', 'Summit', 3, ['Spa', 'Hot stone', 'Aromatherapy'], H.shop,
      { type: 'appointment', slots: ['10:00', '13:00', '16:00'], services: [['Hot stone massage', 2300], ['Aromatherapy massage', 1800]] }, { rating: 4.5 }),
    place('kazanchis-sports-recovery-spa', 'Kazanchis Sports Recovery Spa', 'wellness', 'Kazanchis', 2, ['Spa', 'Sports massage', 'Ice bath'], H.shop,
      { type: 'appointment', slots: ['08:00', '10:00', '15:00', '18:00'], services: [['Sports massage', 1400], ['Ice bath and sauna', 900]] }, { rating: 4.4 }),
    // Gift shops
    place('bole-flowers-and-gifts', 'Bole Flowers and Gifts', 'gifts', 'Bole', 2, ['Flowers', 'Gift baskets', 'Same-day delivery'], H.shop, { type: 'order' }, { featured: true, rating: 4.6 }),
    place('piassa-souvenir-house', 'Piassa Souvenir House', 'gifts', 'Piassa', 1, ['Souvenirs', 'Coffee sets', 'Postcards'], H.shop, { type: 'order' }, { rating: 4.3 }),
    place('kazanchis-cake-and-card', 'Kazanchis Cake and Card', 'gifts', 'Kazanchis', 2, ['Cakes', 'Cards', 'Balloons'], H.shop, { type: 'order' }, { rating: 4.5 }),
    // Fashion
    place('bole-designer-boutique', 'Bole Designer Boutique', 'fashion', 'Bole', 3, ['Clothes', 'Ethiopian designers', 'Womenswear'], H.shop, { type: 'order' }, { featured: true, rating: 4.6 }),
    place('piassa-tailors', 'Piassa Tailors', 'fashion', 'Piassa', 2, ['Clothes', 'Suits', 'Made to measure'], H.shop, { type: 'order' }, { rating: 4.7 }),
    place('megenagna-shoe-gallery', 'Megenagna Shoe Gallery', 'fashion', 'Megenagna', 2, ['Footwear', 'Leather', 'Bags'], H.shop, { type: 'order' }, { rating: 4.2 }),
    place('cmc-kids-wear', 'CMC Kids Wear', 'fashion', 'CMC', 1, ['Clothes', 'Children', 'School uniforms'], H.shop, { type: 'order' }, { rating: 4.3 }),
    place('kazanchis-menswear-store', 'Kazanchis Menswear Store', 'fashion', 'Kazanchis', 2, ['Clothes', 'Menswear', 'Shirts'], H.shop, { type: 'order' }, { rating: 4.3 }),
    place('sarbet-habesha-dress-house', 'Sarbet Habesha Dress House', 'fashion', 'Sarbet', 3, ['Clothes', 'Habesha kemis', 'Wedding wear'], H.shop, { type: 'order' }, { rating: 4.7 }),
    place('bole-leather-workshop', 'Bole Leather Workshop', 'fashion', 'Bole', 3, ['Leather', 'Jackets', 'Belts and wallets'], H.shop, { type: 'order' }, { featured: true, rating: 4.8 }),
    place('piassa-leather-house', 'Piassa Leather House', 'fashion', 'Piassa', 2, ['Leather', 'Bags', 'Footwear'], H.shop, { type: 'order' }, { rating: 4.5 }),
    place('old-airport-bag-studio', 'Old Airport Bag Studio', 'fashion', 'Old Airport', 2, ['Bags', 'Handbags', 'Backpacks'], H.shop, { type: 'order' }, { rating: 4.4 }),
    place('megenagna-travel-bags', 'Megenagna Travel Bags', 'fashion', 'Megenagna', 1, ['Bags', 'Suitcases', 'School bags'], H.shop, { type: 'order' }, { rating: 4.1 }),
    place('bole-sneaker-corner', 'Bole Sneaker Corner', 'fashion', 'Bole', 2, ['Footwear', 'Sneakers', 'Sportswear'], H.shop, { type: 'order' }, { rating: 4.4 }),
    place('gerji-shoe-makers', 'Gerji Shoe Makers', 'fashion', 'Gerji', 2, ['Footwear', 'Handmade shoes', 'Repairs'], H.shop, { type: 'order' }, { rating: 4.6 }),
    place('piassa-gold-and-silver', 'Piassa Gold and Silver', 'fashion', 'Piassa', 3, ['Jewellery', 'Gold', 'Wedding rings'], H.shop, { type: 'order' }, { rating: 4.7 }),
    place('bole-silver-jewellery', 'Bole Silver Jewellery', 'fashion', 'Bole', 2, ['Jewellery', 'Silver', 'Ethiopian crosses'], H.shop, { type: 'order' }, { rating: 4.5 }),
    place('summit-bead-jewellery', 'Summit Bead Jewellery', 'fashion', 'Summit', 1, ['Jewellery', 'Beads', 'Handmade'], H.shop, { type: 'order' }, { rating: 4.2 }),
    // Handcrafts
    place('arat-kilo-weavers-coop', "Arat Kilo Weavers' Cooperative", 'handcrafts', 'Arat Kilo', 2, ['Handwoven cotton', 'Scarves', 'Netela'], H.shop, { type: 'order' }, { featured: true, rating: 4.8 }),
    place('piassa-silver-workshop', 'Piassa Silver Workshop', 'handcrafts', 'Piassa', 3, ['Silver', 'Crosses', 'Custom jewellery'], H.shop, { type: 'order' }, { rating: 4.6 }),
    place('sarbet-pottery-studio', 'Sarbet Pottery Studio', 'handcrafts', 'Sarbet', 2, ['Pottery', 'Jebena', 'Workshops'], H.shop, { type: 'order' }, { rating: 4.5 }),
    place('summit-basket-makers', 'Summit Basket Makers', 'handcrafts', 'Summit', 1, ['Baskets', 'Mesob', 'Weekends only'], H.weekend, { type: 'enquiry' }, { rating: 4.4 }),
    // Books: bookshops take product questions, reading rooms sell a day pass, libraries take questions
    place('kazanchis-book-corner', 'Kazanchis Book Corner', 'books', 'Kazanchis', 1, ['Bookshop', 'Stationery', 'Amharic titles'], H.shop, { type: 'order' }, { featured: true, rating: 4.7 }),
    place('bole-bookshop-and-cafe', 'Bole Bookshop and Café', 'books', 'Bole', 2, ['Bookshop', 'New releases', 'Coffee'], H.shop, { type: 'order' }, { rating: 4.6 }),
    place('piassa-second-hand-books', 'Piassa Second-hand Books', 'books', 'Piassa', 1, ['Second-hand', 'Rare books', 'Buy and sell'], H.shop, { type: 'order' }, { rating: 4.5 }),
    place('arat-kilo-academic-books', 'Arat Kilo Academic Books', 'books', 'Arat Kilo', 2, ['Bookshop', 'Textbooks', 'Second-hand'], H.shop, { type: 'order' }, { rating: 4.3 }),
    place('cmc-childrens-bookshop', "CMC Children's Bookshop", 'books', 'CMC', 2, ['Bookshop', 'Children', 'Amharic storybooks'], H.shop, { type: 'order' }, { rating: 4.6 }),
    place('megenagna-community-library', 'Megenagna Community Library', 'books', 'Megenagna', 1, ['Library', 'Free to join', 'Children'], H.office, { type: 'enquiry' }, { rating: 4.4 }),
    place('sarbet-reading-room', 'Sarbet Reading Room', 'books', 'Sarbet', 1, ['Library', 'Quiet study', 'Wi-Fi'], H.gym,
      { type: 'daypass', price: 150, slots: ['08:00', '12:00', '16:00'] }, { rating: 4.5 }),
    // Schools: ask about admissions and fees
    place('old-airport-international-academy', 'Old Airport International Academy', 'schools', 'Old Airport', 3, ['International curriculum', 'Primary', 'Secondary'], H.office, { type: 'enquiry' }, { featured: true, rating: 4.6 }),
    place('cmc-montessori-kindergarten', 'CMC Montessori Kindergarten', 'schools', 'CMC', 2, ['Kindergarten', 'Montessori', 'Ages 3 to 6'], H.office, { type: 'enquiry' }, { rating: 4.7 }),
    place('arat-kilo-language-centre', 'Arat Kilo Language Centre', 'schools', 'Arat Kilo', 1, ['English', 'Amharic for foreigners', 'Evening classes'], H.office, { type: 'enquiry' }, { rating: 4.4 }),
    place('megenagna-coding-school', 'Megenagna Coding School', 'schools', 'Megenagna', 2, ['Coding', 'Teens and adults', 'Weekend courses'], H.office, { type: 'enquiry' }, { rating: 4.5 }),
    // Date spots
    place('bole-rooftop-terrace', 'Bole Rooftop Terrace', 'date-spots', 'Bole', 3, ['Rooftop', 'Sunset views', 'Cocktails'], H.late,
      { type: 'table', slots: ['17:00', '18:00', '19:00', '20:00'] }, { featured: true, rating: 4.7 }),
    place('piassa-old-town-cafe', 'Piassa Old Town Café', 'date-spots', 'Piassa', 1, ['Coffee', 'Historic building', 'Quiet corners'], H.restaurant,
      { type: 'table', slots: ['10:00', '14:00', '16:00', '18:00'] }, { rating: 4.5 }),
    place('old-airport-garden-bistro', 'Old Airport Garden Bistro', 'date-spots', 'Old Airport', 2, ['Garden', 'Candlelit dinner', 'Wine'], H.restaurant,
      { type: 'table', slots: ['13:00', '18:00', '19:00', '20:00'] }, { rating: 4.6 }),
    place('gerji-hillside-picnic-park', 'Gerji Hillside Picnic Park', 'date-spots', 'Gerji', 1, ['Picnics', 'Walks', 'City views'], H.pool,
      { type: 'daypass', price: 100, slots: ['09:00', '12:00', '15:00'] }, { rating: 4.3 }),
    // Nightlife
    place('kazanchis-azmari-bet', 'Kazanchis Azmari Bet', 'nightlife', 'Kazanchis', 2, ['Live music', 'Azmari', 'Tej'], H.night,
      { type: 'table', slots: ['19:00', '20:00', '21:00', '22:00'] }, { featured: true, rating: 4.8 }),
    place('bole-jazz-lounge', 'Bole Jazz Lounge', 'nightlife', 'Bole', 3, ['Live music', 'Ethio-jazz', 'Cocktails'], H.night,
      { type: 'table', slots: ['19:00', '20:00', '21:00', '22:00'] }, { rating: 4.6 }),
    place('bole-club-row', 'Bole Club Row', 'nightlife', 'Bole', 3, ['DJ', 'Dancing', 'Late night'], H.night,
      { type: 'table', slots: ['21:00', '22:00', '23:00'] }, { rating: 4.2 }),
    place('piassa-live-band-house', 'Piassa Live Band House', 'nightlife', 'Piassa', 2, ['Live music', 'Ethiopian pop', 'Dance floor'], H.night,
      { type: 'table', slots: ['20:00', '21:00', '22:00'] }, { rating: 4.5 }),
    place('sarbet-acoustic-nights', 'Sarbet Acoustic Nights', 'nightlife', 'Sarbet', 2, ['Live music', 'Acoustic sets', 'Open mic'], H.night,
      { type: 'table', slots: ['19:00', '20:00', '21:00'] }, { rating: 4.4 }),
    place('bole-rooftop-dj-bar', 'Bole Rooftop DJ Bar', 'nightlife', 'Bole', 3, ['DJ', 'Afrobeats', 'Rooftop'], H.night,
      { type: 'table', slots: ['20:00', '21:00', '22:00', '23:00'] }, { featured: true, rating: 4.6 }),
    place('kazanchis-dj-lounge', 'Kazanchis DJ Lounge', 'nightlife', 'Kazanchis', 2, ['DJ', 'Amapiano', 'Cocktails'], H.night,
      { type: 'table', slots: ['21:00', '22:00', '23:00'] }, { rating: 4.3 }),
    place('megenagna-weekend-club', 'Megenagna Weekend Club', 'nightlife', 'Megenagna', 2, ['DJ', 'Live music', 'Dancing'], H.night,
      { type: 'table', slots: ['21:00', '22:00', '23:00'] }, { rating: 4.2 }),
    place('piassa-sports-bar', 'Piassa Sports Bar', 'nightlife', 'Piassa', 1, ['Football', 'Draught beer', 'Big screens'], H.late,
      { type: 'table', slots: ['17:00', '19:00', '21:00'] }, { rating: 4.3 }),
    // Ethiopian: culture, food and heritage
    place('habesha-cultural-hall', 'Habesha Cultural Hall', 'ethiopian', 'Bole', 2, ['Cultural show', 'Buffet', 'Eskista'], H.late,
      { type: 'table', slots: ['18:00', '19:00', '20:00'] }, { featured: true, rating: 4.7 }),
    place('arat-kilo-coffee-ceremony-house', 'Arat Kilo Coffee Ceremony House', 'ethiopian', 'Arat Kilo', 1, ['Coffee ceremony', 'Jebena buna', 'Popcorn'], H.restaurant,
      { type: 'table', slots: ['10:00', '14:00', '16:00'] }, { rating: 4.8 }),
    place('piassa-heritage-walks', 'Piassa Heritage Walks', 'ethiopian', 'Piassa', 2, ['Guided walks', 'History', 'Architecture'], H.pool,
      { type: 'daypass', price: 500, slots: ['09:00', '14:00'] }, { rating: 4.6 }),
    place('megenagna-injera-bakery', 'Megenagna Injera Bakery', 'ethiopian', 'Megenagna', 1, ['Injera', 'Teff', 'Fresh daily'], H.market, { type: 'order' }, { rating: 4.5 }),
    // Jobs: agencies and career desks, with a question box
    place('bole-careers-centre', 'Bole Careers Centre', 'jobs', 'Bole', 1, ['Vacancies', 'CV help', 'Graduates'], H.office, { type: 'enquiry' }, { featured: true, rating: 4.4 }),
    place('kazanchis-recruitment-agency', 'Kazanchis Recruitment Agency', 'jobs', 'Kazanchis', 1, ['Office jobs', 'Finance', 'NGO roles'], H.office, { type: 'enquiry' }, { rating: 4.3 }),
    place('hospitality-jobs-desk', 'Hospitality Jobs Desk', 'jobs', 'Bole', 1, ['Hotels', 'Restaurants', 'Part-time'], H.office, { type: 'enquiry' }, { rating: 4.2 }),
    place('megenagna-skills-and-jobs-hub', 'Megenagna Skills and Jobs Hub', 'jobs', 'Megenagna', 1, ['Training', 'Trades', 'Drivers'], H.office, { type: 'enquiry' }, { rating: 4.5 }),
    // Co-work spaces: a desk for the day
    place('bole-desk-club', 'Bole Desk Club', 'cowork', 'Bole', 2, ['Hot desks', 'Fast Wi-Fi', 'Meeting rooms'], H.gym,
      { type: 'daypass', price: 400, slots: ['08:00', '09:00', '13:00'] }, { featured: true, rating: 4.6 }),
    place('kazanchis-business-suites', 'Kazanchis Business Suites', 'cowork', 'Kazanchis', 3, ['Private offices', 'Reception', 'Backup power'], H.office,
      { type: 'daypass', price: 700, slots: ['09:00', '13:00'] }, { rating: 4.4 }),
    place('sarbet-creative-studio', 'Sarbet Creative Studio', 'cowork', 'Sarbet', 2, ['Designers', 'Photo studio', 'Community events'], H.office,
      { type: 'daypass', price: 350, slots: ['09:00', '13:00'] }, { rating: 4.5 }),
    place('cmc-study-lounge', 'CMC Study Lounge', 'cowork', 'CMC', 1, ['Quiet space', 'Students', 'Coffee included'], H.gym,
      { type: 'daypass', price: 200, slots: ['08:00', '12:00', '16:00'] }, { rating: 4.3 }),
    // City guide: tours take a booking per person, information desks take questions
    place('addis-city-walking-tours', 'Addis City Walking Tours', 'city-guide', 'Piassa', 2, ['Walking tour', 'History', 'English-speaking guide'], H.pool,
      { type: 'daypass', price: 800, slots: ['09:00', '14:00'] }, { featured: true, rating: 4.8 }),
    place('bole-visitor-information-desk', 'Bole Visitor Information Desk', 'city-guide', 'Bole', 1, ['Maps', 'First-time visitors', 'SIM and transport tips'], H.shop, { type: 'enquiry' }, { rating: 4.4 }),
    place('arat-kilo-museum-guides', 'Arat Kilo Museum Guides', 'city-guide', 'Arat Kilo', 1, ['Museums', 'Guided visit', 'Students'], H.pool,
      { type: 'daypass', price: 400, slots: ['10:00', '13:00', '15:00'] }, { rating: 4.6 }),
    place('gerji-hills-day-trips', 'Gerji Hills Day Trips', 'city-guide', 'Gerji', 2, ['Day trips', 'Hiking', 'City views'], H.pool,
      { type: 'daypass', price: 1200, slots: ['08:00'] }, { rating: 4.5 }),
    // Travel: agencies and ticket offices take questions; transfers ask for a date and pick-up address
    place('bole-travel-agency', 'Bole Travel Agency', 'travel', 'Bole', 2, ['Flights', 'Visas', 'Holiday packages'], H.office, { type: 'enquiry' }, { featured: true, rating: 4.5 }),
    place('airport-transfer-addis', 'Airport Transfer Addis', 'travel', 'Bole', 2, ['Airport pick-up', 'Open 24 hours', 'Fixed prices'], H.hotel, { type: 'service' }, { rating: 4.6 }),
    place('kazanchis-car-hire', 'Kazanchis Car Hire', 'travel', 'Kazanchis', 3, ['Car hire', 'With driver', '4x4'], H.office, { type: 'enquiry' }, { rating: 4.3 }),
    place('megenagna-bus-ticket-office', 'Megenagna Bus Ticket Office', 'travel', 'Megenagna', 1, ['Intercity buses', 'Tickets', 'Luggage'], H.market, { type: 'enquiry' }, { rating: 4.2 }),
    // Start-up guide: advisers take appointments with priced services; hubs and funders take questions
    place('kazanchis-business-registration-desk', 'Kazanchis Business Registration Desk', 'startup-guide', 'Kazanchis', 1, ['Registration', 'Trade licence', 'TIN'], H.office,
      { type: 'appointment', slots: ['09:00', '11:00', '14:00'], services: [['Company registration help', 1500], ['Trade licence renewal', 800]] }, { featured: true, rating: 4.6 }),
    place('bole-startup-incubator', 'Bole Start-up Incubator', 'startup-guide', 'Bole', 2, ['Incubator', 'Mentoring', 'Desk space'], H.office, { type: 'enquiry' }, { rating: 4.7 }),
    place('arat-kilo-innovation-hub', 'Arat Kilo Innovation Hub', 'startup-guide', 'Arat Kilo', 1, ['Incubator', 'Students', 'Workshops'], H.office, { type: 'enquiry' }, { rating: 4.5 }),
    place('bole-angel-investor-network', 'Bole Angel Investor Network', 'startup-guide', 'Bole', 3, ['Funding', 'Angel investors', 'Pitch nights'], H.office, { type: 'enquiry' }, { rating: 4.4 }),
    place('megenagna-small-business-loans', 'Megenagna Small Business Loans', 'startup-guide', 'Megenagna', 1, ['Funding', 'Microfinance', 'Loans'], H.office, { type: 'enquiry' }, { rating: 4.2 }),
    place('kazanchis-startup-lawyers', 'Kazanchis Start-up Lawyers', 'startup-guide', 'Kazanchis', 3, ['Legal', 'Contracts', 'Trademarks'], H.office,
      { type: 'appointment', slots: ['09:30', '11:30', '15:00'], services: [['First consultation', 1200], ['Shareholder agreement', 6000], ['Trademark filing', 4500]] }, { rating: 4.6 }),
    place('piassa-accounting-and-tax-office', 'Piassa Accounting and Tax Office', 'startup-guide', 'Piassa', 2, ['Accounting', 'Tax filing', 'Bookkeeping'], H.office,
      { type: 'appointment', slots: ['09:00', '10:30', '14:00', '16:00'], services: [['Tax consultation', 900], ['Monthly bookkeeping', 3500]] }, { rating: 4.5 }),
    place('cmc-business-plan-advisers', 'CMC Business Plan Advisers', 'startup-guide', 'CMC', 2, ['Business plans', 'Funding', 'Market research'], H.office,
      { type: 'appointment', slots: ['10:00', '13:00', '15:00'], services: [['Business plan review', 1500], ['Full business plan', 8000]] }, { rating: 4.3 }),
    // Social clubs: all take questions about joining
    place('bole-running-club', 'Bole Running Club', 'social-clubs', 'Bole', 1, ['Sports', 'Running', 'Weekend runs'], H.weekend, { type: 'enquiry' }, { featured: true, rating: 4.7 }),
    place('old-airport-tennis-and-social-club', 'Old Airport Tennis and Social Club', 'social-clubs', 'Old Airport', 3, ['Sports', 'Tennis', 'Members bar'], H.late, { type: 'enquiry' }, { rating: 4.5 }),
    place('piassa-book-club', 'Piassa Book Club', 'social-clubs', 'Piassa', 1, ['Books', 'Monthly meet-ups', 'Amharic and English'], H.weekend, { type: 'enquiry' }, { rating: 4.6 }),
    place('arat-kilo-chess-club', 'Arat Kilo Chess Club', 'social-clubs', 'Arat Kilo', 1, ['Games', 'Chess', 'Tournaments'], H.late, { type: 'enquiry' }, { rating: 4.4 }),
    place('kazanchis-board-game-nights', 'Kazanchis Board Game Nights', 'social-clubs', 'Kazanchis', 1, ['Games', 'Board games', 'Newcomers welcome'], H.late, { type: 'enquiry' }, { rating: 4.3 }),
    place('gerji-hiking-club', 'Gerji Hiking Club', 'social-clubs', 'Gerji', 1, ['Outdoors', 'Hiking', 'Day trips'], H.weekend, { type: 'enquiry' }, { rating: 4.6 }),
    place('bole-professionals-network', 'Bole Professionals Network', 'social-clubs', 'Bole', 2, ['Networking', 'Young professionals', 'Monthly mixers'], H.office, { type: 'enquiry' }, { rating: 4.3 }),
    place('sarbet-expat-social-club', 'Sarbet Expat Social Club', 'social-clubs', 'Sarbet', 2, ['Networking', 'Newcomers welcome', 'Language exchange'], H.late, { type: 'enquiry' }, { rating: 4.4 }),
    // Event organizers
    place('addis-stage-productions', 'Addis Stage Productions', 'event-organizers', 'Bole', 3, ['Concerts', 'Stage and lighting', 'Artist booking'], H.office,
      { type: 'appointment', slots: ['09:30', '11:00', '14:00', '16:00'], services: [['Event consultation', 1000], ['Site visit', 2000]] }, { featured: true, rating: 4.7 }),
    place('kazanchis-conference-partners', 'Kazanchis Conference Partners', 'event-organizers', 'Kazanchis', 3, ['Conferences', 'Registration desk', 'Interpreters'], H.office,
      { type: 'appointment', slots: ['09:30', '11:00', '14:00', '16:00'], services: [['Event consultation', 800]] }, { rating: 4.6 }),
    place('megenagna-expo-team', 'Megenagna Expo Team', 'event-organizers', 'Megenagna', 2, ['Exhibitions', 'Trade fairs', 'Stand building'], H.office, { type: 'enquiry' }, { rating: 4.4 }),
    place('piassa-festival-crew', 'Piassa Festival Crew', 'event-organizers', 'Piassa', 2, ['Festivals', 'Street food fairs', 'Cultural shows'], H.office, { type: 'enquiry' }, { rating: 4.5 }),
    place('summit-race-events', 'Summit Race Events', 'event-organizers', 'Summit', 2, ['Sport', 'Fun runs', 'Timing and medals'], H.office, { type: 'enquiry' }, { rating: 4.3 }),
    place('old-airport-charity-galas', 'Old Airport Charity Galas', 'event-organizers', 'Old Airport', 3, ['Fundraisers', 'Gala dinners', 'Auctions'], H.office, { type: 'enquiry' }, { rating: 4.4 }),
    // Art houses
    place('piassa-art-house', 'Piassa Art House', 'art-houses', 'Piassa', 2, ['Gallery', 'Paintings', 'Monthly exhibitions'], H.shop, { type: 'enquiry' }, { featured: true, rating: 4.7 }),
    place('arat-kilo-studio-collective', 'Arat Kilo Studio Collective', 'art-houses', 'Arat Kilo', 1, ['Artist studios', 'Open studio days', 'Sculpture'], H.shop, { type: 'enquiry' }, { rating: 4.6 }),
    place('bole-contemporary', 'Bole Contemporary', 'art-houses', 'Bole', 3, ['Gallery', 'Contemporary art', 'Art for sale'], H.shop, { type: 'order' }, { rating: 4.5 }),
    place('kazanchis-art-cinema', 'Kazanchis Art Cinema', 'art-houses', 'Kazanchis', 2, ['Film screenings', 'Ethiopian cinema', 'Talks'], H.late,
      { type: 'daypass', price: 200, slots: ['14:00', '17:00', '19:30'] }, { rating: 4.4 }),
    place('sarbet-painting-workshop', 'Sarbet Painting Workshop', 'art-houses', 'Sarbet', 2, ['Classes', 'Painting', 'Beginners welcome'], H.shop,
      { type: 'daypass', price: 450, slots: ['10:00', '14:00', '16:00'] }, { rating: 4.6 }),
    place('old-airport-photo-gallery', 'Old Airport Photo Gallery', 'art-houses', 'Old Airport', 2, ['Gallery', 'Photography', 'Prints for sale'], H.shop, { type: 'order' }, { rating: 4.3 }),
    // Agriculture
    place('summit-seed-and-fertilizer', 'Summit Seed and Fertilizer', 'agriculture', 'Summit', 1, ['Seeds', 'Fertilizer', 'Bulk orders'], H.shop, { type: 'order' }, { featured: true, rating: 4.5 }),
    place('gerji-farm-tools', 'Gerji Farm Tools', 'agriculture', 'Gerji', 2, ['Tools', 'Water pumps', 'Irrigation'], H.shop, { type: 'order' }, { rating: 4.3 }),
    place('cmc-poultry-supplies', 'CMC Poultry Supplies', 'agriculture', 'CMC', 1, ['Livestock', 'Poultry', 'Day-old chicks', 'Feed'], H.shop, { type: 'order' }, { rating: 4.4 }),
    place('megenagna-livestock-feed', 'Megenagna Livestock Feed', 'agriculture', 'Megenagna', 1, ['Livestock', 'Animal feed', 'Dairy cattle', 'Delivery'], H.market, { type: 'order' }, { rating: 4.2 }),
    place('bole-agri-advisory', 'Bole Agri Advisory', 'agriculture', 'Bole', 3, ['Advice', 'Soil testing', 'Business plans'], H.office,
      { type: 'appointment', slots: ['09:30', '11:00', '14:00', '16:00'], services: [['Farm consultation', 900], ['Soil test', 1500]] }, { rating: 4.6 }),
    place('sarbet-urban-gardens', 'Sarbet Urban Gardens', 'agriculture', 'Sarbet', 2, ['Seeds', 'Advice', 'Urban farming', 'Seedlings', 'Training'], H.weekend, { type: 'enquiry' }, { rating: 4.5 }),
    place('old-airport-agro-dealer', 'Old Airport Agro Dealer', 'agriculture', 'Old Airport', 1, ['Seeds', 'Crop protection', 'Vegetable seed'], H.shop, { type: 'order' }, { rating: 4.3 }),
    place('kazanchis-tractor-hire', 'Kazanchis Tractor Hire', 'agriculture', 'Kazanchis', 3, ['Tools', 'Tractor hire', 'Ploughing'], H.office, { type: 'service' }, { rating: 4.4 }),
    place('arat-kilo-tool-and-pump-repair', 'Arat Kilo Tool and Pump Repair', 'agriculture', 'Arat Kilo', 1, ['Tools', 'Repairs', 'Spare parts'], H.shop, { type: 'service' }, { rating: 4.2 }),
    place('gerji-dairy-supplies', 'Gerji Dairy Supplies', 'agriculture', 'Gerji', 2, ['Livestock', 'Milking equipment', 'Cattle health'], H.shop, { type: 'order' }, { rating: 4.4 }),
    place('piassa-farm-finance-desk', 'Piassa Farm Finance Desk', 'agriculture', 'Piassa', 2, ['Advice', 'Farm loans', 'Co-operatives'], H.office,
      { type: 'appointment', slots: ['09:30', '11:00', '14:00', '16:00'], services: [['Loan advice', 300], ['Co-operative set-up', 600]] }, { rating: 4.3 })
  ];

  // Events are dated relative to today, so the sample calendar always looks current
  const addisDay = offset => new Date(Date.now() + 3 * 3600e3 + offset * 86400e3).toISOString().slice(0, 10);
  const EVENTS = [
    ['ethio-jazz-night', 'Ethio-jazz night', 'Music', 'Kazanchis', 3, '20:00', 500, 80],
    ['street-food-fair', 'Street food fair', 'Food', 'Bole', 5, '11:00', 0, 400],
    ['addis-tech-meetup', 'Addis tech meetup', 'Business', 'Bole', 7, '18:00', 0, 120],
    ['entoto-trail-run', 'Entoto trail run 10K', 'Sport', 'Gerji', 9, '06:30', 350, 300],
    ['piassa-art-walk', 'Piassa art walk', 'Arts', 'Piassa', 12, '15:00', 150, 40],
    ['startup-pitch-night', 'Startup pitch night', 'Business', 'Kazanchis', 15, '18:30', 200, 100],
    ['kids-science-saturday', 'Kids science Saturday', 'Family', 'Arat Kilo', 18, '10:00', 100, 60],
    ['coffee-cupping-class', 'Coffee cupping class', 'Food', 'Sarbet', 21, '16:00', 600, 20]
  ].map(([slug, name, category, area, offset, time, price, capacity]) => ({
    slug, name, category, area, date: addisDay(offset), time, price, capacity,
    summary: 'A sample event for demonstration. Replace this with the organiser\'s real details, venue and programme.'
  }));

  // Government office guides: general steps only. Requirements change, so each guide tells readers to confirm with the office.
  const GUIDES = [
    {
      slug: 'passport', name: 'Getting an Ethiopian passport', office: 'Immigration and Citizenship Service', time: 'Usually a few weeks',
      docs: ['Proof of Ethiopian nationality, such as your Fayda or kebele ID', 'Birth certificate', 'Recent passport photos, if requested', 'Your old passport, if you are renewing'],
      steps: ['Check the latest requirements and apply online if the service offers it', 'Book or confirm your appointment', 'Pay the fee using the method the office accepts', 'Go to your appointment with original documents for biometrics', 'Track your application and collect your passport when it is ready']
    },
    {
      slug: 'fayda-national-id', name: 'Registering for a Fayda national ID', office: 'National ID Program registration centres', time: 'Registration usually takes one visit',
      docs: ['Any existing ID, such as a kebele ID, passport or driving licence', 'A phone number you can receive messages on'],
      steps: ['Find a registration centre or registration event near you', 'Bring your existing ID and phone', 'Give your details and biometrics (photo, fingerprints, iris)', 'Keep the registration slip or message you receive', 'Use your Fayda number for banking and government services once it is issued']
    },
    {
      slug: 'driving-licence', name: 'Getting a driving licence', office: 'Addis Ababa driver and vehicle licensing office', time: 'Several weeks, including training',
      docs: ['Valid ID', 'Medical certificate from an approved clinic', 'Passport photos', 'Certificate from a licensed driving school'],
      steps: ['Enrol at a licensed driving school for theory and practical training', 'Get a medical fitness certificate', 'Pass the theory test', 'Pass the practical driving test', 'Pay the licence fee and collect your licence']
    },
    {
      slug: 'tin-registration', name: 'Registering for a TIN', office: 'Ministry of Revenues or your local revenue office', time: 'Often the same day',
      docs: ['Valid ID or Fayda number', 'Passport photo, if requested', 'Business registration documents, for businesses'],
      steps: ['Go to the revenue office for your area, or check whether online registration is available', 'Fill in the taxpayer registration form', 'Submit your ID and supporting documents', 'Receive your Taxpayer Identification Number certificate']
    },
    {
      slug: 'business-licence', name: 'Getting a business licence (sole proprietor)', office: 'Trade bureau and Ministry of Trade services', time: 'From a few days to a few weeks',
      docs: ['Valid ID', 'TIN certificate', 'Proof of business premises, such as a lease agreement', 'Professional certificates, for regulated trades'],
      steps: ['Choose your business name and check that it is available', 'Register your TIN', 'Prepare your premises documents', 'Apply for commercial registration and the trade licence for your activity', 'Renew the licence every year by the deadline']
    }
  ].map(g => ({ ...g, note: 'Requirements, fees and offices change. Always confirm with the office or its official website before you go.' }));

  const REVIEWS = [
    ['gojo-kitchen', 'Sample reviewer', 5, 'Sample review. Great shiro and friendly staff.', -2],
    ['gojo-kitchen', 'Sample reviewer', 4, 'Sample review. Busy at lunch, so book ahead.', -3],
    ['lion-fitness-bole', 'Sample reviewer', 5, 'Sample review. Clean, well equipped and open early.', -4],
    ['bole-aqua-centre', 'Sample reviewer', 4, 'Sample review. The heated pool is lovely in the rainy season.', -5]
  ].map(([slug, name, stars, text, offset]) => ({ slug, name, stars, text, date: addisDay(offset) }));
  PLACES.forEach(p => { p.reviewCount = REVIEWS.filter(r => r.slug === p.slug).length; });

  window.SSA = { SITE, AREAS, AREA_NOTES, CATEGORIES, EVENT_CATEGORIES, TOPICS, PLANS, PLACES, EVENTS, GUIDES, REVIEWS };
})();
