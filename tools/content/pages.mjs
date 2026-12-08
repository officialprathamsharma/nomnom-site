// Keyword landing pages for heynomnom.in. Each page has its own copy (no copying the homepage), real screenshots,
// features, an FAQ (also sent as FAQPage structured data, word for word), examples and a demo CTA.
// Only write what NomNom really does today. No invented prices, customers or numbers.
import { demoForm, EMAIL, MENU } from '../site.mjs';

const S = {
  top: { src: '/assets/app-top.jpg', alt: 'A NomNom café menu on a phone, with a latte video playing at the top' },
  swiped: { src: '/assets/app-swiped.jpg', alt: 'The “Most loved at Arabico” rail of tall dish cards on a NomNom menu, with search and Veg, Drinks and Food filters' },
  full: { pos: '50% 22%', src: '/assets/app-full.jpg', alt: 'A full NomNom menu: best sellers, then categories with veg marks and prices' },
  sheet: { src: '/assets/app-sheet.jpg', alt: 'A NomNom dish page: cappuccino video, price, prep time, served hot, kcal and a vegetarian mark' },
  dish: { src: '/assets/app-dish.jpg', alt: 'A NomNom dish page with “Goes well with” suggestions and an allergen note, on table 4' },
  dash: { src: '/assets/dashboard.jpg', alt: 'The NomNom dashboard: menu items with photos, prices, prep times, a video tag and available switches', w: 1440, h: 880 },
};

export const LANDING = [
  // ---------------------------------------------------------------- /qr-code-menu/
  {
    path: '/qr-code-menu/',
    crumb: 'QR code menu',
    title: 'QR Menu for Restaurants in India · QR Code Menu Card · NomNom',
    description: 'A QR code menu for restaurants that guests enjoy: dish videos, veg marks, search, a code per table and optional ordering. No app needed. Book a demo.',
    hero: {
      eyebrow: 'QR code menu for restaurants',
      h1: 'A QR code menu your guests <span class="heat">want to scroll.</span>',
      lede: 'Most QR menus open a PDF. NomNom opens a fast, phone-first menu with short dish videos, veg and non-veg marks, search and your best sellers up front. Each table gets its own code.',
      points: ['Opens in the phone camera, no app', 'A printable QR for every table', 'Change prices and sold-out dishes in seconds'],
      visual: { type: 'phone', ...S.top },
    },
    sections: [
      { type: 'features', eyebrow: 'What guests get', h2: 'More than your PDF on a phone', lede: 'A contactless menu for restaurants should be easier to read than the printed one, not harder. Here’s what opens when a guest scans the code on the table.', items: [
        ['Dishes in motion', 'Short, muted clips of your signature dishes play as guests scroll, one at a time, so the menu stays calm and fast.'],
        ['Veg, non-veg and egg marks', 'Every dish carries the mark Indian guests look for, and the Veg filter shows vegetarian food in one tap.'],
        ['Search that understands', 'Guests type “something cold without coffee” or “veg meal under ₹300” and get exactly that, with no AI guesswork.'],
        ['Best sellers first', 'A “Most loved” rail and your chef’s or barista’s picks sit at the top, before the full menu.'],
        ['Prices always visible', 'Rows show the name, a short description, the price and helpful pills such as prep time, hot or cold, and spice.'],
        ['Built for mobile data', 'Photos load first, small video files follow, and autoplay switches off for data saver and slow connections.'],
      ] },
      { type: 'shots', alt: true, eyebrow: 'Screens', h2: 'What a NomNom QR menu looks like', items: [
        { ...S.swiped, title: 'The first screen', caption: 'Search, quick filters and the dishes guests love most, as tall video cards.' },
        { ...S.full, title: 'The full menu', caption: 'Tidy categories, veg marks, prices and one-tap jumps between sections.' },
        { ...S.sheet, title: 'The dish page', caption: 'The clip, price, prep time, calories and the diet mark, all in one place.' },
      ] },
      { type: 'steps', eyebrow: 'Setup', h2: 'How to get your QR code menu live', items: [
        ['Send us your menu', 'An Excel or CSV file, your Zomato link, or photos of the printed menu.'],
        ['We add photos and clips', 'Start with your 10–20 signature dishes. Phone clips are fine.'],
        ['Print your table QRs', 'Type your table numbers (“1-12, Patio 1”) and print the sheet.'],
        ['Guests scan and browse', 'Every code opens your menu with that table number. Turn ordering on when you’re ready.'],
      ] },
      { type: 'compare', eyebrow: 'Compared', h2: 'PDF QR menu vs NomNom', head: ['', 'PDF or image QR menu', 'NomNom QR menu'], rows: [
        ['Reading on a phone', 'Pinch and zoom a printed page', 'Made for phones: large text, rows and filters'],
        ['Updating a price', 'Edit the file, upload it again', 'Type the new price, it’s live for everyone'],
        ['Sold out dishes', 'Stay on the menu', 'One tap greys them out instantly'],
        ['Showing the food', 'A photo, if any', 'Short videos of your signature dishes'],
        ['Table orders', 'Not possible', 'Optional, with the table number on every order'],
      ] },
      { type: 'examples', alt: true, eyebrow: 'Live examples', h2: 'QR menus restaurants use today', lede: 'Open any of these on your phone. They are real NomNom menus.', slugs: ['arabico', 'cafe-delhi-heights', 'pink-apron', 'beyond-bakes'] },
      { type: 'faq' },
      { type: 'links', h2: 'Read next', items: [['/blog/how-to-create-a-qr-code-menu/', 'How to create a QR code menu'], ['/blog/pdf-menu-vs-interactive-qr-menu/', 'PDF menu vs interactive QR menu'], ['/qr-table-ordering/', 'QR table ordering'], ['/video-menu/', 'Video menu software']] },
    ],
    faq: [
      ['Do guests need an app to open the QR code menu?', 'No. Guests point their phone camera at the QR code and the menu opens in the browser on Android and iPhone.'],
      ['Can every table have its own QR code?', 'Yes. Enter your table numbers, for example “1-12” or “1-8, Patio 1”, and the dashboard makes print-ready A4 table cards and a PNG for each table. Each code opens the menu with that table number.'],
      ['Can guests connect to our Wi-Fi from the table card?', 'Yes. Add your guest Wi-Fi details and each table card gets a second code that joins the Wi-Fi when scanned, and the menu shows a Wi-Fi button with copyable details.'],
      ['How do we update the menu after printing the QR codes?', 'The QR codes never change. Edit dishes, prices, photos and videos in the NomNom dashboard, press Save & publish, and every guest sees the new menu.'],
      ['Can we import our existing menu?', 'Yes. NomNom imports Excel and CSV files and Zomato menu links, so you don’t have to type your menu again.'],
    ],
  },

  // ---------------------------------------------------------------- /video-menu/
  {
    path: '/video-menu/',
    crumb: 'Video menu software',
    title: 'Video Menu for Restaurants · QR Video Menu Software · NomNom',
    description: 'Video menu software built around food clips: guests scan the table QR and watch your dishes before they order. Light on mobile data. Book a NomNom demo.',
    hero: {
      eyebrow: 'Video menu software',
      h1: 'The menu where every dish <span class="heat">plays first.</span>',
      lede: 'NomNom is a video-first restaurant menu. It isn’t a QR menu with a video upload box added on: the whole menu is designed around short food clips, so guests see the stretch of the cheese and the pour of the latte before they choose.',
      points: ['Instagram-style dish cards guests swipe', 'One clip plays at a time, always muted', 'Your existing food reels work as menu clips'],
      visual: { type: 'clip', src: '/assets/clips/latte.mp4', poster: '/assets/clips/latte.jpg', alt: 'A latte being poured, as it plays on a NomNom video menu' },
    },
    sections: [
      { type: 'features', eyebrow: 'Why video-first', h2: 'Built around the clip, not around a list', lede: 'A restaurant video menu app only works if the videos feel effortless for guests and cost nothing in data or patience. Every part of NomNom is tuned for that.', items: [
        ['Featured video rails', 'Tall, swipeable cards for your most loved dishes and specials, the way guests already watch food reels.'],
        ['Video cards in the menu', 'Dishes with a clip show as full-width cards right where they sit in their category and in search results.'],
        ['One clip at a time', 'Only the dish most in view plays, muted, with no buttons. Scrolling never starts a video by accident.'],
        ['Kind to mobile data', 'Photos load first and clips are small 360p files. Autoplay turns off on data saver, 2G and reduced motion.'],
        ['Clips made in the dashboard', 'Upload any phone video. The browser shrinks it to a phone-sized MP4 before upload, and can use a frame as the dish photo.'],
        ['See what video sells', 'Insights show video dishes’ share of sales and how a video dish sells compared with a photo-only dish.'],
      ] },
      { type: 'shots', alt: true, eyebrow: 'In motion', h2: 'Food reels, on the menu at the table', lede: 'The same kind of clips you post on Instagram, shown at the moment guests decide what to order.', items: [
        { src: '/assets/clips/chocolate-mountain.jpg', video: '/assets/clips/chocolate-mountain.mp4', alt: 'Chocolate Mountain, a brownie dessert with dripping vanilla, as a NomNom menu clip', title: 'Signature dishes', caption: 'Show the texture and size that a photo can’t.' },
        { src: '/assets/clips/cappuccino.jpg', video: '/assets/clips/cappuccino.mp4', alt: 'A cappuccino being poured, as a NomNom menu clip', title: 'Drinks', caption: 'Pours and latte art sell coffee better than a list of names.' },
        { ...S.sheet, title: 'The dish page', caption: 'The clip plays at the top, with the price, diet mark and what goes well with it.' },
      ] },
      { type: 'compare', eyebrow: 'Video-first vs video add-on', h2: 'What makes a video menu work', lede: 'Many digital menus now let you attach a video to a dish. That’s different from a menu built for video.', head: ['', 'Text or PDF QR menu', 'QR menu with a video field', 'NomNom video-first menu'], rows: [
        ['What guests see first', 'A list of names', 'A list, with videos inside dish pages', 'Your best dishes playing as swipeable cards'],
        ['How clips play', 'No clips', 'Guest taps play on each one', 'The dish in view plays by itself, muted, one at a time'],
        ['On slow mobile data', 'Fine', 'Depends on file sizes', 'Photos first, small clips after, autoplay off on data saver'],
        ['Adding a clip', '—', 'Upload a file', 'Any phone clip, compressed in the browser before upload'],
        ['Knowing if it works', '—', 'Usually not measured', 'Insights compare video and photo-only dishes'],
      ] },
      { type: 'steps', eyebrow: 'Getting clips', h2: 'You don’t need a film crew', items: [
        ['Pick 10–20 dishes', 'Best sellers, your most photogenic plates and the dishes you most want to sell.'],
        ['Use what you have', 'Trim existing reels to the 3–8 seconds where the dish is the star.'],
        ['Or shoot on a phone', 'Good light, a steady hand, one dish per clip, no text on screen.'],
        ['Upload from the dashboard', 'NomNom resizes each clip so it loads fast on guests’ phones.'],
      ] },
      { type: 'examples', alt: true, eyebrow: 'Live examples', h2: 'Video menus serving guests today', slugs: ['arabico', 'pink-apron', 'beyond-bakes', 'giore-bakehouse', 'monicas'] },
      { type: 'faq' },
      { type: 'links', h2: 'Read next', items: [['/blog/what-is-a-video-menu/', 'What is a video menu?'], ['/blog/instagram-style-restaurant-menu/', 'Instagram-style menus'], ['/blog/showcase-signature-dishes-and-bestsellers/', 'Showcase signature dishes'], ['/qr-code-menu/', 'QR code menu']] },
    ],
    faq: [
      ['What is video menu software?', 'Video menu software lets a restaurant show its dishes as short clips on a digital menu. With NomNom, guests scan the table QR and the menu opens with your dishes playing, plus prices, veg marks, search and optional table ordering.'],
      ['Will videos make the menu slow on mobile data?', 'NomNom loads dish photos first and only then small 360p clips of about 1 MB. Autoplay switches off for data saver, 2G connections and reduced-motion settings, and a clip that doesn’t start within 8 seconds is dropped so the photo stays.'],
      ['Can we use the reels we post on Instagram?', 'Yes, if each one shows a single dish clearly. Trim it to the few seconds where the dish is the star, without text overlays, and upload it from the dashboard.'],
      ['Does every dish need a video?', 'No. Start with 10–20 signature dishes. Everything else can show a photo, or no picture at all, and still look tidy.'],
      ['Is sound played on the menu?', 'No. Menu clips are always muted, so guests can browse at the table without disturbing anyone.'],
    ],
  },

  // ---------------------------------------------------------------- /digital-menu-for-cafes/
  {
    path: '/digital-menu-for-cafes/',
    crumb: 'Digital menu for cafés',
    title: 'QR Menu & Digital Menu for Cafés in India · NomNom',
    description: 'A digital menu for cafés: latte pours and desserts on video, plain-language search (“cold, no coffee”), veg marks and QR ordering. Book a NomNom demo.',
    hero: {
      eyebrow: 'Digital menu for cafés',
      h1: 'A café menu that sells the <span class="heat">second coffee.</span>',
      lede: 'Café menus are long lists of drinks that sound alike. NomNom shows the pour, the foam and the brownie cut open, and lets guests find “something cold without coffee” in one search.',
      points: ['Made for coffee, matcha, bakes and desserts', 'Hot or cold, coffee or not, in one tap', 'Bakery sizes like 500 g / 1 kg'],
      visual: { type: 'phone', ...S.swiped },
    },
    sections: [
      { type: 'features', eyebrow: 'Made for cafés', h2: 'What a café needs from a QR menu', items: [
        ['Search the way guests talk', '“Iced, no coffee”, “not sweet”, “quick snack”, “under ₹250”: the search understands everyday words and shows what it understood.'],
        ['Hot, cold and coffee filters', 'Guests leave out coffee, dairy, gluten or nuts, and choose hot or cold, without asking the counter.'],
        ['Barista’s picks', 'Rename the featured rails to fit your café, like “Barista’s Picks” or “Fresh from the oven”.'],
        ['Sizes and weights', 'Guests pick 500 g or 1 kg, Small or Large, when they add a cake or a drink.'],
        ['Desserts that make the case', 'A clip of your cheesecake or brownie does the selling, at the moment guests are deciding.'],
        ['Sold out by 4 pm?', 'Switch a bake off in one tap and guests stop seeing it straight away.'],
      ] },
      { type: 'shots', alt: true, eyebrow: 'Screens', h2: 'A QR menu for cafés, on a guest’s phone', items: [
        { ...S.top, title: 'Opens with your signature drink', caption: 'A latte pour plays as the first card, not a list of 40 drink names.' },
        { ...S.dish, title: 'Pairings', caption: '“Goes well with” suggests a sandwich or a bake with each drink.' },
        { src: '/assets/clips/latte.jpg', video: '/assets/clips/latte.mp4', alt: 'A latte pour clip on a NomNom café menu', title: 'Drinks in motion', caption: 'Pours and textures that photos flatten.' },
      ] },
      { type: 'steps', eyebrow: 'How to digitise your café menu', h2: 'Live in four steps', items: [
        ['Share your menu', 'Excel, CSV, a Zomato link or photos of the board.'],
        ['Clip your best sellers', 'Ten good clips beat a hundred photos. Start with the drinks people ask about.'],
        ['Print table and counter QRs', 'Table cards, or one code at the counter if you don’t serve at tables.'],
        ['Update daily', 'Prices, specials and sold-out bakes from your phone.'],
      ] },
      { type: 'examples', eyebrow: 'Live examples', h2: 'Cafés and bakeries on NomNom', slugs: ['arabico', 'beyond-bakes', 'drips-coffee-house', 'giore-bakehouse', 'monicas', 'pink-apron'] },
      { type: 'faq', alt: true },
      { type: 'links', h2: 'Read next', items: [['/blog/how-to-digitise-your-cafe-menu/', 'How to digitise your café menu'], ['/blog/instagram-style-restaurant-menu/', 'Instagram-style menus'], ['/qr-table-ordering/', 'QR table ordering'], ['/pricing/', 'Pricing']] },
    ],
    faq: [
      ['We’re a small café. Is a digital menu worth it?', 'A QR menu for cafés saves reprinting every time a price or special changes, and shows your drinks and desserts in a way a printed card can’t. NomNom starts with a free 30-day pilot so you can see how guests use it before deciding.'],
      ['We don’t have table service. Can guests still order?', 'Table ordering is optional. You can run NomNom as a view-only menu with a QR at the counter, or switch ordering on so orders arrive with the table number.'],
      ['Can guests filter out coffee or dairy?', 'Yes. The filters let guests leave out coffee, dairy, gluten or nuts, choose hot or cold, and pick vegetarian, vegan or no egg.'],
      ['Can we show cake weights like 500 g and 1 kg?', 'Yes. Add sizes to a dish and guests choose the size, with its own price, when they add it.'],
    ],
  },

  // ---------------------------------------------------------------- /qr-table-ordering/
  {
    path: '/qr-table-ordering/',
    crumb: 'QR table ordering',
    title: 'QR Ordering System for Restaurants · Table Ordering · NomNom',
    description: 'QR table ordering for restaurants in India: guests scan, watch the dish and order. Orders ring at your counter with the table number. Book a NomNom demo.',
    hero: {
      eyebrow: 'QR table ordering system',
      h1: 'Scan, watch, order. <span class="heat">Straight to your counter.</span>',
      lede: 'With NomNom’s scan and order restaurant menu, guests add dishes from the table QR and orders arrive in your dashboard with the table number. They pay at the counter as usual.',
      points: ['Switch ordering on or off any time', 'Live order screen that rings until accepted', 'Kitchen tickets and CSV export'],
      visual: { type: 'phone', ...S.dish },
    },
    sections: [
      { type: 'steps', eyebrow: 'How it works', h2: 'From the table to the kitchen', items: [
        ['Guest scans the table QR', 'The menu opens already set to their table number.'],
        ['Adds dishes and notes', '“Less spicy”, a size, a second coffee. The cart shows the total.'],
        ['Places the order', 'It rings in your dashboard with the table number.'],
        ['Follows the status', 'Sent, Preparing, Ready, Served, on the guest’s phone.'],
      ] },
      { type: 'features', alt: true, eyebrow: 'For your team', h2: 'An order screen built for a busy floor', items: [
        ['New, Preparing, Ready', 'Orders move across three live lanes, updated instantly on every screen.'],
        ['Rings until accepted', 'New orders ring every 15 seconds, flash the tab title and can send a desktop or push alert.'],
        ['Kitchen tickets', 'Print a ticket for each order, or set up automatic printing.'],
        ['Works with your POS routine', 'Tick “Entered in POS” after punching an order into your billing system. Direct POS sync is on our roadmap.'],
        ['Safe by design', 'Every order is re-priced from your published menu, sold-out dishes are refused, and each table is rate-limited.'],
        ['Table service requests', 'Guests can call a waiter, ask for the bill, water or cutlery from the menu.'],
      ] },
      { type: 'shots', eyebrow: 'Screens', h2: 'What guests and staff see', items: [
        { ...S.sheet, title: 'Watch, then add', caption: 'The dish page plays the clip with the price and an Add button.' },
        { ...S.dish, title: 'Suggestions', caption: '“Goes well with” offers a side or a drink, so tables add one more thing.' },
        { ...S.dash, wide: true, title: 'Your dashboard', caption: 'Manage dishes and availability; orders and insights sit alongside in the same dashboard.' },
      ] },
      { type: 'compare', alt: true, eyebrow: 'Compared', h2: 'Table ordering, with and without QR', head: ['', 'Waiter takes the order', 'NomNom QR table ordering'], rows: [
        ['When guests are ready', 'Wait to catch a waiter', 'Order the moment they decide'],
        ['Adding one more item', 'Another wait', 'A tap from the same menu'],
        ['Order accuracy', 'Written or remembered', 'Exactly what the guest chose, with notes'],
        ['Staff time', 'Taking and repeating orders', 'Serving, recommending, clearing tables'],
      ] },
      { type: 'examples', eyebrow: 'Live examples', h2: 'Open a live menu', lede: 'Open one of these on your phone to try the guest side. Whether ordering is switched on is up to each restaurant.', slugs: ['arabico', 'pink-apron', 'lobby-co', 'cafe-delhi-heights'] },
      { type: 'faq', alt: true },
      { type: 'links', h2: 'Read next', items: [['/blog/how-qr-table-ordering-works/', 'How QR table ordering works'], ['/menu-management/', 'Menu management'], ['/qr-code-menu/', 'QR code menu'], ['/pricing/', 'Pricing']] },
    ],
    faq: [
      ['How do guests pay with QR table ordering?', 'Guests place the order from the menu and pay at the counter as they do today. NomNom doesn’t take payments on the menu.'],
      ['Can we turn table ordering off?', 'Yes. One switch in the dashboard turns ordering on or off instantly. With it off, NomNom works as a view-only menu.'],
      ['How does the kitchen get the order?', 'Orders appear live in the dashboard with the table number and ring until someone accepts them. You can print a kitchen ticket for each order or set up automatic printing.'],
      ['Does it connect to our POS?', 'Not directly yet. Staff tick “Entered in POS” after punching an order into the billing system, and the day’s orders can be exported as CSV. Direct POS sync is on our roadmap.'],
      ['Can guests misuse the ordering?', 'Orders are checked on our server: prices come from your published menu, sold-out dishes are refused, and each table can place at most 6 orders every 10 minutes.'],
    ],
  },

  // ---------------------------------------------------------------- /menu-management/
  {
    path: '/menu-management/',
    crumb: 'Menu management',
    title: 'Menu Management System for Restaurants · NomNom',
    description: 'Restaurant menu management software for phone or laptop: update prices, mark dishes sold out, upload clips, import from Excel or Zomato, print table QRs.',
    hero: {
      eyebrow: 'Restaurant menu management software',
      h1: 'Change the menu in seconds. <span class="heat">Every table sees it.</span>',
      lede: 'One dashboard for dishes, prices, photos, clips, sold-out items, table QR codes, orders and insights. Press Save & publish and the menu updates for every guest, without reprinting.',
      points: ['Works on a phone or a laptop', 'Import from Excel, CSV or Zomato', 'Secure owner sign-in'],
      visual: { type: 'wide', ...S.dash },
    },
    sections: [
      { type: 'features', eyebrow: 'Everyday control', h2: 'Everything you change on a menu, in one place', items: [
        ['Prices and dishes', 'Add, edit, duplicate, reorder and remove dishes. Search and filter by category.'],
        ['Sold out in one tap', 'An available switch on every dish. Guests stop seeing it immediately.'],
        ['Rich dish details', 'Prep time, kcal, veg / egg / non-veg, vegan, gluten-free, spice, hot or cold, allergens, badges, a story and a chef’s note.'],
        ['Photos without the weight', 'Uploads are turned into small WebP copies in the browser, so guests download far less.'],
        ['Clips made phone-sized', 'Upload any phone clip up to 15 seconds; it’s compressed before upload, typically to 1–3 MB.'],
        ['Your brand', 'Name, tagline, logo, colours, a cover image and an optional spotlight video at the top of the menu.'],
      ] },
      { type: 'steps', alt: true, eyebrow: 'Getting your menu in', h2: 'Import instead of typing', items: [
        ['Excel or CSV', 'Column names are matched loosely (“Item Name”, “Rate (₹)”, “Veg/Non-Veg”). A template is included.'],
        ['A Zomato link', 'Paste your listing and the full item list comes in.'],
        ['Add or replace', '“Add” updates dishes with the same name and keeps their photos; “Replace” swaps everything but your branding.'],
        ['Then add the magic', 'Photos and clips for your signature dishes, featured rails and badges.'],
      ] },
      { type: 'features', eyebrow: 'Beyond the menu', h2: 'Tables, orders and insights', items: [
        ['Tables & QR', 'Type “1-12” or “1-8, Patio 1” and print A4 table cards, with an optional Wi-Fi code.'],
        ['Live orders', 'New, Preparing and Ready lanes, kitchen tickets, and CSV export of the day’s orders.'],
        ['Insights', 'Revenue, orders, average order, top items, busiest hours and tables, items nobody ordered, and video vs photo sales.'],
      ] },
      { type: 'examples', alt: true, eyebrow: 'Live examples', h2: 'Menus managed with NomNom', slugs: ['cafe-delhi-heights', 'lobby-co', 'arabico', 'beyond-bakes'] },
      { type: 'faq' },
      { type: 'links', h2: 'Read next', items: [['/blog/how-to-digitise-your-cafe-menu/', 'How to digitise your café menu'], ['/qr-table-ordering/', 'QR table ordering'], ['/video-menu/', 'Video menu software'], ['/pricing/', 'Pricing']] },
    ],
    faq: [
      ['How fast do menu changes go live?', 'As soon as you press Save & publish. Every guest who opens the menu after that sees the new prices, dishes and photos.'],
      ['Can staff mark dishes sold out without changing prices?', 'Yes. The available switch on each dish is separate from editing, so staff can mark dishes sold out quickly.'],
      ['Can we import our menu from Zomato?', 'Yes. Paste your Zomato link and NomNom imports the item list. Excel and CSV files work too.'],
      ['Which details can we show for each dish?', 'Price, sizes, prep time, calories, category, description, veg / egg / non-veg, vegan, gluten-free, contains coffee, spice level, hot or cold, allergens, badges, a story and a chef’s note.'],
      ['Do we need a computer?', 'No. The dashboard works on a phone, a tablet or a laptop.'],
    ],
  },

  // ---------------------------------------------------------------- /digital-menu-card/
  {
    path: '/digital-menu-card/',
    crumb: 'Digital menu card',
    title: 'Digital Menu Card for Restaurants & Cafés · Online Menu Card · NomNom',
    description: 'A digital menu card guests open by scanning a QR on the table: dish videos, veg marks, prices that update instantly and optional ordering. ₹999/month incl. GST.',
    hero: {
      eyebrow: 'Digital menu card',
      h1: 'Your menu card, <span class="heat">on every phone.</span>',
      lede: 'A digital menu card replaces the printed card with a menu guests open on their own phone by scanning a QR code on the table. NomNom’s online menu card adds short dish videos, veg and non-veg marks, search, and prices you can change in seconds.',
      points: ['No reprinting when a price changes', 'Works on any phone, no app', '₹999 a month, GST included'],
      visual: { type: 'phone', ...S.full },
    },
    sections: [
      { type: 'compare', eyebrow: 'Printed vs digital', h2: 'Printed menu card vs digital menu card', head: ['', 'Printed menu card', 'NomNom digital menu card'], rows: [
        ['Changing a price', 'Reprint every card', 'Edit on your phone, live for everyone'],
        ['Sold-out dishes', 'Staff explain at the table', 'Greyed out the moment you switch them off'],
        ['Hygiene and wear', 'Handled by every guest; stains and tears', 'Guests use their own phones'],
        ['Showing the food', 'A few photos at most', 'Photos and short videos of signature dishes'],
        ['Finding a dish', 'Read the whole card', 'Search, veg filter and categories'],
        ['Ordering', 'Wait for a waiter', 'Optional ordering from the table'],
      ] },
      { type: 'features', alt: true, eyebrow: 'What’s on the card', h2: 'Everything a good menu card has, and more', items: [
        ['Categories and prices', 'Your sections, dishes and ₹ prices, laid out for a phone screen instead of an A4 sheet.'],
        ['Veg, egg and non-veg marks', 'On every dish, with a one-tap Veg filter.'],
        ['Sizes and portions', 'Half / full, Small / Large or 500 g / 1 kg, each with its own price.'],
        ['Dish details', 'Descriptions, spice level, prep time, calories and allergens where you add them.'],
        ['Your brand', 'Logo, colours, a cover photo and your Instagram and Google Maps links.'],
        ['Dish videos', 'The part a printed card can’t do: your signature dishes in motion.'],
      ] },
      { type: 'steps', eyebrow: 'How to make one', h2: 'How to make a digital menu card with NomNom', items: [
        ['Send your current card', 'A photo, PDF, Excel sheet or your Zomato link.'],
        ['We set it up', 'Categories, prices, veg marks, photos and your first clips, in a free 30-day pilot.'],
        ['Print table QR cards', 'Ready-made A4 table cards, one code per table.'],
        ['Update any time', 'Change prices, specials and sold-out dishes from your phone.'],
      ] },
      { type: 'shots', alt: true, eyebrow: 'Screens', h2: 'What guests see when they scan', items: [
        { ...S.swiped, title: 'The first screen', caption: 'Search, quick filters and your most loved dishes.' },
        { ...S.full, title: 'The full menu card', caption: 'Every section, with prices and veg marks.' },
        { ...S.sheet, title: 'A dish', caption: 'Clip, price, prep time and diet mark.' },
      ] },
      { type: 'examples', eyebrow: 'Live examples', h2: 'Digital menu cards in use today', slugs: ['arabico', 'cafe-delhi-heights', 'pink-apron', 'beyond-bakes'] },
      { type: 'faq', alt: true },
      { type: 'links', h2: 'Read next', items: [['/qr-menu-generator/', 'Free menu QR code generator'], ['/blog/online-menu-card-kaise-banaye/', 'Online menu card kaise banaye'], ['/blog/qr-menu-price-in-india/', 'QR menu price in India'], ['/qr-code-menu/', 'QR code menu']] },
    ],
    faq: [
      ['What is a digital menu card?', 'A digital menu card is a restaurant menu that guests open on their own phone, usually by scanning a QR code on the table, instead of reading a printed card. It can be updated instantly and can show photos, videos and veg marks.'],
      ['How do I make a digital menu card for my restaurant?', 'Put your menu on a mobile-friendly menu page and print a QR code that links to it. With NomNom, you send us your current menu card and we set up the digital version, the dish clips and table QR cards in a free 30-day pilot.'],
      ['How much does a digital menu card cost?', 'NomNom costs ₹999 a month including GST, after a free 30-day pilot. That covers the video menu, table QR codes, ordering and the owner dashboard.'],
      ['Do I still need printed menus?', 'Keep a few printed copies for guests who prefer paper or whose phone can’t scan. Most guests will use the QR.'],
      ['Can guests order from the digital menu card?', 'Yes, if you switch on table ordering. Orders reach your dashboard with the table number. With ordering off, it works as a view-only menu card.'],
    ],
  },

  // ---------------------------------------------------------------- /qr-menu-generator/
  {
    path: '/qr-menu-generator/',
    crumb: 'Free QR menu generator',
    title: 'Free Menu QR Code Generator · Make a QR Code for Your Menu · NomNom',
    description: 'Free menu QR code generator: paste your menu link, add “Scan for the menu”, and download a print-ready PNG or SVG. No sign-up, nothing stored.',
    hero: {
      eyebrow: 'Free menu QR code generator',
      h1: 'Make a QR code for your menu, <span class="heat">free.</span>',
      lede: 'Paste the link to your menu (a NomNom menu, a PDF, a Google Drive file or any web page), add a short label, and download a sharp QR code for your tables. It runs in your browser: no sign-up, and nothing is stored.',
      ctas: '<a class="btn btn-heat" href="#make" data-track="cta_qr_tool">Make my QR code</a><a class="btn btn-ghost" href="/demo/" data-track="cta_explore_menu">See a menu worth scanning</a>',
      visual: { type: 'phone', ...S.top },
    },
    sections: [
      { type: 'html', id: 'make', eyebrow: 'Generator', h2: 'Your menu QR code', html: `
        <div class="qr-tool">
          <form id="qr-form" class="demo-form" onsubmit="return false">
            <label class="full">Menu link<input id="qr-url" type="url" inputmode="url" placeholder="https://…" autocomplete="off" required></label>
            <label>Label under the code<input id="qr-label" maxlength="40" value="Scan for the menu"></label>
            <label>Table number (optional)<input id="qr-table" maxlength="16" placeholder="e.g. 7"></label>
            <label>Colour<select id="qr-color"><option value="#000000">Black</option><option value="#3b1f0b">Coffee brown</option><option value="#0b3b2e">Bottle green</option><option value="#1b2a5b">Navy</option><option value="#7a1010">Chilli red</option></select></label>
            <label>Size<select id="qr-size"><option value="40">Large (about 1500 px, table tents and A5)</option><option value="28" selected>Medium (about 1000 px, stickers and cards)</option><option value="16">Small (about 600 px, WhatsApp and web)</option></select></label>
            <p class="status err" id="qr-err" role="status" hidden></p>
          </form>
          <div class="qr-out">
            <canvas id="qr-canvas" width="400" height="460" aria-label="Your menu QR code preview"></canvas>
            <div class="ctas"><button class="btn btn-heat" id="qr-png" type="button" disabled>Download PNG</button><button class="btn btn-ghost" id="qr-svg" type="button" disabled>Download SVG</button></div>
            <p class="muted" style="font-size:14px">Test it with your phone camera before printing.</p>
          </div>
        </div>` },
      { type: 'steps', alt: true, eyebrow: 'Printing', h2: 'Get the QR code right on the table', items: [
        ['Use a link that never changes', 'If the code points to a file you later delete or replace, every table breaks. A menu page you can edit keeps the same link.'],
        ['Print it big enough', 'Roughly business-card size or larger for tables; bigger for walls and counters.'],
        ['Matte, high contrast', 'Dark code on a light background, on a non-glossy surface so it doesn’t reflect lights.'],
        ['Test on two phones', 'An Android phone and an iPhone, at the distance a seated guest would scan from.'],
      ] },
      { type: 'compare', eyebrow: 'What the code opens matters', h2: 'A QR code is only as good as the menu behind it', head: ['', 'QR to a PDF', 'QR to a NomNom menu'], rows: [
        ['Reading on a phone', 'Pinch and zoom', 'Made for phones'],
        ['Price changes', 'New PDF, maybe a new code', 'Edit in seconds, same code'],
        ['Showing the food', 'Static page', 'Dish videos and photos'],
        ['Table ordering', 'No', 'Optional, with the table number'],
      ] },
      { type: 'faq', alt: true },
      { type: 'links', h2: 'Read next', items: [['/blog/how-to-make-a-qr-code-for-your-menu/', 'How to make a QR code for your menu card'], ['/blog/how-to-create-a-qr-code-menu/', 'How to create a QR code menu'], ['/digital-menu-card/', 'Digital menu card'], ['/qr-code-menu/', 'NomNom QR menu']] },
    ],
    faq: [
      ['Is this menu QR code generator really free?', 'Yes. It runs entirely in your browser, needs no sign-up, adds no watermark, and doesn’t store your link. The QR codes don’t expire because they point straight to your link.'],
      ['Will the QR code stop working?', 'The code itself never expires: it contains your link directly. It only stops working if the link stops working, so use a menu page that keeps the same address when you update it.'],
      ['Can I make a QR code for a PDF menu?', 'Yes. Upload the PDF somewhere public (for example Google Drive with “Anyone with the link” access) and paste that link. Bear in mind PDFs are hard to read on phones.'],
      ['Should I use PNG or SVG?', 'PNG works everywhere, including Word and Canva. SVG stays perfectly sharp at any size, which printers and designers prefer.'],
      ['Can I get a separate QR code for each table?', 'With NomNom, yes: type your table numbers and the dashboard prints a sheet of table cards, each opening the menu with that table number for ordering. This free tool makes one code at a time.'],
    ],
    jsonld: [{ '@type': 'WebApplication', name: 'Free menu QR code generator', url: 'https://heynomnom.in/qr-menu-generator/', applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any (web browser)', isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' }, publisher: { '@id': 'https://heynomnom.in/#org' } }],
    cta: { h2: 'Give guests a menu worth scanning', p: 'NomNom turns the page behind your QR into a video menu with veg filters, search and table ordering, for ₹999 a month including GST.' },
    script: `
  <script src="https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js"></script>
  <script>
    (() => {
      const $ = (id) => document.getElementById(id);
      const cv = $('qr-canvas'), ctx = cv.getContext('2d');
      let last = null;
      const valid = (u) => { try { const x = new URL(u); return /^https?:$/.test(x.protocol) && x.hostname.includes('.'); } catch { return false; } };
      function draw() {
        const url = $('qr-url').value.trim(), label = $('qr-label').value.trim(), table = $('qr-table').value.trim();
        const color = $('qr-color').value, cell = +$('qr-size').value;
        const err = $('qr-err');
        if (!url) { err.hidden = true; last = null; $('qr-png').disabled = $('qr-svg').disabled = true; ctx.clearRect(0, 0, cv.width, cv.height); return; }
        if (!valid(url)) { err.textContent = 'Paste a full link that starts with https://'; err.hidden = false; return; }
        err.hidden = true;
        const q = qrcode(0, 'M'); q.addData(url); q.make();
        const n = q.getModuleCount(), quiet = 4, size = (n + quiet * 2) * cell;
        const lines = [label, table ? 'Table ' + table : ''].filter(Boolean);
        const textH = lines.length ? Math.round(cell * 4.2) * lines.length + cell * 2 : 0;
        cv.width = size; cv.height = size + textH;
        ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, cv.width, cv.height);
        ctx.fillStyle = color;
        for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) ctx.fillRect((c + quiet) * cell, (r + quiet) * cell, cell, cell);
        ctx.textAlign = 'center'; ctx.textBaseline = 'top';
        lines.forEach((t, i) => { ctx.font = (i === 0 ? '700 ' : '600 ') + Math.round(cell * 3) + 'px Inter, system-ui, sans-serif'; ctx.fillText(t, size / 2, size - cell + i * Math.round(cell * 4.2)); });
        last = { q, color, cell, url };
        $('qr-png').disabled = $('qr-svg').disabled = false;
      }
      ['qr-url', 'qr-label', 'qr-table', 'qr-color', 'qr-size'].forEach((id) => $(id).addEventListener('input', draw));
      const save = (href, name) => { const a = document.createElement('a'); a.href = href; a.download = name; document.body.appendChild(a); a.click(); a.remove(); };
      $('qr-png').addEventListener('click', () => { if (!last) return; save(cv.toDataURL('image/png'), 'menu-qr-code.png'); window.nomnomTrack?.('qr_tool_download', { label: 'png' }); });
      $('qr-svg').addEventListener('click', () => {
        if (!last) return;
        const svg = last.q.createSvgTag({ cellSize: 10, margin: 40, scalable: true }).replace(/fill="black"/g, 'fill="' + last.color + '"').replace(/<svg /, '<svg xmlns="http://www.w3.org/2000/svg" ');
        save(URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' })), 'menu-qr-code.svg');
        window.nomnomTrack?.('qr_tool_download', { label: 'svg' });
      });
    })();
  </script>`,
  },

  // ---------------------------------------------------------------- /demo/
  {
    path: '/demo/',
    crumb: 'Live demo',
    title: 'Interactive Restaurant Menu Demo · Try NomNom Live',
    description: 'Try an interactive restaurant menu demo: open real NomNom video menus from cafés and restaurants in India, then book a demo with your own dishes.',
    hero: {
      eyebrow: 'Interactive restaurant menu demo',
      h1: 'Try a NomNom menu <span class="heat">right now.</span>',
      lede: 'These are real menus guests use at partner cafés and restaurants. Tap through them like a guest would: swipe the video cards, search, filter veg, open a dish. Then book a demo with your own menu.',
      ctas: '<a class="btn btn-heat" href="#try" data-track="cta_explore_menu">Explore a live menu</a><a class="btn btn-ghost" href="#book" data-track="cta_book_demo">Book a demo</a>',
      visual: { type: 'phone', ...S.top },
    },
    sections: [
      { type: 'html', id: 'try', eyebrow: 'Live menus', h2: 'Pick a menu to explore', lede: 'On a computer, the menu runs inside the phone below. On a phone, it opens full screen.', html: `
        <div class="live-demo">
          <div class="phone"><iframe id="demo-frame" title="A live NomNom menu" loading="lazy" src="${MENU}?r=arabico&amp;preview"></iframe></div>
          <div>
            <div class="menu-pick" role="group" aria-label="Choose a menu">
              <button type="button" data-slug="arabico" aria-pressed="true"><b>Arabico</b><span>Specialty coffee café, Janakpuri · many dishes on video</span></button>
              <button type="button" data-slug="pink-apron" aria-pressed="false"><b>Pink Apron</b><span>Desserts made fresh to order</span></button>
              <button type="button" data-slug="beyond-bakes" aria-pressed="false"><b>Beyond Bakes</b><span>Coffee, cakes and conversations</span></button>
              <button type="button" data-slug="cafe-delhi-heights" aria-pressed="false"><b>Cafe Delhi Heights</b><span>A large multi-cuisine restaurant menu</span></button>
            </div>
            <p class="qr-box"><img id="demo-qr" alt="QR code that opens the selected menu on your phone" width="104" height="104"><span>Or scan this with your phone to open the menu you picked, exactly as guests do.</span></p>
            <div class="ctas" style="margin-top:22px"><a class="btn btn-dark" id="demo-open" href="${MENU}?r=arabico" target="_blank" rel="noopener" data-track="cta_open_live_menu">Open full screen</a></div>
          </div>
        </div>` },
      { type: 'features', alt: true, eyebrow: 'What to try', h2: 'Five things to try in the demo', items: [
        ['Swipe the top rail', 'The tall cards are the dishes the restaurant most wants you to notice.'],
        ['Search in plain words', 'Try “cold, no coffee” or “veg under 300”.'],
        ['Tap Veg', 'Vegetarian food only, in one tap.'],
        ['Open a dish', 'Watch the clip, see the prep time and what goes well with it.'],
        ['Jump between sections', 'Use the categories, or the floating Menu button once you scroll.'],
        ['Then picture yours', 'Same menu, with your dishes, your colours and your logo.'],
      ] },
      { type: 'form', id: 'book', eyebrow: 'Book a demo', h2: 'See it with your own menu', lede: 'Tell us a little about your restaurant. We’ll set up a demo with your dishes and walk you through the dashboard.', form: { heading: 'Book a demo' } },
      { type: 'faq', alt: true },
    ],
    faq: [
      ['Are these real restaurant menus?', 'Yes. They are live NomNom menus that partner restaurants and cafés use with their guests.'],
      ['Can I see the owner dashboard?', 'Yes. Book a demo and we’ll walk you through the dashboard: editing dishes, sold-out switches, table QR codes, orders and insights.'],
      ['How long does it take to set up our own menu?', 'It depends on the size of your menu and how many clips you have. In a pilot we import your menu for you from Excel, Zomato or photos and start with your 10–20 signature dishes.'],
    ],
    cta: { h2: 'Like what you tapped?', p: 'Book a demo and we’ll show you NomNom with your own dishes.' },
    script: `
  <script src="https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js"></script>
  <script>
    (() => {
      const MENU = ${JSON.stringify(MENU)};
      const frame = document.getElementById('demo-frame'), open = document.getElementById('demo-open'), qr = document.getElementById('demo-qr');
      const narrow = matchMedia('(max-width: 860px)');
      const draw = (slug) => { try { const q = qrcode(0, 'M'); q.addData(MENU + '?r=' + slug); q.make(); qr.src = q.createDataURL(4, 0); } catch {} };
      document.querySelectorAll('.menu-pick button').forEach((b) => b.addEventListener('click', () => {
        const slug = b.dataset.slug;
        window.nomnomTrack?.('cta_explore_menu', { label: slug });
        if (narrow.matches) { window.open(MENU + '?r=' + slug, '_blank', 'noopener'); return; }
        document.querySelectorAll('.menu-pick button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
        frame.src = MENU + '?r=' + slug + '&preview';
        open.href = MENU + '?r=' + slug;
        draw(slug);
      }));
      draw('arabico');
    })();
  </script>`,
  },

  // ---------------------------------------------------------------- /pricing/
  {
    path: '/pricing/',
    crumb: 'Pricing',
    title: 'QR Menu Price in India: ₹999/month · NomNom Pricing',
    description: 'NomNom pricing: ₹999 a month, GST included, for a QR video menu, table QR codes, ordering and the owner dashboard. Start with a free 30-day pilot.',
    hero: {
      eyebrow: 'Digital menu software pricing',
      h1: 'One plan. <span class="heat">₹999 a month.</span>',
      lede: 'Everything NomNom does, for ₹999 a month including GST. Start with a free 30-day pilot: we set it up at your restaurant, you watch how guests use it, then you decide.',
      ctas: '<a class="btn btn-heat" href="#book" data-track="cta_pilot">Start a pilot</a><a class="btn btn-ghost" href="/demo/" data-track="cta_explore_menu">Explore live menu</a>',
      visual: { type: 'phone', ...S.swiped },
    },
    sections: [
      // PRICE: ₹999 a month including GST. If it changes, update this page, the FAQ below, the blog FAQ
      // ("What does a video menu cost?") and the `offers` block in the homepage's SoftwareApplication data.
      { type: 'html', eyebrow: 'Pricing', h2: 'A free 30-day pilot, then one simple plan', html: `
        <div class="plans">
          <article class="hl"><h3>Free 30-day pilot</h3><p class="muted">Everything set up for you, so you can judge NomNom on real guests.</p>
            <ul><li>Your menu set up from Excel, Zomato or photos</li><li>10–20 dish clips, signature dishes first</li><li>A print-ready QR for every table</li><li>The owner dashboard: dishes, sold-out, prices</li><li>Table ordering, if you want it</li><li>Orders and insights</li></ul>
            <a class="btn btn-heat" href="#book" data-track="cta_pilot">Start a pilot</a></article>
          <article><h3>NomNom</h3><p class="price">₹999 <small class="muted" style="font-size:16px;font-weight:500;letter-spacing:0">a month, GST included</small></p><p class="muted">Everything NomNom does today, after your pilot.</p>
            <ul><li>Video QR menu with your dishes</li><li>A QR code for every table</li><li>Owner dashboard: prices, sold-out, photos and clips</li><li>Table ordering and service requests</li><li>Orders and insights</li></ul>
            <a class="btn btn-dark" href="#book" data-track="cta_book_demo">Get started</a></article>
        </div>
        <p class="muted" style="margin-top:24px">Running several outlets of the same brand? <a href="#book" data-track="cta_multi_outlet">Talk to us about pricing</a> for all your outlets.</p>` },
      { type: 'features', alt: true, eyebrow: 'Buying guide', h2: 'What to compare when pricing digital menu software', lede: 'Prices for QR and digital menus vary a lot in India. Before comparing numbers, compare what you actually get.', items: [
        ['Who does the setup', 'Typing in a 200-item menu takes days. Check whether import and setup are included.'],
        ['Photos and video', 'Can you show dish videos, and who makes them? Are files compressed for mobile data?'],
        ['Ordering', 'Is table ordering included, and how do orders reach your kitchen?'],
        ['Changes', 'Are menu changes unlimited and instant, or do they need the provider?'],
        ['Data', 'Do you see which dishes sell, by hour and by table?'],
        ['Lock-in', 'Can you export your menu and orders if you leave?'],
      ] },
      { type: 'form', id: 'book', eyebrow: 'Get started', h2: 'Start your free 30-day pilot', form: { heading: 'Start a pilot', interest: 'pilot', intro: 'Tell us about your restaurant and we’ll get back to you to set up your pilot.' } },
      { type: 'faq', alt: true },
    ],
    faq: [
      ['How much does NomNom cost?', 'NomNom costs ₹999 a month, including GST. Every restaurant starts with a free 30-day pilot, so you can see how guests use NomNom before deciding.'],
      ['What happens during the free 30-day pilot?', 'We set up your menu from Excel, Zomato or photos, add 10–20 dish clips starting with your signature dishes, and give you print-ready QR codes for every table and the owner dashboard. You watch how guests use it, then decide.'],
      ['We have several outlets. What does NomNom cost for all of them?', 'For several outlets of the same brand, pricing can be discussed. Tell us how many outlets you run and we’ll work out a price with you.'],
      ['Can we export our menu if we stop?', 'Yes. The dashboard exports your menu as a file, and orders can be exported as CSV.'],
    ],
  },

  // ---------------------------------------------------------------- /contact/
  {
    path: '/contact/',
    crumb: 'Contact',
    title: 'Contact NomNom · Book a Demo of Our QR Video Menu',
    description: `Contact NomNom to book a demo, start a free 30-day pilot or ask a question about QR and video menus for your restaurant or café. Email ${EMAIL}.`,
    hero: {
      eyebrow: 'Contact NomNom',
      h1: 'Talk to <span class="heat">NomNom.</span>',
      lede: 'Book a demo, start a pilot, or ask anything about QR and video menus for your restaurant or café.',
      ctas: `<a class="btn btn-heat" href="#book" data-track="cta_book_demo">Book a demo</a><a class="btn btn-ghost" href="mailto:${EMAIL}?subject=NomNom%20demo" data-track="email_click">Email us</a>`,
    },
    sections: [
      { type: 'html', id: 'book', html: `
        <div class="contact-grid" style="margin-top:0">
          <div class="contact-cards">
            <a href="mailto:${EMAIL}?subject=NomNom%20demo" data-track="email_click"><b>Email</b><span>${EMAIL}</span></a>
            <a href="#" data-wa hidden data-track="whatsapp_click" data-wa-text="Hi NomNom, I’d like a demo for my restaurant."><b>WhatsApp</b><span>Message us on WhatsApp</span></a>
            <a href="/demo/" data-track="cta_explore_menu"><b>Live demo</b><span>Open a real NomNom menu on your phone</span></a>
            <a href="${MENU}admin/"><b>Already a partner?</b><span>Sign in to your dashboard</span></a>
          </div>
          ${demoForm({ heading: 'Send us a message' })}
        </div>` },
      { type: 'faq', alt: true },
    ],
    faq: [
      ['What happens after I send the form?', 'We get in touch using the phone number or email you gave, to set up a demo with your own dishes or answer your question.'],
      ['Do you work with restaurants outside Delhi?', 'NomNom menus are live at cafés, bakeries and restaurants in Delhi, Chandigarh and Ludhiana. Get in touch wherever you are in India.'],
    ],
    cta: { h2: 'Prefer to look first?', p: 'Open a live NomNom menu and tap through it like a guest.' },
  },

  // ---------------------------------------------------------------- /about/
  {
    path: '/about/',
    crumb: 'About',
    title: 'About NomNom · Video-First QR Menus for Restaurants',
    description: 'NomNom makes video-first QR menus for modern restaurants and cafés in India, so guests see every dish in motion at the moment they choose what to order.',
    hero: {
      eyebrow: 'About NomNom',
      h1: 'Menus that make people <span class="heat">hungry.</span>',
      lede: 'NomNom (you may know us as Hey NomNom, from our web address) makes video-first QR menus for modern restaurants and cafés in India. We started from one question: your Instagram makes people hungry, so why doesn’t your menu?',
      visual: { type: 'clip', src: '/assets/clips/gnocchi.mp4', poster: '/assets/clips/gnocchi.jpg', alt: 'A plate of gnocchi served outdoors, on a NomNom menu' },
    },
    sections: [
      { type: 'html', eyebrow: 'Why we exist', h2: 'The moment that decides the order', html: `
        <div class="prose" style="margin:24px 0 0; max-width: 760px">
          <p>Restaurants spend real money and effort on food photography, reels and delivery-app listings to bring guests through the door. Then, at the table, the guest reads “Pineapple Trifecta”, can’t picture it, and orders the usual.</p>
          <p>NomNom puts your food in motion at that exact moment. Guests scan the QR on the table, see your signature dishes playing, find what they want with simple filters and search, and, if you like, order from the same screen.</p>
          <p>A QR menu puts your menu on a phone. NomNom makes guests want to order from it.</p>
        </div>` },
      { type: 'features', alt: true, eyebrow: 'How we build', h2: 'What we care about', items: [
        ['Fast on real phones', 'Indian mobile data isn’t always 5G. Photos load first, clips are small, and autoplay backs off on slow connections.'],
        ['Made for Indian menus', 'Veg, egg and non-veg marks, ₹ prices, sizes like 500 g and 1 kg, and import from Zomato.'],
        ['No app, no sign-up', 'Guests use their phone camera. That’s it.'],
        ['Owners in control', 'Every change is yours to make, from your phone, and live in seconds.'],
        ['Honest numbers', 'Insights show what sells, including whether video dishes sell better than photo-only ones on your own menu.'],
        ['We set it up', 'Every partner starts with a pilot where we import the menu and prepare the first clips.'],
      ] },
      { type: 'examples', eyebrow: 'Partners', h2: 'Where NomNom is live', lede: 'Cafés, bakeries and restaurants in Delhi, Chandigarh and Ludhiana use NomNom menus today.', slugs: ['arabico', 'cafe-delhi-heights', 'pink-apron', 'monicas', 'beyond-bakes', 'lobby-co'] },
      { type: 'links', alt: true, h2: 'Get in touch', items: [[`mailto:${EMAIL}`, EMAIL], ['/contact/', 'Contact page'], ['/demo/', 'Live demo'], ['/blog/', 'Our guides']] },
    ],
    faq: [],
    cta: { h2: 'Want your dishes in motion?', p: 'Start with a free 30-day pilot. We set it up, you watch how guests use it, then you decide.' },
  },
];
