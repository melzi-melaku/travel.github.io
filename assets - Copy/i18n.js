/* Search Sphere Addis — languages. English is the text written in app.js and data.js; this file holds the Amharic for it.
   The visitor's choice is saved on their device. To change a translation, edit the Amharic on the right of its line.
   Text that is not listed here (business names, tags, service names) is shown as written in data.js. */
(function () {
  'use strict';

  // ---------- Which language ----------
  const KEY = 'ssa_lang';
  let lang = 'en';
  try {
    const fromUrl = new URLSearchParams(location.search).get('lang');
    if (fromUrl === 'am' || fromUrl === 'en') localStorage.setItem(KEY, fromUrl);
    if (localStorage.getItem(KEY) === 'am') lang = 'am';
  } catch (e) { /* storage blocked: stay in English */ }
  const AM = lang === 'am';
  function setLang(next) {
    try { localStorage.setItem(KEY, next); } catch (e) { /* ignore */ }
    const u = new URL(location.href);
    if (u.searchParams.has('lang')) { u.searchParams.delete('lang'); location.replace(u.toString()); }
    else location.reload();
  }
  // Ethiopic letters: the full fonts in Amharic, and just the letters of the switch's label in English
  const font = document.createElement('link');
  font.rel = 'stylesheet';
  font.href = AM
    ? 'https://fonts.googleapis.com/css2?family=Noto+Sans+Ethiopic:wght@400;500;600;700&family=Noto+Serif+Ethiopic:wght@600;700&display=swap'
    : 'https://fonts.googleapis.com/css2?family=Noto+Sans+Ethiopic:wght@600&display=swap&text=' + encodeURIComponent('አማርኛ');
  document.head.appendChild(font);
  if (AM) document.documentElement.lang = 'am';

  // ---------- Category names and quick filters (kept apart because "Home" is also the front page link) ----------
  const CAT = {
    restaurants: 'ምግብ ቤቶች እና ካፌዎች', hotels: 'ሆቴሎች', wellness: 'ደህንነት', shops: 'ሱቆች', health: 'ፋርማሲዎች እና ክሊኒኮች',
    beauty: 'ውበት', services: 'አገልግሎቶች', home: 'ቤት', pets: 'የቤት እንስሳት', gifts: 'የስጦታ ሱቆች', fashion: 'ፋሽን',
    handcrafts: 'የእጅ ሥራዎች', books: 'መጻሕፍት', schools: 'ትምህርት ቤቶች', 'date-spots': 'የፍቅር ቀጠሮ ቦታዎች', nightlife: 'የምሽት መዝናኛ',
    ethiopian: 'ኢትዮጵያዊ', jobs: 'ሥራ', cowork: 'የጋራ የሥራ ቦታዎች', 'city-guide': 'የከተማ መመሪያ', travel: 'ጉዞ',
    'startup-guide': 'የስታርት-አፕ መመሪያ', 'social-clubs': 'ማኅበራዊ ክበቦች', 'event-organizers': 'የዝግጅት አዘጋጆች', 'art-houses': 'የሥነ ጥበብ ቤቶች', agriculture: 'ግብርና'
  };
  const SUB = {
    'Healthy': 'ጤናማ', 'Specialized': 'ልዩ ምግብ', 'Cafes': 'ካፌዎች', 'Ethiopian': 'የኢትዮጵያ ምግብ', 'High-end': 'ከፍተኛ ደረጃ',
    'Pet shops': 'የእንስሳት ሱቆች', 'Veterinary': 'የእንስሳት ሕክምና', 'Breeders': 'አርቢዎች', 'Trainers': 'አሰልጣኞች', 'House doctor': 'የቤት ለቤት ሐኪም',
    'Seeds': 'ዘሮች', 'Tools': 'መሣሪያዎች', 'Livestock': 'እንስሳት እርባታ', 'Advice': 'ምክር',
    'Gym': 'ጂም', 'Swim': 'ዋና', 'Spa': 'ስፓ', 'Nutrition': 'ሥነ-ምግብ', 'Supplements': 'ተጨማሪ ምግቦች',
    'Open markets': 'ክፍት ገበያዎች', 'Malls': 'የገበያ ማዕከላት', 'Bakery': 'ዳቦ ቤት', 'Meat': 'ሥጋ', 'Home': 'የቤት ዕቃዎች', 'Electronics': 'ኤሌክትሮኒክስ', 'Wholesale': 'ጅምላ',
    'Head spa': 'የራስ ስፓ', 'Salon': 'የውበት ሳሎን', 'Make-up': 'ሜካፕ', 'Dermatology': 'የቆዳ ሕክምና', 'Men': 'ለወንዶች',
    'Cleaning': 'ጽዳት', 'Security': 'ጥበቃ', 'Tutoring': 'የግል ትምህርት', 'Laundry': 'ልብስ ማጠቢያ', 'Delivery': 'ማድረስ', 'Movers': 'ዕቃ አጓጓዦች',
    'Clothes': 'ልብስ', 'Leather': 'ቆዳ', 'Bags': 'ቦርሳዎች', 'Footwear': 'ጫማ', 'Jewellery': 'ጌጣጌጥ',
    'Bookshop': 'መጻሕፍት መደብር', 'Library': 'ቤተ መጻሕፍት', 'Second-hand': 'ያገለገሉ', 'Children': 'ለልጆች', 'Amharic': 'አማርኛ',
    'Live': 'ቀጥታ ሙዚቃ', 'DJ': 'ዲጄ',
    'Registration': 'ምዝገባ', 'Funding': 'ፋይናንስ', 'Incubator': 'ኢንኩቤተር', 'Legal': 'የሕግ', 'Accounting': 'ሒሳብ',
    'Sports': 'ስፖርት', 'Books': 'መጻሕፍት', 'Games': 'ጨዋታዎች', 'Outdoors': 'ከቤት ውጭ', 'Networking': 'ትውውቅ'
  };

  // ---------- English text → Amharic ----------
  const DICT = {
    // Header and menu
    'Skip to content': 'ወደ ይዘቱ ዝለል',
    'Quick links': 'ፈጣን አገናኞች',
    'Subscribe': 'ይመዝገቡ',
    'Add your business': 'ንግድዎን ያስገቡ',
    'Contact': 'ያግኙን',
    'Language': 'ቋንቋ',
    'Search Sphere Addis home': 'የSearch Sphere Addis መነሻ ገጽ',
    'Search places, events and guides': 'ቦታዎችን፣ ዝግጅቶችን እና መመሪያዎችን ይፈልጉ',
    'Search restaurants, gyms, events, passport…': 'ምግብ ቤት፣ ጂም፣ ዝግጅት፣ ፓስፖርት… ይፈልጉ',
    'Search': 'ፈልግ',
    'Open menu': 'ምናሌ ክፈት',
    'Sections': 'ክፍሎች',
    'Home': 'መነሻ', 'Eat': 'ምግብ', 'Stay': 'ማረፊያ', 'Shops': 'ሱቆች', 'Health': 'ጤና', 'Beauty': 'ውበት', 'Wellness': 'ደህንነት',
    'Services': 'አገልግሎቶች', 'Nightlife': 'የምሽት መዝናኛ', 'Date spots': 'የፍቅር ቀጠሮ ቦታዎች', 'Jobs': 'ሥራ', 'Co-work': 'የጋራ ቢሮ',
    'Events': 'ዝግጅቶች', 'By area': 'በአካባቢ', 'Guides': 'መመሪያዎች', 'All': 'ሁሉም', 'All places': 'ሁሉም ቦታዎች',
    'place': 'ቦታ', 'event': 'ዝግጅት', 'guide': 'መመሪያ',
    'Loading…': 'በመጫን ላይ…',

    // Footer
    "Where to eat, stay, train and swim in Addis Ababa, what's on this week, and how to get things done at government offices.": 'በአዲስ አበባ የት እንደሚበሉ፣ እንደሚያርፉ፣ እንደሚሠለጥኑ እና እንደሚዋኙ፣ በዚህ ሳምንት ምን እንዳለ፣ እንዲሁም በመንግሥት መሥሪያ ቤቶች ጉዳይዎን እንዴት እንደሚያስፈጽሙ።',
    'Explore': 'ያስሱ',
    'All categories': 'ሁሉም ምድቦች',
    'Government guides': 'የመንግሥት አገልግሎት መመሪያዎች',
    'Talk to us': 'ያነጋግሩን',
    'The weekly digest': 'ሳምንታዊ መረጃ',
    'Events, openings and guide updates every Friday on our Telegram channel.': 'ዝግጅቶች፣ አዳዲስ ቦታዎች እና የመመሪያ ማሻሻያዎች በየዓርቡ በቴሌግራም ቻናላችን።',
    'Join the channel': 'ቻናሉን ይቀላቀሉ',
    'Choose topics': 'ርዕሶችን ይምረጡ',
    'Social media': 'ማኅበራዊ ሚዲያ',

    // Front page
    "What's on": 'ምን አለ',
    'Upcoming events': 'መጪ ዝግጅቶች',
    'Browse by category': 'በምድብ ያስሱ',
    'Open right now': 'አሁን ክፍት የሆኑ',
    'See everything open': 'ክፍት የሆኑትን ሁሉ ይመልከቱ',
    'Most places are closed right now. Check back in the morning.': 'አሁን አብዛኞቹ ቦታዎች ዝግ ናቸው። ጠዋት ተመልሰው ይመልከቱ።',
    'This week and next': 'በዚህ እና በሚቀጥለው ሳምንት',
    'All events': 'ሁሉም ዝግጅቶች',
    'Explore by area': 'በአካባቢ ያስሱ',
    'All areas': 'ሁሉም አካባቢዎች',
    'Sidebar': 'የጎን ክፍል',
    'Top rated': 'ከፍተኛ ደረጃ ያገኙ',
    'Your Friday digest': 'የዓርብ መረጃዎ',
    "The week's events, new places and guide updates, chosen by topic.": 'የሳምንቱ ዝግጅቶች፣ አዳዲስ ቦታዎች እና የመመሪያ ማሻሻያዎች፣ በመረጡት ርዕስ።',
    'Featured': 'ተመራጭ',
    'Free': 'ነጻ',
    'Photo placeholder': 'የፎቶ ቦታ', 'Lead photo placeholder': 'የዋና ፎቶ ቦታ', 'Event photo placeholder': 'የዝግጅት ፎቶ ቦታ', 'Map placeholder': 'የካርታ ቦታ',
    'Photo': 'ፎቶ', 'Lead photo': 'ዋና ፎቶ', 'Event photo': 'የዝግጅት ፎቶ',

    // Places list
    'Places': 'ቦታዎች',
    "Filter by area, price and what's open right now. Opening times use Addis Ababa time.": 'በአካባቢ፣ በዋጋ እና አሁን ክፍት በሆኑት ያጣሩ። የሥራ ሰዓቶች በአዲስ አበባ ሰዓት ናቸው።',
    'Category': 'ምድብ', 'Type': 'ዓይነት', 'Other': 'ሌላ',
    'What kind of business is it?': 'ንግዱ ምን ዓይነት ነው?', 'Say what kind of business it is.': 'ንግዱ ምን ዓይነት እንደሆነ ይግለጹ።',
    'e.g. Printing, car rental, photography': 'ለምሳሌ ማተሚያ፣ የመኪና ኪራይ፣ ፎቶግራፍ',
    'Sort by': 'ደርድር በ', 'Recommended': 'የሚመከሩ', 'Highest rated': 'ከፍተኛ ደረጃ', 'Price, low to high': 'ዋጋ፣ ከዝቅተኛ ወደ ከፍተኛ', 'Name': 'ስም',
    'Pages': 'ገጾች',
    'Keyword': 'ቁልፍ ቃል', 'e.g. vegan, sauna, Bole': 'ለምሳሌ vegan፣ sauna፣ ቦሌ',
    'Area': 'አካባቢ', 'Price': 'ዋጋ', 'Any price': 'ማንኛውም ዋጋ', 'Budget': 'ርካሽ', 'Mid-range': 'መካከለኛ', 'Upscale': 'ከፍተኛ',
    'Open now': 'አሁን ክፍት',
    'Clear filters': 'ማጣሪያዎችን አጽዳ',
    'Nothing matches those filters. Try clearing one.': 'ከእነዚህ ማጣሪያዎች ጋር የሚስማማ የለም። አንዱን ለማጽዳት ይሞክሩ።',

    // Place page
    'Browse all places': 'ሁሉንም ቦታዎች ያስሱ',
    "We couldn't find that place": 'ያንን ቦታ ማግኘት አልቻልንም',
    "We couldn't find that event": 'ያንን ዝግጅት ማግኘት አልቻልንም',
    "We couldn't find that guide": 'ያንን መመሪያ ማግኘት አልቻልንም',
    'It may have moved or finished.': 'ተዛውሮ ወይም አብቅቶ ሊሆን ይችላል።',
    'Sunday': 'እሑድ', 'Monday': 'ሰኞ', 'Tuesday': 'ማክሰኞ', 'Wednesday': 'ረቡዕ', 'Thursday': 'ሐሙስ', 'Friday': 'ዓርብ', 'Saturday': 'ቅዳሜ',
    'Reserve a table': 'ጠረጴዛ ያስይዙ', 'Request a room': 'ክፍል ይጠይቁ', 'Book a day pass': 'የቀን መግቢያ ያስይዙ', 'Book a swim session': 'የዋና ጊዜ ያስይዙ',
    'Request a visit': 'አገልግሎት ይጠይቁ', 'Book an appointment': 'ቀጠሮ ያስይዙ', 'Ask the market': 'ገበያውን ይጠይቁ', 'Ask a question': 'ጥያቄ ይጠይቁ',
    'Check a medicine is in stock': 'መድኃኒት መኖሩን ያረጋግጡ', 'Ask about a product': 'ስለ ዕቃ ይጠይቁ',
    'Open 24 hours': '24 ሰዓት ክፍት',
    'About': 'ስለ ቦታው', 'Reviews': 'አስተያየቶች',
    'No reviews yet. Be the first.': 'እስካሁን አስተያየት የለም። የመጀመሪያው ይሁኑ።',
    'Write a review': 'አስተያየት ይጻፉ', 'Your rating': 'የእርስዎ ደረጃ', 'Your review': 'አስተያየትዎ',
    'Enter your name.': 'ስምዎን ያስገቡ።', 'Write a short review.': 'አጭር አስተያየት ይጻፉ።',
    'Send your review by': 'አስተያየትዎን የሚልኩበት',
    "Our editors read every review before it's published.": 'አዘጋጆቻችን እያንዳንዱን አስተያየት ከመታተሙ በፊት ያነብባሉ።',
    'Similar places': 'ተመሳሳይ ቦታዎች', 'Opening hours': 'የሥራ ሰዓት', 'Closed': 'ዝግ',
    'Call': 'ደውል', 'Map': 'ካርታ',
    'Choose a star rating.': 'የኮከብ ደረጃ ይምረጡ።',

    // Forms and sending
    'Message ready': 'መልእክቱ ዝግጁ ነው', 'Review ready to send': 'አስተያየቱ ለመላክ ዝግጁ ነው', 'Room request ready': 'የክፍል ጥያቄው ዝግጁ ነው',
    'Request ready': 'ጥያቄው ዝግጁ ነው', 'Question ready': 'ጥያቄው ዝግጁ ነው', 'Appointment request ready': 'የቀጠሮ ጥያቄው ዝግጁ ነው',
    'Booking request ready': 'የቦታ ማስያዣ ጥያቄው ዝግጁ ነው', 'Ticket request ready': 'የትኬት ጥያቄው ዝግጁ ነው', 'Sign-up ready': 'ምዝገባው ዝግጁ ነው',
    'Listing ready to send': 'ዝርዝሩ ለመላክ ዝግጁ ነው',
    'Change details': 'ዝርዝሩን ቀይር',
    'This field is required.': 'ይህ መስክ ያስፈልጋል።',
    'Enter a valid email address, for example name@example.com.': 'ትክክለኛ የኢሜይል አድራሻ ያስገቡ፣ ለምሳሌ name@example.com።',
    'Enter a valid phone number, for example +251 911 234 567.': 'ትክክለኛ ስልክ ቁጥር ያስገቡ፣ ለምሳሌ +251 911 234 567።',
    'Phone': 'ስልክ', 'Enter your phone number.': 'ስልክ ቁጥርዎን ያስገቡ።',

    // Booking boxes
    'We pass your request to the place and reply to confirm. Nothing is booked until you get that reply.': 'ጥያቄዎን ለቦታው አስተላልፈን ለማረጋገጥ እንመልስልዎታለን። ያ መልስ እስኪደርስዎ ድረስ ምንም አልተያዘም።',
    'Send your request by': 'ጥያቄዎን የሚልኩበት',
    'Check-in': 'የመግቢያ ቀን', 'Check-out': 'የመውጫ ቀን',
    'Choose a check-in date.': 'የመግቢያ ቀን ይምረጡ።', 'Choose a check-out date.': 'የመውጫ ቀን ይምረጡ።',
    'Guests': 'እንግዶች', 'Rooms': 'ክፍሎች',
    'Estimated total': 'ግምታዊ ጠቅላላ',
    'Check-out must be after check-in.': 'የመውጫ ቀን ከመግቢያ ቀን በኋላ መሆን አለበት።',
    'Online requests are for up to 14 nights. Message us for longer stays.': 'የመስመር ላይ ጥያቄ እስከ 14 ሌሊት ብቻ ነው። ለረጅም ቆይታ መልእክት ይላኩልን።',
    'Preferred date': 'የሚመርጡት ቀን', 'Choose a date.': 'ቀን ይምረጡ።',
    'Address': 'አድራሻ', 'Enter the address.': 'አድራሻውን ያስገቡ።', 'Sub-city, street, landmark': 'ክፍለ ከተማ፣ መንገድ፣ ምልክት',
    'What do you need?': 'ምን ያስፈልግዎታል?', 'Describe what you need.': 'የሚያስፈልግዎትን ይግለጹ።',
    'Medicine name and strength': 'የመድኃኒቱ ስም እና መጠን', 'What are you looking for?': 'ምን እየፈለጉ ነው?',
    'Enter the medicine you need.': 'የሚፈልጉትን መድኃኒት ያስገቡ።', 'Tell the shop what you need.': 'የሚፈልጉትን ለሱቁ ይንገሩ።',
    'e.g. Paracetamol 500 mg, 1 pack': 'ለምሳሌ ፓራሲታሞል 500 ሚ.ግ፣ 1 እሽግ', 'Item, size, colour, how many': 'ዕቃ፣ መጠን፣ ቀለም፣ ብዛት',
    'If they have it': 'ካላቸው', "I'll collect it": 'እኔ እወስደዋለሁ', 'Deliver it': 'ይድረስልኝ',
    'Delivery address': 'የማድረሻ አድራሻ', 'Enter the delivery address.': 'የማድረሻ አድራሻውን ያስገቡ።',
    'For prescription medicines, bring your prescription. The pharmacist will advise you; this site does not give medical advice.': 'በሐኪም ትእዛዝ ለሚሸጡ መድኃኒቶች የሐኪም ትእዛዝዎን ይዘው ይምጡ። ፋርማሲስቱ ያማክርዎታል፤ ይህ ድረ-ገጽ የሕክምና ምክር አይሰጥም።',
    'Send your question by': 'ጥያቄዎን የሚልኩበት',
    'No booking needed. Just turn up during opening hours. Questions about stalls, prices or bulk orders?': 'ቦታ ማስያዝ አያስፈልግም። በሥራ ሰዓት ብቻ ይምጡ። ስለ መደብሮች፣ ዋጋ ወይም የጅምላ ግዢ ጥያቄ አለዎት?',
    'No booking needed. Send your question and we will pass it on.': 'ቦታ ማስያዝ አያስፈልግም። ጥያቄዎን ይላኩ፣ እኛ እናስተላልፋለን።',
    'Your question': 'ጥያቄዎ', 'Write your question.': 'ጥያቄዎን ይጻፉ።',
    'e.g. Who sells berbere by the kilo?': 'ለምሳሌ በርበሬ በኪሎ የሚሸጠው ማነው?',
    'e.g. What are the fees and how do I apply?': 'ለምሳሌ ክፍያው ስንት ነው? እንዴት ማመልከት እችላለሁ?',
    'Ask by': 'የሚጠይቁበት',
    'Service': 'አገልግሎት', 'Party size': 'የሰው ብዛት', 'People': 'ሰዎች',
    'Paid at the clinic': 'በክሊኒኩ ይከፈላል',
    'Date': 'ቀን', 'Time': 'ሰዓት', 'Notes (optional)': 'ማስታወሻ (አማራጭ)',
    'Birthday, high chair, outdoor table': 'ልደት፣ የሕፃን ወንበር፣ የውጭ ጠረጴዛ', 'Anything we should know': 'ማወቅ ያለብን ነገር ካለ',
    'Reservation': 'ማስያዣ', 'Fee': 'ክፍያ', 'Total, paid on arrival': 'ጠቅላላ፣ ሲደርሱ የሚከፈል',
    'Passed': 'አልፏል',
    'No times left today. Try another date.': 'ዛሬ የቀረ ሰዓት የለም። ሌላ ቀን ይሞክሩ።',
    'Choose a time.': 'ሰዓት ይምረጡ።',

    // Events
    "What's on in Addis Ababa": 'በአዲስ አበባ ምን አለ',
    'Concerts, food fairs, runs, meetups and family days. Reserve tickets with one message.': 'ኮንሰርቶች፣ የምግብ ባዛሮች፣ ሩጫዎች፣ ስብሰባዎች እና የቤተሰብ ቀናት። በአንድ መልእክት ትኬት ያስይዙ።',
    'When': 'መቼ', 'All upcoming': 'መጪዎቹ ሁሉ', 'Next 7 days': 'የሚቀጥሉት 7 ቀናት', 'This weekend': 'በዚህ ቅዳሜና እሑድ', 'Next 30 days': 'የሚቀጥሉት 30 ቀናት',
    'No events match. Try a longer date range.': 'የሚስማማ ዝግጅት የለም። ረዘም ያለ ጊዜ ይሞክሩ።',
    'See all events': 'ሁሉንም ዝግጅቶች ይመልከቱ', 'Free entry': 'መግቢያ በነጻ', 'More events': 'ተጨማሪ ዝግጅቶች',
    'Get tickets': 'ትኬት ያግኙ', 'Reserve a free place': 'ነጻ ቦታ ያስይዙ', 'This event has finished.': 'ይህ ዝግጅት አብቅቷል።',
    'Tickets': 'ትኬቶች', 'Total': 'ጠቅላላ', 'Reserve by': 'የሚያስይዙበት',
    "We'll reply to confirm your place.": 'ቦታዎን ለማረጋገጥ እንመልስልዎታለን።',
    "Pay at the door or by Telebirr. We'll reply to confirm your place.": 'በመግቢያው ላይ ወይም በቴሌብር ይክፈሉ። ቦታዎን ለማረጋገጥ እንመልስልዎታለን።',
    'Event': 'ዝግጅት',
    'Music': 'ሙዚቃ', 'Food': 'ምግብ', 'Business': 'ንግድ', 'Sport': 'ስፖርት', 'Arts': 'ጥበብ', 'Family': 'ቤተሰብ',
    'Ethio-jazz night': 'የኢትዮ-ጃዝ ምሽት', 'Street food fair': 'የጎዳና ምግብ ባዛር', 'Addis tech meetup': 'የአዲስ ቴክ ስብሰባ',
    'Entoto trail run 10K': 'የእንጦጦ 10 ኪ.ሜ የተራራ ሩጫ', 'Piassa art walk': 'የፒያሳ የጥበብ ጉዞ', 'Startup pitch night': 'የስታርት-አፕ ሐሳብ ማቅረቢያ ምሽት',
    'Kids science Saturday': 'የልጆች ሳይንስ ቅዳሜ', 'Coffee cupping class': 'የቡና ቅምሻ ትምህርት',
    "A sample event for demonstration. Replace this with the organiser's real details, venue and programme.": 'ለማሳያ የቀረበ የናሙና ዝግጅት። ይህን በአዘጋጁ ትክክለኛ ዝርዝር፣ ቦታ እና መርሐ ግብር ይተኩ።',

    // Areas
    'Addis Ababa': 'አዲስ አበባ',
    'Arat Kilo': 'አራት ኪሎ', 'Bole': 'ቦሌ', 'CMC': 'ሲኤምሲ', 'Gerji': 'ገርጂ', 'Kazanchis': 'ካዛንቺስ', 'Megenagna': 'መገናኛ',
    'Old Airport': 'ኦልድ ኤርፖርት', 'Piassa': 'ፒያሳ', 'Sarbet': 'ሳር ቤት', 'Summit': 'ሰሚት',
    'Addis Ababa by area': 'አዲስ አበባ በአካባቢ',
    "Choose a neighbourhood, then what you're looking for there.": 'ሰፈር ይምረጡ፣ ከዚያ እዚያ የሚፈልጉትን።',
    'Looking for': 'የሚፈልጉት', 'Anything': 'ማንኛውም',
    'No listings yet.': 'እስካሁን ዝርዝር የለም።',
    'Historic quarter in the north, close to the university.': 'በሰሜን የሚገኝ ታሪካዊ ሰፈር፣ ለዩኒቨርሲቲው ቅርብ።',
    'The airport, Bole Road, cafés, hotels and shopping.': 'አየር ማረፊያው፣ የቦሌ መንገድ፣ ካፌዎች፣ ሆቴሎች እና ግብይት።',
    'Residential neighbourhood on the east side.': 'በምሥራቅ በኩል የሚገኝ የመኖሪያ ሰፈር።',
    'Growing residential area east of Bole.': 'ከቦሌ በስተምሥራቅ እያደገ ያለ የመኖሪያ አካባቢ።',
    'Offices, hotels and evenings out near the centre.': 'በመሃል ከተማ አቅራቢያ ቢሮዎች፣ ሆቴሎች እና የምሽት መዝናኛ።',
    'Busy junction on the ring road, with shops and transport.': 'በቀለበት መንገድ ላይ የሚገኝ ሞቅ ያለ መገናኛ፣ ከሱቆች እና ትራንስፖርት ጋር።',
    'Quiet, leafy residential area in the south-west.': 'በደቡብ ምዕራብ የሚገኝ ጸጥ ያለና አረንጓዴ የመኖሪያ አካባቢ።',
    'The old city centre, with historic buildings and cafés.': 'የድሮው የከተማ መሃል፣ ከታሪካዊ ሕንፃዎች እና ካፌዎች ጋር።',
    'Residential south-west, with garden cafés.': 'በደቡብ ምዕራብ የሚገኝ የመኖሪያ አካባቢ፣ ከአትክልት ካፌዎች ጋር።',
    'Residential area on the eastern edge of the city.': 'በከተማው ምሥራቃዊ ጠርዝ የሚገኝ የመኖሪያ አካባቢ።',

    // Government guides
    'Guide': 'መመሪያ',
    'Government office guides': 'የመንግሥት መሥሪያ ቤት መመሪያዎች',
    'Plain-language checklists for common paperwork in Addis Ababa: what to bring, the steps, and how long it usually takes.': 'በአዲስ አበባ ለተለመዱ የሰነድ ጉዳዮች በቀላል ቋንቋ የተዘጋጁ ዝርዝሮች፦ ምን ይዘው እንደሚመጡ፣ ደረጃዎቹ እና ብዙውን ጊዜ ምን ያህል ጊዜ እንደሚወስድ።',
    'Requirements, fees and offices change often. Treat these guides as a starting point and confirm with the office or its official website before you go.': 'መስፈርቶች፣ ክፍያዎች እና ቢሮዎች ብዙ ጊዜ ይለወጣሉ። እነዚህን መመሪያዎች እንደ መነሻ ይጠቀሙ፤ ከመሄድዎ በፊት ከመሥሪያ ቤቱ ወይም ከይፋዊ ድረ-ገጹ ያረጋግጡ።',
    'Requirements, fees and offices change. Always confirm with the office or its official website before you go.': 'መስፈርቶች፣ ክፍያዎች እና ቢሮዎች ይለወጣሉ። ከመሄድዎ በፊት ሁልጊዜ ከመሥሪያ ቤቱ ወይም ከይፋዊ ድረ-ገጹ ያረጋግጡ።',
    'See all guides': 'ሁሉንም መመሪያዎች ይመልከቱ',
    'What to bring': 'ምን ይዘው ይምጡ', 'Steps': 'ደረጃዎች', 'Clear my ticks': 'ምልክቶቼን አጽዳ', 'Print checklist': 'ዝርዝሩን አትም',
    'Other guides': 'ሌሎች መመሪያዎች', 'Get guide updates': 'የመመሪያ ማሻሻያዎችን ያግኙ',
    'We post on our Telegram channel when requirements change.': 'መስፈርቶች ሲለወጡ በቴሌግራም ቻናላችን እናሳውቃለን።',
    'Getting an Ethiopian passport': 'የኢትዮጵያ ፓስፖርት ማውጣት',
    'Immigration and Citizenship Service': 'የኢሚግሬሽንና ዜግነት አገልግሎት',
    'Usually a few weeks': 'ብዙውን ጊዜ ጥቂት ሳምንታት',
    'Proof of Ethiopian nationality, such as your Fayda or kebele ID': 'የኢትዮጵያ ዜግነት ማረጋገጫ፣ ለምሳሌ የፋይዳ ወይም የቀበሌ መታወቂያ',
    'Birth certificate': 'የልደት የምስክር ወረቀት',
    'Recent passport photos, if requested': 'ከተጠየቀ የቅርብ ጊዜ የፓስፖርት ፎቶዎች',
    'Your old passport, if you are renewing': 'እያደሱ ከሆነ የቀድሞ ፓስፖርትዎ',
    'Check the latest requirements and apply online if the service offers it': 'የቅርብ ጊዜ መስፈርቶችን ይመልከቱ፤ አገልግሎቱ የሚፈቅድ ከሆነ በመስመር ላይ ያመልክቱ',
    'Book or confirm your appointment': 'ቀጠሮ ይያዙ ወይም ያረጋግጡ',
    'Pay the fee using the method the office accepts': 'ክፍያውን መሥሪያ ቤቱ በሚቀበለው መንገድ ይክፈሉ',
    'Go to your appointment with original documents for biometrics': 'ለባዮሜትሪክስ ዋና ሰነዶችዎን ይዘው በቀጠሮዎ ይገኙ',
    'Track your application and collect your passport when it is ready': 'ማመልከቻዎን ይከታተሉ፤ ፓስፖርትዎ ሲደርስ ይውሰዱ',
    'Registering for a Fayda national ID': 'ለፋይዳ ብሔራዊ መታወቂያ መመዝገብ',
    'National ID Program registration centres': 'የብሔራዊ መታወቂያ ፕሮግራም የምዝገባ ማዕከላት',
    'Registration usually takes one visit': 'ምዝገባው ብዙውን ጊዜ በአንድ ጊዜ ይጠናቀቃል',
    'Any existing ID, such as a kebele ID, passport or driving licence': 'ያለዎት ማንኛውም መታወቂያ፣ ለምሳሌ የቀበሌ መታወቂያ፣ ፓስፖርት ወይም መንጃ ፈቃድ',
    'A phone number you can receive messages on': 'መልእክት መቀበል የሚችሉበት ስልክ ቁጥር',
    'Find a registration centre or registration event near you': 'በአቅራቢያዎ ያለ የምዝገባ ማዕከል ወይም የምዝገባ መርሐ ግብር ይፈልጉ',
    'Bring your existing ID and phone': 'ያለዎትን መታወቂያ እና ስልክዎን ይዘው ይምጡ',
    'Give your details and biometrics (photo, fingerprints, iris)': 'መረጃዎን እና ባዮሜትሪክስዎን (ፎቶ፣ የጣት አሻራ፣ የዓይን አይሪስ) ይስጡ',
    'Keep the registration slip or message you receive': 'የሚሰጥዎትን የምዝገባ ደረሰኝ ወይም መልእክት ያስቀምጡ',
    'Use your Fayda number for banking and government services once it is issued': 'የፋይዳ ቁጥርዎ ሲወጣ ለባንክ እና ለመንግሥት አገልግሎቶች ይጠቀሙበት',
    'Getting a driving licence': 'መንጃ ፈቃድ ማውጣት',
    'Addis Ababa driver and vehicle licensing office': 'የአዲስ አበባ የአሽከርካሪና ተሽከርካሪ ፈቃድ ቢሮ',
    'Several weeks, including training': 'ሥልጠናን ጨምሮ በርካታ ሳምንታት',
    'Valid ID': 'የሚሠራ መታወቂያ',
    'Medical certificate from an approved clinic': 'ከተፈቀደ ክሊኒክ የሕክምና የምስክር ወረቀት',
    'Passport photos': 'የፓስፖርት ፎቶዎች',
    'Certificate from a licensed driving school': 'ፈቃድ ካለው የአሽከርካሪ ማሠልጠኛ የምስክር ወረቀት',
    'Enrol at a licensed driving school for theory and practical training': 'ለንድፈ ሐሳብ እና ለተግባር ሥልጠና ፈቃድ ባለው የአሽከርካሪ ማሠልጠኛ ይመዝገቡ',
    'Get a medical fitness certificate': 'የጤና ብቃት የምስክር ወረቀት ያግኙ',
    'Pass the theory test': 'የንድፈ ሐሳብ ፈተናውን ይለፉ',
    'Pass the practical driving test': 'የተግባር የመንዳት ፈተናውን ይለፉ',
    'Pay the licence fee and collect your licence': 'የፈቃድ ክፍያውን ከፍለው መንጃ ፈቃድዎን ይውሰዱ',
    'Registering for a TIN': 'ለግብር ከፋይ መለያ ቁጥር (TIN) መመዝገብ',
    'Ministry of Revenues or your local revenue office': 'የገቢዎች ሚኒስቴር ወይም የአካባቢዎ የገቢዎች ቢሮ',
    'Often the same day': 'ብዙ ጊዜ በዚያው ቀን',
    'Valid ID or Fayda number': 'የሚሠራ መታወቂያ ወይም የፋይዳ ቁጥር',
    'Passport photo, if requested': 'ከተጠየቀ የፓስፖርት ፎቶ',
    'Business registration documents, for businesses': 'ለንግድ ድርጅቶች የንግድ ምዝገባ ሰነዶች',
    'Go to the revenue office for your area, or check whether online registration is available': 'ወደ አካባቢዎ የገቢዎች ቢሮ ይሂዱ፣ ወይም የመስመር ላይ ምዝገባ መኖሩን ይመልከቱ',
    'Fill in the taxpayer registration form': 'የግብር ከፋይ የምዝገባ ቅጹን ይሙሉ',
    'Submit your ID and supporting documents': 'መታወቂያዎን እና ደጋፊ ሰነዶችዎን ያቅርቡ',
    'Receive your Taxpayer Identification Number certificate': 'የግብር ከፋይ መለያ ቁጥር የምስክር ወረቀትዎን ይቀበሉ',
    'Getting a business licence (sole proprietor)': 'የንግድ ፈቃድ ማውጣት (የግል ነጋዴ)',
    'Trade bureau and Ministry of Trade services': 'የንግድ ቢሮ እና የንግድ ሚኒስቴር አገልግሎቶች',
    'From a few days to a few weeks': 'ከጥቂት ቀናት እስከ ጥቂት ሳምንታት',
    'TIN certificate': 'የTIN የምስክር ወረቀት',
    'Proof of business premises, such as a lease agreement': 'የንግድ ቦታ ማረጋገጫ፣ ለምሳሌ የኪራይ ውል',
    'Professional certificates, for regulated trades': 'ቁጥጥር ለሚደረግባቸው የሥራ ዘርፎች የሙያ የምስክር ወረቀቶች',
    'Choose your business name and check that it is available': 'የንግድ ስምዎን መርጠው አለመያዙን ያረጋግጡ',
    'Register your TIN': 'TIN ይመዝገቡ',
    'Prepare your premises documents': 'የንግድ ቦታ ሰነዶችዎን ያዘጋጁ',
    'Apply for commercial registration and the trade licence for your activity': 'ለንግድ ምዝገባ እና ለሥራ ዘርፍዎ የንግድ ፈቃድ ያመልክቱ',
    'Renew the licence every year by the deadline': 'ፈቃዱን በየዓመቱ ከቀነ ገደቡ በፊት ያድሱ',

    // Search
    'Search Addis Ababa': 'አዲስ አበባን ይፈልጉ',
    'Use the search box above to find places, events and government guides.': 'ቦታዎችን፣ ዝግጅቶችን እና የመንግሥት መመሪያዎችን ለማግኘት ከላይ ያለውን የፍለጋ ሳጥን ይጠቀሙ።',
    'Nothing found. Try a shorter word, such as “gym”, “Bole” or “passport”.': 'ምንም አልተገኘም። እንደ “gym”፣ “ቦሌ” ወይም “ፓስፖርት” ያለ አጭር ቃል ይሞክሩ።',
    'No results.': 'ውጤት የለም።',

    // Subscribe
    'Your Addis digest': 'የአዲስ አበባ መረጃዎ',
    'Pick what you care about. The digest comes on Telegram or WhatsApp, weekly or daily.': 'የሚፈልጉትን ይምረጡ። መረጃው በቴሌግራም ወይም በዋትስአፕ፣ በየሳምንቱ ወይም በየቀኑ ይደርስዎታል።',
    'The quick way': 'ፈጣኑ መንገድ',
    'Join our Telegram channel for every update, all topics.': 'ሁሉንም መረጃ በሁሉም ርዕስ ለማግኘት የቴሌግራም ቻናላችንን ይቀላቀሉ።',
    'Or choose your topics': 'ወይም ርዕሶችዎን ይምረጡ', 'Topics': 'ርዕሶች', 'How often': 'በምን ያህል ጊዜ',
    'Weekly': 'በየሳምንቱ', 'Every Friday morning': 'በየዓርቡ ጠዋት', 'Daily': 'በየቀኑ', 'Every morning at 7:00': 'በየጠዋቱ 7:00',
    'Get it on': 'የሚያገኙበት',
    'Free. Send “stop” at any time to unsubscribe.': 'ነጻ ነው። ምዝገባውን ለማቋረጥ በማንኛውም ጊዜ “stop” ብለው ይላኩ።',
    'Choose at least one topic.': 'ቢያንስ አንድ ርዕስ ይምረጡ።',
    'Your first digest arrives on the next send day.': 'የመጀመሪያው መረጃዎ በሚቀጥለው የመላኪያ ቀን ይደርስዎታል።',
    'Food and drink': 'ምግብ እና መጠጥ', 'Shopping and markets': 'ግብይት እና ገበያዎች', 'Fitness': 'የአካል ብቃት',
    'Health and beauty': 'ጤና እና ውበት', 'Hotels and travel': 'ሆቴሎች እና ጉዞ', 'Government updates': 'የመንግሥት መረጃዎች',

    // For business
    'For business': 'ለንግድ',
    'Put your business on Search Sphere Addis': 'ንግድዎን በSearch Sphere Addis ላይ ያስገቡ',
    'Reach people searching for places to eat, stay, train and swim in Addis Ababa. Basic listings are free.': 'በአዲስ አበባ የሚበሉበት፣ የሚያርፉበት፣ የሚሠለጥኑበት እና የሚዋኙበት ቦታ የሚፈልጉ ሰዎችን ያግኙ። መሠረታዊ ዝርዝር በነጻ ነው።',
    'Choose a plan': 'ዕቅድ ይምረጡ',
    'Basic': 'መሠረታዊ', 'Premium': 'ፕሪሚየም',
    'Your listing in the directory': 'ዝርዝርዎ በማውጫው ውስጥ', 'Reviews and opening hours': 'አስተያየቶች እና የሥራ ሰዓት',
    'Everything in Basic': 'በመሠረታዊው ያለው ሁሉ', 'Top of your category': 'በምድብዎ ቀዳሚ ቦታ', 'Featured on the front page': 'በፊት ገጽ ላይ መታየት',
    'Everything in Featured': 'በተመራጩ ያለው ሁሉ', 'Booking requests sent to you': 'የቦታ ማስያዣ ጥያቄዎች ለእርስዎ ይላካሉ', 'Monthly views report': 'ወርሃዊ የጎብኚ ሪፖርት',
    'About your business': 'ስለ ንግድዎ', 'Business name': 'የንግድ ስም', 'Enter the business name.': 'የንግዱን ስም ያስገቡ።',
    'Choose a category.': 'ምድብ ይምረጡ።', 'Choose': 'ይምረጡ', 'Choose an area.': 'አካባቢ ይምረጡ።',
    'Short description': 'አጭር መግለጫ', 'Describe the business in a sentence or two.': 'ንግዱን በአንድ ወይም በሁለት ዓረፍተ ነገር ይግለጹ።',
    'What you offer and what makes you different': 'የሚያቀርቡት እና የሚለይዎት',
    'Keywords (optional)': 'ቁልፍ ቃላት (አማራጭ)', 'Comma separated, e.g. vegan, outdoor seating, Wi-Fi': 'በነጠላ ሰረዝ የተለዩ፣ ለምሳሌ vegan, outdoor seating, Wi-Fi',
    'Your contact details': 'የመገኛ መረጃዎ',
    'Business contact details': 'የንግዱ መገኛ መረጃ', 'Shown on your listing, so customers can call, message and find you.': 'ደንበኞች እንዲደውሉ፣ መልእክት እንዲልኩ እና እንዲያገኙዎ በዝርዝርዎ ላይ ይታያል።',
    'Business phone': 'የንግዱ ስልክ', 'Enter the business phone number.': 'የንግዱን ስልክ ቁጥር ያስገቡ።',
    'Business email (optional)': 'የንግዱ ኢሜይል (አማራጭ)', 'Address or landmark': 'አድራሻ ወይም መለያ ቦታ',
    'Enter the address or a nearby landmark.': 'አድራሻውን ወይም በአቅራቢያ ያለ መለያ ቦታ ያስገቡ።', 'e.g. Bole Road, next to Edna Mall, 2nd floor': 'ለምሳሌ ቦሌ መንገድ፣ ኤድና ሞል አጠገብ፣ 2ኛ ፎቅ',
    'Website or social media (optional)': 'ድረ-ገጽ ወይም ማኅበራዊ ሚዲያ (አማራጭ)', 'Website, Facebook, Instagram or TikTok': 'ድረ-ገጽ፣ ፌስቡክ፣ ኢንስታግራም ወይም ቲክቶክ',
    'Telegram or WhatsApp (optional)': 'ቴሌግራም ወይም ዋትስአፕ (አማራጭ)', '@username or +251 9…': '@የተጠቃሚ ስም ወይም +251 9…',
    'Google Maps link (optional)': 'የጉግል ካርታ ሊንክ (አማራጭ)', 'Enter a full link starting with https://': 'በ https:// የሚጀምር ሙሉ ሊንክ ያስገቡ',
    'So our editors can reach you about the listing. Not shown publicly.': 'አዘጋጆቻችን ስለ ዝርዝሩ እንዲያገኙዎ። በይፋ አይታይም።', 'Send your listing by': 'ዝርዝርዎን የሚልኩበት',
    'Our editors check every listing before it goes live, usually within two working days.': 'አዘጋጆቻችን እያንዳንዱን ዝርዝር ከመውጣቱ በፊት ይፈትሻሉ፤ ብዙውን ጊዜ በሁለት የሥራ ቀናት ውስጥ።',
    "We'll review your listing and reply when it's live.": 'ዝርዝርዎን ገምግመን ሲወጣ እንመልስልዎታለን።',

    // Sample listings and reviews
    'A sample listing for demonstration. Replace this description with real details from the business.': 'ለማሳያ የቀረበ የናሙና ዝርዝር። ይህን መግለጫ በንግዱ ትክክለኛ መረጃ ይተኩ።',
    'Sample listing. Traditional Ethiopian dishes in a garden setting, with a full fasting menu on Wednesdays and Fridays.': 'የናሙና ዝርዝር። በአትክልት ስፍራ የሚቀርቡ ባህላዊ የኢትዮጵያ ምግቦች፣ ረቡዕ እና ዓርብ ሙሉ የጾም ምግብ ዝርዝር ያለው።',
    'Sample reviewer': 'የናሙና አስተያየት ሰጪ',
    'Sample review. Great shiro and friendly staff.': 'የናሙና አስተያየት። ጥሩ ሽሮ እና ተግባቢ ሠራተኞች።',
    'Sample review. Busy at lunch, so book ahead.': 'የናሙና አስተያየት። በምሳ ሰዓት ይጨናነቃል፣ ስለዚህ አስቀድመው ያስይዙ።',
    'Sample review. Clean, well equipped and open early.': 'የናሙና አስተያየት። ንጹሕ፣ በሚገባ የተሟላ እና በጠዋት የሚከፈት።',
    'Sample review. The heated pool is lovely in the rainy season.': 'የናሙና አስተያየት። የሞቀው ገንዳ በክረምት ወቅት በጣም ደስ ይላል።',

    // Page titles and errors
    'Search Sphere Addis — Places, events and guides for Addis Ababa': 'Search Sphere Addis — የአዲስ አበባ ቦታዎች፣ ዝግጅቶች እና መመሪያዎች',
    'Places in Addis Ababa': 'በአዲስ አበባ ያሉ ቦታዎች',
    'Place': 'ቦታ',
    'Something went wrong loading this page.': 'ይህን ገጽ በመጫን ላይ ችግር ተፈጥሯል።',
    'Go to the front page': 'ወደ ፊት ገጽ ይሂዱ'
  };
  const LOWER = {};
  Object.keys(DICT).forEach(k => { LOWER[k.toLowerCase()] = DICT[k]; });

  // ---------- Text with numbers or names in it ----------
  // Each rule is [pattern, (match, tx) => Amharic]. `tx` translates a piece of the match.
  const RULES = [
    [/^(\d+) places?(,?)$/, m => `${m[1]} ቦታዎች${m[2] ? '፣' : ''}`],
    [/^(\d+) places? open now$/, m => `${m[1]} ቦታዎች አሁን ክፍት`],
    [/^(\d+) open now$/, m => `${m[1]} አሁን ክፍት`],
    [/^(\d+) events?$/, m => `${m[1]} ዝግጅቶች`],
    [/^(\d+) areas?$/, m => `${m[1]} አካባቢዎች`],
    [/^(\d+) areas? with (.+)$/, (m, tx) => `${tx(m[2])} ያላቸው ${m[1]} አካባቢዎች`],
    [/^All (\d+)$/, m => `ሁሉም ${m[1]}`],
    [/^(\d+) published$/, m => `${m[1]} የታተሙ`],
    [/^(\d+) stars?$/, m => `${m[1]} ኮከብ`],
    [/^(\d+) out of 5$/, m => `ከ5 ${m[1]}`],
    [/^Price level (\d) of 3$/, m => `የዋጋ ደረጃ ${m[1]} ከ3`],
    [/^Open now, until (.+)$/, m => `አሁን ክፍት፣ እስከ ${m[1]}`],
    [/^Closed, opens at (.+)$/, m => `ዝግ፣ በ${m[1]} ይከፈታል`],
    [/^Closed, opens tomorrow at (.+)$/, m => `ዝግ፣ ነገ በ${m[1]} ይከፈታል`],
    [/^Closed, opens (.+)$/, m => `ዝግ፣ ${m[1]} ይከፈታል`],
    [/^\/ (.+)$/, (m, tx) => `/ ${tx(m[1])}`],
    [/^(.+) in ((?:.+, )?Addis Ababa)$/, (m, tx) => `${tx(m[1])} በ${tx(m[2])}`],
    [/^(.+) photo placeholder$/, (m, tx) => `የ${tx(m[1])} ፎቶ ቦታ`],
    [/^(.+) photo$/, (m, tx) => `የ${tx(m[1])} ፎቶ`],
    [/^Call (.+)$/, m => `ወደ ${m[1]} ደውል`],
    [/^(.+) on the map \(opens in a new tab\)$/, m => `${m[1]} በካርታ ላይ (በአዲስ ትር ይከፈታል)`],
    [/^(Telegram|WhatsApp) should open with your message written for you\. Press send there to finish\.$/, m => `${m[1]} መልእክትዎ ተጽፎ ይከፈታል። ለመጨረስ እዚያ «ላክ»ን ይጫኑ።`],
    [/^Open (Telegram|WhatsApp) again$/, m => `${m[1]}ን እንደገና ክፈት`],
    [/^From (.+) a night\. Choose your dates\.$/, m => `በአንድ ሌሊት ከ${m[1]} ጀምሮ። ቀኖችዎን ይምረጡ።`],
    [/^(\d+) nights? at (.+) a night\.$/, m => `${m[1]} ሌሊት፣ በአንድ ሌሊት ${m[2]}።`],
    [/^Choose a check-in date between today and (.+)\.$/, m => `ከዛሬ እስከ ${m[1]} ባለው ጊዜ ውስጥ የመግቢያ ቀን ይምረጡ።`],
    [/^Choose a date between today and (.+)\.$/, m => `ከዛሬ እስከ ${m[1]} ባለው ጊዜ ውስጥ ቀን ይምረጡ።`],
    [/^(.+) will call you to agree a time and a price\.$/, m => `${m[1]} ሰዓት እና ዋጋ ለመስማማት ይደውልልዎታል።`],
    [/^We pass your question to (.+) and reply with the price and availability\.$/, m => `ጥያቄዎን ለ${m[1]} አስተላልፈን ዋጋውንና መኖሩን እንመልስልዎታለን።`],
    [/^No times at (.+) that day\. Try another date\.$/, m => `በዚያ ቀን በ${m[1]} ሰዓት የለም። ሌላ ቀን ይሞክሩ።`],
    [/^(.+) per ticket$/, m => `በትኬት ${m[1]}`],
    [/^(.+) a month$/, m => `በወር ${m[1]}`],
    [/^(\d+) places in total\.$/, m => `በጠቅላላ ${m[1]} ቦታዎች።`],
    [/^(\d+) of (\d+) done\. Your ticks are saved on this device\.$/, m => `ከ${m[2]} ውስጥ ${m[1]} ተጠናቋል። ምልክቶችዎ በዚህ መሣሪያ ላይ ተቀምጠዋል።`],
    [/^Results for “(.*)”$/, m => `የ“${m[1]}” ውጤቶች`],
    [/^(\d+) results? across places, events and guides\.$/, m => `በቦታዎች፣ በዝግጅቶች እና በመመሪያዎች ውስጥ ${m[1]} ውጤቶች።`],
    [/^(Places|Events|Government guides) \((\d+)\)$/, (m, tx) => `${tx(m[1])} (${m[2]})`],
    [/^© (\d+) Search Sphere Addis\. All businesses, events and reviews shown are sample data\.$/, m => `© ${m[1]} Search Sphere Addis። እዚህ የሚታዩ ንግዶች፣ ዝግጅቶች እና አስተያየቶች ሁሉ የናሙና መረጃ ናቸው።`]
  ];

  // One whole string: exact match, then a rule, then piece by piece ("Shops, Bole" or "Office. A few weeks.")
  const cache = new Map();
  function tx(s) {
    if (!AM || !s) return s;
    if (cache.has(s)) return cache.get(s);
    let out = DICT[s] || LOWER[s.toLowerCase()];
    if (!out) for (const [re, fn] of RULES) { const m = re.exec(s); if (m) { out = fn(m, tx); break; } }
    if (!out) out = pieces(s, ' — ', ' — ') || pieces(s, ', ', '፣ ') || sentences(s) || s;
    cache.set(s, out);
    return out;
  }
  function pieces(s, sep, join) {
    if (!s.includes(sep)) return null;
    const parts = s.split(sep), done = parts.map(p => (p ? tx(p) : p));
    return done.some((p, i) => p !== parts[i]) ? done.join(join) : null;
  }
  function sentences(s) {
    if (!s.endsWith('.') || !s.includes('. ')) return null;
    const parts = s.slice(0, -1).split('. '), done = parts.map(tx);
    return done.every((p, i) => p !== parts[i]) ? done.join('። ') + '።' : null;
  }
  // Exact matches only: used for search, so Amharic words find places, events and guides
  const exact = s => (AM && typeof s === 'string' && DICT[s]) || s;

  // ---------- Translate what is on the page, and anything added later ----------
  const ATTRS = ['placeholder', 'aria-label', 'title', 'data-msg'];
  const SKIP = { SCRIPT: 1, STYLE: 1 };
  const off = el => el && el.closest && el.closest('[translate="no"]');
  function textNode(n) {
    const raw = n.nodeValue, core = raw.trim(), p = n.parentElement;
    if (!core || !p || SKIP[p.tagName] || p.tagName === 'TEXTAREA' || off(p)) return; // never touch what a visitor typed
    const out = tx(core);
    if (out !== core) n.nodeValue = raw.replace(core, out);
  }
  function attrs(el) {
    if (off(el)) return;
    ATTRS.forEach(a => { const v = el.getAttribute(a); if (v) { const out = tx(v.trim()); if (out !== v.trim()) el.setAttribute(a, out); } });
  }
  function apply(node) {
    if (node.nodeType === 3) { textNode(node); return; }
    if (node.nodeType !== 1 || SKIP[node.tagName] || off(node)) return;
    attrs(node);
    const walker = document.createTreeWalker(node, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
      acceptNode: n => (n.nodeType === 1 && (SKIP[n.tagName] || n.getAttribute('translate') === 'no')) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
    });
    let n;
    while ((n = walker.nextNode())) { if (n.nodeType === 3) textNode(n); else attrs(n); }
  }
  function start() {
    if (!AM) return;
    apply(document.documentElement);
    new MutationObserver(list => list.forEach(m => {
      if (m.type === 'childList') m.addedNodes.forEach(apply);
      else if (m.type === 'characterData') textNode(m.target);
      else attrs(m.target);
    })).observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  }

  window.SSA_I18N = { lang, AM, setLang, tx, exact, start, CAT, SUB };
})();
