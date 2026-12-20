# Search Sphere Addis (no-server version)

A multi-page city guide to Addis Ababa: restaurants, hotels, gyms, swimming, services, events and government office guides. The design is inspired by Avada Magazine. It runs entirely in the browser, with no server, database or installation.

## Open it

Double-click `index.html`. To publish it, upload the whole folder to any web host (for example Netlify, GitHub Pages or cPanel hosting).

## What works

- **Front page:** a What's on ticker, a featured lead story, **Open right now** (Addis Ababa time, including places that close after midnight), upcoming events, a section for each category, top rated places and government guides.
- **Places:** filters by category, area, price, keyword and Open now, with sorting and pages. Filters are kept in the address, so a filtered view can be shared.
- **Place pages:** photos, details, reviews, opening hours with today highlighted, and a booking box:
  - restaurants: a table (date, party size, time)
  - hotels: a room (dates, guests and rooms, estimated total)
  - gyms: a day pass
  - pools: a swim session
  - services: a home visit
  - shops, bakeries and butchers: ask about a product, then collect it or have it delivered
  - pharmacies: check a medicine is in stock
  - open markets and malls: no booking, just a question box
  - clinics and salons: an appointment for a chosen service (salons show the price)
  - Only times inside that day's opening hours are offered, and times that have passed are greyed out. Late in the day, the box starts on tomorrow.
- **English and Amharic:** a switch at the top right of every page (አማርኛ / English). On phones it is in the menu button (☰) beside the logo, together with Subscribe, Add your business and Contact. The choice is saved on the visitor's device; a link ending in `?lang=am` or `?lang=en` also sets it. In Amharic the menus, buttons, forms, error messages, categories, areas, events and government guides are translated, the top bar leads with the Ethiopian date, and prices read "500 ብር". Business names, tags and service names stay as written in `assets/data.js`, and the ready-written Telegram and WhatsApp messages stay in English. The Amharic lives in `assets/i18n.js`: each line is the English text followed by its Amharic. When you add or reword English text in `assets/app.js` or `assets/data.js`, add a matching line there, or it will show in English.
- **Call and Map buttons:** on each place's own page, next to the booking button and under the phone number. Call dials the place's `phone`. Map opens Google Maps with a search for the place's name and area; to point at an exact spot, give the place a `map` link in `assets/data.js` (for example `{ map: 'https://maps.app.goo.gl/…' }` in its last argument).
- **By area (`areas.html`):** a card for each neighbourhood with a one-line description, how many places it has and how many are open now, and links to each category there (for example "Wellness in Bole") and to its upcoming events. A "Looking for" menu shows only the areas that have, say, swimming. The front page has an "Explore by area" section, and the places page counts each category for the chosen area.
- **Events:** filters for next 7 days, this weekend and next 30 days, plus by category. Each event page has a ticket request with a running total.
- **Government guides:** passport, Fayda national ID, driving licence, TIN and business licence. Each guide is a checklist; ticks are saved on the visitor's device, and the checklist can be printed.
- **Search:** results across places, events and guides, with suggestions as you type (arrow keys and Enter work).
- **Subscribe:** a link to join the Telegram channel, or a choice of topics and weekly or daily.
- **For business:** plans and a listing form. The form asks for the business's own contact details (phone, address or landmark, and optionally email, website or social media, Telegram or WhatsApp, and a Google Maps link), then the sender's name and phone. All of it goes into the Telegram or WhatsApp message; to publish the listing, copy those details into the place in `assets/data.js` (`phone`, and `map` for the map link).

## How bookings and sign-ups work

There is no server, so nothing is stored. Each form checks what the visitor typed, then opens **Telegram or WhatsApp** with the message already written. The visitor presses send, and you reply to confirm.

Because of this, the site can't track capacity: it can't know when a table, room or event is full. You confirm availability in your reply. If you later need automatic availability, use the server version in the `search-sphere-addis` folder.

## Change the details

- `assets/data.js`, at the top (`SITE`): your WhatsApp number (international format, without + or spaces), Telegram username, Telegram channel and email. **These are placeholders now.**
- `assets/data.js`: `AREAS` and `AREA_NOTES` hold the neighbourhoods and their descriptions. Add an area to both, then use that name in a place's or event's `area`.
- `assets/data.js`: `CATEGORIES` lists the 26 categories: restaurants and cafés (with quick filters for healthy, specialized, cafes, Ethiopian and high-end), hotels, wellness (gyms, swimming, nutrition and supplements, with quick filters set by its `sub` list), shops (with quick filters for open markets, malls, bakery, meat, home, electronics and wholesale; a place tagged `Open markets` gets the market question box), pharmacies and clinics, beauty (spas, head spas, salons, make-up studios, dermatology and a Men filter for barbers and men's grooming), services (with quick filters for cleaning, security, tutoring, laundry, delivery and movers), home, pets (with quick filters for pet shops, veterinary, breeders, trainers and house doctor), gift shops, fashion, handcrafts, books, schools, date spots, nightlife, Ethiopian, jobs, co-work spaces, city guide, travel, start-up guide, social clubs, event organizers, art houses and agriculture (with quick filters for seeds, tools, livestock and advice). A quick filter shows places whose name, tags or description contain that word at the start of a word (so `Men` does not pick up "women"); giving a place the filter as its first tag is the simplest way to list it. A category marked `editorsOnly: true` (now Date spots) is left out of the Add your business form, because our editors choose those places. To add a category, add it there, give some places that `category`, and add it to `NAV` in `assets/app.js` if it should appear in the menu. Each place's `booking.type` sets its booking box: `table`, `room`, `daypass`, `swim`, `service`, `order` (add `medicine: true` for pharmacies), `enquiry` or `appointment`.
- `assets/data.js`: also holds the places, opening hours (Sunday first), events, guides, reviews and business plans.
  - Event dates are counted from today so the sample calendar always looks current. For real events, replace `addisDay(offset)` with fixed dates such as `'2026-11-14'`.
- `assets/styles.css`: colours are at the top (`--teal`, `--accent` and so on).
- Photo and map slots are tinted boxes with a label ("Photo", "Lead photo", "Map"). They are drawn by `ph()` in `assets/app.js`.

## Please note

- All businesses, events and reviews are **fictional sample data**, and the footer says so.
- The government guides give general steps only. Requirements, fees and offices change, so each guide tells readers to confirm with the office first. Check them before publishing.
